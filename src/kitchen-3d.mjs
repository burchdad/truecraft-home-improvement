import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const host=document.querySelector('[data-kitchen-view]');
const study=document.querySelector('[data-finish-study]');
if(host&&study){
  const visual=study.querySelector('.arch-finish-visual');
  const loading=host.querySelector('[data-kitchen-loading]');
  const fallback=host.querySelector('.arch-kitchen-fallback');
  let initialized=false;
  const start=()=>{if(initialized)return;initialized=true;try{mount()}catch(error){console.warn('3D kitchen unavailable:',error);loading.hidden=true;fallback.hidden=false;}};
  if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();start();}},{rootMargin:'200px'});observer.observe(host);}else start();
  function mount(){
    const scene=new THREE.Scene();scene.background=new THREE.Color('#e7e0d5');
    const camera=new THREE.PerspectiveCamera(35,1,.1,60);camera.position.set(9.2,7.0,10.8);
    const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.75));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.28;renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.domElement.setAttribute('aria-label','Interactive 3D kitchen. Drag to rotate, scroll to zoom.');renderer.domElement.setAttribute('role','img');
    host.append(renderer.domElement);fallback.hidden=true;loading.hidden=true;host.classList.add('kitchen-mounted');
    const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,1.1,-.15);controls.enablePan=false;controls.enableDamping=false;controls.minDistance=7;controls.maxDistance=17;controls.minPolarAngle=.36;controls.maxPolarAngle=1.26;controls.minAzimuthAngle=-.22;controls.maxAzimuthAngle=1.25;controls.update();controls.saveState();
    scene.add(new THREE.HemisphereLight(0xfff6e6,0x887b6c,2.0));
    const light=new THREE.DirectionalLight(0xfff0d6,3.5);light.position.set(2.2,8,6);light.castShadow=true;light.shadow.mapSize.set(1024,1024);light.shadow.camera.left=-7;light.shadow.camera.right=7;light.shadow.camera.top=7;light.shadow.camera.bottom=-7;light.shadow.normalBias=.04;scene.add(light);
    const fill=new THREE.DirectionalLight(0xc6d8f1,1.7);fill.position.set(-6,4,-1);scene.add(fill);
    const mat=(color,roughness=.65,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
    function grain(){const c=document.createElement('canvas');c.width=256;c.height=512;const ctx=c.getContext('2d');ctx.fillStyle='#e3d7c2';ctx.fillRect(0,0,256,512);let seed=19;const rand=()=>((seed=(seed*16807)%2147483647)/2147483647);for(let i=0;i<160;i++){let x=rand()*256;ctx.strokeStyle='rgba(80,53,30,'+(rand()*.14)+')';ctx.lineWidth=.4+rand()*1.4;ctx.beginPath();ctx.moveTo(x,0);ctx.bezierCurveTo(x+5*(rand()-.5),140,x+8*(rand()-.5),330,x,512);ctx.stroke();}const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.wrapS=tex.wrapT=THREE.RepeatWrapping;return tex;}
    function stoneTexture(){const c=document.createElement('canvas');c.width=c.height=512;const ctx=c.getContext('2d');ctx.fillStyle='#f5f2e9';ctx.fillRect(0,0,512,512);for(let i=0;i<14;i++){const y=(i*83)%512;ctx.lineWidth=.6+(i%3)*.6;ctx.strokeStyle=i%3===0?'#c1b7a7':'#ded8ce';ctx.beginPath();ctx.moveTo(-40,y);ctx.bezierCurveTo(130,y-65,250,y+97,550,y-40);ctx.stroke();}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
    const wood=grain(),stone=stoneTexture();
    const cabinet=mat('#b98e60',.62);cabinet.map=wood;
    const trim=mat('#a7794c',.65);trim.map=wood;
    const upper=mat('#f0ece1',.72),counter=mat('#f4e9d7',.28);counter.map=stone;
    const brass=mat('#ad8a4f',.3,.72),steel=mat('#a5a6a3',.28,.7),black=mat('#202326',.3,.3),glass=mat('#263039',.16,.4),wall=mat('#ded6c9'),tile=mat('#ebe6dc',.5),grout=mat('#bfb5a7'),floor=mat('#9e8266',.8),floorAlt=mat('#a78b6f',.8),rug=mat('#c6b6a0',.85),white=mat('#f1eee8');
    function box(w,h,d,x,y,z,m,cast=true){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);mesh.position.set(x,y,z);mesh.castShadow=cast;mesh.receiveShadow=true;scene.add(mesh);return mesh;}
    function cylinder(radius,height,x,y,z,m,rot=0){const q=new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,height,18),m);q.position.set(x,y,z);q.rotation.z=rot;q.castShadow=true;q.receiveShadow=true;scene.add(q);return q;}
    box(7.25,.19,5.55,0,-.14,0,mat('#a69c90'),false);
    for(let ix=0;ix<15;ix++){const x=-3.5+ix*.5;for(let iz=0;iz<4;iz++){const z=-2.1+iz*1.38;box(.493,.025,1.373,x,.006,z,(ix+iz)%3===0?floorAlt:floor,false)}}
    box(7.25,3.2,.17,0,1.6,-2.75,wall,false);box(.17,3.2,5.43,-3.55,1.6,-.17,wall,false);
    box(7.15,.095,.09,0,.055,-2.61,white,false);box(.09,.095,5.3,-3.43,.055,-.1,white,false);
    // Backsplash with individually modeled tile joints.
    box(6.72,.70,.04,0,1.18,-2.59,grout,false);
    for(let i=0;i<25;i++)for(let j=0;j<3;j++)box(.258,.222,.035,-3.25+i*.267+(j%2?.08:0),.95+j*.23,-2.565,tile,false);
    function cabinetFront(x,y,z,w,h,material= cabinet,left=false){
      const face=box(w,h,.045,x,y,z,material);
      if(left)face.rotation.y=Math.PI/2;
      if(!left){box(w-.09,h-.10,.027,x,y,z+.035,trim);box(w-.15,h-.17,.016,x,y,z+.055,material);box(.15,.018,.035,x+w*.23,y+h*.22,z+.07,brass);}
      else{box(.027,h-.10,w-.09,x+.035,y,z,trim);box(.016,h-.17,w-.15,x+.057,y,z,material);box(.035,.018,.15,x+.07,y+h*.22,z-w*.23,brass);}
    }
    function base(x,z,w,d,left=false){
      box(w,.79,d,x,.465,z,cabinet);box(w-.03,.10,d-.10,x,.08,z,black);
      if(left){cabinetFront(x+w/2+.03,.50,z,d-.035,.65,cabinet,true);}
      else{cabinetFront(x,.50,z+d/2+.03,w-.035,.65);}
      box(w+.045,.075,d+.055,x,.91,z,counter);
    }
    const backZ=-2.21;
    for(const x of [-2.87,-2.04,-1.21,.92,1.75,2.58,3.17])base(x,backZ,x===3.17?.38:.80,.72);
    // Stainless range, black cooktop, oven glass and brass hood.
    box(1.21,.86,.73,-.13,.47,backZ,steel);box(1.21,.055,.75,-.13,.925,backZ,black);
    box(.99,.47,.032,-.13,.48,-1.825,glass);box(.92,.05,.055,-.13,.77,-1.80,steel);
    for(let i=0;i<5;i++)cylinder(.035,.043,-.57+i*.22,.84,-1.803,black,Math.PI/2);
    for(const x of [-.43,.15])for(const z of [-2.42,-2.02])cylinder(.115,.015,x,.96,z,steel);
    box(1.33,.22,.66,-.13,2.02,-2.20,brass);box(.57,.78,.37,-.13,2.51,-2.36,brass);
    for(const x of [-2.82,-2.02,-1.22,.98,1.79,2.62,3.17]){let w=x===3.17?.38:.76;box(w,.81,.40,x,2.02,-2.39,upper);box(w-.045,.75,.034,x,2.02,-2.168,upper);box(.125,.016,.03,x+.11,1.78,-2.134,brass);}
    // Left-side cabinets and tall appliance tower.
    for(const z of [-1.29,-.43,.43])base(-3.04,z,.76,.82,true);
    box(.69,2.2,.88,-3.04,1.12,1.36,steel);box(.035,1.65,.82,-2.675,1.30,1.36,steel);box(.045,.055,.76,-2.655,.49,1.36,black);box(.045,.83,.024,-2.64,1.43,1.05,brass);
    // Left window with glazing, trim and sill.
    box(.035,1.10,1.6,-3.448,1.92,-.22,mat('#8faeb7',.15,.1),false);
    for(const y of [1.37,2.47,1.92])box(.09,.055,1.68,-3.405,y,-.22,white,false);
    for(const z of [-1.05,-.22,.61])box(.09,1.13,.055,-3.405,1.92,z,white,false);
    // Island with detailed drawer fronts, waterfall effect, integrated sink.
    box(3.2,.78,1.17,.33,.46,.47,cabinet);box(3.13,.11,1.05,.33,.09,.47,black);
    for(const x of [-.77,.03,.83,1.55]){cabinetFront(x,.40,1.075,.75,.42);cabinetFront(x,.715,1.075,.75,.18);}
    box(3.43,.095,1.40,.33,.90,.47,counter);box(.08,.83,1.40,2.005,.46,.47,counter);
    box(.70,.025,.47,.67,.96,.29,steel);box(.61,.026,.38,.67,.982,.29,black);box(.49,.014,.27,.67,.99,.29,steel);
    cylinder(.027,.31,.67,1.11,-.025,brass);const faucet=new THREE.Mesh(new THREE.TorusGeometry(.13,.022,10,28,Math.PI),brass);faucet.position.set(.67,1.25,.105);faucet.rotation.y=Math.PI/2;scene.add(faucet);
    // Stools with upholstered seats and brass footrests.
    for(const x of [-.72,.37,1.46]){box(.52,.10,.48,x,.66,1.88,mat('#b6a18c'));for(const dx of [-.19,.19])for(const dz of [-.17,.17])cylinder(.035,.58,x+dx,.33,1.88+dz,black);box(.46,.035,.035,x,.28,2.04,brass);box(.47,.22,.075,x,.82,2.07,mat('#a89179'));}
    // Two pendant fixtures, ceiling removed to make the 3D view clearer.
    for(const x of [-.48,1.1]){cylinder(.018,1.06,x,2.68,.45,brass);const shade=new THREE.Mesh(new THREE.ConeGeometry(.25,.32,32,1,true),brass);shade.position.set(x,2.16,.45);scene.add(shade);const bulb=new THREE.PointLight(0xffd8ae,4,2.6,2);bulb.position.set(x,1.98,.45);scene.add(bulb);}
    box(2.85,.015,.75,.25,.045,2.32,rug,false);
    const palettes={oak:{cabinet:'#b98e60',trim:'#a7794c',counter:'#f4e9d7'},walnut:{cabinet:'#704c37',trim:'#593b2d',counter:'#dedbd5'},sage:{cabinet:'#778579',trim:'#59675b',counter:'#f2ece1'}};
    function palette(){const p=palettes[visual.dataset.palette]||palettes.oak;cabinet.color.set(p.cabinet);trim.color.set(p.trim);counter.color.set(p.counter);render();}
    function render(){renderer.render(scene,camera);}
    function resize(){const w=host.clientWidth,h=host.clientHeight;if(w<1||h<1)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);render();}
    controls.addEventListener('change',render);
    if('ResizeObserver' in window)new ResizeObserver(resize).observe(host);else window.addEventListener('resize',resize);
    new MutationObserver(palette).observe(visual,{attributes:true,attributeFilter:['data-palette']});
    study.querySelectorAll('[data-kitchen-rotate]').forEach(button=>{button.hidden=false;button.addEventListener('click',()=>{const offset=camera.position.clone().sub(controls.target);const spherical=new THREE.Spherical().setFromVector3(offset);spherical.theta=THREE.MathUtils.clamp(spherical.theta+Number(button.dataset.kitchenRotate)*.23,controls.minAzimuthAngle,controls.maxAzimuthAngle);camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(spherical));controls.update();render();});});
    const reset=study.querySelector('[data-kitchen-reset]');reset.hidden=false;reset.addEventListener('click',()=>{controls.reset();render();});
    renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();renderer.domElement.hidden=true;fallback.hidden=false;});
    resize();palette();
  }
}
