/* Sign-off logo reveal, same as the launch film's end card (7 Dec 2026, Marcus).
   When the logo comes into view: the C draws on, the J follows, a soft powder glow swells and fades,
   then the name fades up while its letter spacing settles. Plays once. Reduced motion: logo shown as is. */
(()=>{const root=document.getElementById('pp-sign');if(!root)return;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
 const svg=root.querySelector('.pp-sym'),g=svg&&svg.querySelector('.pp-sfg');if(!g)return;
 const ps=[...g.querySelectorAll('path')];if(ps.length<2)return;
 // glow: a blurred copy of the strokes behind them
 const NS='http://www.w3.org/2000/svg',defs=document.createElementNS(NS,'defs'),f=document.createElementNS(NS,'filter');
 f.setAttribute('id','pp-gl');['x','y'].forEach(k=>f.setAttribute(k,'-50%'));['width','height'].forEach(k=>f.setAttribute(k,'200%'));
 const b=document.createElementNS(NS,'feGaussianBlur');b.setAttribute('stdDeviation','10');f.appendChild(b);defs.appendChild(f);svg.insertBefore(defs,svg.firstChild);
 const gl=g.cloneNode(true);gl.setAttribute('class','pp-sfg pp-glow');gl.setAttribute('filter','url(#pp-gl)');g.parentNode.insertBefore(gl,g);
 ps.forEach(p=>{const L=p.getTotalLength()+1;p.style.strokeDasharray=L+' '+(L+20);p.style.setProperty('--L',(L+10)+'px')});
 root.classList.add('pp-a');
 const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();requestAnimationFrame(()=>root.classList.add('pp-in'))}},{rootMargin:'0px 0px -18% 0px',threshold:.5});
 io.observe(svg);
})();
