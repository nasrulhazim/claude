import React, { memo, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Background, BaseEdge, Controls, Handle, MarkerType, MiniMap, Position, ReactFlow, getBezierPath } from '@xyflow/react';
import { ANCHOR, layout, split, wire } from './tree.mjs';

const D = window.MAP, L = (x) => (x == null ? [] : Array.isArray(x) ? x : [x]);
const NAME = { current: 'Current', future: 'Future' }, none = D.current.none, SIDES = none ? ['future'] : ['current', 'future'];
const STEPS = [['case', 'Use case'], ['flow', 'Flow'], ['actions', 'Actions'], ['mockups', 'Mockups']];
const KIND = { screen: 'Screen', sheet: 'Pop-up', offline: 'Outside the system', done: 'Leaves this flow', ref: 'Shown elsewhere here' };
const title = (s, k) => D[s].screens[k]?.title ?? k, dot = (t) => (/[.!?]$/.test(t ?? '') || !t ? t : `${t}.`);
const of = (u, s) => (u[s] ? D[s].actions.filter((a) => L(a.uc).includes(u.id)) : []);
const byId = Object.fromEntries(SIDES.flatMap((s) => D[s].actions.map((a) => [`${s}:${a.id}`, a])));
const canvasProps = { nodesDraggable: false, nodesConnectable: false, panOnScroll: true, deleteKeyCode: null };
const nothing = (u, s) => dot(s === 'current' ? none ?? `Not possible today. ${u.why ?? ''}`.trim() : `Dropped. ${u.why ?? ''}`.trim());

const Fate = ({ of: a }) => (none || !a?.fate || a.fate === 'Same' ? null : <em className={`fate ${a.fate}`}>{a.fate}</em>);
const Pick = ({ label, value, options, onChange }) => <div role="group" aria-label={label} className="apps">{options.map(([v, t]) => <button key={v} aria-pressed={v === value} onClick={() => onChange(v)}>{t}</button>)}</div>;
const SideName = ({ s }) => <h3 className={`side ${s}`}>{NAME[s]}</h3>;
const Table = ({ head, rows }) => (rows.length ? <div className="wide"><table><thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, k) => <td key={k} data-l={head[k]}>{c}</td>)}</tr>)}</tbody></table></div> : <p>None.</p>);

/* 1. Use case */
function Case({ u }) {
  const reqs = L(u.brs).map((id) => D.requirements.find((q) => q.id === id)).filter(Boolean);
  return (
    <main className="doc">
      <h2>{u.title}</h2><p className="lead">{u.goal}</p>
      <dl><div><dt>Who</dt><dd>{u.actor}</dd></div><div><dt>Starts when</dt><dd>{dot(u.trigger)}</dd></div><div><dt>Done when</dt><dd>{dot(u.success)}</dd></div><div><dt>If it goes wrong</dt>{L(u.failure).map((f) => <dd key={f}>{dot(f)}</dd>)}</div></dl>
      <div className="pair">{SIDES.map((s) => <section key={s} className={s}><SideName s={s} />{u[s] ? <><p>{u[s].how}</p><p>Main route: <b>{L(u[s].main).length}</b> {L(u[s].main).length === 1 ? 'step' : 'steps'}. In all: <b>{of(u, s).length}</b> actions, <b>{new Set(of(u, s).flatMap((a) => [a.from, a.to])).size}</b> screens</p></> : <p>{nothing(u, s)}</p>}</section>)}</div>
      <h3>Requirements it serves</h3>
      <Table head={['Requirement', 'What a person must see or be able to do']} rows={reqs.map((q) => [`${q.id} ${q.text}`, q.expect])} />
    </main>
  );
}

