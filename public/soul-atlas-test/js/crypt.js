// The locking. Everything here runs on the person's own device, with the browser's own cryptography (Web Crypto).
//
//   master key   32 random bytes, made once for each person. It never leaves the device unlocked.
//   passphrase   PBKDF2-SHA256, 600,000 rounds, random salt: makes a key that wraps the master key
//   recovery     160 random bits, shown once: makes a second key that wraps the same master key
//   page key     from the master key: locks each saved page with AES-256-GCM
//   name key     from the master key: turns a page's name into a meaningless id (HMAC-SHA256)
//   device key   from the master key: locks what waits on this device
//
// Each lock is tied to the person, the page and its count of changes, so a locked page that was moved to another person,
// put in another place or swapped for an older one does not open.
export const ROUNDS = 600000, LEAST = 14;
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

/* the two ways in */
export const tidy = p => p.normalize('NFKC').trim().replace(/\s+/g, ' ');
async function fromPassphrase(pass, salt, rounds) {
  if (!(rounds >= ROUNDS)) throw Error('weak');           // never accept weaker settings than our own, whatever the server says
  const k = await S.importKey('raw', enc.encode(tidy(pass)), 'PBKDF2', false, ['deriveKey']);
  return S.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: rounds }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
const fromHkdf = async (raw, info, algo, uses) => S.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(32), info: enc.encode('soul-atlas/1/' + info) }, await S.importKey('raw', raw, 'HKDF', false, ['deriveKey']), algo, false, uses);
const AES = { name: 'AES-GCM', length: 256 }, ED = ['encrypt', 'decrypt'];

// letters and numbers that are hard to mix up: no I, L, O or U
const ABC = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
export const newCode = () => [...rand(32)].map(b => ABC[b & 31]).join('').match(/.{4}/g).join('-');
export function readCode(s) {
  const t = s.toUpperCase().replace(/[\s-]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
  return t.length === 32 && [...t].every(c => ABC.includes(c)) ? t : null;
}
const fromCode = code => fromHkdf(enc.encode(code), 'recovery', AES, ED);
const tiePass = (uid, salt, rounds) => `soul-atlas/1/pass/${uid}/${salt}/${rounds}`, tieCode = uid => `soul-atlas/1/code/${uid}`;

const byPass = async (master, uid, pass) => { const s = rand(16), salt = b64(s); return { salt, rounds: ROUNDS, by_pass: await lock(await fromPassphrase(pass, s, ROUNDS), master, tiePass(uid, salt, ROUNDS)) }; };
const byCode = async (master, uid, code) => ({ by_code: await lock(await fromCode(readCode(code)), master, tieCode(uid)) });
const withPass = async (v, uid, pass) => unlock(await fromPassphrase(pass, un64(v.salt), v.rounds), v.by_pass, tiePass(uid, v.salt, v.rounds));
const withCode = async (v, uid, code) => { const c = readCode(code); if (!c) throw Error('code'); return unlock(await fromCode(c), v.by_code, tieCode(uid)); };

async function keysOf(master) {
  return {
    page: await fromHkdf(master, 'page', AES, ED), device: await fromHkdf(master, 'device', AES, ED),
    name: await fromHkdf(master, 'name', { name: 'HMAC', hash: 'SHA-256', length: 256 }, ['sign'])
  };
}
// make: a new lock. open: with the passphrase. recover: with the code. again: a new passphrase or code for the same words.
export async function make(uid, pass, code) { const m = rand(32); const out = { lock: { ...await byPass(m, uid, pass), ...await byCode(m, uid, code) }, keys: await keysOf(m) }; m.fill(0); return out; }
const using = async (m, f) => { try { return await f(m); } finally { m.fill(0); } };
export const open = async (v, uid, pass) => using(await withPass(v, uid, pass), keysOf);
export const recover = async (v, uid, code, pass, next) => using(await withCode(v, uid, code), async m => ({ lock: { ...await byPass(m, uid, pass), ...await byCode(m, uid, next) }, keys: await keysOf(m) }));
export const again = async (v, uid, pass, { pass: p2, code }) => using(await withPass(v, uid, pass), async m => ({ ...v, ...(p2 ? await byPass(m, uid, p2) : {}), ...(code ? await byCode(m, uid, code) : {}) }));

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
