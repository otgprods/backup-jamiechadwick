/* V5 "racing line" (Films section).
   Jamie's career cards drive Portimão's real final corner (the long right-hander onto the main straight),
   seen from trackside on the outside of the bend, following a true racing line: outside on the way in,
   the apex in front of you, out wide up the straight. The corner is traced from the circuit map. Only the
   racing line is drawn. One scroll value drives everything. Reduced motion: arrows to step through. */
(()=>{
const fan=document.getElementById('fan'); if(!fan) return;
const stage=fan.querySelector('.fan-stick'), view=fan.querySelector('.fan-3d'), world=fan.querySelector('.fan-world');
const cards=[...world.children], N=cards.length;
const capBox=fan.querySelector('.fan-cap'), cap1=fan.querySelector('.fan-c1'), cap2=fan.querySelector('.fan-c2');
const foot=fan.querySelector('.fan-foot'), bar=fan.querySelector('.fan-bar i'), num=fan.querySelector('.fan-num');
const full=fan.querySelector('.fan-full'), fullV=full.querySelector('video');
const fullBox=full.firstElementChild; let cardR=14;
const bg=fan.querySelector('.fan-bg'), bgV=bg.querySelector('video');
const line=fan.querySelector('.fan-line .ln'), glow=fan.querySelector('.fan-line .gl'), lineSvg=fan.querySelector('.fan-line');
const prevB=fan.querySelector('.fan-prev'), nextB=fan.querySelector('.fan-next');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a,b)=>v<a?a:v>b?b:v, mix=(a,b,t)=>a+(b-a)*t, ss=t=>t*t*(3-2*t);
const eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const DEG=Math.PI/180;
let C0=-2.6;                 // the track is already busy when you arrive: card 1 is already on the corner (set from the spacing in layout)
const PH={c1:.80, d0:.84};   // card sweep ends at c1, hero opens from d0
/* Portimão final corner centreline, metres, every 2 m from 330 m before the apex (east, entry) to 330 m after
   (west, up the main straight). x = east, z = north (negative = away from the camera). Traced from the circuit
   outline (bacinger/f1-circuits, OpenStreetMap based) with a smooth spline. */
const CORNER=[[-189.0,-231.7],[-188.4,-229.8],[-187.9,-227.9],[-187.3,-226.0],[-186.8,-224.1],[-186.2,-222.1],[-185.7,-220.2],[-185.1,-218.3],[-184.5,-216.4],[-184.0,-214.5],[-183.4,-212.5],[-182.9,-210.6],[-182.3,-208.7],[-181.7,-206.8],[-181.2,-204.9],[-180.6,-202.9],[-180.1,-201.0],[-179.5,-199.1],[-179.0,-197.2],[-178.4,-195.3],[-177.8,-193.3],[-177.3,-191.4],[-176.7,-189.5],[-176.2,-187.6],[-175.6,-185.7],[-175.0,-183.7],[-174.5,-181.8],[-173.9,-179.9],[-173.4,-178.0],[-172.8,-176.0],[-172.3,-174.1],[-171.7,-172.2],[-171.1,-170.3],[-170.6,-168.4],[-170.0,-166.4],[-169.5,-164.5],[-168.9,-162.6],[-168.3,-160.7],[-167.8,-158.8],[-167.2,-156.8],[-166.7,-154.9],[-166.1,-153.0],[-165.6,-151.1],[-165.0,-149.2],[-164.4,-147.2],[-163.9,-145.3],[-163.3,-143.4],[-162.8,-141.5],[-162.2,-139.6],[-161.7,-137.6],[-161.1,-135.7],[-160.5,-133.8],[-160.0,-131.9],[-159.4,-130.0],[-158.9,-128.0],[-158.3,-126.1],[-157.7,-124.2],[-157.2,-122.3],[-156.6,-120.4],[-156.1,-118.4],[-155.5,-116.5],[-155.0,-114.6],[-154.5,-112.6],[-154.0,-110.7],[-153.5,-108.8],[-153.1,-106.8],[-152.6,-104.9],[-152.1,-102.9],[-151.6,-101.0],[-151.1,-99.1],[-150.5,-97.1],[-150.0,-95.2],[-149.3,-93.3],[-148.7,-91.4],[-147.9,-89.6],[-147.1,-87.8],[-146.2,-86.0],[-145.3,-84.2],[-144.3,-82.5],[-143.2,-80.8],[-142.1,-79.1],[-141.0,-77.5],[-139.8,-75.8],[-138.6,-74.2],[-137.4,-72.6],[-136.2,-71.1],[-134.9,-69.5],[-133.7,-67.9],[-132.5,-66.3],[-131.2,-64.8],[-130.0,-63.2],[-128.8,-61.6],[-127.5,-60.1],[-126.2,-58.5],[-124.9,-57.0],[-123.6,-55.5],[-122.2,-54.0],[-120.9,-52.6],[-119.5,-51.1],[-118.1,-49.7],[-116.8,-48.2],[-115.4,-46.8],[-114.0,-45.3],[-112.6,-43.9],[-111.2,-42.4],[-109.8,-41.0],[-108.4,-39.6],[-107.0,-38.2],[-105.6,-36.8],[-104.1,-35.5],[-102.6,-34.2],[-101.0,-32.9],[-99.4,-31.7],[-97.8,-30.5],[-96.2,-29.4],[-94.5,-28.3],[-92.8,-27.3],[-91.0,-26.2],[-89.3,-25.3],[-87.5,-24.3],[-85.8,-23.4],[-84.0,-22.4],[-82.2,-21.5],[-80.4,-20.6],[-78.7,-19.7],[-76.9,-18.8],[-75.1,-17.9],[-73.3,-16.9],[-71.5,-16.0],[-69.7,-15.2],[-68.0,-14.3],[-66.1,-13.4],[-64.3,-12.6],[-62.5,-11.8],[-60.7,-11.0],[-58.8,-10.2],[-56.9,-9.5],[-55.0,-8.9],[-53.1,-8.2],[-51.2,-7.6],[-49.3,-7.1],[-47.4,-6.6],[-45.5,-6.1],[-43.5,-5.6],[-41.6,-5.1],[-39.6,-4.7],[-37.7,-4.3],[-35.7,-3.8],[-33.7,-3.4],[-31.8,-3.0],[-29.8,-2.6],[-27.9,-2.3],[-25.9,-1.9],[-23.9,-1.6],[-21.9,-1.3],[-20.0,-1.0],[-18.0,-0.8],[-16.0,-0.6],[-14.0,-0.4],[-12.0,-0.3],[-10.0,-0.2],[-8.0,-0.1],[-6.0,-0.1],[-4.0,-0.0],[-2.0,-0.0],[0.0,-0.0],[2.0,-0.0],[4.0,-0.0],[6.0,-0.1],[8.0,-0.2],[10.0,-0.3],[12.0,-0.4],[14.0,-0.5],[16.0,-0.7],[18.0,-1.0],[19.9,-1.2],[21.9,-1.5],[23.9,-1.9],[25.9,-2.3],[27.8,-2.7],[29.8,-3.1],[31.7,-3.6],[33.6,-4.1],[35.6,-4.6],[37.5,-5.2],[39.4,-5.8],[41.3,-6.4],[43.2,-7.0],[45.1,-7.7],[47.0,-8.3],[48.9,-9.0],[50.7,-9.7],[52.6,-10.4],[54.5,-11.1],[56.3,-11.8],[58.2,-12.6],[60.1,-13.3],[61.9,-14.1],[63.8,-14.9],[65.6,-15.7],[67.4,-16.5],[69.2,-17.5],[70.9,-18.4],[72.7,-19.4],[74.4,-20.4],[76.1,-21.4],[77.8,-22.5],[79.5,-23.5],[81.2,-24.6],[82.9,-25.7],[84.5,-26.8],[86.2,-28.0],[87.8,-29.1],[89.4,-30.3],[91.0,-31.5],[92.6,-32.7],[94.2,-33.9],[95.8,-35.1],[97.4,-36.3],[99.0,-37.5],[100.6,-38.8],[102.1,-40.0],[103.6,-41.3],[105.2,-42.6],[106.7,-43.9],[108.2,-45.2],[109.6,-46.6],[111.1,-48.0],[112.5,-49.4],[113.9,-50.8],[115.3,-52.3],[116.6,-53.8],[117.9,-55.3],[119.2,-56.8],[120.5,-58.4],[121.7,-59.9],[123.0,-61.5],[124.2,-63.0],[125.5,-64.6],[126.7,-66.2],[128.0,-67.7],[129.2,-69.3],[130.5,-70.8],[131.8,-72.4],[133.1,-73.9],[134.3,-75.4],[135.6,-77.0],[136.9,-78.5],[138.2,-80.0],[139.5,-81.6],[140.8,-83.1],[142.0,-84.6],[143.3,-86.2],[144.6,-87.7],[145.9,-89.2],[147.2,-90.8],[148.5,-92.3],[149.7,-93.9],[151.0,-95.4],[152.3,-96.9],[153.6,-98.5],[154.9,-100.0],[156.1,-101.5],[157.4,-103.1],[158.7,-104.6],[160.0,-106.1],[161.3,-107.7],[162.6,-109.2],[163.8,-110.7],[165.1,-112.3],[166.4,-113.8],[167.7,-115.3],[169.0,-116.9],[170.3,-118.4],[171.5,-119.9],[172.8,-121.5],[174.1,-123.0],[175.4,-124.5],[176.7,-126.1],[178.0,-127.6],[179.2,-129.1],[180.5,-130.7],[181.8,-132.2],[183.1,-133.7],[184.4,-135.3],[185.7,-136.8],[186.9,-138.3],[188.2,-139.9],[189.5,-141.4],[190.8,-142.9],[192.1,-144.5],[193.4,-146.0],[194.7,-147.5],[196.0,-149.0],[197.3,-150.5],[198.6,-152.1],[199.9,-153.6],[201.2,-155.1],[202.5,-156.6],[203.7,-158.2],[205.0,-159.7],[206.3,-161.3],[207.5,-162.8],[208.8,-164.4],[210.0,-166.0],[211.2,-167.6],[212.4,-169.2],[213.6,-170.8],[214.9,-172.3],[216.1,-173.9],[217.2,-175.5],[218.4,-177.2],[219.6,-178.8],[220.8,-180.4],[222.0,-182.0],[223.1,-183.6],[224.3,-185.3],[225.4,-186.9],[226.5,-188.6],[227.6,-190.2],[228.7,-191.9],[229.8,-193.6],[230.7,-195.4],[231.7,-197.1],[232.5,-198.9],[233.3,-200.8],[234.0,-202.7],[234.7,-204.6],[235.3,-206.5],[235.8,-208.4],[236.3,-210.3]];
const CN=CORNER.length, CR=330, LD=150;   // s = 1 is 150 m from the apex
let W=0,H=0,D=0,RR=0,GAP=0,cy=0,vh=0,sw=0,sh=0,phone=false, M=1, K=0, HW=0, RLX=null, RLZ=null, TAN=null;
let tilt=0, panL=1e9, tiltL=1e9, pS=-1, busy=false, raf=0, lastT=0, onScreen=false, shown=-1, cNow=0, tgt=0, cPrev=null, vcS=0;

function layout(){
  fan.classList.toggle('is-still',RM);
  vh=innerHeight; sw=stage.clientWidth; sh=stage.clientHeight; phone=sw<700;
  cardR=parseFloat(getComputedStyle(cards[N-1]._f||cards[N-1]).borderTopLeftRadius)||14;
  const nav=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav'))||70;
  H=Math.round(Math.min((sh-nav)*(phone?.5:.56), sw*(phone?.6:.4)*1.5, 900)); W=Math.round(H*2/3);
  const swE=Math.min(sw,sh*1.9);   // ultrawide screens: size the corner to a normal-width view, centred, so it doesn't zoom out
  D=phone?Math.max(sw*1.25,W*1.9):Math.max(W*3,swE*.62);    // apex distance = perspective, so the apex card shows at real size
  RR=D*(phone?.85:1.0);          // corner radius
  M=RR/130;                      // pixels per metre: the corner's sweep fills the width
  K=H*.6/(RR*.8);                // the ground rises away from you (camera looks down a little)
  HW=W*.5;                       // half the (unseen) track width, for the racing line's swing
  buildLine();
  // spacing along the corner: never closer than a card width, so neighbours can't slice through each other in 3D
  GAP=Math.max(phone?.34:.28, W*1.16/(LD*M));
  // first card starts already in view on the way in: where the line is 70% of the way to the right edge
  let dIn=0; for(let i=(CR>>1);i<CN;i++){ if(RLX[i]>swE*.35){ dIn=i*2-CR; break; } }
  C0=-(dIn/LD)/GAP;
  cy=nav+(sh-nav)*(phone?.44:.45);
  fan.style.setProperty('--fh',H+'px'); fan.style.setProperty('--fw',W+'px'); fan.style.setProperty('--fcy',cy+'px');
  if(lineSvg) lineSvg.setAttribute('viewBox',`0 0 ${sw} ${sh}`);
  view.style.perspective=D+'px'; view.style.perspectiveOrigin=`50% ${cy}px`;
  pS=-1; cPrev=null; frame(performance.now(),true);
}

/* centreline in px, its inward normal, and the racing line: outside on the way in, clipping the inside
   at the apex (a touch late), running out wide on the exit */
let CX=null, CZ=null, NX=null, NZ=null;
function buildLine(){
  CX=new Float32Array(CN); CZ=new Float32Array(CN); NX=new Float32Array(CN); NZ=new Float32Array(CN);
  RLX=new Float32Array(CN); RLZ=new Float32Array(CN); TAN=new Float32Array(CN);
  for(let i=0;i<CN;i++){ CX[i]=CORNER[i][0]*M; CZ[i]=CORNER[i][1]*M; }
  for(let i=0;i<CN;i++){
    const a=Math.max(0,i-1), b=Math.min(CN-1,i+1), dx=CX[b]-CX[a], dz=CZ[b]-CZ[a], l=Math.hypot(dx,dz)||1;
    TAN[i]=Math.atan2(dz,dx);
    // inward normal: the bend's centre is away from the camera (negative z) at the apex
    let nx=-dz/l, nz=dx/l; if(nz>0){ nx=-nx; nz=-nz; } NX[i]=nx; NZ[i]=nz;
  }
  for(let i=0;i<CN;i++){
    const d=i*2-CR, o=HW*.42*(2*Math.exp(-Math.pow((d+12)/62,2))-1);
    RLX[i]=CX[i]+NX[i]*o; RLZ[i]=CZ[i]+NZ[i]*o;
  }
}
function at(arr,d){ const f=clamp((d+CR)/2,0,CN-1.001), i=Math.floor(f), t=f-i; return arr[i]+(arr[i+1]-arr[i])*t; }

/* the racing line itself, drawn on the ground under the cards, projected exactly like the cards */
function track(pan,tl){
  if(!line) return;
  const pr=pan*DEG, cs=Math.cos(pr), sn=Math.sin(pr), tr=(tl||0)*DEG, ct=Math.cos(tr), st=Math.sin(tr), pts=[];
  for(let k=0;k<=80;k++){
    const d=(-1.3+2.6*k/80)*LD, x=at(RLX,d), z=at(RLZ,d), y0=K*z+H*.535;
    // crane tilt about the apex, camera pan about the eye, then perspective (same maths as the cards)
    const y=y0*ct-z*st, z1=y0*st+z*ct;
    const zc=z1-D, X=x*cs+zc*sn, Z=-x*sn+zc*cs+D, k2=D/(D-Z);
    pts.push((sw/2+X*k2).toFixed(1)+','+(cy+y*k2).toFixed(1));
  }
  const d='M'+pts.join('L'); line.setAttribute('d',d); if(glow) glow.setAttribute('d',d);
}

/* position on the corner for track parameter s (-1 far left entry, 0 apex, +1 far right exit) */
function place(el,s,blur,hold){
  const d=s*LD, x=at(RLX,d), zt=at(RLZ,d), z=zt-D;
  const far=clamp(-zt/(RR*.8),0,1.3);               // 0 at the apex, about 1 well round the bend
  const y=K*zt;                                     // standing on the ground, which rises away from you
  const yaw=at(TAN,d)/DEG*.62;                      // cards turn with the bend
  const bank=-Math.sin(clamp(s,-1.2,1.2)*2.2)*7*(1-hold*.6);   // lean into the corner
  el.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,${(z+D).toFixed(2)}px) rotateY(${yaw.toFixed(3)}deg) rotateZ(${bank.toFixed(3)}deg) scale(${(1+hold*.05).toFixed(4)})`;
  const op=clamp((1.12-Math.abs(s))/.22,0,1);
  el._f.style.opacity=op.toFixed(3);
  el._fog.style.opacity=clamp(far*.75,0,.7).toFixed(3);
  if(el._mb) el._mb.style.opacity=blur.toFixed(3);
  // light catches the card as it turns in to the apex, then slides off before it settles
  if(el._sh){ const bx=(s+.32)*2.6; el._sh.style.transform=Math.abs(bx)<1.6?`translate3d(${(bx*W).toFixed(2)}px,0,0)`:'translate3d(-9999px,0,0)'; }
  el.style.visibility=op<.003?'hidden':'visible';
  el.style.zIndex=String(1000-Math.round(Math.abs(s)*200));
}

function frame(t,force){
  const dt=Math.min(64,t-(lastT||t))||16; lastT=t;
  let c, fin=0;
  if(RM){ cNow+=(tgt-cNow)*(1-Math.exp(-dt/120)); if(Math.abs(tgt-cNow)<.001) cNow=tgt; busy=cNow!==tgt; c=cNow; }
  else{
    const r=fan.getBoundingClientRect(), travel=Math.max(1,r.height-sh);   // stage height (svh) is steady when Safari's toolbar hides
    const pr=clamp(-r.top/travel,0,1);
    // Lenis already smooths the wheel on desktop, so only a touch of easing on top there (no floaty lag)
    const tau=document.documentElement.classList.contains('lenis')?26:70;
    if(pS<0||force) pS=pr; else pS+=(pr-pS)*(1-Math.exp(-dt/tau));
    if(Math.abs(pr-pS)<.00002) pS=pr;
    const p=pS;
    // cards follow the scroll almost 1:1, easing only slightly through the apex (no stop-and-snap)
    const u=clamp(p/PH.c1,0,1), cl=C0+u*(N-1-C0), fl=Math.floor(cl), fr=cl-fl;
    c=fl+(fr*.72+ss(fr)*.28);
    fin=ss(clamp((p-PH.d0)/(1-PH.d0),0,1));
    busy=pS!==pr;
    tilt=-10*(1-ss(clamp(p/.12,0,1)));   // crane shot: starts above the corner and drops to trackside
  }
  // speed in cards per second, smoothed: drives blur and the camera's follow
  const vc=cPrev===null?0:(c-cPrev)/dt*1000; cPrev=c;
  vcS+=(vc-vcS)*(1-Math.exp(-dt/90)); if(Math.abs(vcS)<.002) vcS=0;
  if(Math.abs(vcS)>.002) busy=true;
  // trackside camera: pans a little with each card through the apex, sways with speed
  const fr=c-Math.floor(c), pan=-Math.sin(fr*2*Math.PI)*(phone?.4:.6)*(1-fin) - clamp(vcS,-6,6)*.28*(1-fin);
  world.style.transform=`translateZ(${D}px) rotateY(${pan.toFixed(3)}deg) translateZ(${-D}px) rotateX(${tilt.toFixed(3)}deg)`;
  if(force||Math.abs(pan-panL)>.003||Math.abs(tilt-tiltL)>.003){ track(pan,tilt); panL=pan; tiltL=tilt; }
  for(let i=0;i<N;i++){
    const d=i-c, s=d*GAP, el=cards[i];
    const near=clamp(1-Math.abs(d)*.75,0,1);
    const blur=RM?0:clamp(Math.abs(vcS)*.09-.18,0,.7)*(1-near*.55)*(i===N-1?1-fin:1);
    place(el,s,el._v?blur*.4:blur,ss(near));
  }
  const fi=clamp(Math.round(c),0,N-1);
  if(fi!==shown||force){ setCap(fi,force); shown=fi; }
    foot.style.opacity=(RM?1:clamp((c+.4)/.6,0,1)*(1-clamp(fin*4,0,1))).toFixed(3);
  // captions ride the scroll: the current one lifts away as the next card arrives, the next rises in
  const off=c-Math.round(c);
  capBox.style.opacity=(RM?1:clamp(1-Math.abs(off)*2.15,0,1)).toFixed(3);
  capBox.style.transform=RM?'':`translate(0,${(-off*24).toFixed(2)}px)`;
  if(bar) bar.style.transform=`scaleX(${clamp(c/(N-1),0,1).toFixed(4)})`;
  if(!RM){ const tx=clamp(-(c/(N-1))*.1+.05,-.15,.15)*sw - pan*sw*.004; bg.style.transform=`translate3d(${tx.toFixed(2)}px,0,0) scale(1.08)`; }
  // the last card opens to full frame
  if(fin>0){
    // the film's frame grows out of the card itself, so the crop and size match exactly at the start
    const hr=cards[N-1]._f.getBoundingClientRect(), sr=stage.getBoundingClientRect(), f=fin;
    const L=(hr.left-sr.left)*(1-f), T=(hr.top-sr.top)*(1-f), Wd=hr.width+(sr.width-hr.width)*f, Ht=hr.height+(sr.height-hr.height)*f;
    fullBox.style.cssText=`transform:translate3d(${L.toFixed(2)}px,${T.toFixed(2)}px,0);width:${Wd.toFixed(2)}px;height:${Ht.toFixed(2)}px;border-radius:${(cardR*(1-f)).toFixed(2)}px`;
    full.style.visibility='visible';
    if(fullV.paused){ if(!fullV.src) fullV.src=fullV.dataset.src; const hv=cards[N-1]._v; if(hv&&hv.currentTime) try{fullV.currentTime=hv.currentTime}catch(_){} fullV.play().catch(()=>{}); }
  } else if(full.style.visibility!=='hidden'){ full.style.visibility='hidden'; if(!fullV.paused) fullV.pause(); }
  videos(c,fin);
}

function setCap(i,now){
  const el=cards[i], t1=el.dataset.c1||'', t2=el.dataset.c2||'';
  if(num) num.textContent=String(i+1).padStart(2,'0')+' / '+String(N).padStart(2,'0');
  // the swap happens at the halfway point, where the caption is fully faded, so it is never seen
  cap1.textContent=t1; cap2.textContent=t2;
}

/* clips play on the cards around the apex; the background film plays while the section is on screen */
function videos(c,fin){
  cards.forEach((el,i)=>{ const v=el._v; if(!v) return;
    const go=onScreen && !RM && Math.abs(i-c)<1.8 && fin<.98;
    if(go){ if(!v.src) v.src=v.dataset.src; if(v.paused) v.play().catch(()=>{}); }
    else if(!v.paused) v.pause();
  });
  if(bgV){ if(onScreen&&!RM){ if(!bgV.src) bgV.src=bgV.dataset.src; if(bgV.paused) bgV.play().catch(()=>{}); } else if(!bgV.paused) bgV.pause(); }
}

function loop(t){ raf=0; frame(t); if(busy) raf=requestAnimationFrame(loop); }
const kick=()=>{ if(!raf) raf=requestAnimationFrame(loop); };

cards.forEach(el=>{ el._f=el.querySelector('.f'); el._v=el.querySelector('.f video'); el._mb=el.querySelector('.mb'); el._fog=el.querySelector('.fog');
  el._sh=document.createElement('i'); el._sh.className='sh'; el._f.appendChild(el._sh);
  if(el._v) el._v.addEventListener('playing',()=>el.classList.add('on'),{once:true}); });
fullV.addEventListener('playing',()=>full.classList.add('on'),{once:true});
if(bgV) bgV.addEventListener('playing',()=>bg.classList.add('on'),{once:true});
new IntersectionObserver(es=>{ onScreen=es[0].isIntersecting; if(onScreen) kick(); else videos(-99,0); },{rootMargin:'5% 0px'}).observe(fan);
new IntersectionObserver((es,o)=>{ if(es[0].isIntersecting){ if(bgV&&!RM&&!bgV.src) bgV.src=bgV.dataset.src; cards.slice(0,3).forEach(el=>{ if(el._v&&!el._v.src&&!RM) el._v.src=el._v.dataset.src; }); o.disconnect(); } },{rootMargin:'100% 0px'}).observe(fan);
addEventListener('scroll',()=>{ if(onScreen&&!RM) kick(); },{passive:true});
// Safari's toolbar showing/hiding changes innerHeight mid-scroll: that is not a real resize, so don't rebuild (it made the cards jump)
let rt=0, lw=innerWidth, lh=innerHeight;
addEventListener('resize',()=>{ if(innerWidth===lw && Math.abs(innerHeight-lh)<200) return; lw=innerWidth; lh=innerHeight; clearTimeout(rt); rt=setTimeout(layout,120); });
if(prevB) prevB.addEventListener('click',()=>{ tgt=clamp(tgt-1,0,N-1); kick(); });
if(nextB) nextB.addEventListener('click',()=>{ tgt=clamp(tgt+1,0,N-1); kick(); });
layout(); kick();
})();
