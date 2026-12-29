import {card as acct_} from './gate.js';
// The dashboard (home): one calm place to work from. Today, three things, the compass, the week, what is growing, and fitting days.
// What a person chose for a day is kept in the practice store as 'plan-YYYY-MM-DD' {kind:'plan', items:[{t, done, area, seed, h, n}]}, h and n for the calendar in days.js. Nothing is counted or scored.
import * as K from './sky.js';
import * as Rd from './readings.js';
import * as Pr from './practice.js';
import * as Dy from './day.js';
import * as Vo from './voice.js';
import * as Pn from './plan.js';
import * as Cm from './compass.js';
import * as Ag from './again.js';
import * as Bk from './book.js';
import {AREA} from './map.js';
import * as Sg from './signs.js';
import * as Dv from './days.js';
import * as Td from './today.js';
import * as Yv from './review.js';
import * as Op from './opening.js';
import * as Su from './suits.js';
const loose=i=>i.h==null,few=L=>L.filter(loose).length<3;
const {esc}=Rd,DAY=864e5,$=i=>document.getElementById(i),D=(t,o)=>new Date(t).toLocaleDateString('en-GB',o),noon=s=>+new Date(s+'T12:00'),day=n=>{const d=new Date;return iso(+new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12))};
const iso=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')},col=a=>AREA[a]?.[1]||'#7d8a8c';
const get=k=>{const d=Pr.all().find(([i])=>i==='plan-'+k)?.[1];return Array.isArray(d?.items)?d.items:[]},put=(k,L)=>{Pr.also('plan-'+k,{kind:'plan'});Pr.set('plan-'+k,'items',L)};
// the last day in the past week that still has something open on it
const left=()=>{for(let n=1;n<8;n++){const k=day(-n),L=get(k);if(L.length)return{k,L:L.filter(i=>!i.done&&!i.moved&&loose(i))}}return{L:[]}};
const card=(k,t,x,go)=>`<section class="cd ${k}"><header><h3>${t}</h3>${go||''}</header>${x}</section>`,see=(k,t)=>`<button class="lk" data-k="${k}">${t}</button>`;
// one bar for today: the sky over the birth chart, its closest contact, and the six signs of the day
function todayBar(){const t=Date.now(),L=Td.top(t),own=Rd.get().own;return Sg.glance(day(0),`<div class="tdh">${Td.wheel(t,L,-1,1)}<div><h3>${own?'Today in your chart':'Today’s sky'}</h3><b>${L.length?esc(L[0].n):'A quiet sky'}</b><p class="note">${D(t,{weekday:'long'})}, ${Sg.dayOf(day(0))}. ${see('td','Open today')}</p></div></div>${Ag.door().replace('<p class="agd">','<p class="agd note">Also near: ').replace('.<br>','. ')}`)}
function three(){const k=day(0),A=get(k),L=A.filter(loose),V=Cm.values(),O=left(),has=t=>L.some(i=>i.t===t),sug=Pn.now().filter(a=>!(a.years>1)||String(Pr.val(a.id,'first')||'').trim()).sort((a,b)=>Cm.rank(a.area)-Cm.rank(b.area)).map(a=>({t:String(Pr.val(a.id,'first')||a.title).trim(),id:a.id})).filter(q=>q.t&&!has(q.t)).slice(0,3),ask=V.length?`Which of them is for ${V[Math.floor(noon(k)/DAY)%V.length].toLowerCase()}?`:'';
  return card('c2','Three things for today',`${L.length?`<ul class="tk">${L.map(i=>[i,A.indexOf(i)]).map(([i,n])=>`<li class="${i.done?'dn':''}"><button data-hm="done|${n}" role="checkbox" aria-checked="${!!i.done}" aria-label="${esc(i.t)}"><i style="--c:${col(i.area)}"></i><span>${esc(i.t)}</span></button><button data-hm="drop|${n}" aria-label="Take out ${esc(i.t)}">×</button></li>`).join('')}</ul>${ask?`<p class="note">${esc(ask)}</p>`:''}`:`<p>${V.length?`What would honour ${esc(V[0].toLowerCase())} today?`:'What would make this a good day?'}</p>`}
  ${L.length<3?`<form id="hmf"><input id="hmt" maxlength="120" aria-label="Add a thing for today" placeholder="${L.length?'One more':'Write one here'}"><button type="submit">Add</button></form>${sug.length?`<div class="sg"><small>From what you are growing</small>${sug.map(q=>`<button data-hm="take|${esc(q.id)}">+ ${esc(q.t)}</button>`).join('')}</div>`:''}${O.L.length?`<div class="sg"><small>Left from ${D(noon(O.k),{weekday:'long'})}</small>${O.L.slice(0,3-L.length).map(q=>`<button data-hm="bring|${O.k}|${esc(q.t)}">+ ${esc(q.t)}</button>`).join('')}</div>`:''}`:''}`)}
