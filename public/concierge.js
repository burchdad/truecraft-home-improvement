const projects=[
 {id:'kitchen',group:'kitchens-bathrooms',label:'Kitchen remodeling',href:'/services/kitchen-updates/'},
 {id:'bathroom',group:'kitchens-bathrooms',label:'Bathroom remodeling',href:'/services/bathroom-updates/'},
 {id:'interior',group:'interiors',label:'Interior improvements',href:'/services/drywall-interior-improvements/'},
 {id:'outdoor',group:'exteriors',label:'Porches & decks',href:'/services/porches-decks/'},
 {id:'fencing',group:'exteriors',label:'Fencing & wood staining',href:'/services/fencing-wood-staining/'},
 {id:'other',group:'other',label:'Something else',href:'/services/'}
];
const timings=[['soon','Within 30 days'],['months','1–3 months'],['later','3+ months'],['exploring','Still exploring']];
const budgets=[['under5','Under $5,000'],['5to15','$5,000–$15,000'],['15to30','$15,000–$30,000'],['30plus','$30,000+'],['unsure','Not sure / prefer not to say']];
export function mountConcierge(root){
 const panel=root.querySelector('#tc-concierge-panel'),launch=root.querySelector('[data-concierge-launch]'),close=root.querySelector('[data-concierge-close]'),messages=root.querySelector('[data-concierge-messages]'),options=root.querySelector('[data-concierge-options]'),body=root.querySelector('[data-concierge-body]'),input=root.querySelector('[data-concierge-input]'),send=root.querySelector('[data-concierge-send]');
 let selection={};
 const scroll=()=>requestAnimationFrame(()=>{body.scrollTop=body.scrollHeight;});
 function say(text,customer=false){const el=document.createElement('p');el.className=customer?'tc-message tc-message-user':'tc-message';el.textContent=text;messages.append(el);scroll();}
 function choices(list){options.replaceChildren();for(const item of list){const el=document.createElement(item.href?'a':'button');if(item.href){el.href=item.href;if(item.prepare)el.addEventListener("click",item.prepare);}else{el.type='button';el.addEventListener('click',()=>{say(item.label,true);item.action();});}el.textContent=item.label;options.append(el);}scroll();}
 function menu(){choices([{label:'Plan my project',action:chooseProject},{label:'Services & project ideas',action:services},{label:'Do you serve my area?',action:coverage},{label:'Pricing & estimates',action:pricing},{label:'Talk to Bo',href:root.dataset.tel}]);}
 function reset(){selection={};messages.replaceChildren();input.value='';say('Welcome to TrueCraft. What can we help you create?');menu();}
 function back(){return {label:'Back to menu',action:menu};}
 function chooseProject(){selection={};say('Which space would you like to improve?');choices(projects.map(p=>({label:p.label,action:()=>{selection.project=p;chooseTiming();}})).concat(back()));}
 function chooseTiming(){say('When would you ideally like to get started?');choices(timings.map(([id,label])=>({label,action:()=>{selection.timing=id;chooseBudget();}})).concat({label:'Back',action:chooseProject}));}
 function chooseBudget(){say('Do you have an approximate project budget in mind? This is optional and is not an estimate.');choices(budgets.map(([id,label])=>({label,action:()=>{selection.budget=id;finish();}})).concat({label:'Back',action:chooseTiming}));}
 function finish(){if(!selection.project){chooseProject();return;}const p=selection.project;const plan={project:p.group,scope:p.id,timing:selection.timing||'exploring',budget:selection.budget||'unsure'};say('Great — let’s bring that vision to life. Bo can review the scope and discuss pricing and availability. No booking has been made.');choices([{label:'Continue to consultation',href:'/request-estimate/?project='+encodeURIComponent(p.group),prepare:()=>{try{sessionStorage.setItem('truecraft-concierge-plan',JSON.stringify(plan));}catch{}}},{label:'Explore '+p.label.toLowerCase(),href:p.href},{label:'Call Bo',href:root.dataset.tel},{label:'Start a new project',action:chooseProject}]);}
 function services(){say('TrueCraft works on kitchens, bathrooms, interior improvements, porches, decks, fencing and wood staining.');choices(projects.map(p=>({label:p.label,href:p.href})).concat([{label:'Plan my project',action:chooseProject},back()]));}
 function coverage(){say('TrueCraft is based in Tyler and serves '+root.dataset.coverage+'. Bo can confirm availability for your address or ZIP.');choices([{label:'View service areas',href:'/areas/'},{label:'Plan my project',action:chooseProject},back()]);}
 function pricing(){say('Every project is different. Bo discusses scope, materials and an estimate with you directly; this assistant cannot quote or guarantee a price.');choices([{label:'Plan my project',action:chooseProject},{label:'Call Bo',href:root.dataset.tel},back()]);}
 function faq(){const raw=input.value.trim();if(!raw)return;input.value='';say(raw,true);const q=raw.toLowerCase();
   if(/price|cost|budget|quote|estimate|afford/.test(q)){pricing();return;}
   if(/where|area|serve|tyler|flint|lindale|chandler|bullard|troup|kilgore|jacksonville|mineola|athens|zip|location/.test(q)){coverage();return;}
   if(/schedule|when|timeline|long|soon|availab/.test(q)){say('Bo confirms scheduling and estimated duration after discussing the specific project.');choices([{label:'Plan my project',action:chooseProject},{label:'Call Bo',href:root.dataset.tel},back()]);return;}
   if(/review|testimonial|reference/.test(q)){say('You can see homeowner reviews on the homepage or read the original reviews on Google.');choices([{label:'Read homeowner reviews',href:'/#truecraft-reviews'},back()]);return;}
   if(/video|reel|photo|gallery|portfolio|work|before|after/.test(q)){say('Explore authentic TrueCraft project photos and videos.');choices([{label:'Project portfolio',href:'/our-work/'},{label:'Project videos',href:'/project-videos/'},back()]);return;}
   if(/kitchen|bath|shower|porch|deck|fenc|drywall|remodel|service|interior/.test(q)){services();return;}
   if(/call|phone|contact|email|human|bo\b/.test(q)){say('You can reach Bo directly at '+root.dataset.phone+'.');choices([{label:'Call Bo',href:root.dataset.tel},{label:'Continue to consultation',href:'/request-estimate/'},back()]);return;}
   say('I can guide you through TrueCraft’s services, project planning and service areas. Bo can answer other questions directly.');menu();}
 function open(){panel.hidden=false;launch.setAttribute('aria-expanded','true');if(!messages.children.length)reset();close.focus({preventScroll:true});}
 function shut(){panel.hidden=true;launch.setAttribute('aria-expanded','false');launch.focus({preventScroll:true});}
 close.addEventListener('click',shut);root.querySelector('[data-concierge-reset]').addEventListener('click',reset);
 send.addEventListener('click',faq);input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();faq();}});
 panel.addEventListener('keydown',e=>{if(e.key==='Escape')shut();});
 return {open,shut,toggle(){panel.hidden?open():shut();}};
}
