// Today, for you: what the tradition links with this day, for the parts of life and the projects this person named, and what it would leave for later.
// And "When is a good day to", in the person's own words. Both use the days of fit.js, so a reason given here is the same reason given there.
// Asked for by the first person to try Soul Atlas, 29 December 2026. Kept: it suggests and never orders, no day is called bad, the reasons are one tap away, and nothing large, binding or medical is offered a day.
import * as Rd from './readings.js';
import * as Pr from './practice.js';
import * as Cm from './compass.js';
import * as Ft from './fit.js';
import {AREA} from './map.js';
const {esc}=Rd,DAY=864e5,$=i=>document.getElementById(i),iso=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')},noon=k=>+new Date(k+'T12:00'),D=k=>new Date(noon(k)).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'}),low=s=>s[0].toLowerCase()+s.slice(1);
const near=k=>{const n=Math.round((noon(k)-noon(iso(Date.now())))/DAY);return n===1?'tomorrow':`on ${D(k)}`};
// the parts of life to look at: those with a project first, then what comes first, never more than three
const projects=()=>(Rd.RH.projects?.()||[]).filter(p=>AREA[p.area]&&Ft.LIFE[p.area]);
const parts=()=>{const P=projects(),F=Cm.first();return[...new Set([...P.map(p=>p.area),...F,...(P.length||F.length?[]:Cm.order().slice(0,3))])].slice(0,3)};
export function look(){const t=iso(Date.now()),yes=[],later=[],P=projects();for(const a of parts()){const L=Object.keys(Ft.LIFE[a].do).map(w=>{const F=Ft.days(a,w,t,4).out.flat();return{a,w,d:F.find(d=>d.k===t),next:F.filter(d=>d.k>t).sort((x,y)=>x.a-y.a)[0],n:Ft.LIFE[a].do[w][0],p:P.find(p=>p.area===a)}});
    const y=L.filter(x=>x.d).sort((x,z)=>z.d.n-x.d.n)[0];if(y)yes.push(y);const n=L.filter(x=>!x.d&&x.next).sort((x,z)=>x.next.a-z.next.a)[0];if(n)later.push(n)}
  return{yes:yes.sort((x,z)=>z.d.n-x.d.n),later:later.slice(0,2)}}
