import "./estimate-form.js";
import { trackPhoneLinks } from "./conversion-analytics.js";
trackPhoneLinks();
const menu = document.querySelector(".menu-toggle"),
  nav = document.querySelector("#main-nav");
menu.hidden = false;
nav.classList.add("js-menu");
function closeMenu() {
  closeDropdown();
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
  if (open) nav.querySelector("a").focus();
});
const dropdown = document.querySelector('.ref-dropdown');
const dropdownToggle = document.querySelector('.ref-dropdown-toggle');
function closeDropdown() {
  dropdown?.classList.remove('is-open');
  dropdownToggle?.setAttribute('aria-expanded', 'false');
}
function openDropdown() {
  dropdown.classList.add('is-open');
  dropdownToggle.setAttribute('aria-expanded', 'true');
}
if (dropdown) {
  dropdown.classList.add('is-enhanced');
  dropdownToggle.hidden = false;
  dropdownToggle.addEventListener('click', () => {
    if (dropdownToggle.getAttribute('aria-expanded') === 'true') closeDropdown();
    else openDropdown();
  });
  dropdown.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && matchMedia('(min-width:1024px)').matches) openDropdown();
  });
  dropdown.addEventListener('pointerleave', () => {
    if (!dropdown.contains(document.activeElement)) closeDropdown();
  });
  document.addEventListener('focusin', event => {
    if (!dropdown.contains(event.target)) closeDropdown();
  });
  document.addEventListener('click', event => { if (!dropdown.contains(event.target)) closeDropdown(); });
}
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (dropdownToggle?.getAttribute('aria-expanded') === 'true') {
    closeDropdown(); dropdownToggle.focus();
  } else if (menu.getAttribute('aria-expanded') === 'true') {
    closeMenu(); menu.focus();
  }
});
nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
const tablist = document.querySelector('.ref-tabs');
if (tablist) {
  const tabs = [...tablist.querySelectorAll('[role=tab]')];
  const panels = [...document.querySelectorAll('.ref-step-panel')];
  function selectStep(index, focus = false) {
    tabs.forEach((tab, i) => { tab.setAttribute('aria-selected', String(i === index)); tab.tabIndex = i === index ? 0 : -1; panels[i].hidden = i !== index; });
    if (focus) tabs[index].focus();
  }
  tablist.hidden = false;
  selectStep(0);
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectStep(index));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { event.preventDefault(); selectStep(next, true); }
    });
  });
}
// Touch can blur the focused link before the toggle's click arrives. Closing
// on blur would make that same click reopen the menu instead of closing it.
document.addEventListener("click", (event) => {
  if (!nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
});
matchMedia("(min-width: 1024px)").addEventListener("change", closeMenu);
const filters = document.querySelector(".filters");
if (filters) {
  filters.hidden = false;
  filters.addEventListener("click", (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    filters
      .querySelectorAll("button")
      .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    let count = 0;
    document.querySelectorAll("[data-category]").forEach((f) => {
      f.hidden =
        button.dataset.filter !== "All" &&
        f.dataset.category !== button.dataset.filter;
      if (!f.hidden) count++;
    });
    document.querySelectorAll(".project-set").forEach((section) => {
      section.hidden = !section.querySelector("figure:not([hidden])");
    });
    document.querySelector("#gallery-status").textContent =
      `${count} photographs shown.`;
  });
}

const reviewCarousel = document.querySelector('.ed-review-carousel');
if (reviewCarousel) {
  const viewport=reviewCarousel.querySelector('.ed-review-slides');
  const slides=[...viewport.children];
  const controls=reviewCarousel.querySelector('.ed-review-controls');
  const play=reviewCarousel.querySelector('[data-review-play]');
  const status=reviewCarousel.querySelector('[data-review-status]');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const rail=document.createElement('div');rail.className='ed-review-rail';
  slides.forEach(slide=>rail.append(slide));
  const clones=slides.map(slide=>{const clone=slide.cloneNode(true);clone.setAttribute('aria-hidden','true');rail.append(clone);return clone;});
  viewport.append(rail);viewport.classList.add('ed-review-ready');
  let position=0,step=1,period=1,visible=false,running=!reduced.matches,last=0,manual=null,drag=null;
  const wrap=x=>((x%period)+period)%period;
  function draw(){rail.style.transform='translate3d('+(-wrap(position))+'px,0,0)';}
  function measure(){const previous=step;const n=viewport.clientWidth>=960?3:viewport.clientWidth>=580?2:1;viewport.style.setProperty('--review-card-width',Math.floor((viewport.clientWidth-16*(n-1))/n)+'px');step=slides[1].offsetLeft-slides[0].offsetLeft||slides[0].offsetWidth;period=clones[0].offsetLeft-slides[0].offsetLeft||step*slides.length;position=wrap(position/Math.max(1,previous)*step);draw();}
  function label(){play.textContent=running?'Pause':'Play';play.setAttribute('aria-label',running?'Pause reviews':'Play reviews');}
  function move(direction){const target=Math.round(position/step)*step+direction*step;manual={from:position,target,start:performance.now()};if(reduced.matches){position=target;manual=null;draw();}status.textContent='Review '+((Math.round(target/step)%slides.length+slides.length)%slides.length+1)+' of '+slides.length;}
  function frame(now){const delta=Math.min((now-(last||now))/1000,.05);last=now;if(manual){const t=Math.min(1,(now-manual.start)/450);position=manual.from+(manual.target-manual.from)*(1-Math.pow(1-t,3));if(t===1){position=wrap(position);manual=null;}draw();}else if(running&&visible&&!document.hidden&&!drag&&!viewport.matches(':hover, :focus-within')){position=wrap(position+20*delta);draw();}requestAnimationFrame(frame);}
  controls.hidden=false;measure();label();requestAnimationFrame(frame);
  controls.querySelectorAll('[data-review-move]').forEach(button=>button.addEventListener('click',()=>move(Number(button.dataset.reviewMove))));
  play.addEventListener('click',()=>{running=!running;label();});
  viewport.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}});
  viewport.addEventListener('pointerdown',e=>{if(e.button!==0)return;manual=null;drag={x:e.clientX,y:e.clientY,position,id:e.pointerId,moved:false};});
  viewport.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.abs(dx)>7&&Math.abs(dx)>Math.abs(dy)){drag.moved=true;viewport.setPointerCapture(e.pointerId);}if(drag.moved){position=wrap(drag.position-dx);draw();e.preventDefault();}});
  ['pointerup','pointercancel','lostpointercapture'].forEach(name=>viewport.addEventListener(name,()=>{drag=null;}));
  reduced.addEventListener('change',e=>{if(e.matches){running=false;manual=null;label();}});
  if('ResizeObserver' in window)new ResizeObserver(measure).observe(viewport);else window.addEventListener('resize',measure);
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;},{threshold:0.1}).observe(viewport);else visible=true;
}

