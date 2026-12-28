// Flow map: requirement -> use case -> flow -> action -> mockup, for the current and the future state. No dependencies.
//   node flow-map.mjs init                 write a starter flows.json
//   node flow-map.mjs check [gate]         gates in order: cases, flows, actions, mockups, audit (default: all)
//   node flow-map.mjs audit <pass>         print the worksheet for tally, reverse or walk
//   node flow-map.mjs build                check, then write index.html (needs flow-map-viewer.html beside this file)
//   node flow-map.mjs promote <version>    after release: keep a copy in history/, the future becomes the current
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';

const GATES = ['cases', 'flows', 'actions', 'mockups', 'audit'];
const PASSES = { tally: 'Requirement to mockup', reverse: 'Mockup back to requirement', walk: 'Walk every use case' };
const SIDES = ['current', 'future'];
const KINDS = ['screen', 'sheet', 'offline', 'done'];
const ON = ['click', 'submit', 'scan', 'gesture', 'auto', 'push', 'offline'];
const list = (x) => (x == null ? [] : Array.isArray(x) ? x : [x]);

export function load(file) {
  const d = JSON.parse(readFileSync(file, 'utf8'));
  for (const k of ['requirements', 'useCases', 'dropped', 'audits']) d[k] ??= [];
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
// Changes whenever the map or a mockup changes, so an old audit cannot vouch for a new design.
export function fingerprint(d, dir) {
  const h = createHash('sha256').update(JSON.stringify([d.requirements, d.useCases, d.current, d.future, d.dropped]));
  for (const s of SIDES) for (const x of Object.values(d[s].screens)) for (const m of [x.mockup, ...list(x.states).map((v) => v.mockup)]) if (m && existsSync(join(dir, m))) h.update(readFileSync(join(dir, m)));
  return h.digest('hex').slice(0, 10);
}
export const heirs = (d, c) => d.future.actions.filter((a) => list(a.was).includes(c.id));

export function check(d, dir) {
  const out = [], bad = (gate, text) => out.push({ gate, text });
  const twice = (ids, what, gate) => ids.filter((x, i) => ids.indexOf(x) !== i).forEach((x) => bad(gate, `${what} ${x} is used twice`));

  // Gate 1: requirements and use cases tally
  const reqs = Object.fromEntries(d.requirements.map((q) => [q.id, q])), claimed = new Set(d.useCases.filter((u) => u.future).flatMap((u) => list(u.brs)));
  if (!d.requirements.length) bad('cases', 'no requirements yet. List them first: the audit has nothing to compare with');
  twice(d.requirements.map((q) => q.id), 'requirement', 'cases');
  for (const q of d.requirements) {
    if (!q.text) bad('cases', `${q.id}: no text`);
    if (!q.out && !q.expect) bad('cases', `${q.id}: no expect. Say what a person must see or be able to do`);
    if (!q.out && !claimed.has(q.id)) bad('cases', `${q.id} "${q.text}": no use case covers it`);
    if (q.out && claimed.has(q.id)) bad('cases', `${q.id}: marked out, but a use case covers it`);
  }
  if (!d.useCases.length) bad('cases', 'no use cases yet');
  twice(d.useCases.map((u) => u.id), 'use case', 'cases');
  for (const u of d.useCases) {
    for (const k of ['title', 'actor', 'goal', 'trigger', 'success']) if (!u[k]) bad('cases', `${u.id}: no ${k}`);
    if (!list(u.failure).length) bad('cases', `${u.id}: no failure case. Say what can go wrong and how the person recovers`);
    if (u.future && !list(u.brs).length) bad('cases', `${u.id}: serves no requirement. Add the requirement, or drop the use case`);
    for (const id of list(u.brs)) if (!reqs[id]) bad('cases', `${u.id}: unknown requirement ${id}`);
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
  // Every requirement ends on an action or a screen of a use case that claims it.
  for (const q of d.requirements) if (!q.out) {
    if (!list(q.met).length) bad('actions', `${q.id} "${q.text}": no action or screen meets it`);
    for (const id of list(q.met)) {
      const a = d.future.actions.find((x) => x.id === id), ucs = a ? list(a.uc) : d.future.screens[id] ? d.future.actions.filter((x) => [x.from, x.to].includes(id)).flatMap((x) => list(x.uc)) : null;
      if (!ucs) bad('actions', `${q.id}: met names unknown action or screen ${id}`);
      else if (!d.useCases.some((u) => ucs.includes(u.id) && list(u.brs).includes(q.id))) bad('actions', `${q.id}: ${id} is not part of a use case that covers it`);
    }
  }
  // The full list of pages in the code (routes, screen classes): each is on the map or left out with a reason.
  const covered = new Set(Object.values(d.current.screens).flatMap((x) => list(x.covers)));
  for (const n of list(d.inventory)) if (!covered.has(n) && !d.excluded?.[n]) bad('actions', `not on the map: ${n}`);

  // Gate 4: mockups come last, and every control on them is an action.
  for (const s of SIDES) for (const [k, x] of Object.entries(d[s].screens)) {
    if (!['screen', 'sheet'].includes(x.kind)) continue;
    // A redesign shows today's screen beside the new one, so a replaced screen always has its picture.
    if (s === 'current' && !x.mockup && Object.values(d.future.screens).some((f) => list(f.was).includes(k))) { bad('mockups', `current screen ${k}: a future screen replaces it, so it needs a screenshot`); continue; }
    if (!x.mockup) { if (!x.noMockup) bad('mockups', `${s} screen ${k}: no ${s === 'current' ? 'screenshot' : 'mockup'}`); continue; }
    if (!existsSync(join(dir, x.mockup))) { bad('mockups', `${s} screen ${k}: file not found: ${x.mockup}`); continue; }
    for (const v of list(x.states)) if (!v.mockup || !existsSync(join(dir, v.mockup))) bad('mockups', `${s} screen ${k}, ${v.name}: no mockup for this state`);
    const mine = d[s].actions.filter((a) => a.from === k), shown = mine.filter((a) => !['auto', 'push', 'offline'].includes(a.on));
    if (extname(x.mockup) !== '.html') { // a picture: controls lists what is drawn on it, each with its action id or a reason
      if (s === 'current') continue;
      if (!x.controls) { bad('mockups', `${s} screen ${k}: a picture needs controls, the list of what can be pressed on it`); continue; }
      const drawn = new Set(Object.values(x.controls).flatMap(list));
      for (const [label, to] of Object.entries(x.controls)) {
        if (!list(to).join('')) bad('mockups', `${s} screen ${k}: "${label}" is drawn, but no action says what it does`);
        for (const id of list(to)) if (/^[CF]-/.test(id) && !mine.some((a) => a.id === id)) bad('mockups', `${s} screen ${k}: "${label}" names ${id}, which is not an action of this screen`);
      }
      for (const a of shown) if (!drawn.has(a.id)) bad('mockups', `${s} screen ${k}: ${a.id} "${a.trigger}" is not on the mockup`);
      continue;
    }
    const html = readFileSync(join(dir, x.mockup), 'utf8'), on = new Set();
    for (const [tag] of html.matchAll(/<(?:button|a)\b[^>]*>/g)) if (!/data-(action|inert)=/.test(tag)) bad('mockups', `${s} screen ${k}: a control has no action: ${tag.slice(0, 80)}`);
    for (const [, ids] of html.matchAll(/data-action="([^"]*)"/g)) for (const id of ids.split(/\s+/)) {
      on.add(id);
      if (d[s].actions.find((a) => a.id === id)?.from !== k) bad('mockups', `${s} screen ${k}: data-action ${id} is not an action of this screen`);
    }
    for (const a of shown) if (!on.has(a.id)) bad('mockups', `${s} screen ${k}: ${a.id} "${a.trigger}" is not on the mockup`);
  }

  // Gate 5: three audit passes, each on the design as it is now, with nothing left open.
  const now = fingerprint(d, dir);
  for (const [pass, name] of Object.entries(PASSES)) {
    const last = d.audits.filter((a) => a.pass === pass).at(-1);
    if (!last) { bad('audit', `${pass} (${name}): not done yet`); continue; }
    if (last.of !== now) bad('audit', `${pass}: out of date, the map or a mockup changed after round ${last.round}`);
    for (const f of list(last.findings)) {
      if (!['fixed', 'accepted'].includes(f.status)) bad('audit', `${pass} round ${last.round}, ${f.at}: ${f.text}`);
      if (f.status === 'accepted' && !f.note) bad('audit', `${pass} round ${last.round}, ${f.at}: accepted without a note. Say who accepted it and why`);
    }
  }
  return out;
}

export function count(d) {
  const real = (s) => Object.values(d[s].screens).filter((x) => ['screen', 'sheet'].includes(x.kind)), f = real('future'), was = (n) => f.filter((x) => n(list(x.was).length)).length;
  return `${d.current.none ? '' : `Current: ${real('current').length} screens, ${d.current.actions.length} actions. `}Future: ${f.length} screens (${was((n) => n === 1)} kept, ${was((n) => n > 1)} joined, ${was((n) => !n)} new), ${d.future.actions.length} actions`;
}

// One line per thing to judge. The tool lists, a person or a fresh agent looks at the mockup and decides.
export function worksheet(d, dir, pass) {
  const S = d.future.screens, A = d.future.actions, pic = (k) => S[k]?.mockup ?? 'no mockup', act = (a) => `${a.id} "${a.trigger}" on ${S[a.from]?.title} [${pic(a.from)}]: ${a.does}, goes to ${S[a.to]?.title}`;
  const rows = {
    tally: () => d.requirements.map((q) => q.out ? `${q.id} OUT: ${q.out}` : [`${q.id} ${q.text}`, `Expect: ${q.expect}`, `Use cases: ${d.useCases.filter((u) => list(u.brs).includes(q.id)).map((u) => u.id).join(', ') || 'NONE'}`,
      ...(list(q.met).length ? list(q.met).map((id) => { const a = A.find((x) => x.id === id); return a ? act(a) : `${S[id]?.title ?? id} [${pic(id)}]`; }) : ['NOTHING MEETS IT'])].join('\n   ')),
    reverse: () => Object.entries(S).filter(([, x]) => ['screen', 'sheet'].includes(x.kind)).map(([k, x]) => [`${x.title} [${pic(k)}]`, ...A.filter((a) => a.from === k).map((a) => { const q = d.requirements.filter((y) => list(y.met).includes(a.id)).map((y) => y.id); return `${a.id} "${a.trigger}", ${list(a.uc).join(' ')}, ${q.join(' ') || 'no requirement of its own: needed to move around, or extra?'}`; }), ...Object.entries(x.controls ?? {}).filter(([, v]) => !list(v).some((i) => /^F-/.test(i))).map(([l, v]) => `Drawn: "${l}", ${list(v).join('') || 'NO ACTION'}`)].join('\n   ')),
    walk: () => d.useCases.filter((u) => u.future).map((u) => [`${u.id} ${u.title}, as ${u.actor}. Starts when: ${u.trigger}`, ...list(u.future.main).map((id) => A.find((a) => a.id === id)).filter(Boolean).map(act), `Must end with: ${u.success}`, ...list(u.failure).map((f) => `Now make it fail: ${f}`)].join('\n   ')),
  }[pass]();
  const round = d.audits.filter((a) => a.pass === pass).length + 1;
  return `${PASSES[pass]}, round ${round}\n\n${rows.map((x) => `- ${x}`).join('\n')}\n\nAdd to audits in flows.json, with every finding:\n${JSON.stringify({ pass, round, date: '', by: '', of: fingerprint(d, dir), checked: rows.length, findings: [{ at: '', text: '', status: 'open', note: '' }] })}`;
}

export function promote(d) {
  const id = (x) => x.replace(/^F-/, 'C-'), next = structuredClone(d);
  const strip = ({ was, why, ...x }) => x, live = ({ mockup, noMockup, ...x }) => strip(x); // the new current needs a screenshot of the real thing
  next.useCases = d.useCases.filter((u) => u.future).map(({ why, ...u }) => ({ ...u, current: { ...u.future, main: u.future.main.map(id) } }));
  next.current = { screens: Object.fromEntries(Object.entries(d.future.screens).map(([k, x]) => [k, live(x)])), actions: d.future.actions.map((a) => ({ ...strip(a), id: id(a.id) })) };
  next.future = { screens: Object.fromEntries(Object.entries(d.future.screens).map(([k, x]) => [k, { ...strip(x), was: [k] }])), actions: d.future.actions.map((a) => ({ ...strip(a), was: [id(a.id)] })) };
  next.dropped = []; next.audits = [];
  return next;
}

const MIME = { '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf' };
const mime = (f) => MIME[extname(f).toLowerCase()];
const uri = (path) => `data:${mime(path)};base64,${readFileSync(path, 'base64')}`;
// Mockups often share a stylesheet: take linked CSS, local pictures and local fonts into the page, each stylesheet once.
const css = (path) => readFileSync(path, 'utf8')
  .replace(/@import\s+(?:url\()?["']?([^"')\s]+)["']?\)?[^;]*;/g, (all, f) => (existsSync(join(dirname(path), f)) ? css(join(dirname(path), f)) : ''))
  .replace(/url\(\s*["']?([^"')\s:]+)["']?\s*\)/g, (all, f) => (mime(f) && existsSync(join(dirname(path), f)) ? `url(${uri(join(dirname(path), f))})` : all));
const inline = (path, styles) => readFileSync(path, 'utf8')
  .replace(/<link\b[^>]*href="([^"]+\.css)"[^>]*>/g, (all, f) => { const at = join(dirname(path), f); if (!existsSync(at)) return ''; styles[at] ??= css(at); return `<style data-from="${Object.keys(styles).indexOf(at)}"></style>`; })
  .replace(/(<img\b[^>]*\ssrc=")([^":]+)"/g, (all, a, f) => (mime(f) && existsSync(join(dirname(path), f)) ? `${a}${uri(join(dirname(path), f))}"` : all));

// The page is flow-map-viewer.html (React Flow, built in the toolkit) with this map's data put in.
export function page(d, dir, problems) {
  const files = {}, styles = {};
  for (const s of SIDES) for (const x of Object.values(d[s].screens)) for (const m of [x.mockup, ...list(x.states).map((v) => v.mockup)]) if (m && existsSync(join(dir, m))) {
    files[m] = extname(m) === '.html' ? { html: inline(join(dir, m), styles) } : { src: uri(join(dir, m)) };
  }
  const { root, inventory, excluded, ...pub } = structuredClone(d);
  pub.future.actions.forEach((a) => { a.fate = fate(d, a); });
  pub.current.actions.forEach((a) => { const h = heirs(d, a); a.heirs = h.map((x) => x.id); a.fate = h.length ? (h.some((x) => fate(d, x) === 'Same') ? 'Same' : fate(d, h[0])) : d.dropped.some((x) => x.id === a.id) ? 'Dropped' : 'Lost'; });
  const data = JSON.stringify({ ...pub, files, styles: Object.values(styles), problems, passes: PASSES, now: fingerprint(d, dir) }).replaceAll('<', '\\u003c');
  const name = String(d.product ?? '').replace(/[&<>"]/g, '') || 'Product';
  return readFileSync(join(import.meta.dirname, 'flow-map-viewer.html'), 'utf8').replaceAll('{{name}}', () => name).replace('"{{data}}"', () => data);
}

const STARTER = {
  product: 'Product name', version: '0.1.0',
  requirements: [{ id: 'BR-01', text: '', priority: 'Must', expect: '', met: ['F-01'] }],
  useCases: [{ id: 'UC-01', title: '', actor: '', goal: '', trigger: '', success: '', failure: [''], brs: ['BR-01'], why: '', current: { how: '', main: ['C-01'] }, future: { how: '', main: ['F-01'] } }],
  current: { screens: { start: { title: '', kind: 'screen', mockup: 'current/start.webp' } }, actions: [{ id: 'C-01', uc: ['UC-01'], from: 'start', trigger: '', on: 'click', does: '', to: 'start', src: '' }] },
  future: { screens: { start: { title: '', kind: 'screen', mockup: 'future/start.html', was: ['start'] } }, actions: [{ id: 'F-01', uc: ['UC-01'], from: 'start', trigger: '', on: 'click', does: '', calls: '', fails: '', to: 'start', was: ['C-01'], why: '' }] },
  dropped: [], audits: [],
};

if (process.argv[1] && resolve(process.argv[1]) === import.meta.filename) {
  const [, , cmd = 'check', arg] = process.argv, dir = dirname(import.meta.filename), file = join(dir, 'flows.json');
  const save = (p, x) => writeFileSync(p, `${JSON.stringify(x, null, 2)}\n`);
  if (cmd === 'init') {
    if (existsSync(file)) { console.error('flows.json is already here'); process.exit(1); }
    for (const s of SIDES) mkdirSync(join(dir, s), { recursive: true });
    save(file, STARTER); console.log('Wrote flows.json'); process.exit(0);
  }
  if (!['check', 'build', 'promote', 'audit'].includes(cmd) || (cmd === 'audit' && !PASSES[arg]) || (cmd === 'check' && arg && !GATES.includes(arg))) { console.error(`Use: init | check [${GATES.join('|')}] | audit ${Object.keys(PASSES).join('|')} | build | promote <version>`); process.exit(2); }
  const d = load(file), upto = cmd === 'check' && arg ? GATES.indexOf(arg) : GATES.length - 1;
  if (cmd === 'audit') { console.log(worksheet(d, dir, arg)); process.exit(0); }
  const problems = check(d, dir).filter((p) => GATES.indexOf(p.gate) <= upto);
  for (const g of GATES.slice(0, upto + 1)) { const p = problems.filter((x) => x.gate === g); console.log(`${p.length ? 'OPEN' : 'PASS'} ${g}${p.map((x) => `\n  - ${x.text}`).join('')}`); }
  if (upto > 1) console.log(count(d));
  if (cmd === 'build') { writeFileSync(join(dir, 'index.html'), page(d, dir, problems)); console.log('Wrote index.html'); }
  if (cmd === 'promote') {
    const old = join(dir, 'history', `${arg}.json`);
    if (problems.length || !arg || !/^[\w.-]+$/.test(arg) || existsSync(old)) { console.error(problems.length ? 'Not promoted: gates are still open' : 'Not promoted: give a new version, such as 1.4.0'); process.exit(1); }
    mkdirSync(join(dir, 'history'), { recursive: true }); save(old, d); save(file, { ...promote(d), version: arg });
    console.log(`Kept history/${arg}.json. The future state is now the current state. Take new screenshots into current/ and fill in src`);
  }
  process.exitCode = problems.length ? 1 : 0;
}
