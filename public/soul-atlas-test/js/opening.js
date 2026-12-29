// The opening: a few questions before anything else, so that what follows can speak to the person's own life. Asked for by the first person to try Soul Atlas; decided that it guides and can be skipped, 29 December 2026.
// Everything is saved as it is written, and each answer lands where it already has a home: the birth form, the compass, Plan ahead and the year in review.
// Kept in the practice store: 'about' {work, p1..p3, a1..a3, seen}. Projects become seeds with ids of their own (aim-op1..3), so doing this twice never makes a second one.
import * as Rd from './readings.js';
import * as Pr from './practice.js';
import * as Cm from './compass.js';
import * as Yv from './review.js';
import {AREA} from './map.js';
const {esc}=Rd,$=i=>document.getElementById(i),ID='about',raw=f=>String(Pr.val(ID,f)??''),said=f=>raw(f).trim(),own=()=>Rd.get().own;
export const work=()=>said('work'),projects=()=>[1,2,3].filter(n=>said('p'+n)).map(n=>({t:said('p'+n),area:raw('a'+n),go:'am:aim-op'+n}));
const STEPS=[
  ['birth','Your birth','For your chart',()=>own()],
  ['work','What you do','Your work, or how you spend your days',()=>!!work()],
  ['doing','What you are working on','Up to three projects or plans',()=>projects().length>0],
  ['values','What you value','Up to five words',()=>Cm.values().length>0],
  ['first','What comes first now','Up to three parts of life',()=>Cm.first().length>0],
  ['year','Your year in review','Five minutes of looking back',()=>Yv.begun()]];
const left=()=>STEPS.filter(s=>!s[3]()),done=()=>STEPS.length-left().length,at=k=>'op:'+k,begin=k=>k==='year'?'yv':k==='birth'?'birth':at(k);
export const open=()=>left().length>0&&!said('seen');
const dots=k=>`<div class="askd" role="group" aria-label="The questions">${STEPS.map(s=>`<button data-k="${begin(s[0])}" aria-label="${s[1]}${s[3]()?', done':''}"${s[0]===k?' aria-current="step"':''}><i class="${s[3]()?'w':''}"></i></button>`).join('')}</div>`;
const nav=k=>{const i=STEPS.findIndex(s=>s[0]===k),p=STEPS[i-1],n=STEPS[i+1];return`${Pr.status()}<div class="askn"><button data-k="${p&&p[0]!=='birth'?at(p[0]):'op'}">Back</button><button class="nx" data-op="go|${n[0]==='year'?'end':n[0]}">Next</button></div><p class="ctr"><button class="lk" data-op="later">Skip this for now</button></p>`};
const sheet=(k,h,l,body)=>`<div class="sitp op">${dots(k)}<p class="note">${STEPS.findIndex(s=>s[0]===k)+1} of ${STEPS.length}</p><h2>${h}</h2><p class="ld">${l}</p>${body}${nav(k)}</div>`;
const area=n=>`<label class="yvs">Part of life<select data-pf="${ID}|a${n}"><option value="">Not said</option>${Object.entries(AREA).map(([k,q])=>`<option value="${k}"${raw('a'+n)===k?' selected':''}>${q[0]}</option>`).join('')}</select></label>`;
const PAGE={
  work:()=>sheet('work','What do you do?','Your work, your studies, or what fills most of your days.',`<form class="pf yvf"><label class="yvb"><input type="text" data-pf="${ID}|work" maxlength="120" aria-label="What do you do?" placeholder="Write here" value="${esc(raw('work'))}"></label></form>`),
  doing:()=>sheet('doing','What are you working on?','Up to three projects or plans, at work or at home. They grow in Plan ahead and on your homebase.',`<form class="pf yvf">${[1,2,3].map(n=>`<div class="yvq${said('p'+n)?' on':''}"><label class="yvb"><input type="text" data-pf="${ID}|p${n}" maxlength="120" aria-label="Project ${n}" placeholder="${n>1?'And another, if there is one':'Write here'}" value="${esc(raw('p'+n))}"></label><div class="yvm">${area(n)}</div></div>`).join('')}</form>`),
  values:()=>{const V=Cm.values();return sheet('values','What do you value most?','Choose up to five. These are things you would not trade away.',`<div class="spoke opv" role="group" aria-label="Values">${[...new Set([...Cm.WORDS,...V])].map(w=>`<button data-op="val|${esc(w)}" aria-pressed="${V.includes(w)}"${V.length>4&&!V.includes(w)?' disabled':''}>${esc(w)}</button>`).join('')}</div><p class="note ctr" role="status">${V.length} of 5 chosen</p>`)},
  first:()=>{const F=Cm.first();return sheet('first','What comes first now?','Up to three parts of life that matter most this season. Your homebase follows this order.',`<div class="spoke opv" role="group" aria-label="Parts of life">${Object.entries(AREA).map(([k,q])=>`<button data-op="first|${k}" aria-pressed="${F.includes(k)}"${F.length>2&&!F.includes(k)?' disabled':''}><i style="background:${q[1]}"></i>${q[0]}</button>`).join('')}</div><p class="note ctr" role="status">${F.length} of 3 chosen</p>`)},
  end:()=>{const L=left();return`<div class="sitp op">${dots('')}<h2>${L.length?'That is enough to begin':'Your atlas knows where to start'}</h2><p class="ld">${L.length===1&&L[0][0]==='year'?'One thing is left, and it is worth the five minutes: looking back on your year.':L.length?`Still open: ${L.map(s=>s[1].toLowerCase()).join(', ')}.`:'You can change any answer later, in My compass and Plan ahead.'}</p>${Yv.begun()?'':`<p class="ctr"><button class="big" data-k="yv">Review your year</button></p>`}<div class="wnav"><button data-k="${own()?'me':'birth'}">${own()?'My chart':'Add your birth'}</button><button class="big" data-k="home">Homebase</button></div></div>`}};
