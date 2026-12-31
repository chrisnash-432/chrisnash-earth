// Soul Atlas opens without an account, and nothing is asked of any server. Whoever wants to keep their words in an account comes through here:
// sign in with Google or by email, agree, begin. There is no password, so there is none to forget.
import * as C from './crypt.js'; import { makeStore } from './store.js'; import * as Dv from './device.js'; import { start, now, changed, guest, isGuest } from './session.js';
const X = window.SOUL_ATLAS, G = document.getElementById('gate'), $ = s => G.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const VERSION = 'public-2026-12-31';
const SESSION = 'soul-atlas-accounts-session', HAD = 'soul-atlas-had-account', WANT = 'soul-atlas-want', ASKED = 'soul-atlas-asked', LOOK = 'soul-atlas-look-around';
let sb = null;
// Supabase's own emails carry a link, not a code. The link comes back here with the sign in after the #, which is taken out of the address at once
// 'off': no email service yet, so Google is the one way in
const MAIL = X?.emailed !== 'off', LINK = X?.emailed === 'link', back_ = /(^#|&)(access_token|id_token|error|error_code)=/.test(location.hash) ? new URLSearchParams(location.hash.slice(1)) : null;
if (back_) { history.replaceState(null, '', location.pathname + location.search); if (X?.url) sessionStorage.setItem(WANT, '1'); }
// the account library is only fetched when someone wants an account
async function connect() {
  await new Promise((y, n) => { const s = Object.assign(document.createElement('script'), { src: 'vendor/supabase.js', onload: y, onerror: () => n(Error('network')) }); document.head.append(s); });
  sb = window.supabase.createClient(X.url, X.key, { auth: { storageKey: SESSION, detectSessionInUrl: false, persistSession: true, autoRefreshToken: true } });
}
let who = null, email = '';
/* Google, asked by this page itself, so that Google's own screen names this address. Google answers with a signed note after the #, and Supabase checks that note.
   Two random words go along: one must come back in the address, and the other is sealed inside the note, so an answer that this browser did not ask for is refused.
   Without a googleId in config.js it goes the older way, over Supabase's address */
const TRY = 'soul-atlas-accounts-google', hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), rand = () => hex(crypto.getRandomValues(new Uint8Array(24)));
async function toGoogle(older) {
  const back = location.origin + location.pathname.replace(/index\.html$/, '');
  if (older || !X.googleId) return (await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: back, queryParams: { prompt: 'select_account' } } })).error;
  const raw = rand(), state = rand(); localStorage.setItem(TRY, JSON.stringify({ raw, state, at: Date.now() }));
  location.assign('https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id: X.googleId, redirect_uri: back, response_type: 'id_token', scope: 'openid email profile', nonce: hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw))), state, prompt: 'select_account' }));
}
// the answer: an empty string when it is good, or a plain sentence
async function fromGoogle() {
  let t = null; try { t = JSON.parse(localStorage.getItem(TRY)); } catch {} localStorage.removeItem(TRY);
  if (!t || t.state !== back_.get('state') || Date.now() - t.at > 36e5) return 'That sign in was not finished in this browser. Please try once more.';
  const { error } = await sb.auth.signInWithIdToken({ provider: 'google', token: back_.get('id_token'), nonce: t.raw }); if (!error) return '';
  if (!error.status || error.name === 'AuthRetryableFetchError' && error.status !== 500) throw error;
  console.warn(error.message); if (/not_invited|saving new user/i.test(error.message)) return FULL;
  // the note was not taken: go the older way at once, so that nobody is left outside
  return await toGoogle(true) ? 'Google’s answer could not be used. Please try once more.' : null;
}
const FULL = 'No new account could be opened just now. You can go on without one, and what you write stays in this browser.';
// coming back from Google with the Back button can bring this page back as it was left, with the button still off
addEventListener('pageshow', e => { if (e.persisted) { const b = $('.goo'); if (b) b.disabled = false; } });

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
const field = (n, l, h, a) => `<label for="g-${n}">${l}</label>${h ? `<small id="h-${n}">${h}</small>` : ''}<input id="g-${n}" name="${n}" ${h ? `aria-describedby="h-${n}"` : ''} ${a}>`;
const must = r => { if (r.error) throw r.error; return r.data; };

