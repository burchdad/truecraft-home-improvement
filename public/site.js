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
  const slides = [...reviewCarousel.querySelectorAll('.ed-review-slide')];
  const controls = reviewCarousel.querySelector('.ed-review-controls');
  const play = reviewCarousel.querySelector('[data-review-play]');
  const status = reviewCarousel.querySelector('[data-review-status]');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0, timer, running = !reducedMotion.matches;
  function displayReview(index, announce = false) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    if (announce) status.textContent = `Review ${current + 1} of ${slides.length}`;
  }
  function stop() { clearInterval(timer); }
  function restart() { stop(); if (running && !reviewCarousel.matches(':hover, :focus-within')) timer = setInterval(() => displayReview(current+1), 8000); }
  function toggleLabel() { play.textContent = running ? 'Pause' : 'Play'; play.setAttribute('aria-label', running ? 'Pause reviews' : 'Play reviews'); }
  if (slides.length > 1) {
    controls.hidden = false; displayReview(0); toggleLabel(); restart();
    controls.querySelectorAll('[data-review-move]').forEach(button=>button.addEventListener('click',()=>displayReview(current+Number(button.dataset.reviewMove),true)));
    play.addEventListener('click',()=>{running=!running;toggleLabel();restart();});
    ['mouseenter','focusin'].forEach(e=>reviewCarousel.addEventListener(e,stop));
    ['mouseleave','focusout'].forEach(e=>reviewCarousel.addEventListener(e,()=>queueMicrotask(restart)));
    reducedMotion.addEventListener('change',e=>{if(e.matches){running=false;toggleLabel();stop();}});
  }
}

const projectCarousel = document.querySelector('.arch-showcase');
if (projectCarousel) {
  const track = projectCarousel.querySelector('.arch-photo-strip');
  const slides = Array.from(track.children);
  const controls = projectCarousel.querySelector('.arch-carousel-controls');
  const play = controls.querySelector('[data-project-play]');
  const count = controls.querySelector('[data-project-count]');
  const status = projectCarousel.querySelector('[data-project-status]');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let running = !reduceMotion.matches, timer, visible = false, touching = false;
  const max = () => Math.max(0, track.scrollWidth - track.clientWidth);
  const step = () => slides[1] ? slides[1].getBoundingClientRect().left - slides[0].getBoundingClientRect().left : slides[0].getBoundingClientRect().width;
  const index = () => Math.min(slides.length - 1, Math.round(track.scrollLeft / Math.max(1, step())));
  const format = n => String(n).padStart(2, '0');
  function sync() { count.textContent = format(index()+1) + ' / ' + format(slides.length); }
  function move(direction, announce = false) {
    const x = track.scrollLeft, limit = max();
    const destination = direction > 0 && x >= limit - 3 ? 0 : direction < 0 && x <= 3 ? limit : Math.min(limit, Math.max(0, x + direction * step()));
    track.scrollTo({left:destination, behavior: reduceMotion.matches ? 'instant' : 'smooth'});
    if (announce) status.textContent = 'Showing projects from ' + format(Math.min(slides.length, Math.round(destination / Math.max(1, step())) + 1)) + ' of ' + slides.length;
  }
  function stop() { clearInterval(timer); }
  function restart() { stop(); if (running && visible && !document.hidden && !touching && !track.matches(':focus-within')) timer = setInterval(() => move(1), 2600); }
  function label() {play.textContent=running?'Pause':'Play';play.setAttribute('aria-label',running?'Pause project slideshow':'Play project slideshow');}
  controls.hidden=false; label(); sync();
  controls.querySelectorAll('[data-project-move]').forEach(b=>b.addEventListener('click',()=>move(Number(b.dataset.projectMove),true)));
  play.addEventListener('click',()=>{running=!running;label();restart();});
  track.addEventListener('scroll',sync,{passive:true});
  track.addEventListener('keydown',e=>{if(e.target===track && ['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1,true);}});
  track.addEventListener('focusin',stop);
  track.addEventListener('focusout',()=>queueMicrotask(restart));
  track.addEventListener('touchstart',()=>{touching=true;stop();},{passive:true});
  ['touchend','touchcancel'].forEach(e=>track.addEventListener(e,()=>{touching=false;restart();},{passive:true}));
  track.addEventListener('wheel',restart,{passive:true});
  document.addEventListener('visibilitychange',restart);
  reduceMotion.addEventListener('change',e=>{if(e.matches){running=false;label();stop();}});
  if ('IntersectionObserver' in window) new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;restart();},{threshold:0.25}).observe(track);
  else {visible=true;restart();}
}

document.querySelectorAll('[data-arch-compare]').forEach(section=>{
  const range=section.querySelector('input[type="range"]');
  const stage=section.querySelector('.arch-compare-stage');
  const control=section.querySelector('.arch-compare-control');
  const sync=()=>{stage.style.setProperty('--reveal',range.value+'%');range.setAttribute('aria-valuetext',range.value+' percent before, '+(100-Number(range.value))+' percent after');};
  range.addEventListener('input',sync);
  section.classList.add('ready');control.hidden=false;sync();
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

const reels=document.querySelector('.arch-reels');
if(reels){
  const viewer=reels.querySelector('.arch-reel-viewer');
  const frame=reels.querySelector('[data-reel-frame]');
  const title=reels.querySelector('[data-reel-title]');
  const link=reels.querySelector('[data-reel-link]');
  let activeButton;
  reels.querySelectorAll('[data-reel-id]').forEach((button,i)=>{
    button.hidden=false;
    button.addEventListener('click',()=>{
      const url='https://www.facebook.com/reel/'+button.dataset.reelId;
      const embed=new URL('https://www.facebook.com/plugins/video.php');
      embed.searchParams.set('href',url);embed.searchParams.set('show_text','false');embed.searchParams.set('width','360');
      const iframe=document.createElement('iframe');iframe.src=embed.href;iframe.title='TrueCraft project reel '+(i+1);iframe.allow='autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share';iframe.allowFullscreen=true;
      frame.replaceChildren(iframe);title.textContent='Project reel '+(i+1);link.href=url;viewer.hidden=false;activeButton=button;
      viewer.scrollIntoView({block:'nearest'});reels.querySelector('[data-reel-close]').focus();
    });
  });
  reels.querySelector('[data-reel-close]').addEventListener('click',()=>{frame.replaceChildren();viewer.hidden=true;activeButton?.focus();});
}
