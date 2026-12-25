# Flow Map Tool

The whole of `flow-map.mjs`. Extract it with the command in `flow-map.md`; do not retype it. Fix a bug
here, not in one project's copy, then extract it again. The code must never contain a line that starts
with three backticks.

```js
// Flow map: use case -> flow -> action -> mockup, for the current and the future state. No dependencies.
//   node flow-map.mjs init                 write a starter flows.json
//   node flow-map.mjs check [gate]         gates in order: cases, flows, actions, mockups (default: all)
//   node flow-map.mjs build                check, then write index.html
//   node flow-map.mjs promote <version>    after release: keep a copy in history/, the future becomes the current
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';

const GATES = ['cases', 'flows', 'actions', 'mockups'];
const SIDES = ['current', 'future'];
const KINDS = ['screen', 'sheet', 'offline', 'done'];
const ON = ['click', 'submit', 'scan', 'gesture', 'auto', 'push', 'offline'];
const list = (x) => (x == null ? [] : Array.isArray(x) ? x : [x]);

export function load(file) {
  const d = JSON.parse(readFileSync(file, 'utf8'));
  d.useCases ??= []; d.dropped ??= [];
  for (const s of SIDES) { d[s] ??= {}; d[s].screens ??= {}; d[s].actions ??= []; }
  return d;
}

// What happened to an action between the two states.
export function fate(d, a) {
  if (d.current.none) return 'New';
  const was = list(a.was).map((id) => d.current.actions.find((c) => c.id === id)).filter(Boolean);
  if (!was.length) return 'New';
  if (was.length > 1) return 'Joined';
  const c = was[0], from = (now, old) => list(d.future.screens[now]?.was).includes(old);
  return c.trigger === a.trigger && from(a.from, c.from) && from(a.to, c.to) && !a.why ? 'Same' : 'Changed';
}
export const heirs = (d, c) => d.future.actions.filter((a) => list(a.was).includes(c.id));

export function check(d, dir) {
  const out = [], bad = (gate, text) => out.push({ gate, text });
  const twice = (ids, what, gate) => ids.filter((x, i) => ids.indexOf(x) !== i).forEach((x) => bad(gate, `${what} ${x} is used twice`));

  // Gate 1: use cases
  if (!d.useCases.length) bad('cases', 'no use cases yet');
  twice(d.useCases.map((u) => u.id), 'use case', 'cases');
  for (const u of d.useCases) {
    for (const k of ['title', 'actor', 'goal', 'trigger', 'success']) if (!u[k]) bad('cases', `${u.id}: no ${k}`);
    if (!list(u.failure).length) bad('cases', `${u.id}: no failure case. Say what can go wrong and how the person recovers`);
    if (!u.current && !u.future) bad('cases', `${u.id}: has neither a current nor a future state`);
    if (!u.current && !d.current.none && !u.why) bad('cases', `${u.id}: new use case, say why`);
    if (!u.future && !u.why) bad('cases', `${u.id}: dropped use case, say why`);
    for (const s of SIDES) if (u[s] && !u[s].how) bad('cases', `${u.id}: no ${s}.how (one sentence on how it is done)`);
  }
  if (d.current.none === true) bad('cases', 'current.none must be a reason, not true');

  // Gate 2: flows, then gate 3: actions
  for (const s of SIDES) {
    const { screens, actions } = d[s], byId = Object.fromEntries(actions.map((a) => [a.id, a]));
    if (s === 'current' && d.current.none) { if (actions.length) bad('flows', 'current.none is set, but current has actions'); continue; }
    twice(actions.map((a) => a.id), `${s} action`, 'flows');
    for (const u of d.useCases) {
      const own = actions.filter((a) => list(a.uc).includes(u.id));
      if (!u[s]) { if (own.length) bad('flows', `${u.id}: no ${s} state, but ${own.length} ${s} actions name it`); continue; }
      const main = list(u[s].main).map((id) => byId[id] ?? bad('flows', `${u.id}: ${s} main route names unknown action ${id}`)).filter(Boolean);
      if (!list(u[s].main).length) bad('flows', `${u.id}: no ${s} main route`);
      main.slice(1).forEach((a, i) => { if (a.from !== main[i].to) bad('flows', `${u.id}: ${s} main route breaks at ${a.id}: "${main[i].trigger}" ends on ${main[i].to}, "${a.trigger}" starts on ${a.from}`); });
      for (const a of main) if (!list(a.uc).includes(u.id)) bad('flows', `${a.id}: on the main route of ${u.id} but its uc does not name it`);
    }
    for (const [k, x] of Object.entries(screens)) {
      if (!x.title) bad('flows', `${s} screen ${k}: no title`);
      if (!KINDS.includes(x.kind)) bad('flows', `${s} screen ${k}: kind must be ${KINDS.join(', ')}`);
    }
    for (const a of actions) {
      for (const k of ['from', 'to']) if (!screens[a[k]]) bad('flows', `${a.id}: ${k} names unknown ${s} screen ${a[k]}`);
      if (!list(a.uc).length) bad('flows', `${a.id}: belongs to no use case`);
      for (const id of list(a.uc)) if (!d.useCases.some((u) => u.id === id)) bad('flows', `${a.id}: unknown use case ${id}`);
    }
    // Every screen can be reached from where a use case starts.
    const seen = new Set(d.useCases.map((u) => byId[list(u[s]?.main)[0]]?.from).filter(Boolean));
    for (let n = -1; n !== seen.size;) { n = seen.size; for (const a of actions) if (seen.has(a.from)) seen.add(a.to); }
    for (const k of Object.keys(screens)) if (!seen.has(k)) bad('flows', `${s} screen ${k}: nothing leads here`);

    for (const a of actions) {
      if (!a.trigger) bad('actions', `${a.id}: no trigger (the exact words on the control)`);
      if (!ON.includes(a.on ?? 'click')) bad('actions', `${a.id}: on must be ${ON.join(', ')}`);
      if (!a.does) bad('actions', `${a.id} "${a.trigger}": does nothing. Say what the system does`);
      if (a.calls && !a.fails) bad('actions', `${a.id} "${a.trigger}": calls ${a.calls}, but nothing says what the person sees when it fails`);
      const twin = actions.find((b) => b !== a && b.from === a.from && b.trigger === a.trigger && b.to !== a.to);
      if (twin && a.id < twin.id) bad('actions', `${a.id} and ${twin.id}: "${a.trigger}" on ${a.from} goes to two places. Put the condition in the trigger`);
    }
    for (const [k, x] of Object.entries(screens)) if (['screen', 'sheet'].includes(x.kind) && !x.end && !actions.some((a) => a.from === k)) bad('actions', `${s} screen ${k}: dead end. Add its actions, or say why in end`);
    if (s === 'current' && d.root) for (const a of actions) {
      const [file, line] = (a.src ?? '').split(':'), path = join(dir, d.root, file);
      if (!file || !existsSync(path) || !(+line >= 1 && +line <= readFileSync(path, 'utf8').split('\n').length)) bad('actions', `${a.id} "${a.trigger}": src must be file:line in the code (${a.src ?? 'none'})`);
    }
  }

  // Gate 3, both states together: nothing from today may disappear in silence.
  if (!d.current.none) {
    const gone = Object.fromEntries(d.dropped.map((x) => [x.id, x]));
    for (const x of d.dropped) {
      if (!x.why) bad('actions', `dropped ${x.id}: say why, or where it went`);
      if (!d.current.screens[x.id] && !d.current.actions.some((a) => a.id === x.id)) bad('actions', `dropped ${x.id}: no such current action or screen`);
    }
    for (const a of d.current.actions) {
      const h = heirs(d, a);
      if (!h.length && !gone[a.id]) bad('actions', `${a.id} "${a.trigger}": in the current state, but nothing says where it went`);
      if (h.length && gone[a.id]) bad('actions', `${a.id} "${a.trigger}": dropped and kept (${h.map((x) => x.id)}) at the same time`);
    }
    const kept = new Set(Object.values(d.future.screens).flatMap((x) => list(x.was)));
    for (const [k, x] of Object.entries(d.current.screens)) if (!kept.has(k) && !gone[k]) bad('actions', `current screen ${k} "${x.title}": nothing says where it went`);
    for (const k of kept) if (!d.current.screens[k]) bad('actions', `a future screen was "${k}", which is not a current screen`);
    for (const a of d.future.actions) {
      for (const id of list(a.was)) if (!d.current.actions.some((c) => c.id === id)) bad('actions', `${a.id}: was names unknown current action ${id}`);
      if (['Changed', 'Joined'].includes(fate(d, a)) && !a.why) bad('actions', `${a.id} "${a.trigger}": ${fate(d, a).toLowerCase()}, say why`);
    }
  }
  // The full list of pages in the code (routes, screen classes): each is on the map or left out with a reason.
  const covered = new Set(Object.values(d.current.screens).flatMap((x) => list(x.covers)));
  for (const n of list(d.inventory)) if (!covered.has(n) && !d.excluded?.[n]) bad('actions', `not on the map: ${n}`);

  // Gate 4: mockups come last, and every control on them is an action.
  for (const s of SIDES) for (const [k, x] of Object.entries(d[s].screens)) {
    if (!['screen', 'sheet'].includes(x.kind)) continue;
    if (!x.mockup) { if (!x.noMockup) bad('mockups', `${s} screen ${k}: no ${s === 'current' ? 'screenshot' : 'mockup'}`); continue; }
    if (!existsSync(join(dir, x.mockup))) { bad('mockups', `${s} screen ${k}: file not found: ${x.mockup}`); continue; }
    if (extname(x.mockup) !== '.html') continue;
    const html = readFileSync(join(dir, x.mockup), 'utf8'), on = new Set();
    for (const [tag] of html.matchAll(/<(?:button|a)\b[^>]*>/g)) if (!/data-(action|inert)=/.test(tag)) bad('mockups', `${s} screen ${k}: a control has no action: ${tag.slice(0, 80)}`);
    for (const [, ids] of html.matchAll(/data-action="([^"]*)"/g)) for (const id of ids.split(/\s+/)) {
      on.add(id);
      if (d[s].actions.find((a) => a.id === id)?.from !== k) bad('mockups', `${s} screen ${k}: data-action ${id} is not an action of this screen`);
    }
    for (const a of d[s].actions) if (a.from === k && !['auto', 'push', 'offline'].includes(a.on) && !on.has(a.id)) bad('mockups', `${s} screen ${k}: ${a.id} "${a.trigger}" is not on the mockup`);
  }
  return out;
}

export function promote(d) {
  const id = (x) => x.replace(/^F-/, 'C-'), next = structuredClone(d);
  const strip = ({ was, why, ...x }) => x, live = ({ mockup, noMockup, ...x }) => strip(x); // the new current needs a screenshot of the real thing
  next.useCases = d.useCases.filter((u) => u.future).map(({ why, ...u }) => ({ ...u, current: { ...u.future, main: u.future.main.map(id) } }));
  next.current = { screens: Object.fromEntries(Object.entries(d.future.screens).map(([k, x]) => [k, live(x)])), actions: d.future.actions.map((a) => ({ ...strip(a), id: id(a.id) })) };
  next.future = { screens: Object.fromEntries(Object.entries(d.future.screens).map(([k, x]) => [k, { ...strip(x), was: [k] }])), actions: d.future.actions.map((a) => ({ ...strip(a), was: [id(a.id)] })) };
  next.dropped = [];
  return next;
}

const MIME = { '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml' };
const uri = (path) => `data:${MIME[extname(path).toLowerCase()]};base64,${readFileSync(path, 'base64')}`;
// Mockups often share a stylesheet: take linked CSS and local pictures into the page.
const css = (path) => readFileSync(path, 'utf8').replace(/@import\s+(?:url\()?["']?([^"')\s]+)["']?\)?[^;]*;/g, (all, f) => (existsSync(join(dirname(path), f)) ? css(join(dirname(path), f)) : ''));
const inline = (path) => readFileSync(path, 'utf8')
  .replace(/<link\b[^>]*href="([^"]+\.css)"[^>]*>/g, (all, f) => (existsSync(join(dirname(path), f)) ? `<style>${css(join(dirname(path), f))}</style>` : ''))
  .replace(/(<img\b[^>]*\ssrc=")([^":]+)"/g, (all, a, f) => (MIME[extname(f).toLowerCase()] && existsSync(join(dirname(path), f)) ? `${a}${uri(join(dirname(path), f))}"` : all));

