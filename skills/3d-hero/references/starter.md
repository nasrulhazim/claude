# Starter scene

A small working page: the flat hero, the switch that adds 3D, the engine and one example object (a lens-like
ring with a disc that turns when a button is pressed). Copy the files, then replace `object.js` with your object.
Keep `engine.js` close to as it is.

Unpack them into a folder:

```bash
python3 - references/starter.md my-hero <<'PY'
import re, sys, pathlib
text = pathlib.Path(sys.argv[1]).read_text(); out = pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
for name, body in re.findall(r'<!-- file: (\S+) -->\n````\w*\n(.*?)\n````', text, re.S):
    (out / name).write_text(body + '\n'); print(name)
PY
```

With a bundler (Astro, Vite, Next), import `engine.js` lazily and drop the import map. Without one, serve the folder
with `three` in `node_modules`.

<!-- file: index.html -->
````html
<!doctype html>
<html lang="en">
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>3D hero starter</title>
<link rel="stylesheet" href="hero.css">
<script type="importmap">{ "imports": { "three": "./node_modules/three/build/three.module.js" } }</script>
<section class="hero">
  <h1><span>One idea.</span> <span>Made real.</span></h1>
  <p class="lead">One sentence that says plainly what this is and who it is for.</p>
  <div class="object" data-state="waiting" role="img" aria-label="Describe the object here"></div>
  <button id="act" type="button">Do the thing</button>
  <canvas class="scene" aria-hidden="true"></canvas>
  <script>
    // Decided before the first paint, so the layout never jumps. No class means the flat hero.
    (() => {
      const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
      if (!gl || matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return;
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      const hero = document.querySelector('.hero'), stage = document.createElement('div');
      stage.className = 'stage'; stage.append(...hero.children); hero.append(stage); hero.classList.add('gl');
    })();
  </script>
</section>
<section class="next"><h2>Next section</h2></section>
<script type="module">
  // The page works on its own; the 3D only listens to it.
  const object = document.querySelector('.object');
  document.querySelector('#act').addEventListener('click', () => { object.dataset.state = object.dataset.state === 'done' ? 'waiting' : 'done'; });
  const hero = document.querySelector('.hero.gl');
  if (hero) import('./engine.js').then((m) => m.start(hero)).catch((e) => { console.error(e); hero.classList.remove('gl'); });
</script>
</html>
````

<!-- file: hero.css -->
````css
:root { --ground: #ffd21f; --ink: #18181b; }
* { box-sizing: border-box; }
body { margin: 0; color: var(--ink); font: 400 1.125rem/1.5 system-ui, sans-serif; overflow-x: clip; }
.hero { min-height: 100svh; padding: 32px; background: var(--ground); }
h1 { margin: 0; font-size: clamp(2.75rem, 9vw, 8rem); line-height: 0.95; letter-spacing: -0.05em; }
h1 span { display: block; }
button { min-height: 48px; padding: 0 24px; border: 0; border-radius: 8px; background: var(--ink); color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
/* The flat version of the object: replace with your own drawing or photo */
.object { width: min(70vw, 50svh); aspect-ratio: 1; margin: 24px 0; border: 28px solid var(--ink); border-radius: 50%; }
.next { min-height: 100svh; padding: 32px; background: var(--ink); color: #fff; }
.scene { display: none; }

/* 3D. --p runs from 0 to 1 over the scroll, already smoothed by the engine */
.hero.gl { height: 400svh; padding: 0; }
.gl .stage { position: sticky; top: 0; height: 100svh; min-height: 560px; overflow: clip; }
.gl .scene { display: block; position: absolute; inset: 0; z-index: 1; width: 100%; height: 100%; pointer-events: none; opacity: 0; transition: opacity 500ms ease; }
.gl .scene.ready { opacity: 1; }
.gl h1 { font-size: min(13vw, 20svh); white-space: nowrap; }
.gl h1 span { position: absolute; left: 32px; }
.gl h1 span:first-child { top: 32px; }
.gl h1 span:last-child { bottom: 24px; }
.gl .lead, .gl #act { position: absolute; z-index: 2; left: 32px; margin: 0; filter: opacity(calc(1 - var(--p, 0) * 13)); visibility: var(--ui, visible); }
.gl .lead { bottom: 52svh; width: min(24vw, 24rem); }
.gl #act { top: 52svh; }
/* Keeps the place, size and description of the 3D object */
.gl .object { position: absolute; left: 50%; top: 50%; translate: -50% -48%; width: min(58svh, 36vw); margin: 0; opacity: 0; }
@media (width < 900px) {
  .gl h1 span:last-child { bottom: auto; top: calc(32px + 12.4vw); }
  .gl .lead { top: calc(44px + 26vw); bottom: auto; width: auto; right: 32px; }
  .gl .object { width: min(74vw, 38svh); top: 58svh; }
  .gl #act { top: auto; bottom: 24px; }
}
````

<!-- file: engine.js -->
````js
// The parts every 3D hero needs. The object itself lives in object.js.
import {
  AmbientLight, CanvasTexture, DirectionalLight, DoubleSide, Mesh, MeshBasicMaterial, NeutralToneMapping, PCFShadowMap, PMREMGenerator,
  PerspectiveCamera, PlaneGeometry, SRGBColorSpace, Scene, SphereGeometry, WebGLRenderer,
} from 'three';
import { build } from './object.js';

const TAN = Math.tan((15 * Math.PI) / 180); // half of the camera's 30 degree view
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, t) => a + (b - a) * t;
export const glide = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * t * (t * (6 * t - 15) + 10); };
// Keeps its speed when the target moves, so nothing starts or stops abruptly. damping 1 = no overshoot.
export const spring = (x = 0) => ({ x, v: 0, to(target, speed, damping, dt) {
  for (let i = 0; i < 4; i++) { const h = dt / 4; this.v += (speed * speed * (target - this.x) - 2 * damping * speed * this.v) * h; this.x += this.v * h; }
  return this.x;
} });

/* A small photo studio: what metal and glass reflect. Pass black walls for the glass only. */
export function studio(renderer, walls = '#6d6860') {
  const room = new Scene();
  const add = (geometry, color, power, place) => {
    const material = new MeshBasicMaterial({ color, side: DoubleSide }); material.color.multiplyScalar(power);
    const m = new Mesh(geometry, material); if (place) { m.position.set(...place); m.lookAt(0, 0, 0); } room.add(m);
  };
  add(new SphereGeometry(20, 24, 16), walls, 1);
  add(new PlaneGeometry(8, 4), '#fff8ea', 11, [-6, 9, 6]);
  add(new PlaneGeometry(1.4, 13), '#ffffff', 12, [12, 2, 4]);
  add(new PlaneGeometry(1, 9), '#dfe8ff', 8, [-13, -1, 3]);
  const pmrem = new PMREMGenerator(renderer), map = pmrem.fromScene(room, 0.03).texture;
  pmrem.dispose(); return map;
}

function wallShadow() {
  const g = Object.assign(document.createElement('canvas'), { width: 512, height: 512 }).getContext('2d');
  const fall = g.createRadialGradient(256, 256, 90, 256, 256, 250);
  for (const [stop, a] of [[0, 0.5], [0.35, 0.42], [0.62, 0.2], [0.84, 0.05], [1, 0]]) fall.addColorStop(stop, `rgba(40,28,0,${a})`);
  g.fillStyle = fall; g.fillRect(0, 0, 512, 512);
  const map = new CanvasTexture(g.canvas); map.colorSpace = SRGBColorSpace;
  const m = new Mesh(new PlaneGeometry(4.3, 4.3), new MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false }));
  m.position.set(0.3, -0.38, -1.12); m.renderOrder = -1; return m;
}

