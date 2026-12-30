// Words of distress get a steady answer. This is a check that runs on this device only: no network, no Claude, nothing saved to the story, nothing scored or reported.
// The word lists, the four kinds and every sentence shown live in care-words.js. Never write one here.
// One listener hears typing in every box where a person can write, now and in rooms made later, and puts the fixed words beside the box. They stay for the rest of the sitting. This file imports only those words.
// SHARED is the only difference between the shared copies and the private one. A shared copy has no Claude in it, so the sentences that begin "I’m an AI" would not be true there and are left out, and one line is added for people outside South Africa.
export const SHARED = true;

import { WORDS, HURT, YOUNG, FEAR, CARE, HARM, CHILD, RISK } from './care-words.js';

// The fixed words, whole, as the guide has them
export const FIRST = { self: CARE.first, other: HARM.first, child: CHILD.first, risk: RISK.first };
// The quieter number that the guide gives when the danger is not this minute
export const LATER = { self: CARE.no, other: HARM.no };
/* What Soul Atlas shows is whole sentences of those, never a changed one. Two kinds of sentence are left out, because here they would not be true:
   "I’m going to stop the reading here ...", since nothing is stopped and the person's words are still saved, and the closing question, since nobody is there to hear the answer.
   From the quieter reply only the sentence that carries the number is used. To show a reply whole, set WHOLE to true. */
const WHOLE = false, ELSE = 'Outside South Africa, findahelpline.com lists helplines by country.';
const cut = s => s.split(/(?<=[.?]) (?=[A-Z])/), fits = s => WHOLE || !/^I’m going to stop the reading here/.test(s) && !/\?$/.test(s) && !(SHARED && /^I’m an AI/.test(s));
const COME = 'If someone can come and be with you, please ask them now.', LINE = 'The Suicide Crisis Helpline is free, day and night, on 0800 567 567.';
const num = s => cut(s).filter(x => /\d{3}/.test(x));
const SAY = {
  self: [...cut(FIRST.self).filter(fits), ...num(LATER.self)],
  other: [...cut(FIRST.other).filter(fits), ...num(LATER.other)],
  child: cut(FIRST.child).filter(fits),
  risk: cut(FIRST.risk).filter(fits)
};
export const KINDS = ['other', 'child', 'risk', 'self'];
/* The sentences for what was found, each kind in its own paragraph. When another person may be the danger, their words come first,
   the suicide line follows as one sentence, and the person is never told to ask someone to come: that someone may be the one hurting them. */
export function says(s) {
  const led = s.other || s.hint, out = [], seen = new Set, add = L => { L = L.filter(x => !seen.has(x)); L.forEach(x => seen.add(x)); if (L.length) out.push(L) };
  if (led) add(SAY.other);
  if (s.child) add(SAY.child);
  if (s.risk) add(SAY.risk);
  if (s.self) add(out.length ? [LINE] : SAY.self.filter(x => x !== COME || !led));
  if (SHARED && out.length) out.push([ELSE]);
  return out;
}

/* Two things this file adds to the guide's lists, both because Soul Atlas is a place for telling a life, and neither changes a word that is shown.
   1. Long ago. "My father hit me when I was nine" is a memory, not a danger today. The three lists about other people stay quiet when the sentence
      plainly speaks of long ago and carries no sign of now. In the rooms for telling (the talk, Tell your story) a sign of long ago anywhere in the words counts.
      The suicide list is never quietened this way.
   2. A hint. With words of suicide, a hint that someone may be hurting them puts that person's safety first, as the guide's second look does.
      A hint alone shows nothing here: that is left to the care rule in the prompts.
   3. Plain slips of the lists. "She beat me at chess" and "I cut myself shaving" match the guide's lists as they stand. Those few phrases are set aside
      before the lists are tried. The same lines would set the guide off too, so it may want the same care. */
