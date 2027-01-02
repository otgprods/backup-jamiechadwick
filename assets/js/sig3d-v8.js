/* Jamie's signature plinth: the signature inlaid in magma on a low ink block, block JC letters hovering above.
   Sits under 'Work with Jamie' in Contact; drag to turn it. Loaded only when it comes near the screen (see the loader in index.html).
   Built by On the Ground, 4 Nov 2026. */
import * as THREE from './three/three.module.min.js';
import { SVGLoader } from './three/SVGLoader.js';
import { RoomEnvironment } from './three/RoomEnvironment.js';

const SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 295 168.79">
<polygon id="J" points="84.89 63.41 84.89 81.92 125.36 81.92 125.36 103.85 125.23 103.98 44.43 103.98 44.43 96.78 25.92 96.78 25.92 122.49 132.9 122.49 143.87 111.52 143.87 63.41 84.89 63.41"/>
<polygon id="C" points="153.12 74.38 153.12 111.52 164.09 122.49 271.07 122.49 271.07 96.44 252.56 96.44 252.56 103.98 179.55 103.98 171.76 103.98 171.63 103.85 171.63 82.05 171.76 81.92 252.56 81.92 252.56 89.46 271.07 89.46 271.07 63.41 164.09 63.41 153.12 74.38"/>
<path id="L1" d="m292.03,162.78c-45.36-.5-76.01-14.27-88.64-39.82-.08-.16-.13-.32-.21-.47h-6.55c.45,1.05.87,2.1,1.37,3.13,9.55,19.32,33.61,42.5,93.97,43.17h.03c1.64,0,2.99-1.32,3.01-2.97.02-1.66-1.31-3.02-2.97-3.04h0Z"/>
<path id="L2" d="m191.55,103.98h6.02c-.04-.28-.1-.55-.15-.83,4.55-.21,9.6-.87,14.94-1.99,13.71-2.88,59.85-15.77,78.31-61.07,8.44-20.71,2.9-29.19-3.23-32.65-18.59-10.5-66.66,14-81.13,33.36-4.07,5.45-7.99,13.39-10.88,22.62h6.27c2.61-7.7,5.95-14.36,9.43-19.02,11.8-15.78,45.69-33.58,64.73-33.58,3.43,0,6.38.58,8.62,1.85,7.3,4.12,4.37,15.96.62,25.16-17.34,42.56-61.01,54.74-73.98,57.46-5.42,1.14-10.22,1.71-14.28,1.88-.29-5.15-.05-10.27.57-15.24h-5.92c-.58,4.97-.85,10.05-.6,15.19-4.69-.31-7.76-1.27-8.89-2.37-2.46-2.4-5.5-1.49-7.32-.95-.1.03-.2.06-.29.09,0-.96-.22-2.43-1.82-3.16-1.12-.52-2.69-.14-3.57.71-1.53,1.46-5.89,4.38-7.86,4.84-.46-1.34-1.42-2.38-2.74-2.97-3.65-1.6-10.11.92-14.75,3.23-.43-.69-.94-1.17-1.36-1.49-3.29-2.46-9.53-.96-14.93,1.13-1.73-2.82-6.3-2.64-7.93-2.57-4.45.18-13.49,4.01-21.13,7.64,1.64-2.82,3.23-6.04,4.75-9.65.59-2.29.53-4.1.14-5.51,27.43-24.23,47.6-49.11,45.13-66.12-1.29-8.9-8.18-14.92-20.49-17.88C87.27-7.69,62.2,19.6,53.3,31.79c-10.27,14.07-15.4,29.9-11.68,36.03,1.84,3.02,4.5,4.94,7.7,5.55,7.08,1.33,14.51-4.09,15.33-4.72,1.32-1,1.57-2.88.57-4.2-1-1.32-2.88-1.58-4.21-.58-1.65,1.25-6.8,4.33-10.59,3.6-1.53-.29-2.7-1.17-3.67-2.76-1.55-2.55,1.07-15.22,11.4-29.36C66.34,24.12,89.39-1,126.42,7.92c9.82,2.36,15.03,6.58,15.95,12.9,2.04,14.1-16.04,37.08-42.95,60.87-10.83-4.94-42.19,10.31-60.55,20.2C23.69,110.79-4.4,139,.58,147.7c2.54,4.43,9.26,3.17,22.5-4.23,10.38-5.99,21.66-13.16,33.04-20.98h-10.57c-8.4,5.53-16.93,10.84-25.43,15.76-8.97,5.01-12.77,5.89-14.16,6,1.19-5.83,19.49-27.52,35.86-37.13,26.06-14.03,44.4-20.48,52.01-20.59-6.88,5.84-14.27,11.7-21.95,17.45h9.58c5.08-3.95,10.08-7.95,14.9-12.01-3.38,7.35-7.19,12.82-11.11,15.9-1.22.96-1.51,2.7-.66,4.01.85,1.3,2.57,1.74,3.93,1,9.38-5.03,26.14-13.09,31.15-13.3.06,0,.12,0,.18,0-.08.05-.17.1-.26.15-1.43.81-1.95,2.61-1.16,4.06.78,1.45,2.6,1.99,4.04,1.23,6.85-3.61,14.61-6.04,16.04-5.41,0,0,.07.26-.06.95-.23,1.16.23,2.34,1.19,3.03.96.68,2.23.75,3.25.16,4.96-2.85,10.84-4.96,12.71-5.01.55,1.68,1.75,2.89,3.38,3.36,3.15.92,7.36-1.34,10.41-3.42.07.08.13.16.2.23.81.87,1.69,1.24,3.23,1.32,1.34-.02,2.53-.37,3.58-.69.55-.16,1.38-.41,1.41-.5,2.49,2.41,7.3,3.8,13.59,4.12.03.27.09.55.13.82h0Z"/>
</svg>`;


export function start(section) {
  const canvas = section.querySelector('canvas');
  const CSSV = (n, d) => { try { return (getComputedStyle(document.documentElement).getPropertyValue(n) || '').trim() || d; } catch (e) { return d; } };
  const MHEX = CSSV('--magma', '#ff5b1f'), MRGB = CSSV('--magma-rgb', '255,91,31');
  const INK = 0x0b0a09, BONE = 0xf2ede5, MAGMA = parseInt(MHEX.replace('#', ''), 16);

  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { section.classList.add('is-still'); return; }   // no WebGL: show the still image
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  renderer.shadowMap.enabled = false;   // no shadows (Marcus, 4 Nov)
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.35;
  const camera = new THREE.PerspectiveCamera(30, 1, 5, 12000);

  // lights
  scene.add(new THREE.HemisphereLight(0xfff3e8, 0x120c08, 0.25));
  const key = new THREE.DirectionalLight(0xfff1e2, 2.2);
  key.position.set(-120, 320, 160);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -380, right: 380, top: 380, bottom: -380, near: 10, far: 1000 });
  key.shadow.radius = 6; key.shadow.bias = -0.0008; key.shadow.normalBias = 1.2;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xff8a50, 0.25); rim.position.set(200, 120, -260); scene.add(rim);

  const radial = (stops, w, h) => {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    stops.forEach(([o, col]) => r.addColorStop(o, col)); g.fillStyle = r; g.fillRect(0, 0, 256, 256);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; return m;
  };
  // magma light leaking out from under the plinth
  const spill = radial([[0, 'rgba('+MRGB+',0)'], [0.42, 'rgba('+MRGB+',0.14)'], [0.6, 'rgba('+MRGB+',0.04)'], [1, 'rgba('+MRGB+',0)']], 1000, 640);
  spill.material.blending = THREE.AdditiveBlending; spill.position.y = 0.08;   // not added: the canvas is see-through here

  // ground
  const ground = new THREE.Mesh(new THREE.CircleGeometry(900, 64), new THREE.ShadowMaterial({ opacity: 0.45 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; ground.visible = false;   // not added: no shadows   // shown once the shadow map exists

  // plinth
  const PW = 540, PD = 320, PH = 40, PR = 26;
  const s = new THREE.Shape();
  s.moveTo(-PW/2 + PR, -PD/2);
  s.lineTo(PW/2 - PR, -PD/2); s.quadraticCurveTo(PW/2, -PD/2, PW/2, -PD/2 + PR);
  s.lineTo(PW/2, PD/2 - PR);  s.quadraticCurveTo(PW/2, PD/2, PW/2 - PR, PD/2);
  s.lineTo(-PW/2 + PR, PD/2); s.quadraticCurveTo(-PW/2, PD/2, -PW/2, PD/2 - PR);
  s.lineTo(-PW/2, -PD/2 + PR); s.quadraticCurveTo(-PW/2, -PD/2, -PW/2 + PR, -PD/2);
  const pg = new THREE.ExtrudeGeometry(s, { depth: PH - 6, bevelEnabled: true, bevelThickness: 3, bevelSize: 3, bevelSegments: 4, curveSegments: 24 });
  pg.rotateX(-Math.PI / 2); pg.translate(0, 3, 0);
  const plinth = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ color: 0x1d1a17, roughness: 0.82 }));
  plinth.castShadow = plinth.receiveShadow = true; scene.add(plinth);
  const fg = new THREE.ExtrudeGeometry(s, { depth: 2, bevelEnabled: false, curveSegments: 24 }); fg.rotateX(-Math.PI / 2);
  const foot = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ color: MAGMA }));
  foot.scale.set(1.012, 1, 1.02); scene.add(foot);
  const TOP = PH + 0.2;

  // signature + letters from the SVG
  const byId = {};
  for (const p of new SVGLoader().parse(SVG).paths) byId[p.userData.node.id] = SVGLoader.createShapes(p);
  const CX = 295 / 2, CY = 168.79 / 2, LETTER_CY = (63.41 + 122.49) / 2;

  // The original loops are cut where they ran behind the block letters. Lying flat they must be one unbroken line,
  // so bridge the three cuts (C bottom bar, C top bar, J bottom bar) with curves that carry on the stroke's own direction.
  const BRIDGES = ["M196.866,123.041C194.190,116.796 192.458,110.108 191.462,103.386L197.485,103.386C198.453,110.158 200.243,116.983 203.462,123.019Z", "M195.609,62.847C193.605,69.247 192.198,75.865 191.420,82.526L197.336,82.525C198.169,75.846 199.732,69.227 201.893,62.852Z", "M45.049,122.820C54.344,116.701 63.452,110.290 72.360,103.620L81.934,103.612C73.360,110.278 64.576,116.679 55.625,122.830Z"];
  const bridgeShapes = BRIDGES.flatMap(d => SVGLoader.createShapes(new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`).paths[0]));
  const loopMat = new THREE.MeshStandardMaterial({ color: 0x3a1206, emissive: MAGMA, emissiveIntensity: 1.1, roughness: 0.4 });
  const lg = new THREE.ExtrudeGeometry([...byId.L1, ...byId.L2, ...bridgeShapes], { depth: 2.2, bevelEnabled: true, bevelThickness: 0.6, bevelSize: 0.5, bevelSegments: 3, curveSegments: 48 });
  lg.translate(-CX, -CY, 0);
  const loops = new THREE.Mesh(lg, loopMat);
  loops.rotation.x = Math.PI / 2; loops.scale.setScalar(1.6); loops.position.y = TOP; loops.receiveShadow = true; scene.add(loops);

  // soft neon halo under the loops: the signature drawn blurred on a canvas
  const halo = (() => {
    const S = 6, pad = 30, c = document.createElement('canvas');
    c.width = (295 + pad*2) * S; c.height = (168.79 + pad*2) * S;
    const g = c.getContext('2d'); g.scale(S, S); g.translate(pad, pad);
    const ds = [...SVG.matchAll(/<path id="L\d" d="([^"]+)"/g)].map(m => new Path2D(m[1]))
      .concat(BRIDGES.map(d => new Path2D(d)));
    g.fillStyle = MHEX;
    g.filter = 'blur(7px)'; ds.forEach(d => g.fill(d)); g.filter = 'blur(2.5px)'; ds.forEach(d => g.fill(d));
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(295 + pad*2, 168.79 + pad*2),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.85 }));
    m.rotation.x = -Math.PI / 2; m.scale.setScalar(1.6); m.position.y = TOP + 0.1; scene.add(m); return m;
  })();

  const DEPTH = 16;
  const ltg = new THREE.ExtrudeGeometry([...byId.J, ...byId.C], { depth: DEPTH, bevelEnabled: true, bevelThickness: 1.2, bevelSize: 0.9, bevelSegments: 4, curveSegments: 8 });
  ltg.translate(-CX, -LETTER_CY, -DEPTH / 2);
  const letters = new THREE.Mesh(ltg, new THREE.MeshPhysicalMaterial({ color: BONE, roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.25 }));
  letters.scale.set(1, -1, 1); letters.castShadow = letters.receiveShadow = true;
  const rig = new THREE.Group(); rig.add(letters); scene.add(rig);
  const HOVER = 88;
  const pool = radial([[0, 'rgba(0,0,0,0.55)'], [1, 'rgba(0,0,0,0)']], 340, 110);
  pool.position.y = TOP + 0.05; pool.renderOrder = -1;   // not added: no shadows

  // camera: drag (or swipe sideways on a phone) to turn it all the way round; it leans a little towards the mouse
  const st = { az: -22, el: 24, vAz: 0, vEl: 0, drag: false, lx: 0, ly: 0, touched: false };
  const lean = { x: 0, y: 0, tx: 0, ty: 0 };
  canvas.style.touchAction = 'pan-y';                     // vertical swipes still scroll the page
  canvas.addEventListener('pointerdown', e => {
    st.drag = true; st.touched = true; st.lx = e.clientX; st.ly = e.clientY; st.vAz = st.vEl = 0;
    canvas.setPointerCapture(e.pointerId); section.classList.add('is-drag');
  });
  canvas.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect();
    lean.tx = (e.clientX - r.left) / r.width * 2 - 1; lean.ty = (e.clientY - r.top) / r.height * 2 - 1;
    if (!st.drag) return;
    const dx = e.clientX - st.lx, dy = e.clientY - st.ly; st.lx = e.clientX; st.ly = e.clientY;
    st.vAz = -dx * 0.35; st.vEl = e.pointerType === 'mouse' ? dy * 0.2 : 0;
    st.az += st.vAz; st.el = Math.min(62, Math.max(4, st.el + st.vEl));
  });
  const release = () => { st.drag = false; section.classList.remove('is-drag'); };
  canvas.addEventListener('pointerup', release); canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('pointerleave', () => { lean.tx = lean.ty = 0; });

  let fit = 1, portrait = false;
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    fit = Math.max(1, 1.32 / camera.aspect);           // narrow screens: pull back so the whole plinth fits
    portrait = fit > 1;
  }
  new ResizeObserver(resize).observe(canvas); resize();

  let running = false, shown = false, raf = 0, drawn = 0;
  function frame() {
    raf = requestAnimationFrame(frame);
    const F = window.__sigFreeze;   // used only to make the still images
    const t = F ? F.t : performance.now() / 1000;
    if (!st.drag) {                                     // glide after a flick, then a slow idle turn until someone touches it
      st.az += st.vAz; st.el = Math.min(62, Math.max(4, st.el + st.vEl));
      st.vAz *= 0.94; st.vEl *= 0.9;
      if (!st.touched && !F) st.az += 0.04;
    }
    lean.x += (lean.tx - lean.x) * 0.05; lean.y += (lean.ty - lean.y) * 0.05;
    const bob = Math.sin(t * 1.1) * 4.5;
    rig.position.y = TOP + HOVER + bob;
    rig.rotation.y = Math.sin(t * 0.45) * 0.05;
    rig.rotation.z = Math.sin(t * 0.8 + 1) * 0.008;
    pool.material.opacity = 0.85 - bob * 0.04; pool.scale.setScalar(1 - bob * 0.012);
    const pulse = Math.sin(t * 2.2);
    loopMat.emissiveIntensity = 1.05 + pulse * 0.12; halo.material.opacity = 0.8 + pulse * 0.12;
    const az = THREE.MathUtils.degToRad((F ? (F.az ?? -22) : st.az) + (st.drag ? 0 : lean.x * 6));
    const el = THREE.MathUtils.degToRad((F ? (F.el ?? 24) : st.el) + (st.drag ? 0 : lean.y * 3));
    const R = 1280 * fit;   // far enough back that the plinth stays inside its box at every angle
    camera.position.set(Math.sin(az) * Math.cos(el) * R, Math.sin(el) * R, Math.cos(az) * Math.cos(el) * R);
    camera.lookAt(0, 62, 0);
    renderer.render(scene, camera);
    // only fade in once a few real frames are drawn: the very first frames can show the shadow ground before its shadow map exists (a dark box)
    if (!shown && ++drawn >= 4) { shown = true; section.classList.add('is-live'); setTimeout(() => section.classList.add('is-done'), 1400); }
  }
  const play = () => { if (!running) { running = true; frame(); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? play() : stop()), { rootMargin: '100px' }).observe(section);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else { const r = section.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) play(); }
  });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); stop(); section.classList.remove('is-live', 'is-done'); shown = false; drawn = 0; });
}
