import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {render} from '../src/templates.mjs';
import {collections} from '../src/gallery-pages.mjs';
test('featured work and navigation match owner-selected portfolio',()=>{
 const html=render('/');
 assert.match(html,/ed-premium-feature/);
 assert.match(html,/project-170-marble-look-shower-and-bath/);
 assert.doesNotMatch(html,/project-173-double-vanity\.jpg/);
 assert.match(html,/screened-porch-interior-december/);
 assert.match(html,/href="\/our-work\/"[^>]*>Our Work/);
 assert.match(html,/Quence Miller/);assert.match(html,/Larry Harper/);
 assert.match(html,/data-review-play/);assert.match(html,/noindex, nofollow/);
});
test('new project galleries show real supplied photographs and accessible direct paths',()=>{
 const photos=JSON.parse(fs.readFileSync(new URL('../src/photos.json',import.meta.url)));
 const outdoor=collections.groups.find(x=>x.slug==='screened-porch-and-raised-deck');
 assert.equal(outdoor.photos.length,4);
 for(const id of outdoor.photos){ const p=photos.find(x=>x.id===id);assert.ok(p);assert.ok(fs.existsSync(new URL('../public/images/'+p.slug+'.jpg',import.meta.url))); }
 assert.match(render('/our-work/outdoors/'),/id="screened-porch-and-raised-deck"/);
 assert.match(render('/our-work/kitchens/'),/id="white-cabinetry-and-island-kitchen"/);
 assert.match(render('/our-work/bathrooms/'),/marble-look-shower-and-bath/);
});
