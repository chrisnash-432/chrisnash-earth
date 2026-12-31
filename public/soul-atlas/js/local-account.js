// Stands in for the store Soul Atlas was first written for. The pages come from the open account, the pictures from this device.
import { now, onChange } from './session.js'; import * as Dv from './device.js';
const subs = [], store = () => now()?.store;
const snap = k => { const d = store().get(k); return { id: k.split('/').pop(), exists: d !== undefined, data: () => d }; };
const tell = k => setTimeout(() => subs.forEach(s => { if (s.k === k || k.startsWith(s.k + '/')) s.f(); })), sub = (k, f) => { const s = { k, f }; subs.push(s); setTimeout(f); return () => subs.splice(subs.indexOf(s), 1); };
onChange(tell);
const doc = k => ({ get: async () => snap(k), set: async v => store().set(k, v), update: async v => store().set(k, { ...store().get(k), ...v }), delete: async () => store().set(k, undefined), onSnapshot: f => sub(k, () => f(snap(k))) });
const db = { doc, collection: c => ({ onSnapshot: f => sub(c, () => f({ docs: store().names(c).map(snap) })) }) };
// pictures stay on this device, locked with the same key
const pics = new Map; let ok = false;
const ready = (async () => { const n = now(); if (!n) return; try { for (const [id, body] of await Dv.under('pics', n.uid)) try { pics.set(id, await n.pages.kept('pic/' + id, body)); } catch {} ok = true; } catch {} })();
const text = b => new Promise((y, n) => { const f = new FileReader; f.onload = () => y(f.result); f.onerror = () => n(f.error); f.readAsDataURL(b); });
const assets = {
  upload: async b => { const id = 'p' + crypto.randomUUID().replace(/-/g, '').slice(0, 16), v = await text(b), n = now(); await Dv.put('pics', n.uid + '/' + id, await n.pages.keep('pic/' + id, v)); pics.set(id, v); return { id }; },
  delete: async id => { pics.delete(id); await Dv.drop('pics', now().uid + '/' + id); }
};
export const pic = id => pics.get(id) || '';
export const use = async n => { if (n === 'assets' || n === 'db') await Promise.race([ready, new Promise(y => setTimeout(y, 5000))]); return n === 'db' && store() ? db : n === 'assets' && ok ? assets : null; };
export function wipe() {}   // clearing everything is done in Settings, Your account
