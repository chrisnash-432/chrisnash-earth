// One story and one calendar, with many ways to look at it. Asked for on 29 December 2026.
// Each thing is kept once: a moment, a chapter, a piece of work and a place are entries of the story ('life/<id>'), a relationship is a person (practice 'person-*'),
// a turning point is an entry whose id is in 'deep' {turns}. Every view reads those, and every place to add writes through put() here.
// Two optional fields on an entry: is ('work' or 'place') and rooms (themes that are not one of the nine parts of life). Nothing older is rewritten.
import * as Rd from './readings.js';
import * as Pr from './practice.js';
import * as Hd from './hard.js';
import * as Mp from './map.js';
const {esc}=Rd,DAY=864e5,noon=k=>+new Date(k+'T12:00'),D=(k,o)=>new Date(noon(k)).toLocaleDateString('en-GB',o),cut=(t,n)=>t.length>n?t.slice(0,n-1).replace(/\s+\S*$/,'')+'…':t;
export const WHAT=[['event','A moment'],['turn','A turning point'],['person','A relationship'],['chapter','A chapter'],['work','Work or a project'],['place','A place']],NAME=Object.fromEntries(WHAT),CIR={partner:'Partner',family:'Family',friend:'Friend, teacher or colleague'};
const long=w=>w==='chapter'||w==='work'||w==='place',opts=(L,v)=>L.map(([a,b])=>`<option value="${a}"${a===v?' selected':''}>${b}</option>`).join('');

/* ---------- themes: the nine parts of life, and three rooms more ---------- */
export const theme=k=>Mp.AREA[k]||Mp.ROOMS[k],THEMES=()=>[...Object.entries(Mp.AREA),...Object.entries(Mp.ROOMS)];
const OF={partner:'love',family:'home',friend:'friends'};
export const themes=e=>[...(e.areas||[]),...(e.rooms||[])].filter(theme),themeOf=p=>OF[p.circle]||'friends';
export const split=k=>k in Mp.AREA?{areas:[k]}:k in Mp.ROOMS?{rooms:[k]}:{};
export const tint=e=>theme(themes(e)[0])?.[1]||'#b9bfb6';

/* ---------- what an entry is ---------- */
const turns=()=>{const v=Pr.val('deep','turns');return Array.isArray(v)?v:[]};
export const isTurn=id=>turns().includes(id),setTurn=(id,on)=>{const T=turns();if(T.includes(id)!==on)Pr.set('deep','turns',on?[...T,id]:T.filter(q=>q!==id))};
// the first guided ways put work and places in the story before 'is' existed. Their ids say which they are
export const isOf=e=>e.is?(e.is==='work'||e.is==='place'?e.is:''):(/^wywk\d$/.test(e.id)?'work':/^wypl\d$/.test(e.id)?'place':'');
export const what=e=>e.kind==='chapter'?isOf(e)||'chapter':isTurn(e.id)?'turn':'event';
export const whole=e=>e.kind==='chapter'&&!isOf(e);
export const people=()=>Pr.all().filter(([,d])=>d.kind==='person'&&!d.gone&&d.name&&d.spans?.some(s=>s.from)).map(([id,d])=>({...d,id}));
// every time somebody comes in, as a mark on the calendar and on the life wheel
export const arrivals=()=>people().flatMap(p=>p.spans.filter(s=>s.from&&/^\d{4}/.test(s.from)).map((s,i)=>({id:p.id,start:String(s.from),t:`${p.name} comes ${i?'back ':''}in`,area:themeOf(p),rough:s.rough})));
export const beside=k=>people().filter(p=>p.spans.some(s=>s.from&&Rd.when(s.from)<=Rd.when(k)&&(!s.to||Rd.when(s.to,1)>=Rd.when(k))));

/* ---------- the pickers ---------- */
export const pick=(w,only)=>opts(only?WHAT.filter(q=>only.includes(q[0])):WHAT,w);
export const pickTheme=v=>opts([['','Not said'],...THEMES().map(([k,q])=>[k,q[0]])],v||'');
export const pickCircle=v=>opts(Object.entries(CIR),v||'friend');

