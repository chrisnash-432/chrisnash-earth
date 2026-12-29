// Did it fit?: some weeks after a chosen day, one question about how it went, and an honest count of the answers.
// Kept on the seed itself: fitk the day that was found, fitw what it was for, fitr the reasons shown then, fita yes, part or no, fitn a line of one's own.
// Days found by the sky stand beside days the person chose without it, because a count of the first alone could only flatter.
// Asked for by the first person to try Soul Atlas and agreed on 29 December 2026.
import * as Rd from './readings.js';
import * as Pr from './practice.js';
const {esc}=Rd,DAY=864e5,$=i=>document.getElementById(i),noon=k=>+new Date(k+'T12:00'),D=k=>new Date(noon(k)).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'}),WAIT=21;
export const SAY={yes:'Yes',part:'Partly',no:'No'};
const iso=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const days=()=>Pr.all().filter(([,d])=>d.kind==='aim'&&!d.gone&&d.rhythm==='day'&&d.from&&d.from<iso(Date.now())).map(([id,d])=>({...d,id})).sort((a,b)=>a.from<b.from?1:-1);
export const found=a=>!!a.fitk&&a.fitk===a.from;
const old=a=>Date.now()-noon(a.from)>=WAIT*DAY;
export const waiting=()=>days().filter(a=>found(a)&&!a.fita&&old(a));
const pick=a=>`<div class="spoke" role="group" aria-label="Did it go well?">${Object.entries(SAY).map(([k,n])=>`<button data-af="${esc(a.id)}|${k}" aria-pressed="${a.fita===k}">${n}</button>`).join('')}</div>`;
// on the seed's own page, from the day after
export const on=a=>a.rhythm==='day'&&a.from<iso(Date.now())?`<section class="keep afs"><p><small>Did it fit?</small>Did ${a.title?`“${esc(a.title)}”`:'it'} go well on that day?</p>${pick(a)}${a.fita?`<p class="note"><button class="lk" data-k="df">See all your days</button></p>`:''}</section>`:'';
// what the day was chosen for, before it comes
export const why=a=>found(a)&&Array.isArray(a.fitr)&&a.fitr.length?`<details class="mre"><summary>Why this day</summary><ul>${a.fitr.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></details>`:'';
export const card=()=>{const W=waiting();return W.length?`<section class="cd slim"><div><h3>Did it fit?</h3><p>${esc(W[0].title)}, on ${D(W[0].from)}.</p></div><div class="acts"><button class="big" data-k="df">Look back</button></div></section>`:''};
const count=(L,n)=>{const A=L.filter(a=>a.fita);return A.length?`<tr><th scope="row">${n}</th>${Object.keys(SAY).map(k=>`<td>${A.filter(a=>a.fita===k).length}</td>`).join('')}</tr>`:''};
function view(){const L=days(),F=L.filter(found),O=L.filter(a=>!found(a)),W=L.filter(a=>!a.fita&&(found(a)||old(a))),A=L.filter(a=>a.fita),n=A.filter(found).length,m=A.length-n;
  const item=a=>`<section class="afi"><h3><button class="lk" data-k="am:${esc(a.id)}">${esc(a.title)}</button></h3><p class="note">${D(a.from)}. ${found(a)?'Found by the sky':'Your own choice of day'}.</p>${pick(a)}<form class="pf"><label>What happened?<input data-pf="${esc(a.id)}|fitn" maxlength="300" value="${esc(String(Pr.val(a.id,'fitn')||''))}"></label></form>${why(a)}</section>`;
  return`<h2>Did it fit?</h2><p class="ld">You chose a day for something. How did it go?</p>${!L.length?`<p class="ctr">Nothing to look back on yet. Find a day for something first, and this page will ask about it three weeks after.</p><p class="ctr"><button class="big" data-k="fd:any">Find a fitting day</button></p>`:''}
  ${A.length?`<table class="aft"><caption>${A.length===1?'One day':A.length+' days'} so far</caption><thead><tr><td></td>${Object.values(SAY).map(s=>`<th scope="col">${s}</th>`).join('')}</tr></thead><tbody>${count(F,'Days found by the sky')}${count(O,'Days you chose yourself')}</tbody></table><p class="note">${n<10||m<10?`${n&&m?'Too few to say anything yet.':n?'There is nothing to compare these with yet. Answer for days you chose yourself too.':'None of these was found by the sky.'} With ten or more in each row it starts to mean something.`:'Compare the two rows. If they look alike, the sky made no difference for you.'} It is also easy to remember a day kindly when you hoped it would go well.</p>`:''}
  ${W.length?`<h3 class="mid">Waiting for your answer</h3>${W.slice(0,12).map(item).join('')}`:''}${A.length?`<h3 class="mid">Answered</h3>${A.slice(0,40).map(item).join('')}`:''}${L.length?Pr.status():''}<div class="wnav"><button data-k="fd:any">Find a fitting day</button><button data-k="pn">Plan ahead</button></div>`}
export function init({V}){V.df=view;Rd.HOME.df='pn';$('lib').addEventListener('click',e=>{const b=e.target.closest('[data-af]');if(!b)return;const [i,v]=b.dataset.af.split('|'),T=$('ltext'),y=T.scrollTop,k=Rd.get().trail.at(-1),was=b.getAttribute('aria-pressed')==='true';Pr.set(i,'fita',was?'':v);Rd.show(k,1);T.scrollTop=y;$('lib').querySelector(`[data-af="${CSS.escape(b.dataset.af)}"]`)?.focus({preventScroll:true})})}