/* 1. sign in */
function hello(note = '', no = '') {
  const had = localStorage.getItem(HAD);
  screen(`<h1>${had ? 'Sign in' : 'Create your account'}</h1><p>${had ? 'Your words are kept in your account.' : 'It keeps what you write, so you can come back to it, here or on another device.'} Nobody else using Soul Atlas can see it.</p>${no ? `<p class="gno" role="alert">${esc(no)}</p>` : ''}
    ${X?.google ? `<button class="big goo" data-g="google"><svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>Continue with Google</button>${MAIL ? '<p class="or">or</p>' : ''}` : ''}${MAIL ? '' : '<p style="margin-top:14px">Google tells Soul Atlas your name, email address and the link to your profile picture, and nothing else.</p>'}<form${MAIL ? '' : ' hidden'}>${field('email', 'Your email', LINK ? 'We send a link that signs you in. There is no password.' : 'We send a six number code. There is no password.', `type="email" autocomplete="email" required value="${esc(email)}"`)}<button class="big" type="submit" data-busy="Sending">${LINK ? 'Send me a link' : 'Send me a code'}</button></form><p class="note">${esc(note) || (had ? '' : 'Have an account already? The same step signs you in. ') + 'You need a Google account.'}</p><p><button class="lk" data-g="look">Go on without an account</button></p>`, { look,
    async google(b) { b.disabled = true; let error; try { error = await toGoogle(); } catch (x) { error = x; } if (error) { b.disabled = false; say('Google did not answer. Try again' + (MAIL ? ', or use your email.' : '.')); } },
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
  const k = must(await sb.rpc('my_key')); if (!k) return agree();
  await enter(await C.keys(k));
}
function agree() {
  screen(`<h1>Before you begin</h1>
    <ul><li><b>What you write is kept in your account</b>, so you can come back to it here or on another device. Nobody else using Soul Atlas can see it.</li>
    <li><b>Chris Nash, who runs Soul Atlas, holds the key</b>, so Chris could technically open what is saved. Chris will not read it unless you choose to share it.</li>
    <li><b>Chris can see</b> your name and email address, when you signed in and saved, and how many pages you have.</li>
    <li><b>There is no password to forget.</b> Signing in again with the same email opens your words.</li>
    <li><b>Photos stay on this device.</b> They do not travel to your other devices.</li>
    <li>You can download everything, or delete your account and all that is in it, at any time in Settings.</li></ul>
    <form><label class="ck"><input type="checkbox" name="age" required>I am 18 or older.</label><label class="ck"><input type="checkbox" name="yes" required>I have read this and <a href="privacy.html" target="_blank" rel="noopener">how my words are kept</a>, and I agree that what I write is kept in my account.</label><button class="big" type="submit">Go on</button></form><p><button class="lk" data-g="out">Not now, sign me out</button></p>`, { out: () => leave(), async submit() { await enter(await C.keys(must(await sb.rpc('join_in', { p_agreed: VERSION, p_key: C.newKey() })))); } });
}

function give(name, text, type = 'text/plain') { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }

/* 3. open */
// never waits long for an answer: what is written is safe here, and is sent again later
const brief = q => { if (!navigator.onLine) throw Error('offline'); return q.abortSignal(AbortSignal.timeout(20000)); };
const net = {
  async list() { const L = []; for (let i = 0; ; i += 1000) { const r = ask(await brief(sb.from('pages').select('id,rev').order('id').range(i, i + 999))); L.push(...r); if (r.length < 1000) return L; } },
  read: async ids => ask(await brief(sb.from('pages').select('id,rev,body').in('id', ids))),
  save: async (id, rev, body) => ask(await brief(sb.rpc('save_page', { p_id: id, p_rev: rev, p_body: body })))
};
function ask(r) { if (r.error) { const e = Error(r.error.message); if (r.status === 401 || r.status === 403) e.signedOut = true; if (r.error.code === '23503') e.gone = true; throw e; } return r.data; }
// one tab at a time, so two tabs never write over each other's half written words
const alone = () => new Promise(y => { if (!navigator.locks) return y(true); const hold = () => { y(true); return new Promise(() => {}); }, gone = async () => { await now()?.store.close(); location.reload(); };
  navigator.locks.request('soul-atlas-' + who.id, { ifAvailable: true }, l => l ? hold() : void y(false)).catch(gone); alone.steal = () => navigator.locks.request('soul-atlas-' + who.id, { steal: true }, hold).catch(gone); });
async function enter(keys) {
  screen('<h1>Soul Atlas</h1><p>Opening your words.</p>');
  if (!await alone()) return screen('<h1>Already open</h1><p>Soul Atlas is open in another tab on this device. Use that one, or move it here.</p><p><button class="big" data-g="here">Use it here</button></p>', { here: async () => { alone.steal(); await new Promise(y => setTimeout(y, 600)); go(keys); } });
  await go(keys);
}
async function go(keys) {
  screen('<h1>Soul Atlas</h1><p>Opening your words.</p>');
  const uid = who.id, pages = C.pages(keys, uid); let st = {};
  await Dv.drop('waiting', uid).catch(() => {});   // what the second version left here opens only with its passphrase
  const store = makeStore({ pages, net, disk: { get: () => Dv.get('waiting', uid + '/3'), set: v => Dv.put('waiting', uid + '/3', v), aside: v => Dv.put('waiting', uid + '/3-hurt-' + Date.now(), v) }, onChange: changed, onState: s => { st = s; badge(s); } });
  await store.start();
  if (st.trouble) { await store.close(); return screen(`<h1>No answer</h1><p>${st.trouble === 'signed-out' ? 'Your sign in has run out. Sign in again to go on.' : 'Your account could not be reached, so your words cannot be opened just now.'} Anything not yet saved is still on this device.</p><p><button class="big" data-g="again">${st.trouble === 'signed-out' ? 'Sign in' : 'Try again'}</button></p>`, { again: () => st.trouble === 'signed-out' ? sb.auth.signOut({ scope: 'local' }).finally(() => location.reload()) : go(keys) }); }
  start({ store, pages, uid }); sb.auth.onAuthStateChange(e => { if (e === 'SIGNED_OUT' && !leaving) badge({ ...st, trouble: 'signed-out' }); });
  addEventListener('online', store.sync); addEventListener('focus', store.sync); document.addEventListener('visibilitychange', () => document.hidden ? store.persist() : store.sync()); setInterval(() => document.hidden || store.sync(), 15000);
  sessionStorage.removeItem(WANT);
  await moveIn(); await reveal();
}
async function reveal() { await import('./main.js'); for (const e of document.querySelectorAll('[data-wait]')) { e.inert = false; delete e.dataset.wait; } G.remove(); }

/* what was written in this browser before there was an account */
const P = 'soul-atlas-gift/', PAGE = /^(life|inner|story|practice|paths|journal|me)\/[A-Za-z0-9_.|:-]{1,120}$/, J = v => JSON.stringify(v);
const count = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
async function moveIn() {
  const g = await import('./local-guest.js'); await g.use('assets'); const box = g.check(await (g.packed || g.pack)()), W = box.W.filter(([k]) => k.startsWith(P)); if (!W.length && !box.I.length) return;
  const yes = await new Promise(y => screen(`<h1>Bring in what you wrote?</h1><p>This browser holds ${count(W.length, 'page')} and ${count(box.I.length, 'picture')} written here without an account. They can be kept in your account.</p><p>Only do this if they are your own words. Once they are safely in your account, the copy in this browser is cleared.</p><p><button class="big" data-g="yes">Bring them in</button></p><p><button class="lk" data-g="no">Leave them where they are</button></p>`, { yes: () => y(true), no: () => y(false) }));
  if (!yes) return screen('<h1>Soul Atlas</h1><p>One moment.</p>');
  screen('<h1>Soul Atlas</h1><p>Bringing them in.</p>');
  const r = await takeIn(box), left = await now().store.settle(), kept = now().store.safe();
  if (!left && kept && !r.differ && !r.odd) { await (g.moved || g.wipe)(); return; }
  await new Promise(y => screen(`<h1>Nearly there</h1><p>${left ? `${count(left, 'page')} could not reach your account yet. They are kept on this device, and will be sent later.` : ''} ${r.differ ? `${count(r.differ, 'page')} already in your account said something else, and your account was left as it was.` : ''} ${r.odd ? `${count(r.odd, 'page')} could not be read.` : ''} ${kept ? '' : 'This device could not keep your settings and half written answers. It may be full.'}</p><p>The copy in this browser has been left where it is, so nothing is lost.</p><p><button class="big" data-g="on">Go on</button></p>`, { on: y }));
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
  const t = s.diskBad ? 'This device could not keep your latest words. Do not close the page yet.' : s.hurt ? 'Changes that were waiting on this device could not be opened. They are set aside, and nothing was written over them.' : s.trouble === 'signed-out' ? 'Your sign in has run out. Your words are kept here. Open the page again to sign in.' : s.trouble === 'gone' ? 'This account was deleted on another device. What you see here is no longer saved. You can still download it in Settings.' : s.trouble === 'long' ? 'One page is too long to save to your account. It is kept on this device only.' : s.bad ? 'One saved page could not be opened. It may be damaged. Nothing was written over it.' : s.old ? 'One page in your account is older than the one this device last saw. Nothing was written over it.' : s.trouble ? 'No connection. Your words are kept on this device, and will be saved when you are back.' : '';
  if (t === bs) return; bs = t; clearTimeout(bt); if (!t) { if (B.matches(':popover-open')) B.hidePopover(); B.textContent = ''; return; }
  bt = setTimeout(() => { if (B.matches(':popover-open')) B.hidePopover(); B.showPopover(); B.textContent = t; }, now() ? 900 : 0);
}

/* 4. Settings, Your account */
export const view = () => !now() ? '' : `<div id="account"><h3>Your account</h3><p>Signed in as ${esc(who?.email)}. What you write is saved here, and nobody else using Soul Atlas can see it. Chris Nash, who runs Soul Atlas, holds the key, so Chris could technically open it. Chris will not read it unless you choose to share it. <a href="privacy.html" target="_blank" rel="noopener">How your words are kept</a>.</p>
  <div class="acc"><button data-acc="down">Download everything I wrote</button><button data-acc="up">Bring in a download</button><button data-acc="out">Sign out</button><button data-acc="del">Delete my account</button></div><div id="accf"></div><p class="note" id="accs" role="status"></p></div>`;
// for someone without an account: a button on the sky and at the top of every room, a card on Homebase, and a question when they first go to write
const word = () => localStorage.getItem(HAD) ? 'Sign in' : 'Create account';
export const card = () => isGuest() && X?.url ? `<section class="cd slim"><div><h3>Keep your story</h3><p>${localStorage.getItem(HAD) ? 'Sign in to open what you saved in your account.' : 'What you write stays only in this browser. With an account you can come back to it, here or on another device.'}</p></div><div class="acts"><button class="big" data-acc="want">${word()}</button></div></section>` : '';
const WRITE = 'textarea,input:not([type=search],[type=range],[type=checkbox],[type=radio],[type=file],[type=button],[type=submit])';
function invite() {
  const b = id => Object.assign(document.createElement('button'), { id, type: 'button', textContent: word() }), top = b('acct'), room = b('lacct'); top.dataset.acc = room.dataset.acc = 'want';
  document.getElementById('more').after(top); document.getElementById('lback').after(room);
  const D = Object.assign(document.createElement('dialog'), { id: 'ask' }); D.setAttribute('aria-labelledby', 'askh'); document.body.append(D);
  D.innerHTML = localStorage.getItem(HAD) ? `<h2 id="askh">Sign in before you write?</h2><p>Then it is saved in your account, with the rest of your words. Otherwise it stays only in this browser.</p><button class="big" data-acc="want">Sign in</button><button class="lk" data-ask="no">Go on without signing in</button>`
    : `<h2 id="askh">Save what you write?</h2><p>Create an account and you can come back to it, here or on another device. Nobody else using Soul Atlas can see it.</p><p>Without one, it stays only in this browser, and a browser can clear it.</p><button class="big" data-acc="want">Create account</button><button class="lk" data-ask="no">Go on without an account</button>`;
  D.addEventListener('click', e => { if (e.target.closest('[data-ask]')) D.close(); });
  // once in each visit, before anything is typed. Closing it goes back to the same place
  document.addEventListener('focusin', e => { if (D.open || sessionStorage.getItem(ASKED) || !e.target.matches?.(WRITE) || e.target.closest('#gate')) return; sessionStorage.setItem(ASKED, '1'); setTimeout(() => { if (!D.open) D.showModal(); }); });
}
export const offer = () => isGuest() && X?.url ? `<p>Or keep it in an account. Your words then follow you to your other devices.</p><button class="big" data-acc="want">${word()}</button>` : '';
document.addEventListener('click', e => { if (e.target.closest?.('[data-acc=want]') && isGuest()) { sessionStorage.removeItem(LOOK); sessionStorage.setItem(WANT, '1'); setTimeout(() => location.reload(), 300); } });
const A = i => document.getElementById(i), tell = t => { if (A('accs')) A('accs').textContent = t; };
const NOTE = 'Your photos are not in the file. They stay on this device.';
document.addEventListener('click', async e => {
  const b = e.target.closest?.('[data-acc]'); if (!b || !now()) return; const a = b.dataset.acc, st = now().store; tell(''); if (a !== 'gone' && a !== 'outyes') A('accf').innerHTML = '';
  try {
    if (a === 'down') { give('soul-atlas-' + new Date().toLocaleDateString('en-CA') + '.json', JSON.stringify({ soulAtlas: 1, saved: new Date().toISOString(), pages: st.all() }, null, 1), 'application/json'); tell('Anyone who opens the file can read it, so keep it somewhere safe. ' + NOTE); }
    if (a === 'up') { const i = Object.assign(document.createElement('input'), { type: 'file', accept: '.json,application/json' }); i.onchange = async () => tell(await bring(i.files[0])); i.click(); }
    if (a === 'out') { tell('Saving what is left.'); const n = await st.settle(); if (n) { A('accf').innerHTML = `<p>${n} ${n === 1 ? 'page has' : 'pages have'} not reached your account yet. If you sign out now, ${n === 1 ? 'that change is' : 'those changes are'} lost.</p><button data-acc="outyes">Sign out and lose ${n === 1 ? 'it' : 'them'}</button>`; return tell(''); } await leave(); }
    if (a === 'outyes') await leave();
    if (a === 'del') { A('accf').innerHTML = `<p>This deletes your account, everything you wrote and the photos on this device. It cannot be undone, and backups are cleared ${X.backupDays ? `within ${X.backupDays} days` : 'in time'}. Download first if you want to keep your words.</p><label for="accw">Type DELETE to go on</label><input id="accw" autocomplete="off"><button data-acc="gone">Delete everything for good</button>`; A('accw').focus(); }
    if (a === 'gone') { if (A('accw').value.trim().toUpperCase() !== 'DELETE') return tell('Type the word DELETE in the box first.'); await erase(); }
  } catch (x) { console.warn(x?.message); tell(plainly(x)); }
});
// a download from here, or from another account of the same person. Pages already here are kept, and joined with nothing
async function bring(file) {
  let o; try { if (file.size > 3e8) throw 0; o = JSON.parse(await file.text()); if (o?.app === 'Soul Atlas') { const c = (await import('./local-guest.js')).check(o); if (!c) throw 0; const r = await takeIn(c), l = r.same + r.differ; return `${count(r.n, 'page')} brought in.${l ? ` ${l} already here, and left as they are.` : ''}${c.I.length ? ' Open Soul Atlas again to see the pictures.' : ''}`; } if (o.soulAtlas !== 1 || !o.pages || typeof o.pages !== 'object') throw 0; } catch { return 'That file is not a Soul Atlas download.'; }
  const st = now().store; let n = 0, m = 0;
  for (const [k, v] of Object.entries(o.pages)) { if (!PAGE.test(k) || !v || typeof v !== 'object' || Array.isArray(v)) continue; if (st.get(k) !== undefined) { m++; continue; } st.set(k, v); n++; }
  return `${n} ${n === 1 ? 'page' : 'pages'} brought in.${m ? ` ${m} already here, and left as they are.` : ''}`;
}
let leaving = false;
async function leave() { leaving = true; localStorage.setItem(HAD, '1'); sessionStorage.removeItem(LOOK); const uid = who?.id; await now()?.store.close(); if (uid) { await Dv.drop('waiting', uid + '/3').catch(() => {}); await Dv.drop('open', uid).catch(() => {}); } await sb.auth.signOut({ scope: 'local' }).catch(() => {}); forget(); location.reload(); }
async function erase() { must(await sb.rpc('delete_me')); leaving = true; localStorage.removeItem(HAD); await now()?.store.close(); await Dv.clear(who.id); await bodyGone(); await sb.auth.signOut({ scope: 'local' }).catch(() => {}); forget(); location.reload(); }
// this person's body cycle entries are kept only in this browser, never in the account, so they are removed here. Nobody else's are touched
const bodyGone = async () => { try { await (await import('./bodybox.js')).drop('u/' + who.id); } catch {} };
const forget = () => { for (const k of Object.keys(localStorage)) if (k.startsWith('soul-atlas-accounts-')) localStorage.removeItem(k); };

for (const e of document.body.children) if (e !== G && e !== B && !/SCRIPT|NOSCRIPT/.test(e.tagName)) { e.inert = true; e.dataset.wait = ''; }
(async () => {
  const wants = sessionStorage.getItem(WANT) || !sessionStorage.getItem(LOOK) && (localStorage.getItem(SESSION) || localStorage.getItem(HAD));
  if (!X?.url || !wants) { guest(); if (X?.url) invite(); return reveal(); }
  if (!crypto?.subtle || !window.indexedDB) return screen('<h1>Soul Atlas</h1><p>Accounts do not work in this browser. Try a newer browser.</p><p><button class="big" data-g="look">Go on without an account</button></p>', { look });
  try { await connect(); if (back_?.get('access_token')) { const { error } = await sb.auth.setSession({ access_token: back_.get('access_token'), refresh_token: back_.get('refresh_token') }); if (error && !error.status) throw error; }
    if (back_?.get('id_token')) { const no = await fromGoogle(); if (no === null) return; if (no) return hello('', no); }
    const { data } = await sb.auth.getSession(); who = data.session?.user; if (!who) return /not_invited|saving new user/i.test(back_?.get('error_description') || '') ? hello('', 'No new account could be opened just now. You can go on without one, and what you write stays in this browser.') : hello(back_?.get('error') === 'access_denied' && !back_.get('error_code')?.startsWith('otp') ? 'You did not finish signing in with Google.' : back_ ? 'That link no longer works. Links work once, for about an hour. Ask for a new one.' : ''); await arrive(); }
  catch (x) { console.warn(x?.message); screen('<h1>No answer</h1><p>Your account could not be reached. Check your connection.</p><p><button class="big" data-g="again">Try again</button></p><p><button class="lk" data-g="look">Look around without your words</button></p>', { again: () => location.reload(), look }); }
})();
