// This device's own storage. Three drawers, all in IndexedDB, and every word or picture in them is locked before it goes in.
const wait = q => new Promise((y, n) => { q.onsuccess = () => y(q.result); q.onerror = () => n(q.error); });
let box = null;
const open = () => box ??= (async () => { const q = indexedDB.open('soul-atlas-accounts', 1); q.onupgradeneeded = () => ['waiting', 'pics', 'open'].forEach(n => q.result.createObjectStore(n)); return wait(q); })();
export const put = async (d, k, v) => { const t = (await open()).transaction(d, 'readwrite', { durability: 'strict' }); t.objectStore(d).put(v, k); return new Promise((y, n) => { t.oncomplete = () => y(); t.onerror = t.onabort = () => n(t.error); }); };
export const get = async (d, k) => wait((await open()).transaction(d).objectStore(d).get(k));
export const drop = async (d, k) => wait((await open()).transaction(d, 'readwrite').objectStore(d).delete(k));
const mine = uid => IDBKeyRange.bound(uid + '/', uid + '/\uffff');
export const under = async (d, uid) => { const s = (await open()).transaction(d).objectStore(d), [K, V] = await Promise.all([wait(s.getAllKeys(mine(uid))), wait(s.getAll(mine(uid)))]); return K.map((k, i) => [k.slice(uid.length + 1), V[i]]); };
export const clear = async uid => { await drop('waiting', uid); await drop('waiting', uid + '/3'); await drop('open', uid); await wait((await open()).transaction('pics', 'readwrite').objectStore('pics').delete(mine(uid))); };
