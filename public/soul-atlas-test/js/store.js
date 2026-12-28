// The running copy of a person's pages, and the quiet work of keeping it the same as their account.
// In memory the pages are readable. Everything that goes to the server or to this device's own storage is locked first.
import { merge } from './merge.js';
const J = v => v === undefined ? undefined : JSON.stringify(v), copy = v => v === undefined ? undefined : JSON.parse(JSON.stringify(v));
export const MOST = 1400000;   // the longest locked page the server takes, in letters

// net:  list() -> [{id, rev}], read(ids) -> [{id, rev, body}], save(id, rev, body) -> {ok, rev, body}
// disk: get() -> text or undefined, set(text), aside(text) for a piece that cannot be opened, all already for this one person
export function makeStore({ pages, net, disk, onChange = () => {}, onState = () => {} }) {
  const P = new Map();          // name -> {id, rev, v, base}. rev and base: as the server last had it
  const names = new Map();      // id -> name
  let plain = {}, seen = {}, bad = new Set, old = new Set, busy = null, again = false, trouble = '', wait = 0, timer = 0, writing = null, dirtyDisk = false, shut = false, diskBad = false, hurt = false, sealed = false;
  const waits = p => J(p.v) !== J(p.base), waiting = () => [...P.values()].filter(waits).length;
  const state = () => onState({ waiting: waiting(), busy: !!busy, trouble, bad: bad.size, old: old.size, diskBad, hurt });

  /* what stays on this device: settings, half written words, and changes not yet in the account. Always as one locked piece */
  function persist() { if (shut && !writing) return Promise.resolve(); dirtyDisk = true; return writing ??= (async () => { try { if (sealed) throw 0; while (dirtyDisk) { dirtyDisk = false; const out = {}; for (const [n, p] of P) if (waits(p)) out[n] = { v: p.v, base: p.base, rev: p.rev };
    await disk.set(await pages.keep('waiting', { plain, seen, out })); } diskBad = false; } catch { diskBad = true; state(); } finally { writing = null; } })(); }

  const at = async name => { let p = P.get(name); if (p?.id) return p; const id = await pages.idOf(name); p = P.get(name); if (!p) P.set(name, p = { rev: 0, v: undefined, base: undefined }); p.id = id; names.set(id, name); return p; };
  // a page as the server holds it, joined with what is waiting here
  async function take(row) {
    if (row.rev < (seen[row.id] || 0)) { old.add(row.id); return false; }       // older than what this device has already seen: do not trust it
    let o; try { o = await pages.open(row.body, row.id, row.rev); } catch { bad.add(row.id); return false; }
    bad.delete(row.id); old.delete(row.id); seen[row.id] = row.rev;
    const p = await at(o.name), was = J(p.v);
    p.v = copy(merge(p.base, p.v, o.v)); p.base = o.v; p.rev = row.rev;
    if (J(p.v) !== was) onChange(o.name);
    return true;
  }
  async function pull() {
    const L = await net.list(), need = L.filter(r => { const n = names.get(r.id), p = n && P.get(n); if (r.rev < (seen[r.id] || 0)) old.add(r.id); else old.delete(r.id); return !old.has(r.id) && !bad.has(r.id) && r.rev > (p?.rev || 0); }).map(r => r.id);
    for (let i = 0; i < need.length; i += 60) for (const r of await net.read(need.slice(i, i + 60))) await take(r);
    return L.length;
  }
  async function push() {
    for (const [name] of [...P]) for (let n = 0; n < 6; n++) {
      if (shut) return; const p = await at(name); if (!waits(p) || bad.has(p.id) || old.has(p.id)) break;
      const v = copy(p.v), rev = p.rev + 1, body = await pages.seal(name, v, p.id, rev);
      if (body.length > MOST) { trouble = 'long'; break; }
      const r = await net.save(p.id, rev, body);
      if (r.ok) { p.base = v; p.rev = rev; seen[p.id] = rev; persist(); state(); break; }
      if (!await take(r)) break;             // someone else saved first: join the two and try again
    }
  }
  function sync() {
    if (shut) return Promise.resolve(); if (busy) { again = true; return busy; } clearTimeout(timer);
    return busy = (async () => {
      state();
      try { trouble = ''; do { again = false; await pull(); await push(); } while (again && !shut); wait = 0; }
      catch (e) { trouble = e?.gone ? 'gone' : e?.signedOut ? 'signed-out' : 'offline'; wait = Math.min(60, wait * 2 || 2); if (!e?.gone) timer = setTimeout(sync, wait * 1000); }
      finally { busy = null; await persist(); state(); }
    })();
  }
  let soon = 0; const later = () => { clearTimeout(soon); soon = setTimeout(sync, 700); };
  return {
    // open: first what waited on this device, then the account
    async start() {
      const t = await disk.get(); if (t) { let o = null; try { o = await pages.kept('waiting', t); } catch { hurt = true; try { await disk.aside?.(t); } catch { sealed = diskBad = true; } }     // set aside before anything is written over it. If even that fails, nothing more is written here
        if (o) { plain = o.plain || {}; seen = o.seen || {}; for (const n in o.out) { const p = await at(n); Object.assign(p, { v: o.out[n].v, base: o.out[n].base, rev: o.out[n].rev }); } } }
      await sync();
    },
    get: name => copy(P.get(name)?.v),
    names: col => [...P].filter(([n, p]) => p.v !== undefined && n.startsWith(col + '/')).map(([n]) => n).sort(),
    set(name, v) { const p = P.get(name); if (p) p.v = copy(v); else P.set(name, { rev: 0, v: copy(v), base: undefined }); persist(); state(); later(); onChange(name); },
    all: () => Object.fromEntries([...P].filter(([, p]) => p.v !== undefined).map(([n, p]) => [n, copy(p.v)])),
    sync, waiting, persist,
    settle: async () => { await sync(); await writing; return waiting(); }, safe: () => !diskBad,   // safe: the last words, settings and half written answers are on this device
    close() { shut = true; clearTimeout(timer); clearTimeout(soon); return writing; },   // what is being written is finished first
    // stands in for the browser's own plain storage
    shelf: { getItem: k => Object.hasOwn(plain, k) ? plain[k] : null, setItem(k, v) { v = String(v); if (plain[k] !== v) { plain[k] = v; persist(); } }, removeItem(k) { if (Object.hasOwn(plain, k)) { delete plain[k]; persist(); } } }
  };
}