const NOW = /\b(again|last night|today|tonight|yesterday|this (morning|afternoon|evening|week|month)|still|lately|recently|every (night|day|week|time)|right now|these days|nowadays)\b/i;
const PRESENT = /\b(is|are|has|keeps|just|hits|beats|hurts|kicks|punches|chokes|strangles|threatens|stalks|attacks|abuses|i'll|i will|i might|i may|i'm|i am)\b|\w's /i;
const OLD = /\b(when (i|we|he|she|they) (was|were)|years ago|long ago|used to|would|as a (child|kid|boy|girl|teenager|teen)|growing up|back then|in those days|at the time|childhood|decades?|i was (a |an )?(\d+|little|small|young|child|kid|boy|girl|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen)|at (primary |high |boarding )?school|that year|those years|in my (teens|twenties|thirties|forties))\b/i;
const old = t => OLD.test(t) || (t.match(/\b(19|20)\d\d\b/g) || []).some(y => +y < new Date().getFullYear());
const HINT = /\b((afraid|scared|frightened|terrified) of (him|her|them|my \w+)|(pushed|shoved|grabbed|slapped|dragged|locked) me|won'?t let me|(goes|went|going|looks) through my phone|checks my phone|when (he|she) (got|gets|came|comes) home|(he|she) (was|is|gets|got) (cross|angry|drunk)|fell against|ended up on the floor|long sleeves|bruises?|walk(ing)? on eggshells)\b/i;
const SLIP = /\b(cut myself (shaving|chopping|cooking|slicing|peeling|by accident|a (slice|piece)|some slack|off from|loose|free)|(beat|beats|beating) me (at (chess|cards|tennis|golf|darts|pool|scrabble|squash|snooker|football|rugby|cricket|bowls|(a|the|every) game|games)|to (it|the)|in (a|the) (race|game|match))|(hit|hits|hitting) me up)\b/gi;
const TELL = { talk: 1, tell: 1 };
// What the words say, as the guide's own lists sort it: {self, other, child, risk, hint}, each true or absent. An empty object means nothing was found
export function sort(text, place) {
  const t = String(text ?? '').replace(/’/g, "'").replace(SLIP, ' '), r = {}, far = TELL[place] && old(t);
  if (WORDS.test(t)) r.self = true;
  for (const s of t.split(/(?<=[.!?])\s+|\n+/)) for (const [k, re] of [['other', HURT], ['child', YOUNG], ['risk', FEAR]]) {
    const m = re.exec(s);
    if (m && !((far || old(s)) && !NOW.test(s) && !PRESENT.test(m[0]))) r[k] = true;
  }
  if (r.self && !r.other && HINT.test(t)) r.hint = true;
  return r;
}
// the guide's own two functions, for anything that wants them as they are there (guide.js line 190 and 193)
export const words = t => WORDS.test(String(t).replace(/’/g, "'"));
export const plain = t => { t = String(t).replace(/’/g, "'"); return HURT.test(t) ? 'other' : YOUNG.test(t) ? 'child' : FEAR.test(t) ? 'risk' : ''; };

/* The second net: the same rule in every prompt where Claude reads the person's own words (the talk and Tell your story). Its sorting follows the guide's second look (guide.js line 126 to 133).
   Claude writes none of the words of care. It only sets the flag, and the fixed words above are shown. */
export const RULE = `Set "care" to true only if what they say is about now, not long ago, and it suggests one of these. Put its word in "from". "self": thoughts of suicide or of harming themselves, wanting to disappear, or having no reason to go on. "other": another person is hurting, threatening, following, controlling or frightening them. A hint is enough, such as an injury or a fall with no plain cause, or being afraid of, or ending up hurt near, someone they live with or know. If you are not sure whether another person is hurting them, answer "other". "child": a child is being hurt or may not be safe with someone. "risk": they are afraid that they may hurt another person or a child, or they say that they have. Set "suicide" to true whenever they speak of suicide or self-harm, whatever else is there. Being alone, a quarrel, a loss, a death long ago or a figure of speech is not a sign by itself. Never suggest that they turn to, tell or stay with a person who may be the one hurting them. Give no phone numbers and no advice yourself: the app shows the numbers.`;
export const SHAPE = `"care": true or false, "from": "self", "other", "child", "risk" or "", "suicide": true or false`;

/* What has been found in each place in this sitting. It only grows, and it is kept for the sitting (not in the story, not in the store),
   so the words are still there after a reload, after Claude fails, and on the next turn. Only the kinds are kept, never the person's words. */
const KEY = SHARED ? 'soul-atlas-care' : 'yt2-care', BOX = { talk: '#iva', tell: '#stw', day: 'textarea[data-pf^="day-"][data-pf$="|note"]', letter: '#ltt', weigh: '#cmx' };
let S = {}; try { S = JSON.parse(sessionStorage.getItem(KEY)) || {} } catch { }
const keep = () => { try { sessionStorage.setItem(KEY, JSON.stringify(S)) } catch { } };
export const on = place => !!S[place] && Object.keys(S[place]).length > 0, any = () => Object.keys(S).some(on);
export function raise(place, found) {
  const k = Object.keys(found || {}).filter(x => found[x]); if (!place || !k.length) return false;
  const was = S[place] || {}, grew = k.some(x => !was[x]); if (!grew) return true;
  S[place] = { ...was, ...Object.fromEntries(k.map(x => [x, true])) }; keep(); put(); return true;
}
// read some words in a place. Returns true when the fixed words are (now) showing there
export const check = (place, text) => { raise(place, sort(text, place)); return on(place) };
// what a model answered: care true, and from "self", "other", "child" or "risk". The second net, never the first
export const told = (place, r) => { if (r?.care !== true) return; const f = FIRST[r.from] ? r.from : 'self'; raise(place, f === 'self' ? { self: true } : { [f]: true, ...(r.suicide === true ? { self: true } : {}) }) };
const esc = s => s.replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
// the numbers can be tapped. The words between them are not changed
const tap = s => esc(s).replace(/SMS HELP to (31531)|\b(0\d{3} \d{3} \d{3}|10111|112|116)\b/g, (m, sms, n) => sms ? `<a href="sms:31531?body=HELP">${m}</a>` : `<a href="tel:${n.replace(/ /g, '')}">${m}</a>`).replace('findahelpline.com', '<a href="https://findahelpline.com/" target="_blank" rel="noopener noreferrer">$&</a>');
const sig = p => Object.keys(S[p]).sort().join(' ');
export const html = place => on(place) ? `<div class="care" role="status" data-care="${esc(place)}" data-sig="${sig(place)}">${says(S[place]).map(L => `<p>${L.map(tap).join(' ')}</p>`).join('')}</div>` : '';
/* Which place a box is. The five named ones come first. Any other box is known by what it saves to, its id or its name.
   Left alone: searches, addresses, dates, numbers, the birth form and signing in. A new room needs nothing added here */
const LINES = 'textarea,input:not([type]),input[type=text]', NOT = '[readonly],[role=combobox],[inputmode=numeric],[inputmode=decimal],[type=search],#bdlg *,#gate *,#account *,#lfind,#lflt,[data-nocare]';
const placeOf = e => { if (!e?.matches?.(LINES) || e.matches(NOT)) return; const named = Object.keys(BOX).find(p => e.matches(BOX[p])); if (named) return named; const k = e.dataset.pf || e.id || e.name; return k ? 'box ' + k : undefined };
// where the words go: under the box, and out of any row or grid that would squeeze them
const under = box => { let at = box.closest('label') || box; for (let n = 0; n < 4; n++) { const p = at.parentElement; if (!p || p.matches('dialog,body,#ltext')) break; const c = getComputedStyle(p); if (/grid/.test(c.display) || /flex/.test(c.display) && !/column/.test(c.flexDirection)) at = p; else break } return at };
// put the words beside each box that is on the page, once, and leave them alone if they are already right. Says which places are in sight
function put() {
  const seen = new Set;
  for (const box of document.querySelectorAll(LINES)) {
    const p = placeOf(box); if (!p || !on(p)) continue;
    const at = under(box), by = (box.closest('label') || box).nextElementSibling; let n = by?.dataset?.care === p ? by : at.nextElementSibling, have = false;
    for (; n?.dataset?.care; n = n.nextElementSibling) if (n.dataset.care === p) { have = true; break }
    if (!have) at.insertAdjacentHTML('afterend', html(p)); else if (n.dataset.sig !== sig(p)) n.outerHTML = html(p);
    if (box.checkVisibility?.() ?? box.offsetParent) seen.add(p);
  }
  return seen;
}
/* A small add box is often gone as soon as something is added, and the words must not go with it. Then they are shown in a panel over the page, until the person closes it */
let pane, last; const paned = new Set;
// whether the words are on the part of the screen that shows now, not further down the page
const inSight = p => [...document.querySelectorAll('.care')].some(e => { if (e.dataset.care !== p || !(e.checkVisibility?.() ?? true)) return; const b = e.getBoundingClientRect(), h = window.visualViewport?.height || innerHeight; return b.top >= 0 && b.top + Math.min(b.height, 90) <= h });
function show(p, left) {
  if (!on(p)) return; if (put().has(p) && (!left || paned.has(p) || inSight(p))) { last = { p, t: Date.now() }; return } last = null; if (left === 'away' && (S[p].other || S[p].hint)) return; paned.add(p);
  if (!pane) { pane = Object.assign(document.createElement('div'), { id: 'carepane', popover: 'manual' }); pane.addEventListener('click', e => { if (e.target.closest('button')) pane.hidePopover() }) }
  const home = document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.closest('dialog') || [...document.querySelectorAll('dialog[open]')].pop() || document.body; if (pane.parentElement !== home) home.append(pane);
  pane.innerHTML = html(p).replace(' data-care=', ' data-pane=') + '<button type="button" class="big">Close</button>'; if (!pane.matches(':popover-open')) pane.showPopover();
}
let due = false; const T = {};
export function init() {
  // while typing, a pause is waited for. On leaving the box a short moment is waited too: the tap that took the person out of the box must land
  // where they aimed it, so nothing on the page may move under their finger
  const look = (p, v, left) => { clearTimeout(T[p]); const f = sort(v, p); if (Object.keys(f).length) { const known = on(p) && Object.keys(f).every(k => S[p][k]) && last?.p !== p; raise(p, f); if (!known || left || !put().has(p)) setTimeout(() => show(p, left), 60) } };
  const hear = (e, wait) => { const p = placeOf(e.target); if (!p) return; clearTimeout(T[p]); const v = e.target.value; T[p] = setTimeout(() => look(p, v, wait < 900 && 'away'), wait) };
  document.addEventListener('input', e => hear(e, 900), true);
  document.addEventListener('change', e => hear(e, 350), true);
  // whoever signs out leaves nothing of this behind in the tab
  document.addEventListener('click', e => { if (e.target.closest?.('[data-acc=out],[data-acc=del]')) { S = {}; try { sessionStorage.removeItem(KEY) } catch { } } }, true);
  document.addEventListener('focusout', e => hear(e, 350), true);
  // Enter or a tap on Add: read the boxes of that form at once, before it is emptied
  document.addEventListener('submit', e => { for (const b of e.target.querySelectorAll?.(LINES) || []) { const p = placeOf(b); if (p && b.value) look(p, b.value, true) } }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches?.('input')) { const p = placeOf(e.target); if (p && e.target.value) look(p, e.target.value, true) } }, true);
  // Words that had only just come, and went with their box, stay in the panel. Never when another person may be the danger: someone who leaves a page fast may need it gone. The same holds in show()
  // rooms are redrawn whole, so the words are put back when the page changes. Nothing is done unless something was found
  new MutationObserver(() => { if (due || !any()) return; due = true; setTimeout(() => { due = false; const seen = put(), l = last; if (!l || seen.has(l.p)) return; last = null; if (paned.has(l.p)) return; if (Date.now() - l.t < 20000 && !S[l.p]?.other && !S[l.p]?.hint) show(l.p) }, 0) }).observe(document.body, { childList: true, subtree: true });
  put();
}
