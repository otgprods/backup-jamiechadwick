/* Sign-off logo in 3D (10 Dec 2026, Marcus): the Slash in powder blue, built from the same outline as the 2D mark.
   3D only: where WebGL works the flat mark is never drawn; it only shows if WebGL is off or the 3D fails.
   three.js loads after the page has finished loading (or as the contact section gets near), renders only on screen.
   Reveal: the two halves slide together along the cut while the name settles (pp-sign-v1.js), then a slow sway
   with a glint along the cut. Drag turns it (with a flick it keeps spinning and slows), it tilts toward the cursor,
   and after a few seconds left alone it eases back into the sway. Phones: sideways swipes turn it, up/down scrolls.
   Reduced motion: no reveal or sway, a still three-quarter view that can still be dragged.
   v3 (13 Dec QA): setup is split into small steps with breaks between them and the shaders compile in the
   background, so building the 3D never freezes scrolling (v2 did it in one ~0.3s block). */
(()=>{const root=document.getElementById('pp-sign');if(!root)return;
 const wrap=root.querySelector('.pp-3w'),svg=wrap&&wrap.querySelector('.pp-sym');if(!wrap||!svg)return;
 const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const ok=(()=>{try{const c=document.createElement('canvas'),g=window.WebGL2RenderingContext&&c.getContext('webgl2');if(!g)return false;const x=g.getExtension('WEBGL_lose_context');x&&x.loseContext();return true}catch(e){return false}})();
 if(!ok||!('IntersectionObserver' in window))return;
 root.classList.add('pp-3x');                       // flat mark stays hidden from here on
 const fail=()=>{root.querySelector('.pp-3d')?.remove();root.classList.remove('pp-3x','pp-3on','pp-3in')};
 let started=false;
 const begin=()=>{if(started)return;started=true;near.disconnect();build().catch(fail)};
 const near=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))begin()},{rootMargin:'2400px 0px 2400px 0px'});
 near.observe(root);
 // v4 (19 Dec, speed): no idle start after load any more. Building three.js during page load cost phones
 // ~0.4-0.6s of blocked main thread (Lighthouse phone 87 -> ~80). It now builds only as the contact section
 // comes within about three screens, which is still well before it can be seen.

 async function build(){
  let ready=false;
  const pause=()=>new Promise(r=>('requestIdleCallback' in window)?requestIdleCallback(()=>r(),{timeout:300}):setTimeout(r,30));
  const THREE=await import('/assets/js/three/three.module.min.js');
  const {RoomEnvironment}=await import('/assets/js/three/RoomEnvironment.js');
  await pause();
  const M={"W":239.2,"H":176.01,"R":[{"o":[[166.34,0.07],[163.45,0.28],[160.54,0.63],[157.61,1.11],[155.07,1.65],[75.44,168.63],[77.2,167.75],[79.98,166.23],[82.72,164.59],[85.4,162.84],[88.02,160.98],[89.3,159.99],[90.11,160.98],[91.81,162.84],[92.7,163.73],[94.56,165.42],[95.53,166.23],[97.56,167.75],[99.69,169.15],[100.79,169.81],[101.91,170.43],[104.22,171.59],[105.41,172.11],[107.86,173.07],[110.37,173.9],[112.96,174.59],[114.28,174.89],[116.97,175.37],[119.7,175.72],[121.09,175.84],[122.49,175.93],[125.21,176.0],[195.32,176.0],[204.3,140.0],[134.41,140.0],[133.22,139.97],[132.17,139.89],[131.13,139.76],[130.11,139.58],[129.12,139.34],[128.15,139.05],[127.21,138.71],[126.3,138.32],[125.42,137.89],[124.57,137.4],[123.77,136.87],[123.0,136.29],[121.92,135.34],[121.26,134.66],[120.64,133.93],[120.07,133.17],[119.54,132.37],[119.06,131.53],[118.44,130.22],[117.94,128.84],[117.55,127.41],[117.28,125.92],[117.14,124.39],[117.12,122.82],[117.22,121.23],[117.44,119.62],[117.81,117.89],[132.71,58.11],[133.21,56.38],[133.79,54.77],[134.48,53.18],[135.0,52.13],[135.57,51.1],[136.52,49.58],[137.2,48.59],[137.93,47.63],[138.69,46.69],[139.5,45.78],[140.77,44.47],[142.12,43.23],[143.06,42.44],[144.03,41.7],[145.53,40.66],[146.56,40.01],[147.61,39.41],[149.21,38.6],[150.29,38.11],[151.39,37.68],[153.05,37.11],[154.72,36.66],[156.38,36.33],[157.49,36.17],[159.14,36.03],[160.34,36.0],[230.23,36.0],[239.2,0.0],[169.09,0.0]],"h":[]},{"o":[[141.89,6.06],[138.73,7.53],[135.93,9.0],[133.17,10.58],[130.46,12.27],[127.81,14.08],[125.22,15.99],[123.95,16.99],[121.48,19.05],[119.08,21.2],[116.77,23.45],[114.55,25.78],[112.43,28.18],[110.41,30.66],[108.49,33.2],[106.69,35.8],[105.0,38.46],[103.43,41.16],[102.7,42.53],[101.32,45.29],[100.07,48.08],[99.49,49.49],[98.44,52.31],[97.52,55.15],[97.11,56.58],[81.84,117.78],[81.48,119.08],[81.13,120.16],[80.73,121.23],[80.28,122.29],[79.78,123.34],[79.24,124.38],[78.64,125.41],[78.0,126.42],[77.32,127.4],[76.59,128.37],[75.83,129.31],[75.02,130.22],[74.18,131.1],[73.3,131.95],[72.4,132.77],[71.46,133.55],[70.49,134.3],[69.5,135.0],[68.48,135.67],[67.44,136.29],[66.38,136.87],[65.31,137.4],[64.23,137.88],[63.13,138.32],[62.03,138.71],[60.92,139.05],[59.81,139.34],[58.69,139.57],[57.58,139.76],[56.48,139.89],[55.38,139.97],[54.3,139.99],[53.22,139.97],[52.17,139.89],[51.13,139.76],[50.11,139.57],[49.12,139.34],[48.15,139.05],[47.21,138.71],[46.3,138.32],[45.42,137.88],[44.58,137.4],[43.77,136.87],[43.0,136.29],[42.27,135.67],[41.59,135.0],[40.95,134.3],[40.35,133.55],[39.8,132.77],[39.3,131.95],[38.85,131.1],[38.45,130.22],[38.1,129.31],[37.8,128.37],[37.55,127.4],[37.36,126.42],[37.22,125.41],[37.14,124.38],[37.11,123.34],[37.14,122.29],[37.22,121.23],[37.35,120.16],[37.54,119.08],[37.84,117.78],[45.26,88.0],[9.26,88.0],[1.73,118.22],[1.14,120.85],[0.64,123.69],[0.28,126.51],[0.07,129.32],[0.0,132.09],[0.08,134.84],[0.29,137.54],[0.66,140.2],[1.16,142.8],[1.81,145.34],[2.59,147.82],[3.52,150.23],[4.58,152.55],[5.77,154.8],[7.09,156.95],[8.54,159.02],[10.11,160.98],[11.8,162.84],[13.61,164.59],[15.53,166.23],[17.56,167.75],[19.68,169.16],[21.91,170.44],[24.22,171.59],[26.62,172.61],[29.1,173.51],[31.66,174.27],[34.28,174.89],[36.96,175.38],[39.7,175.73],[42.49,175.94],[45.32,176.01],[48.18,175.94],[51.07,175.73],[53.99,175.38],[56.91,174.89],[59.85,174.27],[61.92,173.73]],"h":[]}]};
  const W=M.W,H=M.H,DEPTH=30;
  // where the outline sits inside the 2D mark's viewBox (-30 10 290 230): measured against the live SVG
  const VB={x:-30,y:10,w:290,h:230},OX=-4.3,OY=36;
  const cv=document.createElement('canvas');cv.className='pp-3d';cv.setAttribute('aria-hidden','true');
  const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'default'});
  R.setClearColor(0x000000,0);R.setPixelRatio(Math.min(devicePixelRatio||1,2));
  R.toneMapping=THREE.NeutralToneMapping;R.toneMappingExposure=.72;
  const S=new THREE.Scene();
  const cam=new THREE.PerspectiveCamera(18,1,10,6000);
  await pause();
  const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.03).texture;pm.dispose();
  await pause();

  const shape=r=>{const s=new THREE.Shape();r.o.forEach(([x,y],i)=>i?s.lineTo(x,-y):s.moveTo(x,-y));return s};
  const SN=new THREE.Vector2(260,124).normalize(),SNw=new THREE.Vector3(SN.x,-SN.y,0);
  const mat=new THREE.MeshPhysicalMaterial({color:new THREE.Color('#7fa3d1'),roughness:.34,metalness:0,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.63});
  const float=new THREE.Group(),pivot=new THREE.Group(),body=new THREE.Group();S.add(float);float.add(pivot);pivot.add(body);
  const BEV=2.2;
  const pieces=[];
  for(const r of M.R){await pause();const g=new THREE.ExtrudeGeometry(shape(r),{depth:DEPTH,bevelEnabled:true,bevelThickness:2.8,bevelSize:BEV,bevelSegments:6,curveSegments:8});
    g.translate(-W/2,H/2,-DEPTH/2);g.computeVertexNormals();
    let c=0;r.o.forEach(([x,y])=>c+=(x-W/2)*SN.x+(y-H/2)*SN.y);
    const m=new THREE.Mesh(g,mat);m.userData.side=Math.sign(c);body.add(m);pieces.push(m)}
  // the bevel adds BEV all round: scale back so the front-on outline matches the flat mark
  body.scale.setScalar(W/(W+2*BEV));

  S.add(new THREE.HemisphereLight(0xffffff,0x1b2330,.12));
  const key=new THREE.DirectionalLight(0xffffff,.85);key.position.set(-200,340,260);S.add(key);
  const rim=new THREE.DirectionalLight(0xcfe0ff,1.3);rim.position.set(260,120,-320);S.add(rim);
  const sweep=new THREE.SpotLight(0xffffff,0,1600,.34,1,0);S.add(sweep);S.add(sweep.target);
  const along=new THREE.Vector3(-SN.y,-SN.x,0).normalize();

  // camera: straight on, so the 3D sits exactly where the flat mark is laid out
  function fit(){const cw=cv.clientWidth,ch=cv.clientHeight,wh=wrap.clientHeight;if(!cw||!ch||!wh)return;
    R.setSize(cw,ch,false);cam.aspect=cw/ch;
    const s=wh/VB.h,front=DEPTH/2,t=Math.tan(cam.fov*Math.PI/360);
    const D=(ch/s)/(2*t)+front;
    cam.position.set(0,0,D);cam.lookAt(0,0,0);cam.updateProjectionMatrix();
    const k=(D-front)/D;
    float.position.set(((OX+W/2)-(VB.x+VB.w/2))*k,-((OY+H/2)-(VB.y+VB.h/2))*k,0);
    if(!raf&&ready)R.render(S,cam)}
  wrap.appendChild(cv);
  new ResizeObserver(()=>fit()).observe(wrap);

  // ---- control: drag to turn with inertia, tilt toward the cursor ----
  const FINE=matchMedia('(pointer:fine)').matches;
  let yaw=RM?-.32:0,pitch=RM?.06:0,vy=0,vp=0,drag=null,free=false,idleT=0,hover=[0,0],hs=[0,0];
  wrap.style.touchAction='pan-y';
  wrap.addEventListener('pointerdown',e=>{if(e.button>0)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.pointerType};
    try{wrap.setPointerCapture(e.pointerId)}catch(_){}root.classList.add('pp-drag','pp-used');free=true;idleT=0;vy=vp=0;run()});
  wrap.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;idleT=0;
    vy=dx*.0085;vp=drag.t==='mouse'?dy*.0055:0;yaw+=vy;pitch=Math.max(-.5,Math.min(.75,pitch+vp))});
  const up=e=>{if(!drag||(e&&drag.id!==e.pointerId))return;drag=null;root.classList.remove('pp-drag')};
  wrap.addEventListener('pointerup',up);wrap.addEventListener('pointercancel',up);wrap.addEventListener('lostpointercapture',()=>up());
  if(FINE&&!RM){const sec=root.closest('section')||document;
    sec.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const b=wrap.getBoundingClientRect();
      hover=[Math.max(-1,Math.min(1,(e.clientX-(b.left+b.width/2))/600)),Math.max(-1,Math.min(1,(e.clientY-(b.top+b.height/2))/400))]},{passive:true});
    sec.addEventListener('pointerleave',()=>{hover=[0,0]},{passive:true})}

  // ---- motion ----
  const ease=t=>1-Math.pow(1-t,4),smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
  let introAt=-1,swayAt=-1,clock=0,last=0,raf=0,onScreen=false;
  function step(dt){
    let k=1;if(introAt>=0)k=ease(Math.min(1,(clock-introAt)/2.1));
    const a=(RM||swayAt<0)?0:smooth((clock-swayAt)/3.2),tt=swayAt<0?0:clock-swayAt;
    const f=x=>1-Math.exp(-x*dt);                   // frame-rate independent easing
    if(!drag){
      idleT+=dt;
      if(free&&idleT>5&&!RM){free=false;yaw=Math.atan2(Math.sin(yaw),Math.cos(yaw))}
      if(free){vy*=Math.pow(.93,dt*60);vp*=Math.pow(.88,dt*60);yaw+=vy*dt*60;pitch=Math.max(-.5,Math.min(.75,pitch+vp*dt*60))}
      else if(!RM){const gy=a*(Math.sin(tt*.38)*.42-Math.sin(tt*.13)*.08),gp=a*(.05+Math.sin(tt*.29)*.045);
        yaw+=(gy-yaw)*f(1.6);pitch+=(gp-pitch)*f(1.6)}
    }
    hs[0]+=(hover[0]-hs[0])*f(3.5);hs[1]+=(hover[1]-hs[1])*f(3.5);
    const apart=(1-k)*64;
    pieces.forEach(m=>{const d=m.userData.side*apart;m.position.set(d*SNw.x,d*SNw.y,(1-k)*m.userData.side*-26)});
    pivot.rotation.set(pitch+hs[1]*.12+(1-k)*.22,yaw+hs[0]*.2-(1-k)*.85,0);
    pivot.position.y=a*Math.sin(tt*.8)*2.4;
    const cyc=a<=0?-1:(tt-1.2)%7.5;                 // glint along the cut every 7.5s
    if(cyc>0&&cyc<1.5){const u=cyc/1.5;sweep.position.set(0,0,520).addScaledVector(along,-260+520*u);sweep.target.position.set(0,0,0).addScaledVector(along,-130+260*u);sweep.intensity=Math.sin(u*Math.PI)*2}
    else sweep.intensity=0;
    return RM&&!drag&&Math.abs(vy)<1e-4}            // reduced motion: nothing left to animate
  function tick(ts){raf=0;if(!onScreen||document.hidden)return;
    const dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;clock+=dt;
    const rest=step(dt);R.render(S,cam);if(!rest)raf=requestAnimationFrame(tick)}
  function run(){if(!raf&&ready&&onScreen&&!document.hidden){last=0;raf=requestAnimationFrame(tick)}}
  document.addEventListener('visibilitychange',run);
  new IntersectionObserver(es=>{onScreen=es.some(e=>e.isIntersecting);run()},{rootMargin:'120px 0px'}).observe(wrap);
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(raf);raf=0;onScreen=false;fail()});

  fit();await pause();
  if(R.compileAsync)await R.compileAsync(S,cam);else R.compile(S,cam);
  await pause();R.render(S,cam);                  // first draw now, while idle, not when it scrolls into view
  await pause();ready=true;
  if(RM){step(0);R.render(S,cam);root.classList.add('pp-3on','pp-3in');return}
  // show and play the reveal once the 3D is ready and the sign-off has come into view
  const go=()=>{introAt=clock;swayAt=clock+1.1;root.classList.add('pp-3on','pp-3in');run()};
  if(root.classList.contains('pp-in')||!root.classList.contains('pp-a'))go();
  else{root.classList.add('pp-3on');const mo=new MutationObserver(()=>{if(root.classList.contains('pp-in')){mo.disconnect();go()}});mo.observe(root,{attributes:true,attributeFilter:['class']})}
 }
})();