/* 2. Flow: the path tree. The main route runs along the top, side paths branch below. */
const AT = { top: ANCHOR };
const Box = ({ data: n }) => {
  const [name, when] = n.kind === 'action' ? split(n.label) : [n.label, ''];
  return (
    <div className={`box ${n.kind} ${n.main ? 'main' : ''} ${n.dup ? 'dup' : ''}`}>
      <Handle type="target" position={Position.Left} style={AT} />
      {n.kind !== 'action' && name !== 'Stays here' && <small>{KIND[n.kind]}</small>}
      <b>{name}</b>{when && <small>{when}</small>}{n.dup && <small className="tag">Same destination</small>}
      <Fate of={n.tag ? n.act : null} />
      <Handle type="source" position={Position.Right} style={AT} />
    </div>
  );
};
const Lane = ({ data }) => <div className={`lane ${data.s}`}><h3 className={`side ${data.s}`}>{NAME[data.s]}</h3><p>{data.how}</p></div>;
const Wire = ({ id, sourceX, sourceY, targetX, targetY, style, markerEnd }) => <BaseEdge id={id} path={wire(sourceX, sourceY, targetX, targetY)} style={style} markerEnd={markerEnd} />;
const flowNodes = { box: Box, lane: Lane }, flowEdges = { wire: Wire };
export const laneOf = (u, s) => {
  const raw = of(u, s), used = new Set(raw.flatMap((a) => [a.from, a.to])), main = L(u[s]?.main);
  return { raw, screens: Object.fromEntries(Object.entries(D[s].screens).filter(([k]) => used.has(k)).map(([k, x]) => [`:${k}`, [x.title, x.kind, '', k]])), actions: raw.map((a) => [`:${a.from}`, a.trigger, `:${a.to}`, main.includes(a.id), a.src ?? '']) };
};
const graph = (u, sides) => {
  const nodes = [], edges = [], info = {};
  let y = 0;
  for (const s of sides) {
    nodes.push({ id: `${s}/lane`, type: 'lane', position: { x: 0, y }, width: 900, height: 74, selectable: false, focusable: false, data: { s, how: u[s]?.how ?? nothing(u, s) } });
    y += 92;
    if (!u[s]) { y += 30; continue; }
    const lane = laneOf(u, s), t = layout(lane);
    let bottom = y;
    for (const { x, y: ny, width, height, ...n } of t.nodes) {
      const act = n.kind === 'action' ? lane.raw[+n.id.slice(1)] : null;
      nodes.push({ id: `${s}/${n.id}`, type: 'box', position: { x, y: y + ny }, width, height, ariaLabel: `${n.label}, ${KIND[n.kind] ?? 'Action'}, ${NAME[s]}`, data: { ...n, s, act, tag: s === 'future' && u.current, screen: act ? act.from : (n.ref ?? n.id).slice(1) } });
      bottom = Math.max(bottom, y + ny + height);
    }
    for (const e of t.edges) { const color = e.main ? 'var(--accent)' : e.dup ? 'var(--amber)' : 'var(--control)';
      edges.push({ id: `${s}/${e.source}>${e.target}`, source: `${s}/${e.source}`, target: `${s}/${e.target}`, type: 'wire', zIndex: e.main ? 1 : 0, focusable: false, style: { stroke: color, strokeWidth: e.main ? 3 : 1.5 }, markerEnd: /^a\d+$/.test(e.source) ? { type: MarkerType.ArrowClosed, color } : undefined }); }
    info[s] = `${Object.keys(lane.screens).length} screens, ${lane.actions.length} actions, ${t.sameCount} share a destination`;
    y = bottom + 90;
  }
  return { nodes, edges, info };
};
function Flow({ u, go }) {
  const [side, setSide] = useState('both'), [sel, setSel] = useState(null), canvas = useRef(null), rf = useRef(null);
  const sides = side === 'both' ? SIDES : [side], { nodes, edges, info } = useMemo(() => graph(u, sides), [u, side]);
  useEffect(() => setSel(null), [u, side]);
  // Fit small flows; open big ones at the start of the main route at a size that can be read.
  const onInit = (r) => { rf.current = r; const b = r.getNodesBounds(nodes.filter((n) => n.type === 'box' || n.data.s)), box = canvas.current.getBoundingClientRect(); r.setViewport({ zoom: Math.max(0.68, Math.min((box.width - 48) / b.width, (box.height - 48) / b.height, 1)), x: 24, y: 20 }); };
  const jump = () => { const n = nodes.find((x) => x.id === `${sel.s}/${sel.ref}`); rf.current.setCenter(n.position.x + 300, n.position.y + 150, { zoom: 0.8 }); };
  const a = sel?.act;
  return (
    <>
      <main ref={canvas}>
        <ReactFlow key={u.id + side} defaultNodes={nodes} defaultEdges={edges} nodeTypes={flowNodes} edgeTypes={flowEdges} onNodeClick={(_, n) => n.type === 'box' && setSel(n.data)} onSelectionChange={({ nodes: n }) => n[0] && setSel(n[0].data)} onPaneClick={() => setSel(null)} onInit={onInit} minZoom={0.08} {...canvasProps}>
          <Background gap={24} color="var(--rule)" /><Controls showInteractive={false} />
        </ReactFlow>
      </main>
      <footer>
        <section>
          <h3>{u.title}</h3>
          {!none && <Pick label="State" value={side} onChange={setSide} options={[['both', 'Current and future'], ['current', 'Current'], ['future', 'Future']]} />}
          {sides.map((s) => <p key={s}>{none ? '' : `${NAME[s]}: `}{info[s] ?? 'nothing'}</p>)}
        </section>
        <section><h3>How to read it</h3><ul className="legend"><li><i className="k-screen" />Screen</li><li><i className="k-action" />Action</li><li><i className="k-main" />Main route</li><li><i className="k-dup" />Same destination as another button on that screen</li></ul></section>
        <section aria-live="polite">
          <h3>{sel ? sel.label : 'Details'}</h3>
          {!sel ? <p>Select a screen or an action to see what it does. Scroll to move, pinch to zoom.</p> : <>
            {a ? <><p>{dot(a.does)}</p>{a.fails && <p>If it fails: {dot(a.fails)}</p>}{a.why && <p>Why it changed: {dot(a.why)}</p>}{a.src && <code>{a.src}</code>}</>
              : <p>{sel.kind === 'ref' ? 'Drawn in full at its shortest route.' : dot(D[sel.s].screens[sel.screen]?.why ?? D[sel.s].screens[sel.screen]?.note ?? KIND[sel.kind])}</p>}
            {sel.ref && sel.label !== 'Stays here' && <button onClick={jump}>Go to it</button>} {D.files[D[sel.s].screens[sel.screen]?.mockup] && <button onClick={() => go(u.id, 'mockups', `${sel.s}:${sel.screen}`)}>See the screen</button>}
          </>}
        </section>
      </footer>
    </>
  );
}

