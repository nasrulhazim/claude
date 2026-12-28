// Lays one lane out as a path tree: the main route runs along the top, sub-paths branch below, nothing crosses.
// A screen is drawn in full once, at its shortest route. Elsewhere it is a small reference.
const W = 184, GAP = 30, ROW = 14;
export const ANCHOR = 23; // lines meet every box this far from its top, so the main route is straight
export const wire = (x1, y1, x2, y2) => `M${x1},${y1}H${(x1 + x2) / 2}V${y2}H${x2}`;
export const split = (label) => label.match(/^(.+?)\s*\((.+)\)$/)?.slice(1) ?? [label, ''];
const lines = (s, n) => Math.ceil(s.length / n);
const pillHeight = (label, same) => { const [b, s] = split(label); return 20 + lines(b, 17) * 20 + (s ? lines(s, 21) * 18 : 0) + (same ? 18 : 0); };

const screenHeight = (label) => Math.max(74, 34 + lines(label, 15) * 21);
const refHeight = (label) => 30 + lines(label, 16) * 20;

export function depths(lane) {
  const ids = Object.keys(lane.screens), into = new Set(lane.actions.filter((a) => a[0] !== a[2]).map((a) => a[2]));
  const start = lane.actions.find((a) => a[3])?.[0];
  const parent = {}, depth = {}, roots = [];
  const visit = (root) => {
    if (depth[root] !== undefined) return;
    roots.push(root); depth[root] = 0; parent[root] = null;
    for (const queue = [root]; queue.length;) {
      const at = queue.shift();
      for (const a of lane.actions.filter((x) => x[0] === at)) if (depth[a[2]] === undefined) { depth[a[2]] = depth[at] + 1; parent[a[2]] = at; queue.push(a[2]); }
    }
  };
  // The main route is walked first so it stays one straight line.
  if (start) { roots.push(start); depth[start] = 0; parent[start] = null; }
  const main = lane.actions.filter((a) => a[3]);
  for (const a of main) if (depth[a[2]] === undefined) { depth[a[2]] = depth[a[0]] + 1; parent[a[2]] = a[0]; }
  for (const queue = Object.keys(depth); queue.length;) {
    const at = queue.shift();
    for (const a of lane.actions.filter((x) => x[0] === at)) if (depth[a[2]] === undefined) { depth[a[2]] = depth[at] + 1; parent[a[2]] = at; queue.push(a[2]); }
  }
  ids.filter((s) => !into.has(s)).forEach(visit);
  ids.forEach(visit);
  return { parent, depth, roots };
}

/** Two or more controls on one screen that lead forward to the same screen. Going back does not count, nor does a box that stands for many screens. */
export function sameDestination(lane, { depth, parent }) {
  const many = /^(other|any|another|email|push|notification)\b/i;
  const back = (from, to) => { for (let s = from; s; s = parent[s]) if (s === to) return true; return false; };
  return (a) => lane.screens[a[0]][1] === 'screen' && !many.test(lane.screens[a[0]][0]) && !back(a[0], a[2])
    && lane.actions.filter((b) => b[0] === a[0] && b[2] === a[2]).length > 1;
}

export function layout(lane) {
  const t = depths(lane), same = sameDestination(lane, t), nodes = [], edges = [], drawn = new Set();
  const link = (source, target, main, dup) => edges.push({ source, target, main, dup });
  // bottom[c]: the first free y in column c. Short branches tuck in under the main route; a branch that
  // grows further right starts below everything there, so its lines never cross another's.
  const bottom = [], free = (c) => bottom[c] ?? 0, freeFrom = (c) => Math.max(0, ...bottom.slice(c).map((b) => b ?? 0));
  const put = (c, n) => { nodes.push({ ...n, x: c * (W + GAP), width: W }); bottom[c] = n.y + n.height + ROW; };
  const draw = (id, c, y) => {
    drawn.add(id);
    const [label, kind, file, note] = lane.screens[id], out = lane.actions.map((a, i) => [a, i]).filter(([a]) => a[0] === id);
    const onMain = lane.actions.some((a) => a[3] && (a[0] === id || a[2] === id));
    put(c, { id, y, height: screenHeight(label), label, kind, file, note, main: onMain });
    const grows = (to) => t.parent[to] === id && !drawn.has(to) && lane.actions.some((a) => a[0] === to);
    const isMain = (to) => out.some(([a]) => a[3] && a[2] === to);
    const rank = (to) => (isMain(to) ? 0 : grows(to) ? 2 : 1);
    const targets = [...new Set(out.map(([a]) => a[2]))].map((to) => [to, rank(to)]).sort((a, b) => a[1] - b[1]);
    targets.forEach(([to, r], n) => {
      const mine = out.filter(([a]) => a[2] === to).sort((a, b) => (b[0][3] || 0) - (a[0][3] || 0));
      const full = !drawn.has(to) && t.parent[to] === id, dest = full ? to : `${id}>${to}`;
      const top = n === 0 ? y : Math.max(y, r === 1 ? Math.max(free(c + 1), free(c + 2)) : freeFrom(c + 1)) + 6;
      let py = top;
      for (const [a, i] of mine) {
        const dup = same(a), height = pillHeight(a[1], dup);
        put(c + 1, { id: `a${i}`, y: py, height, label: a[1], kind: 'action', file: a[4], main: a[3], dup, from: id, to });
        link(id, `a${i}`, a[3], dup); link(`a${i}`, dest, a[3], dup);
        py += height + ROW;
      }
      if (full) draw(to, c + 2, top);
      else { const name = to === id ? 'Stays here' : lane.screens[to][0]; put(c + 2, { id: dest, y: top, height: refHeight(name), label: name, kind: 'ref', ref: to, main: mine[0][0][3] }); }
    });
  };
  for (const r of t.roots) if (!drawn.has(r)) draw(r, 0, nodes.length ? freeFrom(0) + 40 : 0);
  return { nodes, edges, sameCount: lane.actions.filter(same).length };
}