export async function start(hero) {
  const stage = hero.querySelector('.stage'), canvas = hero.querySelector('.scene'), holder = hero.querySelector('.object');
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, stencil: true });
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap;
  let ratio = Math.min(devicePixelRatio, innerWidth < 900 ? 1.5 : 2);

  const scene = new Scene(), camera = new PerspectiveCamera(30, 1, 0.05, 40);
  scene.environment = studio(renderer);
  const key = new DirectionalLight('#fff6e6', 3.2); key.position.set(-2.6, 3.8, 4.2); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 5; key.shadow.normalBias = 0.004; key.shadow.bias = -0.0004;
  Object.assign(key.shadow.camera, { left: -1.6, right: 1.6, top: 1.6, bottom: -1.6, near: 2, far: 9 });
  const wall = wallShadow();
  scene.add(key, new AmbientLight('#ffffff', 0.15), wall);

  // object.js returns: root (about 1.3 in radius, facing +z), near (where the camera ends) and frame(state).
  const object = await build({ renderer, scene }); scene.add(object.root);

  let W = 0, H = 0, far = 7, cx = 0, cy = 0;
  const size = () => {
    W = stage.clientWidth; H = stage.clientHeight;
    renderer.setPixelRatio(ratio); renderer.setSize(W, H, false); camera.aspect = W / H;
    far = (1.3 * H) / (TAN * holder.offsetWidth); // the object fills the space kept for it in the page
    const a = stage.getBoundingClientRect(), b = holder.getBoundingClientRect();
    cx = b.left - a.left + b.width / 2 - W / 2; cy = b.top - a.top + b.height / 2 - H / 2;
  };
  const resized = new ResizeObserver(size); resized.observe(stage);
  const pointer = { x: 0, y: 0 };
  const move = (e) => { if (e.pointerType === 'mouse') { pointer.x = (e.clientX / innerWidth) * 2 - 1; pointer.y = (e.clientY / innerHeight) * 2 - 1; } };
  addEventListener('pointermove', move, { passive: true });

  const progress = () => clamp(-hero.getBoundingClientRect().top / (hero.offsetHeight - H));
  const scroll = spring(), tiltX = spring(), tiltY = spring();
  let then = 0, slow = 0, frames = 0, shown = false;
  const frame = (now) => {
    const gap = (now - then) / 1000, dt = Math.min(gap, 0.05), t = now / 1000; then = now;
    // Too slow for this device: fewer pixels first, then back to the flat hero.
    if (gap < 0.5 && ++frames > 20) {
      slow = gap > 0.034 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 40) { slow = 0; if (ratio > 1) { ratio = 1; size(); } else return stop(); }
    }
    const p = clamp(scroll.to(progress(), 13, 1, dt));
    stage.style.setProperty('--p', p.toFixed(4)); stage.style.setProperty('--ui', p > 0.08 ? 'hidden' : 'visible');

    const face = glide(0.02, 0.36, p), dive = glide(0.06, 0.8, p), near = object.near, b = 1.1;
    camera.position.z = (far + b) ** (1 - dive) * (near + b) ** dive - b; // equal steps of apparent size
    camera.setViewOffset(W, H, -cx * (1 - dive), -cy * (1 - dive), W, H);
    const x = tiltX.to(pointer.x, 5, 1, dt), y = tiltY.to(pointer.y, 5, 1, dt);
    object.root.rotation.set((0.13 + y * 0.12 + Math.sin(t * 0.55) * 0.015) * (1 - face), (-0.36 + x * 0.2 + Math.sin(t * 0.4) * 0.03) * (1 - face), 0);
    wall.material.opacity = 1 - glide(0.05, 0.4, p);
    object.frame({ p, t, dt, camera, done: holder.dataset.state === 'done' });
    renderer.render(scene, camera);
    if (!shown) { shown = true; canvas.classList.add('ready'); }
  };

  const visible = new IntersectionObserver(([e]) => { then = performance.now(); frames = 0; renderer.setAnimationLoop(e.isIntersecting ? frame : null); });
  function stop() {
    renderer.setAnimationLoop(null); renderer.dispose(); visible.disconnect(); resized.disconnect();
    removeEventListener('pointermove', move); hero.classList.remove('gl');
  }
  canvas.addEventListener('webglcontextlost', stop, { once: true });
  size(); scroll.x = progress();
  await renderer.compileAsync(scene, camera); // ready before it is shown, so nothing stutters in
  visible.observe(stage);
}
````

