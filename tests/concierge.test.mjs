import test from 'node:test';
import assert from 'node:assert/strict';
import {render} from '../src/templates.mjs';
import fs from 'node:fs';
test('concierge is available across pages and preserves preview and call-only safeguards',()=>{
 for(const path of ['/','/services/','/project-videos/','/request-estimate/']){
  const html=render(path);
  assert.match(html,/data-concierge-launch/);
  assert.match(html,/id="tc-concierge-panel"[^>]*hidden/);
  assert.match(html,/Guided project assistant/);
  assert.match(html,/tel:\+19032750361/);
 }
 assert.match(render('/request-estimate/'),/data-submit-enabled="false"/);
 assert.doesNotMatch(render('/request-estimate/',{production:true,siteUrl:'https://www.truecrafthomeimprovement.com'}),/<form/);
});
test('concierge uses local guided logic and temporary allowlisted selections only',()=>{
 const source=fs.readFileSync(new URL('../public/concierge.js',import.meta.url),'utf8');
 const handoff=fs.readFileSync(new URL('../public/estimate-form.js',import.meta.url),'utf8');
 assert.match(source,/sessionStorage\.setItem\('truecraft-concierge-plan'/);
 assert.match(handoff,/sessionStorage\.removeItem\('truecraft-concierge-plan'/);
 assert.doesNotMatch(source,/fetch\(|XMLHttpRequest|localStorage/);
 assert.match(source,/cannot quote or guarantee a price/);
});
