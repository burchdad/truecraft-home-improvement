import test from 'node:test';
import assert from 'node:assert/strict';
import { trackAcceptedEstimate, trackPhoneLinks } from '../public/conversion-analytics.js';

test('emits only fixed event names with no form data; phone clicks are not leads', () => {
  const events = [];
  globalThis.window = {gtag: (...args) => events.push(args)};
  let click;
  try {
    trackPhoneLinks({ addEventListener(type, handler) { assert.equal(type, 'click'); click = handler; } });
    const event = (match, defaultPrevented = false) => ({defaultPrevented, target: {closest(selector) {
      assert.equal(selector, 'a[href^="tel:"]');
      return match ? {href: 'tel:+19032750361'} : null;
    }}});
    click(event(false));
    click(event(true, true));
    click(event(true));
    trackAcceptedEstimate();
    assert.deepEqual(events, [
      ['event', 'phone_link_click'],
      ['event', 'estimate_request_accepted'],
    ]);
  } finally { delete globalThis.window; }
});

test('missing or throwing analytics never interrupts the visitor flow', () => {
  globalThis.window = {};
  try {
    assert.doesNotThrow(trackAcceptedEstimate);
    window.gtag = () => { throw new Error('tracker unavailable'); };
    assert.doesNotThrow(trackAcceptedEstimate);
    let click;
    trackPhoneLinks({addEventListener(_, handler) { click = handler; }});
    assert.doesNotThrow(() => click({target: {closest: () => ({})}}));
  } finally { delete globalThis.window; }
});

test('the actual form handler emits acceptance only for the successful mocked response', async () => {
  const events = [], submissions = [], handlers = {};
  const valid = {name:'Fictional QA', method:'email', contact:'test@example.invalid',
    location:'Tyler', project:'other', description:'Mocked test only; no request', consent:'yes'};
  let formData = {};
  const node = () => ({hidden:false, disabled:false, textContent:'', focus(){},
    replaceChildren(){}, append(){}, addEventListener(){}, setAttribute(){}, removeAttribute(){}});
  const controls = Object.fromEntries(Object.keys(valid).map(key => [key, node()]));
  const form = {...node(), dataset:{submitEnabled:'false'}, elements:controls,
    addEventListener(name, handler){handlers[name]=handler;}, querySelectorAll(){return []; }};
  const check = node(), send = node(), status = node(), summary = node();
  const globals = {window: globalThis.window, document: globalThis.document, location: globalThis.location,
    FormData: globalThis.FormData, fetch: globalThis.fetch};
  const values = {'#estimate-request':form,'#check-estimate':check,'#send-estimate':send,
    '#estimate-status':status,'#estimate-errors':summary};
  try {
    globalThis.window = {gtag: (...args)=>events.push(args)};
    globalThis.document = { querySelector: selector=>values[selector], createElement:node, getElementById:node };
    globalThis.location = {search:''};
    globalThis.FormData = class { constructor(){return Object.entries(formData);} };
    globalThis.fetch = async (_url, options) => {
      submissions.push(options);
      return submissions.length===1 ? {ok:false,status:503,json:async()=>({accepted:false})} :
        {ok:true,status:202,json:async()=>({accepted:true,id:'synthetic-id',notification:'submitted'})};
    };
    await import('../public/estimate-form.js');
    const submit = () => handlers.submit({preventDefault(){}});
    await submit();
    assert.equal(submissions.length,0);
    assert.deepEqual(events,[]);
    formData = valid;
    await submit();
    assert.equal(submissions.length,0);
    assert.deepEqual(events,[]);
    form.dataset.submitEnabled = 'true';
    await submit();
    assert.match(status.textContent,/could not confirm email submission/i);
    assert.deepEqual(events,[]);
    await submit();
    assert.match(status.textContent,/Inbox delivery/);
    assert.equal(send.disabled,true);
    assert.deepEqual(events,[['event','estimate_request_accepted']]);
    await submit();
    assert.equal(submissions.length,2);
    assert.equal(submissions[0].headers['Idempotency-Key'],submissions[1].headers['Idempotency-Key']);
    assert.deepEqual(events,[['event','estimate_request_accepted']]);
  } finally {
    for (const [name,value] of Object.entries(globals)) {
      if (value===undefined) delete globalThis[name]; else globalThis[name] = value;
    }
  }
});