const go=x=>`fd:any|${x.a}|${x.w}`,who=x=>x.p?`For ${esc(x.p.t)}`:AREA[x.a][0],day=k=>{const n=Math.round((noon(k)-noon(iso(Date.now())))/DAY);return n===1?'tomorrow':new Date(noon(k)).toLocaleDateString('en-GB',n<7?{weekday:'long'}:{day:'numeric',month:'long'})};
const pill=(x,t)=>`<li style="--c:${AREA[x.a][1]}"><button data-k="${go(x)}"><span class="vh">${who(x)}: </span><b>${x.n}</b>${t?`<span>${t}</span>`:''}</button></li>`;
// small on purpose: the names alone, and the part of life, the project and the reasons one tap away
function body(){const {yes,later}=look();return`${yes.length?`<div class="sur"><h4>Suits today</h4><ul class="sut">${yes.map(x=>pill(x)).join('')}</ul></div>`:'<p>Nothing stands out for today. A free day to do what is in front of you.</p>'}${later.length?`<div class="sur"><h4>Can wait</h4><ul class="sut">${later.map(x=>pill(x,day(x.next.k))).join('')}</ul></div>`:''}${yes.length?`<details class="mre"><summary>Why these</summary>${yes.map(x=>`<p><b>${x.n}.</b> ${who(x)}. ${[...x.d.r,...x.d.c].join(' ')}</p>`).join('')}${later.map(x=>`<p><b>${x.n}.</b> ${who(x)}. It fits better ${near(x.next.k)}.</p>`).join('')}<p>This is what astrology links with the day. Nobody has shown that it works, so your own plans come first.</p></details>`:''}`}
let last='',html='';const sig=()=>[iso(Date.now()),parts().join(),projects().map(p=>p.t+p.area).join('|'),Rd.get().own,Rd.get().birthMs,Rd.get().MUSE].join('~');
// the sums take a moment on a phone, so the card stands first and fills itself
function fill(){const e=$('sutb');if(!e)return;const k=sig();if(k!==last){html=body();last=k}e.innerHTML=html}
export const card=()=>{if(sig()!==last)setTimeout(fill,60);const set=projects().length||Cm.first().length;return`<section class="cd su"><header><h3>Today, for you</h3></header><div id="sutb">${sig()===last?html:'<p class="note">Looking at your day.</p>'}</div>${set?'':'<p class="note"><button class="lk" data-k="op:doing">Say what you are working on</button>, and this will speak to it.</p>'}</section>`};
export const ask=()=>`<section class="cd suq"><header><h3>When is a good day to</h3></header><form id="suf" class="suf"><div><input id="suq" aria-label="When is a good day to" maxlength="120" placeholder="send my proposal" autocomplete="off"><button type="submit">Find</button></div><p class="note" id="sus" role="status"></p></form></section>`;
// the person's own words, matched to a part of life and to what the day is for. Read on this device only
const NOT=[[/\b(surger|operation|operate|biops|chemo|medic|doctor|dentist|treat|vaccin|scan\b|therap)/,'For your health, take the first appointment you can get. No day is offered for that here.'],[/\b(sign|contract|resign|quit|invest|loan|borrow|mortgage|buy (a|the|my) (house|home|flat|car|land)|sue|court|divorce)/,'That is one to decide on the facts, with someone who knows the field. No day is offered for it here. You could look for a day to talk it through, or to sit with the figures.']];
const WAY=[['money','ask',/invoice|get paid|payment|raise|quote|fundrais|charge|price/],['money','look',/figures|accounts|tax|budget|bookkeep|expenses/],['money','plan',/saving|money plan|financ/],
 ['love','mend',/sorry|apolog|forgive|make up with|mend/],['love','talk',/(honest|hard|difficult) (talk|conversation)|talk to my (partner|wife|husband|girlfriend|boyfriend)/],['love','reach',/ask .* out|\bdate\b/],['love','time',/partner|wife|husband|romantic|anniversary/],
 ['body','rest',/\brest\b|sleep|nap|day off|slow down/],['body','begin',/habit|diet|quit smoking|start (running|training|yoga|gym)/],['body','move',/\brun\b|gym|swim|hike|walk|exercise|train|surf|cycle/],
 ['home','clear',/declutter|clear out|clean|tidy|throw out/],['home','gather',/family|birthday|braai|dinner/],['home','care',/garden|water|house|repair|fix/],['home','begin',/move house|move in|renovat|paint|plant/],
 ['spirit','sit',/meditat|silence|retreat|pray/],['spirit','write',/journal|reflect/],['spirit','let',/let go|goodbye|ritual/],
 ['learn','teach',/teach|workshop|lecture|class\b/],['learn','plan',/travel|trip|journey|holiday|flight/],['learn','study',/study|learn|exam|read/],
 ['friends','gather',/party|gathering|host/],['friends','help',/help|volunteer/],['friends','reach',/friend|call|reach out|catch up/],
 ['make','show',/perform|exhibit|concert|show my (art|work|music)/],['make','begin',/start (writing|painting|a song|a book)|make something/],['make','craft',/practise|practice|draw|music|sing|craft/],
 ['work','finish',/finish|complete|hand over|wrap up|close/],['work','show',/launch|publish|pitch|present|release|send|offer|proposal|share|post|apply|newsletter|sell|announce|website/],['work','talk',/meeting|meet|interview|client|boss|team|negotiat|talk/],['work','begin',/start|begin|kick off|new project/],['work','deep',/write|design|report|plan|edit|build|code|research/]];
export function match(s){const t=' '+s.toLowerCase()+' ';for(const [r,m] of NOT)if(r.test(t))return{no:m};const h=WAY.find(w=>w[2].test(t));if(h)return{a:h[0],w:h[1]};const p=projects().find(p=>p.t.toLowerCase().split(/\W+/).some(x=>x.length>3&&t.includes(x)));return p?{a:p.area}:{}}
export function init(){$('lib').addEventListener('submit',e=>{if(e.target.id!=='suf')return;e.preventDefault();const s=$('suq').value.trim();if(!s)return;const m=match(s);if(m.no){$('sus').textContent=m.no;return}Ft.name(s);Rd.show('fd:any|'+(m.a||'')+(m.w?'|'+m.w:''))})}