/* ---------- keeping something, from any view ---------- */
const uid=()=>'e'+Date.now().toString(36)+Math.random().toString(36).slice(2,4),far=s=>Rd.when(s)>Rd.when(new Date(Date.now()+DAY/2).toISOString().slice(0,10))+.003;
// {w, t, start, end, note, areas, rooms, tone, circle, id}: gives back {id, go, ok, undo} or {say}
export async function put({w='event',t,start,end,note,areas,rooms,tone,circle,id,planned,extra}){t=String(t||'').trim();if(!t)return{say:'Give it a few words first.'};const ahead=planned||far(start);
  if(ahead&&w!=='event')return{say:`${NAME[w]} begins in the past or today. Something ahead can be added as a moment.`};
  if(end&&(Rd.when(end)===null||Rd.when(end,1)<=Rd.when(start)))return{say:'Write the end like 2014, 2014-09 or 2014-09-21. It must come after the start.',end:1};
  if(w==='person'){const p=id||'person-'+uid();Pr.also(p,{kind:'person',name:cut(t,60),circle:CIR[circle]?circle:'friend',spans:[{from:start,...(end&&{to:end})}]});Pr.set(p,'how',note||Pr.val(p,'how')||'');return{id:p,go:'pe:'+p,ok:`${cut(t,60)} is in your story`,undo:async()=>{Pr.set(p,'gone',1)}}}
  const i=id||uid(),A=[...(areas||[])],R=[...(rooms||[])];if(w==='work'&&!A.includes('work'))A.push('work');if(w==='place'&&!R.includes('pl'))R.push('pl');
  await Pr.write('life/'+i,{fresh:true,change:{kind:long(w)?'chapter':'event',title:cut(t,90),start,...(long(w)&&end&&{end}),...(note&&{note:note.slice(0,1500)}),...(A.length&&{areas:A}),...(R.length&&{rooms:R}),...(tone&&!ahead&&{tone}),...((w==='work'||w==='place')&&{is:w}),...(ahead&&{planned:true}),...extra}});
  if(w==='turn')setTurn(i,true);return{id:i,go:'le:'+i,ok:`${ahead?'Ahead':'In your story'}: ${cut(t,60)}`,undo:async()=>{if(w==='turn')setTurn(i,false);await Pr.wipe('life/'+i)}}}
// after an entry was changed by hand: the turning point follows
export const after=(id,w)=>setTurn(id,w==='turn');
// an event of a calendar that was brought in has no line of its own to mark, so its entry has an id made from the day and the words
export const calId=(k,t)=>{let h=5381;for(const c of k+'|'+t)h=(h*33^c.codePointAt(0))>>>0;return'cal-'+k.replace(/-/g,'')+'-'+h.toString(36)};
export const has=id=>Pr.ctx().LIFE.some(e=>e.id===id);

/* ---------- the same thing, seen another way ---------- */
export const views=(start,no)=>{const s=String(start||''),d=s.length===10?s:s.length===7?s+'-01':s.length===4?s+'-01-01':'';return d?`<div class="spoke one-v" role="group" aria-label="See it another way"><p>See it another way</p>${s.length===10?`<button data-dv="see|day|${d}">In your calendar</button>`:s.length===7?`<button data-dv="see|month|${d}">In your calendar</button>`:''}<button data-dv="see|life|${d}">On your life wheel</button>${Pr.ctx().own&&noon(d)>=Pr.ctx().birth-366*DAY&&noon(d)<Date.now()+4.3*365*DAY?`<button data-dv="spiral|${noon(d)<Pr.ctx().birth?new Date(Pr.ctx().birth+DAY).toISOString().slice(0,10):d}">On the spiral</button>`:''}${no==='li'?'':`<button data-k="li">In my story</button>`}</div>`:''};
// a form with a choice of what it is shows only the lines that fit: who, until when, which theme
document.addEventListener('change',e=>{const s=e.target.closest?.('select[data-one]');if(s)s.form.dataset.is=s.value});
