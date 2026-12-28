// Turns pages into sealed text before they are saved, with the browser's own cryptography (Web Crypto).
//
//   account key  32 random bytes for each person, kept by the service and handed only to that person once signed in
//   page key     from it: seals each saved page with AES-256-GCM.   name key: turns a page's name into a meaningless id
//   device key   from it: seals what waits on this device
//
// So a glance at the table of pages shows nothing, and pages cannot be swapped between people. It is NOT a promise that nobody
// but the person can read them: whoever runs the service holds the key too. Chris chose this on 28 December 2026, over a
// passphrase that could be lost.
const S = crypto.subtle, enc = new TextEncoder(), dec = new TextDecoder();
export const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
export const un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const rand = n => crypto.getRandomValues(new Uint8Array(n));

async function lock(key, bytes, tie) {
  const iv = rand(12), ct = new Uint8Array(await S.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(tie) }, key, bytes)), o = new Uint8Array(12 + ct.length);
  o.set(iv); o.set(ct, 12); return b64(o);
}
async function unlock(key, text, tie) {
  const u = un64(text);
  return new Uint8Array(await S.decrypt({ name: 'AES-GCM', iv: u.subarray(0, 12), additionalData: enc.encode(tie) }, key, u.subarray(12)));
}
// Sizes are rounded up, so the size of a locked page says little about what is in it.
const pad = u => { const n = u.length < 65536 ? 512 : 8192, o = new Uint8Array(Math.ceil((u.length + 4) / n) * n); new DataView(o.buffer).setUint32(0, u.length); o.set(u, 4); return o; };
const unpad = u => u.subarray(4, 4 + new DataView(u.buffer, u.byteOffset).getUint32(0));

/* the keys */
const fromHkdf = async (raw, info, algo, uses) => S.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(32), info: enc.encode('soul-atlas/1/' + info) }, await S.importKey('raw', raw, 'HKDF', false, ['deriveKey']), algo, false, uses);
const AES = { name: 'AES-GCM', length: 256 }, ED = ['encrypt', 'decrypt'];

async function keysOf(master) {
  return {
    page: await fromHkdf(master, 'page', AES, ED), device: await fromHkdf(master, 'device', AES, ED),
    name: await fromHkdf(master, 'name', { name: 'HMAC', hash: 'SHA-256', length: 256 }, ['sign'])
  };
}
// the person's key is made on their device when they join, and kept with their account so that signing in is enough to open their words
export const newKey = () => b64(rand(32));
export async function keys(text) { const m = un64(text); if (m.length !== 32) throw Error('key'); try { return await keysOf(m); } finally { m.fill(0); } }

/* pages */
export function pages(keys, uid) {
  const tie = (id, rev) => `soul-atlas/1/page/${uid}/${id}/${rev}`, tieD = what => `soul-atlas/1/device/${uid}/${what}`;
  const idOf = async name => b64(new Uint8Array(await S.sign('HMAC', keys.name, enc.encode(name))));
  return {
    idOf,
    // v undefined means the page was deleted: only its name and the fact are kept, locked like everything else
    seal: async (name, v, id, rev) => lock(keys.page, pad(enc.encode(JSON.stringify(v === undefined ? { k: name } : { k: name, v }))), tie(id, rev)),
    open: async (body, id, rev) => { const o = JSON.parse(dec.decode(unpad(await unlock(keys.page, body, tie(id, rev))))); if (await idOf(o.k) !== id) throw Error('name'); return { name: o.k, v: o.v }; },
    keep: async (what, v) => lock(keys.device, pad(enc.encode(JSON.stringify(v))), tieD(what)),
    kept: async (what, body) => JSON.parse(dec.decode(unpad(await unlock(keys.device, body, tieD(what)))))
  };
}
