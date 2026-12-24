import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {render} from '../src/templates.mjs';
import {collections} from '../src/gallery-pages.mjs';
test('featured work and navigation match owner-selected portfolio',()=>{
 const html=render('/');
 assert.match(html,/arch-photo-strip/);
 assert.match(html,/data-project-play/);
 assert.match(html,/project-169-marble-look-shower-and-bath/);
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

test('architectural preview separates actual work from design inspiration',()=>{
 const html=render('/');
 assert.match(html,/truecraft-finished-porch\.mp4/);
 assert.match(html,/interior-work-in-progress/);
 assert.match(html,/project-118-living-room-with-built-in-shelving/);
 assert.match(html,/different viewpoints/);
 assert.match(html,/AI-generated inspiration, not completed TrueCraft projects/);
 assert.match(html,/data-finish-study/);
 assert.match(html,/data-kitchen-view/);
 assert.match(html,/src="\/kitchen-3d\.js"/);
 assert.match(html,/data-kitchen-reset/);
 assert.doesNotMatch(html,/CONCEPT 01 \/ WARM MODERN/);
 assert.match(html,/data-arch-compare/);
 const videos=render("/project-videos/");
 assert.match(videos,/Mineola, TX project/);
 assert.match(html,/href="\/project-videos\/"/);
 assert.equal((html.match(/facebook\.com\/plugins\/video/g)||[]).length,0);
 assert.match(html,/arch-film-duet/);
 assert.doesNotMatch(html,/class="arch-reels"/);
 assert.equal((html.match(/data-arch-compare/g)||[]).length,2);
 assert.equal((videos.match(/<iframe /g)||[]).length,7);
 assert.match(videos,/arch-video-link-grid/);
 for(const id of ["1473817854588241","1691032528827902","1443268424279454","1564976528255590"]) assert.ok(!videos.includes(encodeURIComponent("https://www.facebook.com/reel/"+id)));
 assert.doesNotMatch(html,/4583349265309375/);
 assert.doesNotMatch(videos,/4583349265309375/);
 assert.match(html,/truecraft-field-tour\.mp4/);
 assert.match(videos,/truecraft-field-tour\.mp4/);
 assert.match(videos,/truecraft-finished-porch\.mp4/);
 assert.match(videos,/truecraft-shower-tour\.mp4/);
 assert.ok(videos.indexOf("truecraft-finished-porch.mp4")<videos.indexOf("truecraft-field-tour.mp4"));
 for(const id of ["2236097357327030","1141588791600390","1473817854588241","1691032528827902","1443268424279454","1670630617515170","1505507871082794","1571312287295353","1564976528255590","26326647770330239","2521029998315316","1324458256183042"]) assert.ok(videos.includes("https://www.facebook.com/reel/"+id));
 assert.match(html,/href="\/areas\//);
 for(const asset of ['public/videos/truecraft-finished-porch.mp4','public/videos/truecraft-field-tour.mp4','public/videos/truecraft-shower-tour.mp4','public/images/truecraft-concept-kitchen.webp','public/images/truecraft-shower-video-poster.webp','public/images/truecraft-service-kitchen-concept.webp']) assert.ok(fs.existsSync(new URL('../'+asset,import.meta.url)));
});

test('client-requested gallery removals and shower priority',()=>{
 const bathrooms=collections.groups.filter(g=>g.category==='bathrooms');
 assert.equal(bathrooms[0].slug,'marble-look-shower-and-bath');
 assert.equal(bathrooms.length,6);
 assert.ok(!bathrooms.some(g=>g.photos.includes(1151)));
 assert.ok(!collections.groups.some(g=>g.slug==='privacy-fence-beside-a-gray-house'));
 const rendered=render('/our-work/bathrooms/');
 assert.ok(rendered.indexOf('id="marble-look-shower-and-bath"')<rendered.indexOf('id="compact-light-bathroom"'));
 assert.doesNotMatch(rendered,/project-151-compact-light-bathroom/);
 assert.doesNotMatch(render('/our-work/fencing/'),/privacy-fence-beside-a-gray-house/);
});

test('flooring-only projects have their own gallery and all gallery images link directly to full photographs',()=>{
 const floor=collections.groups.filter(g=>g.category==='flooring');
 assert.equal(floor.length,4);
 const matching=floor.find(g=>g.slug==='bathroom-flooring-and-fixtures');
 assert.deepEqual(matching.photos,[1165,1162,1164,1163]);
 for(const id of [1165,1162,1164,1163,1168]) assert.ok(!collections.groups.filter(g=>g.category==='bathrooms').some(g=>g.photos.includes(id)));
 const rendered=render('/our-work/flooring/');
 assert.match(rendered,/id="bathroom-flooring-and-fixtures"/);
 assert.match(rendered,/id="hallway-flooring"/);
 assert.match(rendered,/class="collection-photo" href="\/images\/[^"]+\.jpg" aria-label="View full photograph: [^"]+"/);
 assert.doesNotMatch(rendered,/>View full photo[^<]*</);
 assert.doesNotMatch(render('/our-work/bathrooms/'),/id="bathroom-flooring-and-fixtures"/);
 for(const category of collections.categories) {
  const gallery=render('/our-work/'+category.slug+'/');
  assert.match(gallery,/class="collection-photo" href="\/images\/[^"]+\.jpg" aria-label="View full photograph: [^"]+"/);
  assert.doesNotMatch(gallery,/>View full photo[^<]*</);
 }
 assert.match(render('/our-work/'),/href="\/our-work\/flooring\/"/);
});

test("featured project videos have real posters and streaming-friendly MP4s on both pages",()=>{

 for(const route of ["/","/project-videos/"]){

  const html=render(route);

  for(const slug of ["finished-porch","field-tour"]){

   assert.ok(html.includes(`preload="none" poster="/images/truecraft-${slug}-poster.webp"`));

   assert.ok(html.includes(`/videos/truecraft-${slug}.mp4?v=20261223`));

   assert.ok(fs.statSync(new URL(`../public/images/truecraft-${slug}-poster.webp`,import.meta.url)).size>1000);

   const fd=fs.openSync(new URL(`../public/videos/truecraft-${slug}.mp4`,import.meta.url),"r");

   const header=Buffer.alloc(1024*1024);

   try {fs.readSync(fd,header,0,header.length,0);} finally {fs.closeSync(fd);}

   const moov=header.indexOf("moov"),mdat=header.indexOf("mdat");

   assert.ok(moov>=0 && mdat>moov,`${slug} metadata must precede media`);

   assert.ok(header.includes("avc1"),`${slug} must use H.264`);

  }

 }

});

test('new covered porch gallery uses supplied aerial photographs and links from service and home',()=>{
 const photos=JSON.parse(fs.readFileSync(new URL('../src/photos.json',import.meta.url)));
 const group=collections.groups.find(g=>g.slug==='covered-backyard-porch-metal-roof');
 assert.deepEqual(group.photos,[3011,3012,3013]);
 const link='/our-work/outdoors/#covered-backyard-porch-metal-roof';
 assert.ok(render('/').includes(link));
 assert.ok(render('/services/porches-decks/').includes(link));
 assert.ok(render('/services/porches-decks/').includes('/request-estimate/'));
 const gallery=render('/our-work/outdoors/');
 assert.match(gallery,/id="covered-backyard-porch-metal-roof"/);
 assert.match(gallery,/href="\/request-estimate\/">Request an estimate for your own porch or patio/);
 for(const id of group.photos){
  const p=photos.find(p=>p.id===id);
  assert.ok(p.alt.length>15);
  assert.ok(gallery.includes(`/images/${p.slug}.jpg`));
  for(const name of [`${p.slug}.jpg`, ...p.widths.map(w=>`${p.slug}-${w}.webp`)]) assert.ok(fs.existsSync(new URL('../public/images/'+name,import.meta.url)));
 }
});