/* 3. Actions */
function Actions({ u, go }) {
  return (
    <main className="doc">
      <h2>Actions</h2><p>What each button or event does, where it leads and what the person sees when it fails.</p>
      {[...SIDES].map((s) => <section key={s}><SideName s={s} />{!u[s] ? <p>{nothing(u, s)}</p> : <Table head={['Action', 'On screen', 'What happens', 'Goes to', 'If it fails', s === 'current' ? 'Becomes' : 'Was']}
        rows={of(u, s).map((a) => [
          <><button className="link" onClick={() => go(u.id, 'mockups', `${s}:${a.from}`, a.id)}>{a.trigger}</button><small>{a.id}{L(u[s].main).includes(a.id) ? ', main route' : ''}</small></>,
          title(s, a.from), a.does, a.to === a.from ? 'Stays here' : title(s, a.to), a.fails ?? '',
          s === 'current' ? <><Fate of={a} /> {a.fate === 'Dropped' ? D.dropped.find((x) => x.id === a.id)?.why : a.fate === 'Lost' ? 'Nobody has said' : L(a.heirs).map((id) => byId[`future:${id}`]?.trigger).join(', ')}</>
            : none ? '' : <><Fate of={a} /> {L(a.was).map((id) => byId[`current:${id}`]?.trigger).join(', ')}{a.why && <small>{a.why}</small>}</>])} />}</section>)}
    </main>
  );
}

