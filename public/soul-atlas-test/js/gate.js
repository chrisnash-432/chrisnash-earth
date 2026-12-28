// Soul Atlas opens without an account, and nothing is asked of any server. Whoever wants to keep their words in an account comes through here:
// sign in with an emailed code, agree, choose a passphrase, keep a recovery code.
import * as C from './crypt.js'; import { makeStore } from './store.js'; import * as Dv from './device.js'; import { start, now, changed, guest, isGuest } from './session.js';
const X = window.SOUL_ATLAS, G = document.getElementById('gate'), $ = s => G.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const VERSION = 'test-2026-12-28';
const SESSION = 'soul-atlas-accounts-session', HAD = 'soul-atlas-had-account', WANT = 'soul-atlas-want', LOOK = 'soul-atlas-look-around';
let sb = null;
// Supabase's own emails carry a link, not a code. The link comes back here with the sign in after the #, which is taken out of the address at once
const LINK = X?.emailed === 'link', back_ = /(^#|&)(access_token|error_code)=/.test(location.hash) ? new URLSearchParams(location.hash.slice(1)) : null;
if (back_) { history.replaceState(null, '', location.pathname + location.search); if (X?.url) sessionStorage.setItem(WANT, '1'); }
// the account library is only fetched when someone wants an account
async function connect() {
  await new Promise((y, n) => { const s = Object.assign(document.createElement('script'), { src: 'vendor/supabase.js', onload: y, onerror: () => n(Error('network')) }); document.head.append(s); });
  sb = window.supabase.createClient(X.url, X.key, { auth: { storageKey: SESSION, detectSessionInUrl: false, persistSession: true, autoRefreshToken: true } });
}
let who = null, lock = null, email = '';

/* one screen at a time */
const testing = X?.test ? '<p class="gt">Private test. Use invented people only.</p>' : '';
function screen(html, on) {
  G.innerHTML = `<div class="g">${testing}${html}<p class="say" role="alert"></p></div>`; G.scrollTop = 0;
  const h = $('h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  G.onclick = e => { const b = e.target.closest('[data-g]'); if (b) on?.[b.dataset.g]?.(b); };
  const f = $('form'); if (f) f.onsubmit = async e => { e.preventDefault(); const b = f.querySelector('[type=submit]'); if (b.disabled) return; const was = b.textContent; b.disabled = true; b.textContent = b.dataset.busy || 'One moment'; say('');
    try { await on.submit(Object.fromEntries(new FormData(f)), f); } catch (x) { console.warn(x?.message); say(plainly(x)); } if (b.isConnected) { b.disabled = false; b.textContent = was; } };
}
const say = t => { const e = $('.say'); if (e) e.textContent = t; };
const plainly = x => /fetch|network|load failed/i.test(x?.message || '') ? 'There was no answer. Check your connection and try again.' : x?.status === 429 ? 'Too many tries. Wait a minute, then try again.' : 'That did not work. Try again in a moment.';
const eye = '<label class="ck"><input type="checkbox" data-eye>Show what I type</label>';
G.addEventListener('change', e => { if ('eye' in e.target.dataset) G.querySelectorAll('[data-p]').forEach(i => i.type = e.target.checked ? 'text' : 'password'); });
const field = (n, l, h, a) => `<label for="g-${n}">${l}</label>${h ? `<small id="h-${n}">${h}</small>` : ''}<input id="g-${n}" name="${n}" ${h ? `aria-describedby="h-${n}"` : ''} ${a}>`;
const must = r => { if (r.error) throw r.error; return r.data; };

/* 1. sign in */
function hello(note = '') {
  screen(`<h1>Soul Atlas</h1><p>Travel the sky, and see your own life inside it. What you write is locked on your own device before it is saved, so only you can read it.</p>
    <form>${field('email', 'Your email', LINK ? 'We send a link that signs you in. There is no password for this step.' : 'We send a six number code. There is no password for this step.', `type="email" autocomplete="email" required value="${esc(email)}"`)}<button class="big" type="submit" data-busy="Sending">${LINK ? 'Send me a link' : 'Send me a code'}</button></form><p class="note">${esc(note) || 'Soul Atlas accounts are by invitation for now.'}</p><p><button class="lk" data-g="look">Go on without an account</button></p>`, { look,
    async submit(d) {
      email = d.email.trim().toLowerCase();
      const { error } = await sb.auth.signInWithOtp({ email, options: { shouldCreateUser: true, emailRedirectTo: location.origin + location.pathname } });
      if (error && (error.status === 429 || !error.status || error.name === 'AuthRetryableFetchError' && error.status !== 500)) throw error;
      code();                                    // the same screen whether or not the address is invited
    }
  });
}
function look() { sessionStorage.removeItem(WANT); sessionStorage.setItem(LOOK, '1'); location.reload(); }
function code() {
  if (LINK) return screen(`<h1>Check your email</h1><p>If ${esc(email)} has an invitation, a sign in link is on its way. It can take a minute, and it may land in spam.</p><p>Open the link in this same browser. Soul Atlas then goes on in a new tab, and you can close this one.</p><p><button class="lk" data-g="back">Use another address, or send a new link</button></p>`, { back: () => hello() });
  screen(`<h1>Check your email</h1><p>If ${esc(email)} has an invitation, a six number code is on its way. It can take a minute, and it may land in spam.</p>
    <form>${field('code', 'The code', '', 'inputmode="numeric" autocomplete="one-time-code" maxlength="12" required')}<button class="big" type="submit">Go on</button></form><p><button class="lk" data-g="back">Use another address, or send a new code</button></p>`, {
    back: () => hello(),
    async submit(d) {
      const { data, error } = await sb.auth.verifyOtp({ email, token: d.code.replace(/\D/g, ''), type: 'email' });
      if (error) { if (error.status === 429 || !error.status) throw error; return say('That code did not fit. Check the numbers, or ask for a new one.'); }
      who = data.user; await arrive();
    }
  });
}

/* 2. where this person is */
async function arrive() {
  screen('<h1>Soul Atlas</h1><p>One moment.</p>');
  lock = must(await sb.from('locks').select('rev,salt,rounds,by_pass,by_code').maybeSingle());
  if (!lock) return agree();
  const k = await Dv.get('open', who.id).catch(() => null);
  if (k) return enter(k); locked();
}
function agree() {
  screen(`<h1>Before you begin</h1>
    <ul><li><b>Your words are locked on this device</b> before they are saved. The person who runs Soul Atlas cannot read them, and neither can the company that stores them.</li>
    <li><b>They can see</b> your email address, when you signed in and saved, how many pages you have and roughly how large they are.</li>
    <li><b>If you lose both your passphrase and your recovery code, your story cannot be opened again.</b> Nobody can reset them for you, because nobody else has them.</li>
    <li><b>Photos stay on this device</b>, locked. They do not travel to your other devices.</li>
    <li>You can download everything, or delete your account and all that is in it, at any time in Settings.</li></ul>
    <form><label class="ck"><input type="checkbox" name="age" required>I am 18 or older.</label><label class="ck"><input type="checkbox" name="yes" required>I have read this, and I agree that what I write is kept, locked, in my account.</label><button class="big" type="submit">Go on</button></form><p><button class="lk" data-g="out">Not now, sign me out</button></p>`, { submit: () => choose(), out: () => leave() });
}

/* 3. the passphrase and the recovery code */
const COMMON = /^(.)\1+$|^(password|passphrase|soul ?atlas|1234567|qwerty|abcdef|letmein|iloveyou)/i;
export function weak(p) {
  p = C.tidy(p); const w = p.toLowerCase(), name = (email || who?.email || '').split('@')[0].toLowerCase();
  if ([...p].length < C.LEAST) return `Make it at least ${C.LEAST} letters long. Four or five words that do not belong together work well.`;
  if (COMMON.test(p) || new Set(w).size < 7 || (name.length > 3 && w.replace(/\W/g, '').startsWith(name.replace(/\W/g, '')) && p.length < name.length + 10) || new Set(w.split(' ')).size < w.split(' ').length / 2) return 'That one is easy to guess. Try four or five words that do not belong together.';
  return '';
}
const two = lbl => `<input type="email" name="u" value="${esc(who?.email)}" autocomplete="username" hidden>${field('p1', lbl, 'At least 14 letters. Four or five words that do not belong together are easy to remember and hard to guess.', 'data-p type="password" autocomplete="new-password" required')}${field('p2', 'The same again', '', 'data-p type="password" autocomplete="new-password" required')}${eye}`;
const pair = d => weak(d.p1) || (C.tidy(d.p1) !== C.tidy(d.p2) ? 'The two are not the same. Show what you type to check them.' : '');
function choose() {
  screen(`<h1>Choose a passphrase</h1><p>This is the key to your words. You type it when you open Soul Atlas. It never leaves this device, so nobody can send it to you or reset it.</p><form>${two('Your passphrase')}<button class="big" type="submit">Go on</button></form>`, {
    async submit(d) { const w = pair(d); if (w) return say(w);
      const rc = C.newCode(), m = await C.make(who.id, d.p1, rc);
      show(rc, async () => { if (!await save(1, m.lock)) { lock = null; return arrive(); } await enter(m.keys); }); }
  });
}
async function save(rev, l) { const ok = must(await sb.rpc('save_lock', { p_rev: rev, p_agreed: VERSION, p_salt: l.salt, p_rounds: l.rounds, p_by_pass: l.by_pass, p_by_code: l.by_code })); if (ok) lock = { ...l, rev }; return ok; }
function show(rc, then, title = 'Keep your recovery code') {
  const last = rc.slice(-9);
  screen(`<h1>${title}</h1><p>If you forget your passphrase, this code is the only other way in. Write it on paper, or keep it in a password manager. It is shown only now.</p><p class="rc" aria-label="Your recovery code">${rc.split('-').map(q => `<span>${q}</span>`).join(' ')}</p>
    <p><button class="lk" data-g="copy">Copy it</button> <button class="lk" data-g="file">Save it as a file</button></p>
    <form>${field('end', 'Type the last eight letters and numbers', 'This checks that your copy is right.', 'autocomplete="off" autocapitalize="characters" spellcheck="false" required')}<button class="big" type="submit">I have kept it safe</button></form>`, {
    copy: async b => { try { await navigator.clipboard.writeText(rc); b.textContent = 'Copied'; } catch { say('Copying is blocked here. Write it down instead.'); } },
    file: () => give('soul-atlas-recovery-code.txt', `Soul Atlas recovery code\n\n${rc}\n\nThis opens your words if you forget your passphrase. Keep it somewhere safe, and do not send it to anyone.\n`),
    async submit(d) { const t = d.end.toUpperCase().replace(/[\s-]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1'); if (!t.endsWith(last.replace('-', ''))) return say('That does not match the end of the code. Check your copy.'); await then(); }
  });
}
function give(name, text, type = 'text/plain') { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }

/* 4. coming back */
function locked() {
  screen(`<h1>Welcome back</h1><p>Your words are locked. Type your passphrase to open them.</p><form><input type="email" name="u" value="${esc(who.email)}" autocomplete="username" hidden>${field('p', 'Your passphrase', '', 'data-p type="password" autocomplete="current-password" required')}${eye}<label class="ck"><input type="checkbox" name="stay">Keep it open on this device. Only for a device that nobody else uses.</label><button class="big" type="submit" data-busy="Opening">Open</button></form>
    <p><button class="lk" data-g="lost">I forgot my passphrase</button></p><p class="note">Signed in as ${esc(who.email)}. <button class="lk" data-g="out">Sign out</button></p>`, {
    lost, out: () => leave(),
    async submit(d) { let k; try { k = await C.open(lock, who.id, d.p); } catch { return say('That passphrase did not open it. Check capitals and spelling, or show what you type.'); }
      if (d.stay) await Dv.put('open', who.id, k).catch(() => {}); await enter(k); }
  });
}
function lost() {
  screen(`<h1>Use your recovery code</h1><p>Type the code you kept when you began, and choose a new passphrase. You then get a new code, and the old one stops working.</p><form>${field('code', 'Your recovery code', '', 'autocomplete="off" autocapitalize="characters" spellcheck="false" required')}${two('A new passphrase')}<button class="big" type="submit">Go on</button></form><p><button class="lk" data-g="back">Back</button></p><p class="note">Without the passphrase and without this code, your words cannot be opened by anyone. If both are gone, you can sign out, or <button class="lk" data-g="fresh">delete this account and start again</button>.</p>`, {
    back: locked, fresh: b => { if (!b.dataset.s) { b.dataset.s = 1; b.textContent = 'press again to delete everything for good'; return; } erase().catch(x => say(plainly(x))); },
    async submit(d) { if (!C.readCode(d.code)) return say('A recovery code has 32 letters and numbers. Check that none is missing.'); const w = pair(d); if (w) return say(w);
      const next = C.newCode(); let r; try { r = await C.recover(lock, who.id, d.code, d.p1, next); } catch { return say('That code did not open it. Check each group of four.'); }
      show(next, async () => { if (!await save(lock.rev + 1, r.lock)) { say('Your account was changed on another device just now. Open it again from the start.'); return; } await Dv.drop('open', who.id).catch(() => {}); await enter(r.keys); }, 'Keep your new recovery code'); }
  });
}

/* 5. open */
// never waits long for an answer: what is written is safe here, and is sent again later
const brief = q => { if (!navigator.onLine) throw Error('offline'); return q.abortSignal(AbortSignal.timeout(20000)); };
const net = {
  async list() { const L = []; for (let i = 0; ; i += 1000) { const r = ask(await brief(sb.from('pages').select('id,rev').order('id').range(i, i + 999))); L.push(...r); if (r.length < 1000) return L; } },
  read: async ids => ask(await brief(sb.from('pages').select('id,rev,body').in('id', ids))),
  save: async (id, rev, body) => ask(await brief(sb.rpc('save_page', { p_id: id, p_rev: rev, p_body: body })))
};
function ask(r) { if (r.error) { const e = Error(r.error.message); if (r.status === 401 || r.status === 403) e.signedOut = true; if (r.error.code === '23503') e.gone = true; throw e; } return r.data; }
// one tab at a time, so two tabs never write over each other's half written words
const alone = () => new Promise(y => { if (!navigator.locks) return y(true); const hold = () => { y(true); return new Promise(() => {}); }, gone = () => { now()?.store.close(); location.reload(); };
  navigator.locks.request('soul-atlas-' + who.id, { ifAvailable: true }, l => l ? hold() : void y(false)).catch(gone); alone.steal = () => navigator.locks.request('soul-atlas-' + who.id, { steal: true }, hold).catch(gone); });
async function enter(keys) {
  screen('<h1>Soul Atlas</h1><p>Opening your words.</p>');
  if (!await alone()) return screen('<h1>Already open</h1><p>Soul Atlas is open in another tab on this device. Use that one, or move it here.</p><p><button class="big" data-g="here">Use it here</button></p>', { here: async () => { alone.steal(); await new Promise(y => setTimeout(y, 600)); go(keys); } });
  await go(keys);
}
async function go(keys) {
  screen('<h1>Soul Atlas</h1><p>Opening your words.</p>');
  const uid = who.id, pages = C.pages(keys, uid); let st = {};
  const store = makeStore({ pages, net, disk: { get: () => Dv.get('waiting', uid), set: v => Dv.put('waiting', uid, v) }, onChange: changed, onState: s => { st = s; badge(s); } });
  await store.start();
  if (st.trouble) { await store.close(); return screen(`<h1>No answer</h1><p>${st.trouble === 'signed-out' ? 'Your sign in has run out. Sign in again to go on.' : 'Your account could not be reached, so your words cannot be opened just now.'} Anything not yet saved is still on this device, locked.</p><p><button class="big" data-g="again">${st.trouble === 'signed-out' ? 'Sign in' : 'Try again'}</button></p>`, { again: () => st.trouble === 'signed-out' ? sb.auth.signOut({ scope: 'local' }).finally(() => location.reload()) : go(keys) }); }
  start({ store, pages, uid }); sb.auth.onAuthStateChange(e => { if (e === 'SIGNED_OUT' && !leaving) badge({ ...st, trouble: 'signed-out' }); });
  addEventListener('online', store.sync); addEventListener('focus', store.sync); document.addEventListener('visibilitychange', () => document.hidden ? store.persist() : store.sync()); setInterval(() => document.hidden || store.sync(), 15000);
  sessionStorage.removeItem(WANT);
  await moveIn(); await reveal();
}
async function reveal() { await import('./main.js'); for (const e of document.querySelectorAll('[data-wait]')) { e.inert = false; delete e.dataset.wait; } G.remove(); }

/* what was written in this browser before there was an account */
const P = 'soul-atlas-tryout/', PAGE = /^(life|inner|story|practice|paths|journal|me)\/[A-Za-z0-9_.|:-]{1,120}$/, J = v => JSON.stringify(v);
const count = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
async function moveIn() {
  const g = await import('./local-guest.js'); await g.use('assets'); const box = g.check(g.pack()), W = box.W.filter(([k]) => k.startsWith(P)); if (!W.length && !box.I.length) return;
  const yes = await new Promise(y => screen(`<h1>Bring in what you wrote?</h1><p>This browser holds ${count(W.length, 'page')} and ${count(box.I.length, 'picture')} written here without an account. They can be locked and kept in yours.</p><p>Only do this if they are your own words. Once they are safely in your account, the unlocked copy in this browser is cleared.</p><p><button class="big" data-g="yes">Bring them in</button></p><p><button class="lk" data-g="no">Leave them where they are</button></p>`, { yes: () => y(true), no: () => y(false) }));
  if (!yes) return screen('<h1>Soul Atlas</h1><p>One moment.</p>');
  screen('<h1>Soul Atlas</h1><p>Locking your words.</p>');
  const r = await takeIn(box), left = await now().store.settle();
  if (!left && !r.differ && !r.odd) { await g.wipe(); return; }
  await new Promise(y => screen(`<h1>Nearly there</h1><p>${left ? `${count(left, 'page')} could not reach your account yet. They are kept on this device, locked, and will be sent later.` : ''} ${r.differ ? `${count(r.differ, 'page')} already in your account said something else, and your account was left as it was.` : ''} ${r.odd ? `${count(r.odd, 'page')} could not be read.` : ''}</p><p>The copy in this browser has been left where it is, so nothing is lost.</p><p><button class="big" data-g="on">Go on</button></p>`, { on: y }));
}
// pages already in the account are never written over
async function takeIn(box) {
  const { store: st, pages, uid } = now(); let n = 0, same = 0, differ = 0, odd = 0;
  for (const [k, v] of box.W) {
    if (!k.startsWith(P)) { if (st.shelf.getItem(k) === null) st.shelf.setItem(k, v); continue; }
    const name = k.slice(P.length); let o; try { o = JSON.parse(v); } catch {} if (!PAGE.test(name) || !o || typeof o !== 'object' || Array.isArray(o)) { odd++; continue; }
    const was = st.get(name); if (was === undefined) { st.set(name, o); n++; } else if (J(was) === J(o)) same++; else differ++;
  }
  const had = new Set((await Dv.under('pics', uid)).map(q => q[0]));
  for (const [id, v] of box.I) if (!had.has(id)) await Dv.put('pics', uid + '/' + id, await pages.keep('pic/' + id, v));
  await st.persist(); return { n, same, differ, odd };
}
// says so only when something has not reached the account
let bt = 0, bs = ''; const B = Object.assign(document.createElement('div'), { id: 'badge', popover: 'manual' }); B.setAttribute('role', 'status'); document.body.append(B);
function badge(s) {
  const t = s.diskBad ? 'This device could not keep your latest words. Do not close the page yet.' : s.trouble === 'signed-out' ? 'Your sign in has run out. Your words are kept here, locked. Open the page again to sign in.' : s.trouble === 'gone' ? 'This account was deleted on another device. What you see here is no longer saved. You can still download it in Settings.' : s.trouble === 'long' ? 'One page is too long to save to your account. It is kept on this device only.' : s.bad ? 'One saved page could not be opened. It may be damaged. Nothing was written over it.' : s.old ? 'One page in your account is older than the one this device last saw. Nothing was written over it.' : s.trouble ? 'No connection. Your words are kept on this device, locked, and will be saved when you are back.' : '';
  if (t === bs) return; bs = t; clearTimeout(bt); if (!t) { if (B.matches(':popover-open')) B.hidePopover(); B.textContent = ''; return; }
  bt = setTimeout(() => { if (B.matches(':popover-open')) B.hidePopover(); B.showPopover(); B.textContent = t; }, now() ? 900 : 0);
}

/* 6. Settings, Your account */
export const view = () => !now() ? '' : `<div id="account"><h3>Your account</h3><p>Signed in as ${esc(who?.email)}. Your words are locked on your own device before they are saved. The person who runs Soul Atlas cannot read them.</p>
  <div class="acc"><button data-acc="lock">Lock it now</button><button data-acc="pass">Change my passphrase</button><button data-acc="code">Get a new recovery code</button><button data-acc="down">Download everything I wrote</button><button data-acc="up">Bring in a download</button><button data-acc="out">Sign out</button><button data-acc="del">Delete my account</button></div><div id="accf"></div><p class="note" id="accs" role="status"></p></div>`;
// for someone without an account
export const offer = () => isGuest() && X?.url ? `<p>Or keep it in an account. Your words are locked on your own device first, and they follow you to your other devices.</p><button class="big" data-acc="want">${localStorage.getItem(HAD) ? 'Sign in' : 'Save to an account'}</button>` : '';
document.addEventListener('click', e => { if (e.target.closest?.('[data-acc=want]') && isGuest()) { sessionStorage.removeItem(LOOK); sessionStorage.setItem(WANT, '1'); setTimeout(() => location.reload(), 300); } });
const A = i => document.getElementById(i), tell = t => { if (A('accs')) A('accs').textContent = t; };
const NOTE = 'Your photos are not in the file. They stay on this device, locked.';
document.addEventListener('click', async e => {
  const b = e.target.closest?.('[data-acc]'); if (!b || !now()) return; const a = b.dataset.acc, st = now().store; tell(''); if (a !== 'gone' && a !== 'outyes') A('accf').innerHTML = '';
  try {
    if (a === 'lock') { await Dv.drop('open', who.id); await st.persist(); location.reload(); }
    if (a === 'pass' || a === 'code') A('accf').innerHTML = `<form data-af="${a}">${field('old', 'Your passphrase now', '', 'data-p type="password" autocomplete="current-password" required')}${a === 'pass' ? two('A new passphrase') : ''}<button class="big" type="submit">${a === 'pass' ? 'Change it' : 'Make a new code'}</button></form>`;
    if (a === 'down') { give('soul-atlas-' + new Date().toLocaleDateString('en-CA') + '.json', JSON.stringify({ soulAtlas: 1, saved: new Date().toISOString(), pages: st.all() }, null, 1), 'application/json'); tell('The file is not locked. Anyone who opens it can read it, so keep it somewhere safe. ' + NOTE); }
    if (a === 'up') { const i = Object.assign(document.createElement('input'), { type: 'file', accept: '.json,application/json' }); i.onchange = async () => tell(await bring(i.files[0])); i.click(); }
    if (a === 'out') { tell('Saving what is left.'); const n = await st.settle(); if (n) { A('accf').innerHTML = `<p>${n} ${n === 1 ? 'page has' : 'pages have'} not reached your account yet. If you sign out now, ${n === 1 ? 'that change is' : 'those changes are'} lost.</p><button data-acc="outyes">Sign out and lose ${n === 1 ? 'it' : 'them'}</button>`; return tell(''); } await leave(); }
    if (a === 'outyes') await leave();
    if (a === 'del') { A('accf').innerHTML = `<p>This deletes your account, everything you wrote and the photos on this device. It cannot be undone, and backups are cleared ${X.backupDays ? `within ${X.backupDays} days` : 'in time'}. Download first if you want to keep your words.</p><label for="accw">Type DELETE to go on</label><input id="accw" autocomplete="off"><button data-acc="gone">Delete everything for good</button>`; A('accw').focus(); }
    if (a === 'gone') { if (A('accw').value.trim().toUpperCase() !== 'DELETE') return tell('Type the word DELETE in the box first.'); await erase(); }
  } catch (x) { console.warn(x?.message); tell(plainly(x)); }
});
document.addEventListener('change', e => { if ('eye' in e.target.dataset && e.target.closest('#account')) A('account').querySelectorAll('[data-p]').forEach(i => i.type = e.target.checked ? 'text' : 'password'); });
document.addEventListener('submit', async e => {
  const f = e.target.closest?.('[data-af]'); if (!f) return; e.preventDefault(); const d = Object.fromEntries(new FormData(f)), pass = f.dataset.af === 'pass', w = pass && pair(d); if (w) return tell(w); tell('One moment.');
  try {
    lock = must(await sb.from('locks').select('rev,salt,rounds,by_pass,by_code').single()); const rc = C.newCode(); let l;
    try { l = await C.again(lock, who.id, d.old, pass ? { pass: d.p1 } : { code: rc }); } catch { return tell('That passphrase did not open it. Nothing was changed.'); }
    if (!await save(lock.rev + 1, l)) return tell('It was changed on another device just now. Try again.');
    A('accf').innerHTML = pass ? '' : `<p>Your new recovery code. It is shown only now, and the old one has stopped working. Write it down.</p><p class="rc">${rc.split('-').map(q => `<span>${q}</span>`).join(' ')}</p>`;
    tell(pass ? 'Your passphrase is changed. Use the new one on all your devices.' : '');
  } catch (x) { tell(plainly(x)); }
});
// a download from here, or from another account of the same person. Pages already here are kept, and joined with nothing
async function bring(file) {
  let o; try { if (file.size > 3e8) throw 0; o = JSON.parse(await file.text()); if (o?.app === 'Soul Atlas') { const c = (await import('./local-guest.js')).check(o); if (!c) throw 0; const r = await takeIn(c), l = r.same + r.differ; return `${count(r.n, 'page')} brought in.${l ? ` ${l} already here, and left as they are.` : ''}${c.I.length ? ' Open Soul Atlas again to see the pictures.' : ''}`; } if (o.soulAtlas !== 1 || !o.pages || typeof o.pages !== 'object') throw 0; } catch { return 'That file is not a Soul Atlas download.'; }
  const st = now().store; let n = 0, m = 0;
  for (const [k, v] of Object.entries(o.pages)) { if (!PAGE.test(k) || !v || typeof v !== 'object' || Array.isArray(v)) continue; if (st.get(k) !== undefined) { m++; continue; } st.set(k, v); n++; }
  return `${n} ${n === 1 ? 'page' : 'pages'} brought in.${m ? ` ${m} already here, and left as they are.` : ''}`;
}
let leaving = false;
async function leave() { leaving = true; localStorage.setItem(HAD, '1'); sessionStorage.removeItem(LOOK); const uid = who?.id; await now()?.store.close(); if (uid) { await Dv.drop('waiting', uid).catch(() => {}); await Dv.drop('open', uid).catch(() => {}); } await sb.auth.signOut({ scope: 'local' }).catch(() => {}); forget(); location.reload(); }
async function erase() { must(await sb.rpc('delete_me')); leaving = true; localStorage.removeItem(HAD); await now()?.store.close(); await Dv.clear(who.id); await sb.auth.signOut({ scope: 'local' }).catch(() => {}); forget(); location.reload(); }
const forget = () => { for (const k of Object.keys(localStorage)) if (k.startsWith('soul-atlas-accounts-')) localStorage.removeItem(k); };

for (const e of document.body.children) if (e !== G && e !== B && !/SCRIPT|NOSCRIPT/.test(e.tagName)) { e.inert = true; e.dataset.wait = ''; }
(async () => {
  const wants = sessionStorage.getItem(WANT) || !sessionStorage.getItem(LOOK) && (localStorage.getItem(SESSION) || localStorage.getItem(HAD));
  if (!X?.url || !wants) { guest(); return reveal(); }
  if (!crypto?.subtle || !window.indexedDB) return screen('<h1>Soul Atlas</h1><p>This browser cannot lock your words, so accounts do not work here. Try a newer browser.</p><p><button class="big" data-g="look">Go on without an account</button></p>', { look });
  try { await connect(); if (back_?.get('access_token')) { const { error } = await sb.auth.setSession({ access_token: back_.get('access_token'), refresh_token: back_.get('refresh_token') }); if (error && !error.status) throw error; }
    const { data } = await sb.auth.getSession(); who = data.session?.user; if (!who) return hello(back_ ? 'That link no longer works. Links work once, for about an hour. Ask for a new one.' : ''); await arrive(); }
  catch (x) { console.warn(x?.message); screen('<h1>No answer</h1><p>Your account could not be reached. Check your connection.</p><p><button class="big" data-g="again">Try again</button></p><p><button class="lk" data-g="look">Look around without your words</button></p>', { again: () => location.reload(), look }); }
})();
