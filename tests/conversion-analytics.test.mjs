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