<!-- file: object.js -->
````js
// Example object: a deep metal ring with six lacquered vanes that open. Replace all of it with your own.
import { DoubleSide, ExtrudeGeometry, Group, LatheGeometry, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, Shape, Vector2 } from 'three';
import { glide, spring } from './engine.js';

export async function build() {
  const root = new Group();
  const metal = new MeshPhysicalMaterial({ color: '#4a4a50', metalness: 0.9, roughness: 0.33, clearcoat: 0.3, side: DoubleSide });
  // A profile (radius, depth) turned round the axis: a rim, a recess and a long side.
  const profile = [[1.0, -0.4], [1.04, 0.08], [1.165, 0.108], [1.185, 0.166], [1.215, 0.17], [1.24, 0.14], [1.24, -0.7], [1.12, -0.76]];
  const ring = new Mesh(new LatheGeometry(profile.map(([r, z]) => new Vector2(r, z)), 200), metal);
  ring.rotation.x = Math.PI / 2; ring.castShadow = ring.receiveShadow = true; root.add(ring);

  const slice = new Shape(); slice.moveTo(0.06, 0); slice.absarc(0, 0, 0.98, -Math.PI / 6 + 0.02, Math.PI / 6 - 0.02); slice.lineTo(0.06, 0);
  const vane = new ExtrudeGeometry(slice, { depth: 0.03, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 3, curveSegments: 24 });
  const lacquer = new MeshStandardMaterial({ color: '#d8432f', metalness: 0.2, roughness: 0.38 });
  const vanes = Array.from({ length: 6 }, (_, i) => {
    const arm = new Group(), m = new Mesh(vane, lacquer);
    arm.rotation.z = (i * Math.PI) / 3; arm.position.z = -0.3; m.castShadow = m.receiveShadow = true; arm.add(m); root.add(arm); return m;
  });

  const open = spring();
  return {
    root, near: 0.6,
    frame({ p, dt, done }) {
      const wide = Math.max(open.to(done ? 0.8 : 0, 9, 0.72, dt), glide(0.08, 0.5, p)); // the button or the scroll, whichever is further
      for (const m of vanes) m.rotation.x = wide * Math.PI * 0.5;
    },
  };
}
````
