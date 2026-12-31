// What the open account shares with the rest of Soul Atlas. Empty until the person has unlocked it.
let on = null, open = false; const subs = [];
// without an account the app keeps using the browser's own plain storage, as the shared copy always has
export const guest = () => { open = true; }, isGuest = () => open;
export const start = s => { on = s; }, now = () => on, changed = name => subs.forEach(f => f(name)), onChange = f => subs.push(f);
// used by the app wherever it once used the browser's own plain storage. Nothing reaches the device unlocked
export const shelf = { getItem: k => on ? on.store.shelf.getItem(k) : open ? localStorage.getItem(k) : null, setItem: (k, v) => on ? on.store.shelf.setItem(k, v) : open && localStorage.setItem(k, v), removeItem: k => on ? on.store.shelf.removeItem(k) : open && localStorage.removeItem(k) };
try { if (!window.SOUL_ATLAS && !sessionStorage.getItem('sag-fresh2')) { sessionStorage.setItem('sag-fresh2', '1'); location.reload(); } } catch { }