/* 4. Mockups: a board, one row for today's screens and one for the new ones */
const SIDE = 300, HEAD = 62, GAP = 110, ROW = 46;
const mount = (host, file) => {
  const r = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
  r.innerHTML = D.files[file].html.replace(/<style data-from="(\d+)"><\/style>/g, (_, i) => `<style>${D.styles[i]}</style>`)
    .replace(/<script[\s\S]*?<\/script>/g, '').replace(/<!doctype[^>]*>|<\/?(html|head)\b[^>]*>|<title>[\s\S]*?<\/title>/gi, '').replace(/<(\/?)body\b/gi, '<$1div class="body"').replace(/<\/div class="body"/g, '</div').replace(/:root/g, ':host').replace(/(^|[},\s])body(?=[\s,{])/g, '$1.body');
  r.querySelectorAll('a,button,input,select,textarea').forEach((e) => { e.tabIndex = -1; });
  return r;
};
// Fonts named in a mockup only load from the page itself, not from inside the mockup.
const faces = [...D.styles, ...Object.values(D.files).map((f) => f.html ?? '')].flatMap((c) => c.match(/@font-face\s*\{[^}]*\}/g) ?? []);
if (faces.length) document.head.append(Object.assign(document.createElement('style'), { textContent: [...new Set(faces)].join('\n') }));
const scaleOf = (w) => Math.min(0.66, 560 / w), sizes = {};
const measure = async (file, w) => {
  if (sizes[file]) return sizes[file];
  const f = D.files[file];
  if (!f) return { w: 260, h: 150, dots: {} };
  if (f.src) { const i = new Image(); i.src = f.src; await i.decode().catch(() => {}); const k = (i.naturalHeight > i.naturalWidth * 1.2 ? 257 : 520) / (i.naturalWidth || 257); /* phone pictures at the size of phone mockups */ return (sizes[file] = { w: Math.round(i.naturalWidth * k) || 260, h: Math.round(i.naturalHeight * k) || 150, dots: {} }); }
  const host = document.createElement('div'), k = scaleOf(w);
  host.style.cssText = `position:absolute;left:-9999px;top:0;width:${w}px`;
  document.body.append(host);
  const r = mount(host, file), dots = {};
  await Promise.all([...r.querySelectorAll('img')].map((i) => i.decode().catch(() => {})));
  const o = host.getBoundingClientRect();
  for (const e of r.querySelectorAll('[data-action]')) { const b = e.getBoundingClientRect(); if (b.width) for (const id of e.dataset.action.split(/\s+/)) dots[id] ??= [Math.min((b.right - o.left + 4) * k, w * k), (b.top - o.top + b.height / 2) * k]; }
  const out = { w: Math.round(w * k), h: Math.round(o.height * k), dots };
  host.remove();
  return (sizes[file] = out);
};
const pictures = (s, k) => { const x = D[s].screens[k]; return [{ mockup: x.mockup }, ...L(x.states)]; };
const groupsFor = (u) => {
  if (u) return SIDES.map((s) => ({ s, name: NAME[s], empty: !u[s] && nothing(u, s), ids: [...new Set([...L(u[s]?.main).flatMap((id) => { const a = byId[`${s}:${id}`]; return a ? [a.from, a.to] : []; }), ...of(u, s).flatMap((a) => [a.from, a.to])])] }));
  return SIDES.flatMap((s) => { const seen = new Set(); return D.useCases.filter((x) => x[s]).map((x) => { const ids = [...new Set(of(x, s).flatMap((a) => [a.from, a.to]))].filter((k) => !seen.has(k)); ids.forEach((k) => seen.add(k)); return { s, name: `${NAME[s]}: ${x.title}`, ids }; }).filter((g) => g.ids.some((k) => D[s].screens[k]?.kind !== 'done')); });
};
async function board(u) {
  await document.fonts.ready;
  const rows = [], screens = [];
  let y = 0;
  for (const g of groupsFor(u)) {
    let x = 0, tall = 0; const mine = [], { s } = g;
    for (const k of g.ids.filter((id) => D[s].screens[id] && D[s].screens[id].kind !== 'done')) {
      const scr = D[s].screens[k], all = D[s].actions.filter((a) => a.from === k && (!u || L(a.uc).includes(u.id)));
      for (const [i, v] of pictures(s, k).entries()) {
        const m = await measure(v.mockup, scr.width ?? 390);
        const acts = all.filter((a) => (i ? m.dots[a.id] : true)).map((a) => ({ ...a, dot: m.dots[a.id] })).sort((a, b) => (a.dot?.[1] ?? 1e9) - (b.dot?.[1] ?? 1e9)).map((a, n) => ({ ...a, n: n + 1, ly: HEAD + n * ROW + 14, dup: a.to !== k && all.filter((b) => b.to === a.to).length > 1 }));
        const c = { id: `${s}:${k}${i ? `~${i}` : ''}`, base: `${s}:${k}`, s, k, t: scr.title, state: v.name, sheet: scr.kind === 'sheet', why: scr.why ?? scr.note, no: scr.noMockup ?? 'No picture yet', file: D.files[v.mockup] ? v.mockup : null, width: scr.width ?? 390, pw: m.w, ph: m.h, acts, x, y: y + 90, w: m.w + SIDE + 42, h: HEAD + Math.max(m.h, acts.length * ROW) + 16 };
        mine.push(c); x += c.w + GAP; tall = Math.max(tall, c.h);
      }
    }
    rows.push({ ...g, y, mine }); screens.push(...mine); y += tall + 90 + 140;
  }
  return { rows, screens, byId: new Map(screens.map((c) => [c.id, c])) };
}
let act = () => {}; // set by Board: (card id, action id | null) => void
const Mock = memo(({ file, card, width }) => {
  const el = useRef(null), f = D.files[file];
  useEffect(() => { if (f.src) return undefined; const r = mount(el.current, file), hit = (e) => { const b = e.target.closest?.('a,[data-action]'); if (!b) return; e.preventDefault(); if (b.dataset.action) { e.stopPropagation(); act(card, b.dataset.action.split(/\s+/)[0]); } }; r.addEventListener('click', hit); return () => r.removeEventListener('click', hit); }, [file, card]);
  return f.src ? <img src={f.src} alt="" draggable={false} /> : <div ref={el} className="mock" style={{ width, transform: `scale(${scaleOf(width)})` }} />;
});
const Card = memo(({ data: c }) => (
  <article className={`card ${c.sheet ? 'sheet' : ''} ${c.look}`} style={{ width: c.w, height: c.h, gridTemplateColumns: `${c.pw}px 1fr` }}>
    <Handle type="target" position={Position.Left} /><Handle type="source" position={Position.Right} />
    <header><strong>{c.t}</strong><small>{c.state ?? (c.sheet ? 'Pop-up' : '')}</small></header>
    <div className="pic" style={{ width: c.pw, height: c.ph }}>
      {c.file ? <Mock file={c.file} card={c.id} width={c.width} /> : <p>{dot(c.no)}</p>}
      {c.acts.map((a) => a.dot && <button key={a.id} className={`dot nodrag ${a.dup ? 'dup' : ''} ${c.picked === a.id ? 'picked' : ''}`} style={{ left: a.dot[0], top: a.dot[1] }} tabIndex={-1} aria-hidden="true" onClick={(e) => { e.stopPropagation(); act(c.id, a.id); }}>{a.n}</button>)}
    </div>
    <ol>{c.acts.map((a) => <li key={a.id} style={{ height: ROW }}><button className={`nodrag ${a.dup ? 'dup' : ''} ${c.picked === a.id ? 'picked' : ''}`} onClick={(e) => { e.stopPropagation(); act(c.id, a.id); }}><i className={a.dot ? '' : 'off'}>{a.n}</i><span>{a.trigger}<small>{a.to === c.k ? 'stays here' : `→ ${title(c.s, a.to)}`}</small></span></button></li>)}</ol>
  </article>
));
const RowTitle = memo(({ data }) => <h2 className={`row ${data.s}`}>{data.name} <small>{data.empty || `${data.count} ${data.count === 1 ? 'picture' : 'pictures'}`}</small></h2>);
const Link = ({ id, data, markerEnd, style }) => {
  const { from: [sx, sy], to: [tx, ty] } = data;
  const [path] = getBezierPath({ sourceX: sx, sourceY: sy, targetX: tx, targetY: ty, sourcePosition: Position.Right, targetPosition: tx < sx && Math.abs(ty - sy) > 600 ? Position.Top : Position.Left, curvature: 0.3 });
  return <path id={id} className="react-flow__edge-path" d={path} fill="none" style={style} markerEnd={markerEnd} />;
};
const boardNodes = { card: Card, title: RowTitle }, boardEdges = { link: Link };
const mains = new Set(D.useCases.flatMap((u) => SIDES.flatMap((s) => L(u[s]?.main).map((id) => `${s}:${id}`))));

