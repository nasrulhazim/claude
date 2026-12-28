# Checks

Two scripts for a hidden Chrome. They need Playwright (`npm i -D playwright-core`) and an installed Chrome, and never
touch the user's window. Edit the address and the selectors at the top. The graphics flags matter: without them a hidden
Chrome may draw in software, which is slow, and the page will rightly fall back to the flat hero.

| Check | Pass |
|---|---|
| Pictures of every state and scroll stage, looked at | Nothing covers the text, nothing pokes out, no hard edge |
| Screens: 1440x900, 1280x640, 1000x700, 390x844, 360x640 | Text, object and buttons do not collide |
| Reduced motion | Flat hero, 3D file not downloaded |
| Graphics context lost | Flat hero comes back |
| Frame times while scrolling | Median about 17 ms, few above 34 ms |
| `pictureJump` | Well under `rawScrollJump`; about 0.2 is smooth |

<!-- file: shots.mjs -->
````js
// node shots.mjs <url> <width> <height> <name>
import { chromium } from 'playwright-core';
const [url, w, h, name] = process.argv.slice(2), ACT = '#act', HERO = '.hero';
const browser = await chromium.launch({ channel: 'chrome', args: [process.platform === 'darwin' ? '--use-angle=metal' : '--use-gl=angle', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
page.on('pageerror', (e) => console.log('ERROR', e.message));
page.on('console', (m) => ['error', 'warning'].includes(m.type()) && console.log(m.text().slice(0, 300)));
const shot = (s) => page.screenshot({ path: `${name}-${s}.png` });
await page.goto(url); await page.waitForSelector('.scene.ready', { timeout: 10000 }).catch(() => console.log('3D did not start')); await page.waitForTimeout(800);
await shot('0-waiting'); await page.click(ACT); await page.waitForTimeout(1500); await shot('1-done');
const span = await page.evaluate((s) => document.querySelector(s).offsetHeight - innerHeight, HERO);
for (const f of [12, 25, 40, 55, 75, 88, 100]) { await page.evaluate((y) => scrollTo(0, y), (span * f) / 100); await page.waitForTimeout(900); await shot(`scroll-${String(f).padStart(3, '0')}`); }
console.log(name, await page.evaluate(() => ({ is3D: !!document.querySelector('.hero.gl'), sideways: document.documentElement.scrollWidth - innerWidth })));
await page.evaluate(() => { scrollTo(0, 0); document.querySelector('.scene').getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext(); }); await page.waitForTimeout(400);
console.log('graphics lost, still 3D:', await page.evaluate(() => !!document.querySelector('.hero.gl')));
const calm = await browser.newPage({ reducedMotion: 'reduce' }); let files = 0; calm.on('request', (r) => /engine|three/.test(r.url()) && files++);
await calm.goto(url); await calm.waitForTimeout(800);
console.log('reduced motion, 3D:', await calm.evaluate(() => !!document.querySelector('.hero.gl')), 'files loaded:', files);
await browser.close();
````

<!-- file: motion.mjs -->
````js
// node motion.mjs <url>   Scrolls in uneven wheel steps and measures frame times and how evenly the scene moves.
import { chromium } from 'playwright-core';
const browser = await chromium.launch({ channel: 'chrome', args: [process.platform === 'darwin' ? '--use-angle=metal' : '--use-gl=angle', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
await page.goto(process.argv[2]); await page.waitForSelector('.scene.ready'); await page.waitForTimeout(800); await page.mouse.move(720, 500);
await page.evaluate(() => { window.log = []; const s = document.querySelector('.stage'); const f = (t) => { log.push([t, +s.style.getPropertyValue('--p'), scrollY]); requestAnimationFrame(f); }; requestAnimationFrame(f); });
for (let i = 0; i < 32; i++) { await page.mouse.wheel(0, 100); await page.waitForTimeout(110); }
await page.waitForTimeout(900);
console.log(await page.evaluate(() => {
  const d = log.slice(1).map((x, i) => x.map((v, k) => v - log[i][k])), ms = d.map((x) => x[0]).sort((a, b) => a - b);
  // Largest change of speed between two frames, as a share of the top speed: 1 means it starts and stops dead.
  const jump = (k) => { const v = d.map((x) => x[k] / x[0]); return +(Math.max(...v.slice(1).map((x, i) => Math.abs(x - v[i]))) / Math.max(...v.map(Math.abs))).toFixed(2); };
  return { frames: d.length, medianMs: +ms[ms.length >> 1].toFixed(1), worstMs: +ms.at(-1).toFixed(1), over34ms: ms.filter((x) => x > 34).length, pictureJump: jump(1), rawScrollJump: jump(2) };
}));
await browser.close();
````