const projectCarousel = document.querySelector('.arch-showcase');
if (projectCarousel) {
  const viewport = projectCarousel.querySelector('.arch-photo-strip');
  const slides = Array.from(viewport.children);
  const controls = projectCarousel.querySelector('.arch-carousel-controls');
  const play = controls.querySelector('[data-project-play]');
  const count = controls.querySelector('[data-project-count]');
  const status = projectCarousel.querySelector('[data-project-status]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const rail = document.createElement('div');
  rail.className='arch-carousel-rail';
  slides.forEach(slide=>rail.append(slide));
  const duplicates=slides.map(slide=>{
    const clone=slide.cloneNode(true);clone.setAttribute('aria-hidden','true');clone.tabIndex=-1;
    clone.querySelectorAll('img').forEach(img=>{img.alt='';img.loading='eager';});rail.append(clone);return clone;
  });
  viewport.append(rail);viewport.classList.add('arch-carousel-ready');
  let running=!reduced.matches,visible=false,position=0,last=0,period=1,step=1,drag=null,manual=null,suppressClick=false;
  const speed=36;
  const wrap=x=>((x%period)+period)%period;
  const index=()=>Math.floor((wrap(position)+step*.25)/step)%slides.length;
  const format=n=>String(n).padStart(2,'0');
  let lastIndex=-1;
  function draw(){
    rail.style.transform='translate3d('+(-wrap(position))+'px,0,0)';
    const current=index();
    if(current!==lastIndex){count.textContent=format(current+1)+' / '+format(slides.length);lastIndex=current;}
  }
  function measure(){const oldStep=step;step=slides[1].offsetLeft-slides[0].offsetLeft||slides[0].offsetWidth;period=duplicates[0].offsetLeft-slides[0].offsetLeft||step*slides.length;position=position/Math.max(1,oldStep)*step;position=wrap(position);draw();}
  function label(){play.textContent=running?'Pause':'Play';play.setAttribute('aria-label',running?'Pause project slideshow':'Play project slideshow');}
  function move(direction,announce=false){
    const from=position;const target=Math.round(position/step)*step+direction*step;
    manual={from,target,start:performance.now()};
    if(reduced.matches){position=target;manual=null;draw();}
    if(announce)status.textContent='Project '+format((Math.round(target/step)%slides.length+slides.length)%slides.length+1)+' of '+slides.length;
  }
  function frame(now){
    const dt=Math.min((now-(last||now))/1000,.05);last=now;
    if(manual){const t=Math.min((now-manual.start)/450,1);const eased=1-Math.pow(1-t,3);position=manual.from+(manual.target-manual.from)*eased;if(t===1){position=wrap(position);manual=null;}draw();}
    else if(running&&visible&&!document.hidden&&!drag&&!viewport.matches(':focus-within')){position=wrap(position+speed*dt);draw();}
    requestAnimationFrame(frame);
  }
  controls.hidden=false;measure();label();requestAnimationFrame(frame);
  controls.querySelectorAll('[data-project-move]').forEach(b=>b.addEventListener('click',()=>move(Number(b.dataset.projectMove),true)));
  play.addEventListener('click',()=>{running=!running;label();});
  viewport.addEventListener('keydown',e=>{if(e.target===viewport&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1,true);}});
  viewport.addEventListener('focusin',e=>{const i=slides.indexOf(e.target);if(i>=0){position=i*step;manual=null;draw();}});
  viewport.addEventListener('pointerdown',e=>{if(e.button!==0)return;manual=null;drag={x:e.clientX,y:e.clientY,position,id:e.pointerId,moved:false};});
  viewport.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.moved&&Math.abs(dx)>7&&Math.abs(dx)>Math.abs(dy)){drag.moved=true;viewport.setPointerCapture(e.pointerId);}
    if(drag.moved){position=wrap(drag.position-dx);draw();e.preventDefault();}
  });
  function finishDrag(){if(drag?.moved){suppressClick=true;setTimeout(()=>{suppressClick=false},300);}drag=null;}
  viewport.addEventListener('pointerup',finishDrag);viewport.addEventListener('pointercancel',finishDrag);
  viewport.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopPropagation();}},true);
  reduced.addEventListener('change',e=>{if(e.matches){running=false;manual=null;label();}});
  if('ResizeObserver' in window)new ResizeObserver(measure).observe(viewport);
  else window.addEventListener('resize',measure);
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;},{threshold:0.1}).observe(viewport);
  else visible=true;
}