function Board({ u, at, start, go }) {
  const [b, setB] = useState(null), [n, setN] = useState(start ?? null), [lines, setLines] = useState(true), rf = useRef(null), main = useRef(null);
  useEffect(() => { let live = true; setB(null); board(u).then((x) => live && setB(x)); return () => { live = false; }; }, [u]);
  if (!b) return <main className="doc"><p>Laying out the screens…</p></main>;
  const here = (id) => (u ? go(u.id, 'mockups', id) : go('screens', null, id));
  const sel = b.byId.get(at) ?? null, picked = sel?.acts.find((a) => a.id === n);
  const focus = (c) => { const r = main.current.getBoundingClientRect(), z = Math.min(0.8, (r.width - 60) / c.w); rf.current?.setViewport({ zoom: z, x: r.width / 2 - (c.x + c.w / 2) * z, y: c.h * z < r.height - 60 ? r.height / 2 - (c.y + c.h / 2) * z : 30 - c.y * z }, { duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 350 }); };
  const open = (id) => { setN(null); here(id); focus(b.byId.get(id)); };
  act = (id, k) => { setN(k); here(id); };
  const to = (c, a) => b.byId.get(`${c.s}:${a.to}`), goes = (c, a) => a.to !== c.k && to(c, a);
  const edge = (c, a, hot) => { const t = to(c, a), color = hot && a.dup ? 'var(--amber)' : 'var(--accent)';
    return { id: `${c.id}.${a.id}`, source: c.id, target: t.id, type: 'link', focusable: false, markerEnd: { type: MarkerType.ArrowClosed, color, width: 26, height: 26, markerUnits: 'userSpaceOnUse' }, style: { stroke: color, strokeWidth: hot ? 4 : 3, opacity: hot === false ? 0.45 : 1 }, data: { from: [c.x + c.w, c.y + a.ly], to: [t.x, t.y + HEAD / 2] } }; };
  const outbound = sel ? sel.acts.filter((a) => a.to !== sel.k) : [];
  const inbound = sel ? b.screens.filter((c) => c.id === c.base && c.id !== sel.base && c.s === sel.s).flatMap((c) => c.acts.filter((a) => a.to === sel.k).map((a) => [c, a])) : [];
  const near = new Set(sel ? [sel.base, ...(picked ? [`${sel.s}:${picked.to}`] : [...outbound.map((a) => `${sel.s}:${a.to}`), ...inbound.map(([c]) => c.id)])] : []);
  const nodes = [...b.rows.map((r, i) => ({ id: `row-${i}`, type: 'title', position: { x: 0, y: r.y }, width: 1600, height: 70, selectable: false, focusable: false, data: { s: r.s, name: r.name, empty: r.empty, count: r.mine.length } })),
    ...b.screens.map((c) => ({ id: c.id, type: 'card', position: { x: c.x, y: c.y }, width: c.w, height: c.h, ariaLabel: `${NAME[c.s]}: ${c.t}${c.state ? `, ${c.state}` : ''}, ${c.acts.length} actions`, data: { ...c, look: !sel ? '' : c === sel ? 'on' : near.has(c.base) ? '' : 'far', picked: c === sel ? n : null } }))];
  const edges = picked ? (goes(sel, picked) ? [edge(sel, picked, true)] : [])
    : sel ? [...outbound.filter((a) => goes(sel, a)).map((a) => edge(sel, a, true)), ...inbound.map(([c, a]) => edge(c, a, false))]
    : lines ? b.screens.filter((c) => c.id === c.base).flatMap((c) => c.acts.filter((a) => mains.has(`${c.s}:${a.id}`) && goes(c, a)).map((a) => edge(c, a))) : [];
  const was = sel?.s === 'future' && !none ? L(D.future.screens[sel.k].was) : [];
  return (
    <>
      <main ref={main}>
        <ReactFlow key={u?.id ?? 'all'} nodes={nodes} edges={edges} nodeTypes={boardNodes} edgeTypes={boardEdges} onInit={(r) => { rf.current = r; if (sel) focus(sel); else r.setViewport({ zoom: 0.42, x: 24, y: 24 }); }} minZoom={0.05} maxZoom={2} {...canvasProps} onNodeClick={(_, x) => x.type === 'card' && act(x.id, null)} onPaneClick={() => { setN(null); here(); }}>
          <Background gap={48} color="var(--rule)" /><Controls showInteractive={false} /><MiniMap pannable zoomable nodeColor={(x) => (x.type === 'title' ? 'transparent' : x.id === sel?.id ? 'var(--accent)' : 'var(--control)')} />
        </ReactFlow>
      </main>
      <aside aria-live="polite">
        {!sel ? <><h3>How to read it</h3><p>Each number on a screen is a button. The list beside it says which screen it opens.</p><p>Select a screen to draw every line in and out of it. Select a number to follow one button.</p>
          <ul className="legend"><li><i className="k-dot">1</i>Button on the screen</li><li><i className="k-dot dup">2</i>Same destination as another button there</li><li><i className="k-dot off">3</i>Not marked on this picture</li></ul>
          <label className="check"><input type="checkbox" checked={lines} onChange={(e) => setLines(e.target.checked)} />Show main routes</label></>
          : <><h3>{sel.t}</h3><p>{NAME[sel.s]}{sel.state ? `. ${sel.state}` : ''}. {dot(sel.why)}</p>
            {was.length > 0 && <p>Today: {was.map((k) => (b.byId.has(`current:${k}`) ? <button key={k} className="link" onClick={() => open(`current:${k}`)}>{title('current', k)}</button> : <span key={k}>{title('current', k)} </span>))}</p>}
            {picked && <section className="one"><p><b>{picked.trigger}</b> <Fate of={picked} /></p><p>{dot(picked.does)}</p>{picked.fails && <p>If it fails: {dot(picked.fails)}</p>}{goes(sel, picked) && <button className="go" onClick={() => open(`${sel.s}:${picked.to}`)}>Go to {title(sel.s, picked.to)}</button>}</section>}
            <h4>Opens ({outbound.length})</h4><ul>{outbound.map((a) => <li key={a.id}><button onClick={() => act(sel.id, a.id)}><i>{a.n}</i>{a.trigger}</button>{to(sel, a) ? <button onClick={() => open(`${sel.s}:${a.to}`)}>{title(sel.s, a.to)}</button> : <span>{title(sel.s, a.to)}</span>}</li>)}</ul>
            <h4>Opened from ({inbound.length})</h4><ul>{inbound.map(([c, a]) => <li key={c.id + a.id}><button onClick={() => open(c.id)}>{c.t}</button><span>{a.trigger}</span></li>)}</ul></>}
      </aside>
    </>
  );
}