// until it is set, the compass is one line and one door
function compass(){const V=Cm.values(),F=Cm.first();if(!(V.length||F.length||Cm.vision()))return card('c3 sm','My compass','<p>What you value, and what comes first for you.</p>',see('vis:vision','Set it'));return card('c3','My compass',`<button class="rs" data-k="vis" aria-label="Open my compass">${Cm.rose()}</button>${F.length?`<p class="fst"><small>What comes first</small>${F.map(a=>`<span><i style="background:${col(a)}"></i>${AREA[a][0]}</span>`).join('')}</p>`:''}${V.length||F.length||Cm.vision()?`<div class="acts">${see('vis:weigh','Weigh a choice')}</div>`:''}`,see('vis','Open'))}
function growing(){const S=(a,b)=>Cm.rank(a.area)-Cm.rank(b.area)||(a.to<b.to?-1:1),W=Pn.due(),N=Pn.now().filter(a=>a.rhythm!=='day').sort(S),L=[...W.slice(0,1),...N].slice(0,4),n=W.length+N.length,wait=Pn.aims().filter(a=>(a.state||'open')==='open').length;return card('c5','What you are growing',L.length?`${L.map(Pn.row).join('')}${n>4?`<p class="note">${n-4} more in Plan ahead.</p>`:''}`:wait?`<p>Nothing is growing just now. ${wait===1?'One seed is':wait+' seeds are'} waiting for ${wait===1?'its':'their'} time in Plan ahead.</p>`:'<p>Nothing is planted yet.</p>',see('vis:intent','Add an intention'))}
const fitting=()=>card('c6','Find a fitting day',`<p>Choose a part of life, and see which days astrology links with it.</p><div class="spoke" role="group" aria-label="Parts of life">${Cm.order().map(a=>`<button data-k="fd:any|${a}"><i style="background:${col(a)}"></i>${AREA[a][0]}</button>`).join('')}</div>`);
function moon(){const c=$('hmoon');if(!c)return;const d=Dy.disc0(((+c.dataset.a%360)+360)%360);if(!d)return setTimeout(moon,300);c.getContext('2d').drawImage(d,0,0,c.width,c.height);c.classList.add('in')}
// one place to add anything
const adds=own=>`<details class="addr"><summary>Add</summary><div class="acts">${see('li:add','A moment in my story')}${own?'<button class="lk" data-hm="note">A note for today</button>':''}${see('vis:intent','An intention')}${see('ph','A photo')}</div></details>`;
function view(){const h=new Date().getHours(),own=Rd.get().own;setTimeout(moon);return`<div class="dsh"><div class="hi"><p>${D(Date.now(),{weekday:'long',day:'numeric',month:'long'})}</p><h2>Good ${h<12?'morning':h<18?'afternoon':'evening'}</h2>${Cm.vision()?`<button class="nth" data-k="vis:vision">${esc(Cm.vision())}</button>`:''}</div>${adds(own)}${own?'':`<section class="cd c7"><h3>Welcome</h3><p>Soul Atlas sets your own life beside the real sky. What you see here is a sample until you add your birth.</p><button class="big" data-k="birth">Add your birth</button></section>`}${own&&!Op.open()?Su.card():''}${acct_()}${own?Op.card():''}${own&&Op.open()?Su.card():''}${Dv.parts.strip()}${todayBar()}${Dv.parts.calendar()}${three()}${Dv.parts.practiceCard()}${Yv.card()}${Bk.card()}${compass()}${growing()}${Dv.parts.noBoard()}${own?'':fitting()}</div>`}
export function init(c){c.V.home=view;Rd.HOME.home='home';Dv.init(c);Su.init();const lib=$('lib'),re=q=>{const s=$('ltext').scrollTop;Rd.show('home',1);$('ltext').scrollTop=s;if(q)lib.querySelector(q)?.focus({preventScroll:true})};
  lib.addEventListener('click',e=>{const b=e.target.closest('[data-hm]');if(!b)return;const [a,x,...y]=b.dataset.hm.split('|'),k=day(0),L=get(k).map(i=>({...i}));
    
    if(a==='note'){const t=lib.querySelector('.c8 textarea');t?.scrollIntoView({block:'center'});return t?.focus({preventScroll:true})}
    if(a==='done'){L[+x].done=!L[+x].done;put(k,L);re(`[data-hm="done|${x}"]`)}
    if(a==='drop'){L.splice(+x,1);put(k,L);re('#hmt')}
    if(a==='take'&&few(L)){const s=Pn.aims().find(q=>q.id===x);if(s)put(k,[...L,{t:String(Pr.val(s.id,'first')||s.title).trim(),seed:s.id,...(s.area&&{area:s.area})}]);re('#hmt')}
    if(a==='bring'&&few(L)){const t=y.join('|'),O=get(x).map(i=>({...i})),i=O.find(q=>q.t===t&&!q.done&&!q.moved);if(i){const {done,moved,...n}=i;i.moved=true;put(x,O);put(k,[...L,n])}re('#hmt')}});
  lib.addEventListener('submit',e=>{if(e.target.id!=='hmf')return;e.preventDefault();const t=$('hmt').value.trim(),k=day(0),L=get(k);if(!t||!few(L))return;put(k,[...L,{t}]);re('#hmt')})}
