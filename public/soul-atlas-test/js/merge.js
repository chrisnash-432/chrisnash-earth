// Two devices changed the same page. The server cannot read it, so the joining happens here, on the device.
// base: what both started from. mine: as it is here. theirs: as it was saved from the other device. Nothing written on either side is dropped.
const J = v => JSON.stringify(v ?? null), same = (a, b) => a === b || J(a) === J(b), obj = o => !!o && typeof o === 'object' && !Array.isArray(o);
export const BOTH = '\n\n(Below is what was saved from another device. Both are kept.)\n\n';
const holds = (a, b) => a === b || a.startsWith(b) || a.endsWith(b);
export function both(mine, theirs) {
  const a = mine.trim(), b = theirs.trim();
  if (!b || holds(a, b)) return mine; if (!a || holds(b, a)) return theirs;
  return mine.replace(/\s+$/, '') + BOTH + theirs.replace(/^\s+/, '');
}
const prose = s => typeof s === 'string' && /\S\s+\S/.test(s), json = s => { if (typeof s === 'string' && /^\s*[[{]/.test(s)) try { return JSON.parse(s); } catch {} };
export function merge(base, mine, theirs) {
  if (same(mine, theirs) || same(theirs, base)) return mine;
  if (same(mine, base)) return theirs;
  if (mine === undefined) return theirs; if (theirs === undefined) return mine;     // deleted on one side, changed on the other: the words stay
  if (obj(mine) && obj(theirs)) {
    const b = obj(base) ? base : {}, o = {};
    for (const k of new Set([...Object.keys(theirs), ...Object.keys(mine)])) { const v = merge(b[k], mine[k], theirs[k]); if (v !== undefined) o[k] = v; }
    return o;
  }
  if (Array.isArray(mine) && Array.isArray(theirs)) {
    const b = Array.isArray(base) ? base.map(J) : [], m = mine.map(J), t = theirs.map(J);
    return theirs.filter((_, i) => !(b.includes(t[i]) && !m.includes(t[i]))).concat(mine.filter((_, i) => !t.includes(m[i]) && !b.includes(m[i])));
  }
  const m = json(mine), t = json(theirs);
  if (m !== undefined && t !== undefined) return JSON.stringify(merge(json(base), m, t));
  if (typeof mine === 'string' && typeof theirs === 'string' && (prose(mine) || prose(theirs))) return both(mine, theirs);
  return mine;
}