const view=k=>{if(k&&PAGE[k])return PAGE[k]();const n=done(),nx=left()[0];
  return`<div class="sitp op"><h2>Let it get to know you</h2><p class="ld">${own()?'Your chart is ready. ':''}Tell it a little about your life, so that what you read here can speak to you.</p><p class="note">About ten minutes for all of it. The more you put in, the more you get back. It saves as you go.</p>
  <p class="ctr"><button class="big" data-k="${nx?begin(nx[0]):at('end')}">${n<2&&nx?'Begin':nx?'Carry on':'All done'}</button></p><p class="ctr"><button class="lk" data-op="chart">${own()?'Read my chart first':'Look around first'}</button></p>
  <div class="lks">${STEPS.map(([k,t,x,ok])=>`<button data-k="${begin(k)}"><b>${t}</b><span>${ok()?'Done. Tap to change it':x}</span><i><u class="${ok()?'w':''}"></u></i></button>`).join('')}</div></div>`};
// on Homebase until it is finished, or put away
export const card=()=>open()?`<section class="cd opc"><header><h3>${done()>1?'Carry on where you were':'Begin with you'}</h3><button class="lk" data-op="hide">Put away</button></header><p>A few questions about your work, your projects and your year, so that Soul Atlas can speak to them. ${done()} of ${STEPS.length} done.</p><button class="big" data-k="op">${done()>1?'Carry on':'Begin'}</button></section>`:'';
// projects are planted for the year from today. A later change of words here goes to the same seed, and a seed that was removed stays removed
function plant(){const d=new Date,iso=t=>`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`,all=Object.fromEntries(Pr.all());for(const n of[1,2,3]){const t=said('p'+n),i='aim-op'+n,o=all[i],a=raw('a'+n);if(!t||o?.gone)continue;if(!o){Pr.also(i,{kind:'aim',type:'project',state:'open',rhythm:'year',from:iso(d),to:iso(new Date(d.getFullYear()+1,d.getMonth(),d.getDate()-1)),...(a&&{area:a}),made:iso(d)});Pr.set(i,'title',t)}else if(o.title!==t||a&&(o.area||'')!==a){if(a)Pr.also(i,{area:a});Pr.set(i,'title',t)}}}
// a page with nothing in it yet says what it is for and what it needs. The whole page is one tap away, and once opened it stays open
const NEED={lk:['Look back','Your life so far, as one circle, with questions for each stretch.','It opens up when there is something from your life in it.',[['yv','Start with your year in review'],['li:add','Add one moment from your life']]],pn:['Plan ahead','Your projects and intentions on the circle of the year, from this week to nine years on.','It opens up when it knows what you are working on.',[['op:doing','Say what you are working on'],['vis:intent','Add an intention']]]};
const bare=k=>{if(raw('s'+k)||!own())return false;const A=Pr.all();return k==='pn'?!A.some(([,d])=>d.kind==='aim'||d.kind==='gate')&&!A.some(([i])=>/^(plan|ahead)-/.test(i)):!Rd.get().LIFE.length&&!A.some(([i,d])=>/^(look|walk|review|turn)-/.test(i)&&Object.values(d).some(v=>typeof v==='string'&&v.trim()))};
const empty=k=>{if(!bare(k))return'';const [h,x,y,L]=NEED[k];return`<div class="sitp op"><h2>${h}</h2><p class="ld">${x}</p><p class="note">${y}</p>${L.map(([g,t],i)=>`<p class="ctr"><button class="${i?'lk':'big'}" data-k="${g}">${t}</button></p>`).join('')}<p class="ctr"><button class="lk" data-op="see|${k}">Show the page anyway</button></p></div>`};
export function init({V}){Rd.RH.empty=empty;Rd.RH.projects=projects;V.op=view;Rd.HOME.op='home';const lib=$('lib'),again=(k,sel)=>{const T=$('ltext'),y=T.scrollTop;Rd.show(k,1);T.scrollTop=y;lib.querySelector(sel)?.focus({preventScroll:true})};
  lib.addEventListener('click',e=>{const b=e.target.closest('[data-op]');if(!b)return;const [a,x]=b.dataset.op.split('|'),sel=`[data-op="${CSS.escape(b.dataset.op)}"]`,flip=(f,L,n)=>{if(L.includes(x))Pr.set('compass',f,L.filter(q=>q!==x));else if(L.length<n)Pr.set('compass',f,[...L,x])};
    if(a==='go'){plant();Rd.show(at(x))}
    if(a==='val'){flip('values',Cm.values(),5);again(at('values'),sel)}
    if(a==='first'){flip('first',Cm.first(),3);again(at('first'),sel)}
    if(a==='see'){Pr.set(ID,'s'+x,'1');Rd.show(x,1)}
    if(a==='later'){plant();Rd.show('home')}
    if(a==='chart')Rd.show(own()?'me':'home');
    if(a==='hide'){Pr.set(ID,'seen','1');Rd.show('home',1)}})}
