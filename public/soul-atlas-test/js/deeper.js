// Looking back further, a layer at a time: this year, the years before it, chapters, the people who mattered, and turning points.
// Each layer opens a place that already exists. Only the turning points are kept here, in 'deep' {turns:[ids of moments], after-<id>, thread}.
import * as Rd from './readings.js';
import * as Pr from './practice.js';
import * as Hd from './hard.js';
import * as Yv from './review.js';
const {esc}=Rd,$=i=>document.getElementById(i),ID='deep',turns=()=>{const v=Pr.val(ID,'turns');return Array.isArray(v)?v:[]};
const life=()=>Pr.ctx().LIFE.filter(e=>!e.planned&&!Hd.folded(e)),wrote=r=>Pr.all().filter(([i,d])=>r.test(i)&&Object.values(d).some(v=>typeof v==='string'&&v.trim())).length,pl=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
const F=[['yv',`Your year in review`,'Highlights, what was hard, what you learned',()=>Yv.begun()?'Begun':''],
  ['wa','The years before it','From this year back to your birth, one stretch at a time',()=>(n=>n?`${pl(n,'page')} written`:'')(wrote(/^walk-/))],
  ['ls','Chapters','What each stretch of your life gave you and asked of you',()=>(n=>n?pl(n,'chapter')+' in your story':'')(life().filter(e=>e.kind==='chapter').length)],
  ['wv','Key relationships','Who came in, who stayed, who changed you',()=>(n=>n?pl(n,'person').replace('persons','people'):'')(Pr.all().filter(([,d])=>d.kind==='person'&&!d.gone).length)],
  ['dp:turn','Turning points','The few moments after which things went another way',()=>(n=>n?`${n} chosen`:'')(turns().length)],
  ['th','What keeps coming back','Threads that run through all of it',()=>(n=>n?pl(n,'thread'):'')(Pr.all().filter(([,d])=>d.kind==='thread'&&!d.gone).length)]];
function view(k){if(k==='turn')return turning();return`<div class="sitp op"><h2>Look further back</h2><p class="ld">Start anywhere. Each step goes a little deeper than the one before it, and you can stop whenever you like.</p><div class="lks">${F.map(([g,t,x,ok])=>`<button data-k="${g}"><b>${t}</b><span>${ok()||x}</span><i><u class="${ok()?'w':''}"></u></i></button>`).join('')}</div><div class="wnav"><button data-k="bk">My book</button><button data-k="home">Homebase</button></div></div>`}
function turning(){const T=turns(),L=life().slice().sort((a,b)=>a.ta-b.ta),on=L.filter(e=>T.includes(e.id));
  return`<div class="sitp op"><h2>Turning points</h2><p class="ld">After which moments did things go another way?</p>${on.length?`<form class="pf">${on.map(e=>`<section class="afi"><h3>${esc(e.title)}</h3><p class="note">${e.about?'About ':''}${Rd.said(e.start)}. <button type="button" class="lk" data-dp="${esc(e.id)}">Take it out</button></p>${Pr.field(ID,['after-'+e.id,'What was different after it?',''],2)}</section>`).join('')}${on.length>1?Pr.field(ID,['thread','Seen together, where have they been leading you?',''],3):''}</form>${Pr.status()}`:''}
  ${L.length?`<h3 class="mid">${on.length?'Add another':'Choose from your story'}</h3><div class="spoke" role="group" aria-label="Moments in your story">${L.filter(e=>!T.includes(e.id)).map(e=>`<button data-dp="${esc(e.id)}">${esc(e.title)}, ${String(e.start).slice(0,4)}</button>`).join('')}</div>`:'<p class="ctr">Your story has no moments yet.</p>'}<p class="ctr"><button class="lk" data-k="li:add">Add a moment to my story</button></p><p class="note ctr">Hard times that you folded away are not listed here.</p><div class="wnav"><button data-k="dp">Look further back</button><button data-k="home">Homebase</button></div></div>`}
export const door='<button class="lk" data-k="dp">Look further back</button>';
export function init({V}){V.dp=view;Rd.HOME.dp='yv';$('lib').addEventListener('click',e=>{const b=e.target.closest('[data-dp]');if(!b)return;const i=b.dataset.dp,T=turns(),y=$('ltext').scrollTop;Pr.set(ID,'turns',T.includes(i)?T.filter(q=>q!==i):[...T,i]);Rd.show('dp:turn',1);$('ltext').scrollTop=y})}