export function page(d, dir, problems) {
  const files = {};
  for (const s of SIDES) for (const x of Object.values(d[s].screens)) if (x.mockup && existsSync(join(dir, x.mockup))) {
    files[x.mockup] = extname(x.mockup) === '.html' ? { html: inline(join(dir, x.mockup)) } : { src: uri(join(dir, x.mockup)) };
  }
  const { root, inventory, excluded, ...pub } = structuredClone(d);
  pub.future.actions.forEach((a) => { a.fate = fate(d, a); });
  pub.current.actions.forEach((a) => { const h = heirs(d, a); a.heirs = h.map((x) => x.id); a.fate = h.length ? (h.some((x) => fate(d, x) === 'Same') ? 'Same' : fate(d, h[0])) : d.dropped.some((x) => x.id === a.id) ? 'Dropped' : 'Lost'; });
  const data = JSON.stringify({ ...pub, files, problems }).replaceAll('<', '\\u003c');
  const plain = (x) => String(x ?? '').replace(/[&<>"]/g, ''), name = plain(d.product) || 'Product';
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${name} flow map</title>
<meta name="claude:search" content="A flow map of ${name}: each use case with its flow, every button and what it does, and the screen it sits on, for the current and the future state side by side. Pan and zoom the canvas, tap a button to follow it, or read the same thing as tables of actions and changes.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@600&display=swap">
<style>${CSS}</style></head><body>
<header><h1>${name} <small>${plain(d.version)}</small></h1><nav role="tablist" aria-label="View"><button role="tab" data-view="map">Map</button><button role="tab" data-view="actions">Actions</button><button role="tab" data-view="changes">Changes</button></nav>
<div class="tools"><select id="uc" aria-label="Go to a use case"></select><select id="side" aria-label="Which state"><option value="both">Current and future</option><option value="current">Current only</option><option value="future">Future only</option></select></div></header>
<main><section id="map"><div id="world"></div><div class="zoom" role="group" aria-label="Zoom"><button id="out" aria-label="Zoom out">&minus;</button><button id="fit">Fit</button><button id="in" aria-label="Zoom in">+</button></div></section><section id="actions" class="doc" hidden></section><section id="changes" class="doc" hidden></section></main>
<script>const D=${data};
${CLIENT}</script></body></html>`;
}

const CSS = `:root{color-scheme:light dark;--bg:light-dark(#fff,#0a0d18);--ink:light-dark(#10131c,#eef1fb);--soft:light-dark(#525a6b,#a5aec4);--line:light-dark(#d4d8e2,#2b3248);--card:light-dark(#fff,#141a2b);--cur:light-dark(#f0eee9,#1c1b1a);--fut:light-dark(#eaf0ff,#0f1a3a);--key:light-dark(#1240e0,#8aa6ff);--on:light-dark(#fff,#0a0d18);--strip:#1240e0}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}html,body{height:100%}
body{margin:0;display:flex;flex-direction:column;background:var(--bg);color:var(--ink);font:15px/1.45 Inter,system-ui,sans-serif}
h1,h2,h3,p,ul,dl,dd{margin:0;padding:0}h1,h2,h3{font-family:"Space Grotesk",Inter,sans-serif;font-weight:600;line-height:1.15}
button,select{font:inherit;color:inherit;cursor:pointer}:focus-visible{outline:3px solid var(--key);outline-offset:2px}
header{background:var(--strip);color:#fff;display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;padding:8px 16px}
header h1{font-size:20px;margin-right:auto}h1 small{font:400 14px Inter,sans-serif;margin-left:6px}nav{display:flex;gap:2px}
nav button{min-height:44px;padding:0 14px;border:0;background:none;color:#fff;border-radius:6px;font-weight:500}nav [aria-selected=true]{background:#fff;color:var(--strip)}
.tools{display:flex;gap:8px;max-width:100%}select{min-height:44px;font-size:16px;max-width:250px;border:1px solid #fff8;border-radius:6px;background:var(--strip);color:#fff;padding:0 8px}option{background:var(--card);color:var(--ink)}
main{flex:1;min-height:0;position:relative}main>section{position:absolute;inset:0}[hidden]{display:none!important}
#map{overflow:hidden;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}#map.drag{cursor:grabbing}
#world{position:absolute;transform-origin:0 0;width:max-content;padding:40px;display:grid;gap:72px}
.zoom{position:absolute;right:16px;bottom:16px;display:flex;background:var(--card);border:1px solid var(--line);border-radius:8px}.zoom button{min-width:48px;min-height:48px;border:0;background:none;font-weight:600}
.uc{display:flex;gap:32px;align-items:flex-start}.case{width:360px;flex:none;display:grid;gap:14px}.case h2{font-size:30px}.case p,.case dd{color:var(--soft)}.case dt{font-weight:600;margin-top:10px}.case dd+dd{margin-top:4px}
.lanes{display:grid;gap:16px}.lane{padding:20px 24px 28px;border-radius:10px;background:var(--cur)}.lane.future{background:var(--fut)}
.lane>h3{font-size:19px}.lane>p{max-width:76ch;color:var(--soft);margin:4px 0 18px}
.route{display:flex;align-items:flex-start}.col{width:280px;flex:none;display:grid;gap:18px}.next{width:96px;flex:none;padding:120px 8px 0;text-align:center;color:var(--key);font-size:13px;font-weight:600;overflow-wrap:break-word}.next svg{display:block;width:100%;margin-top:6px}
.also{display:flex;gap:40px;margin-top:28px}.also h4{margin:0 0 10px;font-size:15px}.also div div{display:flex;gap:16px;align-items:flex-start}.also .node{width:280px;flex:none}
.node{background:var(--card);border:1px solid var(--line);border-radius:10px;overflow:hidden;scroll-margin:40px}.node.sheet{border-style:dashed}.node.hit{outline:5px solid var(--key)}
.shot{display:block;width:100%;background:var(--bg);border-bottom:1px solid var(--line);overflow:hidden}.shot img{display:block;width:100%;height:auto;pointer-events:none}.none{padding:28px 14px;color:var(--soft);font-size:13px}
.node h4{margin:0;padding:12px 14px 4px;font:600 16px/1.2 "Space Grotesk",Inter,sans-serif}.node>small{display:block;padding:0 14px 8px;color:var(--soft);font-size:13px}
.act{display:block;width:100%;text-align:left;border:0;border-top:1px solid var(--line);background:none;padding:9px 14px}.act:hover{background:var(--fut)}.act b{font-weight:600}.act.main b{color:var(--key)}.act span{display:block;font-size:13px;color:var(--soft)}
.f{display:inline-block;font-size:12.5px;font-weight:600;border:1px solid currentColor;border-radius:4px;padding:0 5px;margin-left:4px;color:var(--soft)}.f.New,.f.Joined,.f.Changed{color:var(--key)}.f.Dropped,.f.Lost{color:light-dark(#a3200d,#ff9c8a)}
.doc{overflow:auto;padding:28px max(16px,4vw) 64px}.doc>*{max-width:1240px}.doc h2{font-size:32px;margin-bottom:8px}.doc h3{font-size:21px;margin-top:36px;margin-bottom:8px}.doc p{color:var(--soft);max-width:70ch}
.nums{display:flex;flex-wrap:wrap;gap:12px 40px;margin-top:20px}.nums b{display:block;font:600 40px/1 "Space Grotesk",Inter,sans-serif;color:var(--key)}
table{width:100%;border-collapse:collapse;font-size:14px}th{text-align:left;font-weight:600;border-bottom:2px solid var(--ink)}th,td{padding:8px 14px 8px 0;vertical-align:top}td{border-bottom:1px solid var(--line);overflow-wrap:anywhere}td button{border:0;background:none;padding:0;text-align:left;color:var(--key);font-weight:600;min-height:28px}
@media(max-width:760px){header h1{flex-basis:100%}.tools{width:100%}select{flex:1}thead{display:none}tr{display:grid;padding:10px 0;border-bottom:1px solid var(--line)}td{border:0;padding:2px 0}td:not(:empty)::before{content:attr(data-l) ": ";color:var(--soft)}}
@media(prefers-reduced-motion:no-preference){#world.fly{transition:transform .35s ease-out}}`;

const CLIENT = String.raw`{
const $=s=>document.querySelector(s),L=x=>x==null?[]:Array.isArray(x)?x:[x];
const E=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const SIDE={current:'Current',future:'Future'},plain=D.current.none;
const find=(s,id)=>D[s].actions.find(a=>a.id===id),title=(s,k)=>D[s].screens[k]?.title??k;
const tag=f=>plain||!f||f==='Same'?'':'<i class="f '+f+'" style="font-style:normal">'+f+'</i>';
const shot=(s,k)=>{const x=D[s].screens[k],m=D.files[x.mockup];
  if(m?.src)return '<span class="shot"><img alt="'+E(x.title)+', '+s+'" src="'+m.src+'"></span>';
  if(m?.html)return '<div class="shot" data-html="'+E(x.mockup)+'" data-w="'+(x.width||390)+'"></div>';
  return x.kind==='done'||x.kind==='offline'?'':'<div class="shot none">'+E(x.noMockup||'No mockup yet')+'</div>'};
const kind={screen:'Screen',sheet:'Popup',offline:'Outside the system',done:'Leaves the flow'};
const node=(u,s,k,main)=>{const x=D[s].screens[k];return '<article class="node '+x.kind+'" id="'+[u.id,s,k].map(E).join('--')+'">'+shot(s,k)+'<h4>'+E(x.title)+'</h4><small>'+kind[x.kind]+(x.note?'. '+E(x.note):'')+'</small>'+
  D[s].actions.filter(a=>a.from===k&&L(a.uc).includes(u.id)).map(a=>'<button class="act'+(main.includes(a.id)?' main':'')+'" data-go="'+E([u.id,s,a.to].join('--'))+'"><b>'+E(a.trigger)+'</b>'+tag(a.fate)+'<span>'+E(a.does)+(a.to===k?'':' &rarr; '+E(title(s,a.to)))+'</span>'+(a.fails?'<span>If it fails: '+E(a.fails)+'</span>':'')+'</button>').join('')+'</article>'};
const lane=(u,s)=>{const me=u[s];if(!me)return '<div class="lane '+s+'" data-side="'+s+'"><h3>'+SIDE[s]+'</h3><p>'+(s==='current'?(plain?E(plain):'Not possible today. '):'Dropped. ')+E(u.why)+'</p></div>';
  const main=L(me.main),acts=D[s].actions.filter(a=>L(a.uc).includes(u.id)),steps=main.map(id=>find(s,id)).filter(Boolean),cols=[...new Set(steps.flatMap(a=>[a.from,a.to]))],put=new Set(cols),under=Object.fromEntries(cols.map(c=>[c,[]]));
  for(let n=-1;n!==put.size;){n=put.size;for(const c of cols)for(const p of[c,...under[c]])for(const a of acts)if(a.from===p&&!put.has(a.to)){put.add(a.to);under[c].push(a.to)}}
  for(const a of acts)for(const k of[a.from,a.to])if(!put.has(k)&&cols[0]){put.add(k);under[cols[0]].push(k)}
  return '<div class="lane '+s+'" data-side="'+s+'"><h3>'+SIDE[s]+': '+steps.length+' steps, '+put.size+' screens, '+acts.length+' actions</h3><p>'+E(me.how)+'</p><div class="route">'+cols.map((c,i)=>{const a=steps.find(a=>a.from===c&&a.to===cols[i+1]);return '<div class="col">'+node(u,s,c,main)+'</div>'+(cols[i+1]?'<div class="next">'+E(a?.trigger??'')+'<svg viewBox="0 0 80 14" aria-hidden="true"><path d="M0 7h72M64 1l9 6-9 6" fill="none" stroke="currentColor" stroke-width="2.5"/></svg></div>':'')}).join('')+'</div>'+(put.size>cols.length?'<div class="also">'+cols.filter(c=>under[c].length).map(c=>'<div><h4>Also from '+E(title(s,c))+'</h4><div>'+under[c].map(k=>node(u,s,k,main)).join('')+'</div></div>').join('')+'</div>':'')+'</div>'};
$('#world').innerHTML=D.useCases.map(u=>'<section class="uc" id="'+E(u.id)+'"><div class="case"><h2>'+E(u.title)+'</h2><p>'+E(u.goal)+'</p><dl><dt>'+E(u.id)+', '+E(u.actor)+'</dt><dd>Starts when: '+E(u.trigger)+'</dd><dt>Done when</dt><dd>'+E(u.success)+'</dd><dt>If it goes wrong</dt>'+L(u.failure).map(f=>'<dd>'+E(f)+'</dd>').join('')+(L(u.brs).length?'<dt>Requirements</dt><dd>'+E(L(u.brs).join(', '))+'</dd>':'')+'</dl></div><div class="lanes">'+(plain?['future']:['current','future']).map(s=>lane(u,s)).join('')+'</div></section>').join('');
for(const h of document.querySelectorAll('[data-html]')){const w=+h.dataset.w,r=document.createElement('div'),sh=(h.append(r),r.attachShadow({mode:'open'}));r.style.cssText='width:'+w+'px;zoom:'+278/w;
  sh.innerHTML=D.files[h.dataset.html].html.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<!doctype[^>]*>|<\/?(html|head)\b[^>]*>/gi,'').replace(/<(\/?)body\b/gi,'<$1div class="body"').replace(/<\/div class="body"/g,'</div').replace(/:root/g,':host').replace(/(^|[},\s])body(?=[\s,{])/g,'$1.body');
  sh.addEventListener('click',e=>{const t=e.target.closest('[data-action],a');if(!t)return;e.preventDefault();const n=h.closest('.node').id.split('--'),a=L(t.dataset.action?.split(' ')).map(i=>find(n[1],i)).find(a=>a&&L(a.uc).includes(n[0]));if(a&&!moved)go([n[0],n[1],a.to].join('--'))})}

// Pan and zoom
const map=$('#map'),world=$('#world');let x=0,y=0,z=1,moved=false,used=false;const pts=new Map();
const draw=fly=>{world.classList.toggle('fly',!!fly);world.style.transform='translate('+x+'px,'+y+'px) scale('+z+')'};
const zoom=(f,cx=map.clientWidth/2,cy=map.clientHeight/2,fly)=>{const n=Math.min(3,Math.max(.03,z*f));x=cx-(cx-x)*n/z;y=cy-(cy-y)*n/z;z=n;draw(fly)};
const box=el=>{const a=el.getBoundingClientRect(),b=world.getBoundingClientRect(),k=b.width/world.offsetWidth;return{l:(a.left-b.left)/k,t:(a.top-b.top)/k,w:a.width/k,h:a.height/k}};
const show=(el,max=1,min=.03,fly=true,top)=>{const b=box(el),W=map.clientWidth,H=map.clientHeight;z=Math.max(min,Math.min(max,(W-40)/b.w,top?9:(H-40)/b.h));x=b.w*z>W-40?20-b.l*z:(W-b.w*z)/2-b.l*z;y=b.h*z>H-40||top?20-b.t*z:(H-b.h*z)/2-b.t*z;draw(fly)};
const go=id=>{const el=document.getElementById(id);if(!el)return;document.querySelectorAll('.hit').forEach(n=>n.classList.remove('hit'));el.classList.add('hit');const k=z;show(el,Math.max(k,.6),Math.max(k,.6))};
map.addEventListener('pointerdown',e=>{if(e.target.closest('.zoom'))return;pts.set(e.pointerId,[e.clientX,e.clientY]);moved=false;used=true;world.classList.remove('fly')});
addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const q=[e.clientX,e.clientY];if(!moved&&Math.hypot(q[0]-p[0],q[1]-p[1])<5)return;moved=true;map.classList.add('drag');
  if(pts.size===2){const o=[...pts].find(([i])=>i!==e.pointerId)[1],r=map.getBoundingClientRect(),d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);x+=(q[0]-p[0])/2;y+=(q[1]-p[1])/2;zoom(d(q,o)/(d(p,o)||1),(q[0]+o[0])/2-r.left,(q[1]+o[1])/2-r.top)}else{x+=q[0]-p[0];y+=q[1]-p[1];draw()}pts.set(e.pointerId,q)});
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{pts.delete(e.pointerId);if(!pts.size){map.classList.remove('drag');setTimeout(()=>{moved=false})}});
map.addEventListener('wheel',e=>{e.preventDefault();const r=map.getBoundingClientRect();if(e.ctrlKey||e.metaKey)zoom(Math.exp(-e.deltaY*.01),e.clientX-r.left,e.clientY-r.top);else{x-=e.deltaX;y-=e.deltaY;draw()}},{passive:false});
map.addEventListener('scroll',()=>{map.scrollTop=map.scrollLeft=0});
world.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b&&!moved)go(b.dataset.go)});
$('#in').onclick=()=>zoom(1.4,undefined,undefined,1);$('#out').onclick=()=>zoom(1/1.4,undefined,undefined,1);$('#fit').onclick=()=>show(world);

// The same map as tables
const cell=(l,h)=>'<td data-l="'+l+'">'+h+'</td>',link=(u,s,a)=>'<button data-open="'+E([u,s,a.from].join('--'))+'">'+E(a.trigger)+'</button>';
const table=(h,rows)=>rows.length?'<table><thead><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((c,i)=>cell(h[i],c)).join('')+'</tr>').join('')+'</tbody></table>':'<p>None.</p>';
$('#actions').innerHTML='<h2>Every action</h2><p>What each button or event does, where it leads and what the person sees when it fails.</p>'+(plain?['future']:['current','future']).map(s=>'<div data-side="'+s+'">'+D.useCases.filter(u=>u[s]).map(u=>'<h3>'+SIDE[s]+': '+E(u.title)+'</h3>'+table(['Action','On screen','Trigger','What happens','Goes to','If it fails'],D[s].actions.filter(a=>L(a.uc).includes(u.id)).map(a=>[E(a.id)+(L(u[s].main).includes(a.id)?', main route':''),E(title(s,a.from)),link(u.id,s,a),E(a.does),a.to===a.from?'Stays here':E(title(s,a.to)),E(a.fails)]))).join('')+'</div>').join('');
const FA=D.future.actions,CA=D.current.actions,count=(s,k)=>k==='screens'?Object.values(D[s].screens).filter(x=>['screen','sheet'].includes(x.kind)).length:k==='cases'?D.useCases.filter(u=>u[s]).length:D[s].actions.length;
const why=id=>D.dropped.find(x=>x.id===id)?.why;
const open=D.problems.length?'<h3>Still open</h3>'+table(['Gate','What is missing'],D.problems.map(p=>[p.gate,E(p.text)])):'';
$('#changes').innerHTML='<h2>'+(plain?'What will be built':'What changes, and where everything went')+'</h2><p>'+(plain?E(plain):(n=>n?n+' current '+(n===1?'action has':'actions have')+' no answer yet. The rest are kept, changed, joined or dropped with a reason.':'Every current action is kept, changed, joined or dropped with a reason.')(CA.filter(a=>a.fate==='Lost').length))+'</p><div class="nums">'+[['Use cases','cases'],['Screens and popups','screens'],['Actions','actions']].map(([t,k])=>'<div><b>'+(plain?'':count('current',k)+' &rarr; ')+count('future',k)+'</b>'+t+'</div>').join('')+'</div>'+open+
(plain?'':'<h3>Use cases</h3>'+table(['Use case','Current','Future','Why'],D.useCases.map(u=>[E(u.id)+' '+E(u.title),E(u.current?.how??'Not possible today'),E(u.future?.how??'Dropped'),E(u.why)]))+
'<h3>Screens</h3>'+table(['Future','Was','Why'],Object.entries(D.future.screens).filter(([,x])=>!(L(x.was).length===1&&title('current',L(x.was)[0])===x.title&&!x.why)).map(([,x])=>[E(x.title),L(x.was).map(k=>E(title('current',k))).join(', ')||'New',E(x.why)]))+
'<h3>Actions changed, joined or new</h3>'+table(['Future action','Result','Was','Why'],FA.filter(a=>a.fate!=='Same').map(a=>[link(L(a.uc)[0],'future',a)+' on '+E(title('future',a.from)),a.fate,L(a.was).map(id=>{const c=find('current',id);return E(c.trigger)+' ('+E(title('current',c.from))+')'}).join('; '),E(a.why)]))+
'<h3>Lost: nobody has said where these went</h3>'+table(['Current','On screen'],CA.filter(a=>a.fate==='Lost').map(a=>[link(L(a.uc)[0],'current',a),E(title('current',a.from))]))+'<h3>Dropped</h3>'+table(['Current','Why, or where it went'],[...CA.filter(a=>a.fate==='Dropped').map(a=>[link(L(a.uc)[0],'current',a)+' on '+E(title('current',a.from)),E(why(a.id))]),...Object.keys(D.current.screens).filter(why).map(k=>['Screen: '+E(title('current',k)),E(why(k))])]));

const view=v=>{for(const b of document.querySelectorAll('[data-view]'))b.setAttribute('aria-selected',b.dataset.view===v);for(const s of['map','actions','changes'])$('#'+s).hidden=s!==v;$('.tools').hidden=v==='changes';$('#uc').hidden=v!=='map'};
const route=()=>{const h=location.hash.slice(1);view(['map','actions','changes'].includes(h)?h:'map')};
document.addEventListener('click',e=>{const v=e.target.closest('[data-view]'),o=e.target.closest('[data-open]');if(v){history.replaceState(null,'','#'+v.dataset.view);view(v.dataset.view)}if(o){history.replaceState(null,'','#map');$('#side').value='both';side();view('map');go(o.dataset.open)}});
const side=()=>{const v=$('#side').value;for(const l of document.querySelectorAll('[data-side]'))l.hidden=v!=='both'&&l.dataset.side!==v};
if(plain)$('#side').hidden=true;$('#side').onchange=side;
$('#uc').innerHTML='<option value="">All use cases</option>'+D.useCases.map(u=>'<option value="'+E(u.id)+'">'+E(u.title)+'</option>').join('');
$('#uc').onchange=e=>e.target.value?show(document.getElementById(e.target.value),1,.35,true,true):show(world);
addEventListener('hashchange',route);route();
const start=()=>show(document.querySelector('.uc'),.6,.42,false,true);start();document.fonts?.ready.then(()=>used||start());
}`;

const STARTER = {
  product: 'Product name', version: '0.1.0',
  useCases: [{ id: 'UC-01', title: '', actor: '', goal: '', trigger: '', success: '', failure: [''], brs: ['BR-01'], why: '', current: { how: '', main: ['C-01'] }, future: { how: '', main: ['F-01'] } }],
  current: { screens: { start: { title: '', kind: 'screen', mockup: 'current/start.webp' } }, actions: [{ id: 'C-01', uc: ['UC-01'], from: 'start', trigger: '', on: 'click', does: '', to: 'start', src: '' }] },
  future: { screens: { start: { title: '', kind: 'screen', mockup: 'future/start.html', was: ['start'] } }, actions: [{ id: 'F-01', uc: ['UC-01'], from: 'start', trigger: '', on: 'click', does: '', calls: '', fails: '', to: 'start', was: ['C-01'], why: '' }] },
  dropped: [],
};

if (process.argv[1] && resolve(process.argv[1]) === import.meta.filename) {
  const [, , cmd = 'check', arg] = process.argv, dir = dirname(import.meta.filename), file = join(dir, 'flows.json');
  const save = (p, x) => writeFileSync(p, `${JSON.stringify(x, null, 2)}\n`);
  if (cmd === 'init') {
    if (existsSync(file)) { console.error('flows.json is already here'); process.exit(1); }
    for (const s of SIDES) mkdirSync(join(dir, s), { recursive: true });
    save(file, STARTER); console.log('Wrote flows.json'); process.exit(0);
  }
  if (!['check', 'build', 'promote'].includes(cmd) || (cmd === 'check' && arg && !GATES.includes(arg))) { console.error(`Use: init | check [${GATES.join('|')}] | build | promote <version>`); process.exit(2); }
  const d = load(file), upto = cmd === 'check' && arg ? GATES.indexOf(arg) : 3;
  const problems = check(d, dir).filter((p) => GATES.indexOf(p.gate) <= upto);
  for (const g of GATES.slice(0, upto + 1)) { const p = problems.filter((x) => x.gate === g); console.log(`${p.length ? 'OPEN' : 'PASS'} ${g}${p.map((x) => `\n  - ${x.text}`).join('')}`); }
  if (cmd === 'build') { writeFileSync(join(dir, 'index.html'), page(d, dir, problems)); console.log('Wrote index.html'); }
  if (cmd === 'promote') {
    const old = join(dir, 'history', `${arg}.json`);
    if (problems.length || !arg || !/^[\w.-]+$/.test(arg) || existsSync(old)) { console.error(problems.length ? 'Not promoted: gates are still open' : 'Not promoted: give a new version, such as 1.4.0'); process.exit(1); }
    mkdirSync(join(dir, 'history'), { recursive: true }); save(old, d); save(file, { ...promote(d), version: arg });
    console.log(`Kept history/${arg}.json. The future state is now the current state. Take new screenshots into current/ and fill in src`);
  }
  process.exitCode = problems.length ? 1 : 0;
}
```