/* The whole map: overview, what changes, audit */
const real = (s) => Object.values(D[s].screens).filter((x) => ['screen', 'sheet'].includes(x.kind)).length;
const Numbers = ({ rows }) => <div className="nums">{rows.map(([t, a, b]) => <p key={t}>{t}<b>{a != null && !none && <s>{a}</s>}{b}</b></p>)}</div>;
const Overview = ({ go }) => (
  <main className="doc">
    <h2>{D.product}: every use case</h2><p className="lead">Read each one in order: use case, flow, actions, then mockups.</p>
    <Numbers rows={[['Use cases', D.useCases.filter((u) => u.current).length, D.useCases.filter((u) => u.future).length], ['Actions', D.current.actions.length, D.future.actions.length], ['Screens and pop-ups', real('current'), real('future')]]} />
    {none && <p>{dot(none)}</p>}
    <Table head={['Use case', 'Who', ...(none ? [] : ['Current']), 'Future']} rows={D.useCases.map((u) => [<button className="link" onClick={() => go(u.id, 'case')}>{u.title}</button>, u.actor, ...(none ? [] : [u.current?.how ?? nothing(u, 'current')]), u.future?.how ?? nothing(u, 'future')])} />
  </main>
);
const ref = (id, go) => { const a = byId[`future:${id}`]; return a ? <><button className="link" onClick={() => go(L(a.uc)[0], 'mockups', `future:${a.from}`, a.id)}>{a.trigger}</button> on {title('future', a.from)}</> : title('future', id); };
function Changes({ go }) {
  const lost = D.current.actions.filter((a) => a.fate === 'Lost'), open = D.problems.filter((p) => p.gate !== 'audit'), on = (a) => `${a.trigger} (${title('current', a.from)})`;
  return (
    <main className="doc">
      <h2>{none ? 'What will be built' : 'What changes, and where everything went'}</h2>
      <p>{none ? dot(none) : lost.length ? `${lost.length} current actions have no answer yet.` : 'Every current action is kept, changed, joined or dropped with a reason.'}</p>
      {open.length > 0 && <><h3>Still open</h3><Table head={['Step', 'What is missing']} rows={open.map((p) => [p.gate, p.text])} /></>}
      {!none && <>
        <h3>Screens</h3><Table head={['Future', 'Was', 'Why']} rows={Object.entries(D.future.screens).filter(([, x]) => x.why || !L(x.was).length).map(([, x]) => [x.title, L(x.was).map((k) => title('current', k)).join(', ') || 'New', x.why ?? ''])} />
        <h3>Actions changed, joined or new</h3><Table head={['Future action', 'Result', 'Was', 'Why']} rows={D.future.actions.filter((a) => a.fate !== 'Same').map((a) => [ref(a.id, go), <Fate of={a} />, L(a.was).map((id) => on(byId[`current:${id}`])).join('; '), a.why ?? ''])} />
        <h3>Dropped</h3><Table head={['Current', 'Why, or where it went']} rows={D.dropped.map((x) => [byId[`current:${x.id}`] ? on(byId[`current:${x.id}`]) : `Screen: ${title('current', x.id)}`, x.why])} />
        <h3>Lost: nobody has said where these went</h3><Table head={['Current action']} rows={lost.map((a) => [on(a)])} />
      </>}
    </main>
  );
}
function Audit({ go }) {
  const met = (q) => (q.out ? 'Out' : L(q.met).length && L(q.met).every((i) => byId[`future:${i}`] || D.future.screens[i]) ? 'Mapped' : 'Open'), bad = (f) => !['fixed', 'accepted'].includes(f.status);
  return (
    <main className="doc">
      <h2>Does the design meet the requirements?</h2><p>Each requirement, followed down to the button or screen that meets it. A round of checks counts only for the design it was done on.</p>
      <Numbers rows={[['Requirements', null, D.requirements.length], ['Mapped to the design', null, D.requirements.filter((q) => met(q) === 'Mapped').length], ['Not in this release', null, D.requirements.filter((q) => q.out).length]]} />
      <h3>Three passes</h3><Table head={['Pass', 'Last round', 'Checked by', 'Result']} rows={Object.entries(D.passes).map(([k, name]) => { const a = D.audits.filter((x) => x.pass === k).at(-1); return [name, a ? `${a.round}, ${a.date}` : '', a?.by ?? '', !a ? 'Not done' : a.of !== D.now ? 'Out of date' : L(a.findings).some(bad) ? 'Open' : 'Passed']; })} />
      {[...D.audits].reverse().filter((a) => L(a.findings).length).map((a) => <section key={a.pass + a.round}><h3>{D.passes[a.pass]}, round {a.round}</h3><Table head={['Where', 'Finding', 'Status', 'Note']} rows={a.findings.map((f) => [f.at, f.text, f.status || 'open', f.note ?? ''])} /></section>)}
      <h3>Requirement by requirement</h3><Table head={['Requirement', 'What we expect to see', 'Met by', 'Result']} rows={D.requirements.map((q) => [`${q.id} ${q.text}`, q.out ? `Out: ${q.out}` : q.expect, L(q.met).map((id) => <div key={id}>{ref(id, go)}</div>), met(q)])} />
    </main>
  );
}

