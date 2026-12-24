import {test,expect} from "@playwright/test";
test.use({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
test("both project cards show their posters and play on mobile",async({page})=>{
 for(const route of ["/","/project-videos/"]){
  await page.goto(route,{waitUntil:"domcontentloaded"});
  for(const slug of ["finished-porch","field-tour"]){
   const player=page.locator(`video[poster="/images/truecraft-${slug}-poster.webp"]`);
   await player.scrollIntoViewIfNeeded();
   await expect(player).toBeVisible();
   const poster=await player.evaluate(v=>new Promise(resolve=>{const i=new Image();i.onload=()=>resolve(i.naturalWidth);i.onerror=()=>resolve(0);i.src=v.poster;}));
   expect(poster).toBeGreaterThan(0);
   await player.evaluate(async v=>{v.muted=true;await v.play();});
   await expect.poll(()=>player.evaluate(v=>v.currentTime),{timeout:15000}).toBeGreaterThan(0.25);
   expect(await player.evaluate(v=>v.error)).toBeNull();
   await player.evaluate(v=>v.pause());
  }
 }
});