document.querySelectorAll('[data-arch-compare]').forEach(section=>{
  const range=section.querySelector('input[type="range"]');
  const stage=section.querySelector('.arch-compare-stage');
  const sync=()=>{stage.style.setProperty('--reveal',range.value+'%');range.setAttribute('aria-valuetext',range.value+' percent before or during work, '+(100-Number(range.value))+' percent completed');};
  range.addEventListener('input',sync);
  section.classList.add('ready');range.hidden=false;sync();
  // The visible centre handle follows the overlaid native range. Pointer capture
  // maps direct dragging to the image width, including touch and mouse.
  let pointer=null;
  function setFromPointer(event){
    const box=stage.getBoundingClientRect();
    range.value=String(Math.round(Math.max(0,Math.min(100,(event.clientX-box.left)/box.width*100))));
    sync();
  }
  range.addEventListener('pointerdown',e=>{if(e.button!==0)return;pointer=e.pointerId;range.setPointerCapture(pointer);setFromPointer(e);e.preventDefault();range.focus({preventScroll:true});});
  range.addEventListener('pointermove',e=>{if(pointer===e.pointerId){setFromPointer(e);e.preventDefault();}});
  function end(e){if(pointer===e.pointerId)pointer=null;}
  range.addEventListener('pointerup',end);range.addEventListener('pointercancel',end);range.addEventListener('lostpointercapture',end);
});

document.querySelectorAll('[data-finish-study]').forEach(study=>{
  const labels={oak:'Warm oak · cream stone · bronze hardware',walnut:'Rich walnut · pale gray stone · bronze hardware',sage:'Soft sage · warm ivory stone · bronze hardware'};
  const visual=study.querySelector('.arch-finish-visual');
  const status=study.querySelector('.arch-finish-status');
  const buttons=Array.from(study.querySelectorAll('[data-finish]'));
  buttons.forEach(button=>button.addEventListener('click',()=>{
    visual.dataset.palette=button.dataset.finish;
    status.textContent=labels[button.dataset.finish];
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  }));
});

const conciergeRoot=document.querySelector('[data-concierge]');
if(conciergeRoot){
 const launcher=conciergeRoot.querySelector('[data-concierge-launch]');
 let instance=null,loading=false;
 launcher.addEventListener('click',async e=>{
   e.preventDefault();
   if(instance){instance.toggle();return;}
   if(loading)return;
   loading=true;launcher.setAttribute('aria-busy','true');
   try{const {mountConcierge}=await import('./concierge.js');instance=mountConcierge(conciergeRoot);instance.open();}
   catch{location.assign(launcher.href);}
   finally{loading=false;launcher.removeAttribute('aria-busy');}
 });
}