const WHOLE = [['overview', 'Overview'], ['screens', 'All screens'], ...[['changes', none ? 'What is open' : 'What changes']], ['audit', 'Audit']];
function App() {
  const [[page, step, at], setAt] = useState(() => { const [p, s, a] = decodeURIComponent(location.hash.slice(1)).split('/'); return [D.useCases.some((u) => u.id === p) || WHOLE.some(([k]) => k === p) ? p : 'overview', s || null, a]; });
  const [start, setStart] = useState(null);
  const go = (p, s, a, id) => { const next = s ?? (D.useCases.some((u) => u.id === p) ? 'case' : null); setAt([p, next, a]); setStart(id ?? null); history.replaceState(null, '', `#${[p, next ?? '', a ?? ''].join('/').replace(/\/+$/, '')}`); };
  const u = D.useCases.find((x) => x.id === page), i = Math.max(0, STEPS.findIndex(([k]) => k === step)), now = u ? STEPS[i][0] : page, actors = [...new Set(D.useCases.map((x) => x.actor))];
  const shape = now === 'mockups' || now === 'screens' ? 'board' : now === 'flow' ? 'flow' : 'read';
  return (
    <div className={`app ${shape}`}>
      <header><h1>{D.product} flow map</h1>{u ? <ol className="steps" aria-label="Steps">{STEPS.map(([k, t], n) => <li key={k}><button aria-current={n === i ? 'step' : undefined} onClick={() => go(u.id, k)}><i>{n + 1}</i>{t}</button></li>)}</ol> : <p>{D.useCases.length} use cases, {D.future.actions.length} actions, {real('future')} screens</p>}
        {/^https:/.test(D.blueprint ?? '') && <a href={D.blueprint} target="_blank" rel="noopener">Blueprint</a>}</header>
      <nav aria-label="Use cases">
        <section><h2>Whole map</h2>{WHOLE.map(([k, t]) => <button key={k} aria-current={page === k ? 'page' : undefined} onClick={() => go(k)}>{t}</button>)}</section>
        {actors.map((a) => <section key={a}><h2>{a}</h2>{D.useCases.filter((x) => x.actor === a).map((x) => <button key={x.id} aria-current={x === u ? 'page' : undefined} onClick={() => go(x.id, u ? now : 'case')}>{x.title}<small>{none ? x.id : SIDES.filter((s) => x[s]).map((s) => NAME[s]).join(' + ')}</small></button>)}</section>)}
      </nav>
      {now === 'case' ? <Case u={u} /> : now === 'flow' ? <Flow u={u} go={go} /> : now === 'actions' ? <Actions u={u} go={go} /> : now === 'mockups' ? <Board key={u.id + (start ?? '')} u={u} at={at} start={start} go={go} />
        : now === 'screens' ? <Board at={at} go={go} /> : now === 'changes' ? <Changes go={go} /> : now === 'audit' ? <Audit go={go} /> : <Overview go={go} />}
    </div>
  );
}
createRoot(document.getElementById('root')).render(<App />);
