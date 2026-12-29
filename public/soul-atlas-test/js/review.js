// The year in review: a guided sitting of five or fifteen minutes. One question to a page, then each answer goes where it belongs.
// Everything is kept as it is typed in 'review-2026' (m1 to m17 are words, w and a the month and part of life beside them). Nothing reaches the story, the intentions or the board until "Put them in place" is pressed.
// What is put in place has an id made from the year and the question, so pressing twice, or on two devices, never makes a second one.
import * as Rd from './readings.js';
import * as Pr from './practice.js';
import * as Hd from './hard.js';
import * as Ci from './circle.js';
import {AREA} from './map.js';
const {esc}=Rd,$=i=>document.getElementById(i),MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const id=y=>'review-'+y,raw=(y,f)=>Pr.val(id(y),f)??'',said=(y,f)=>String(raw(y,f)).trim(),two=n=>String(n).padStart(2,'0'),cut=(t,n)=>t.length>n?t.slice(0,n-1).replace(/\s+\S*$/,'')+'…':t;
// each page: name, the big question, a line under it, and its boxes [field, label, kind]. The short sitting takes the pages marked 1
const STEPS=[
  ['high',1,'What were the highlights?','Up to three. Big or small, whatever still glows.',[['m1','','line'],['m2','','line'],['m3','','line']]],
  ['proud',0,'What did you accomplish?','Finished, made, mended, or held together when it was not easy.',[['m4','','line'],['m5','','line']]],
  ['hard',1,'What was hard?','Say only as much as feels right. You can pass over this one.',[['m6','','text'],['m7','What, or who, helped you through?','long']]],
  ['learnt',1,'What did this year teach you?','One or two lines you would want to remember.',[['m8','','text']]],
  ['pattern',0,'Which pattern no longer serves you?','Something you did, said or put up with, again and again.',[['m9','','text'],['m10','What did it once do for you?','text']]],
  ['shift',1,'What needs to shift?','The one change that would make the most difference.',[['m11','','seed'],['m12','The first small step','step']]],
  ['desire',1,'What do you desire?','Up to three wishes for the time ahead. Say what you want, not what you should.',[['m13','','seed'],['m14','','seed'],['m15','','seed']]],
  ['feel',0,'How do you want to feel, a year from now?','',[['m16','','text']]],
  ['word',1,'One word to take with you','A direction, more than a target.',[['m17','','word']]]];
const FIELDS=STEPS.flatMap(s=>s[4].map(b=>b[0]));
export const cur=()=>{const d=new Date;return d.getFullYear()-(d.getMonth()<1?1:0)};
const has=y=>FIELDS.some(f=>said(y,f)),done=()=>[...new Set(Pr.all().map(([i])=>/^review-(\d{4})$/.exec(i)?.[1]).filter(Boolean))].map(Number).filter(has).sort((a,b)=>b-a);
export const begun=()=>has(cur());
const long=y=>raw(y,'len')==='long',steps=y=>STEPS.filter(s=>s[1]||long(y)||s[4].some(b=>said(y,b[0]))),at=(y,k)=>`yv:${y}|${k}`;
// the time the wishes are for: the coming year once this one is nearly over, otherwise what is left of the present one
function ahead(y){const d=new Date,n=d.getFullYear(),next=y>=n&&d.getMonth()>=9,a=next||y===n-1&&d.getMonth()<1?`${next?n+1:n}-01-01`:`${n}-${two(d.getMonth()+1)}-${two(d.getDate())}`;return{y:+a.slice(0,4),a,b:a.slice(0,4)+'-12-31'}}

/* ---------- what is already there ---------- */
// moments of that year in the person's own story, hard times left folded
const story=y=>Pr.ctx().LIFE.filter(e=>!e.planned&&String(e.start).slice(0,4)===String(y)&&!Hd.folded(e)&&!String(e.id).startsWith('walk-'));
const tint=a=>AREA[a]?.[1]||'var(--hot)';
// the year on the one circle: moments from the story, and what was written here with a month beside it
function ring(y,small){const L=Ci.moments(y+'-01-01',y+1+'-01-01'),W=[1,2,3,4,5].filter(n=>said(y,'m'+n)&&+raw(y,'w'+n)),w=said(y,'m17');
  return Ci.year('yv',y,{small,marks:[...L.map(q=>({day:q.day,c:tint(q.e.areas?.[0]),t:q.e.title})),...W.map(n=>({day:`${y}-${two(+raw(y,'w'+n))}-${two(8+n*3)}`,c:tint(raw(y,'a'+n)),t:said(y,'m'+n)}))],mid:w?[cut(w,16),String(y)]:[String(y),L.length+W.length?`${L.length+W.length} on it`:'nothing on it yet'],label:`${y} as a circle, with ${L.length} ${L.length===1?'moment':'moments'} from your story and ${W.length} from this review`})}
const hint=y=>`<p class="note ctr">${Ci.moments(y+'-01-01',y+1+'-01-01').length?'Each long line is a moment you have written down. ':''}Tap a month to add a highlight from it.</p>`;
// a month tapped on the circle opens the first empty line with that month already chosen
function add(y,day){if(day>Ci.iso(Date.now()))return;const n=[1,2,3].find(i=>!said(y,'m'+i));if(n)Pr.set(id(y),'w'+n,String(+day.slice(5,7)));Rd.show(at(y,'high'));if(n)$('ltext').querySelectorAll('.yvf input')[n-1]?.focus()}

/* ---------- the pages ---------- */
const areas=(y,n)=>`<label class="yvs">Part of life<select data-pf="${id(y)}|a${n}"><option value="">Not said</option>${Object.entries(AREA).map(([k,q])=>`<option value="${k}"${raw(y,'a'+n)===k?' selected':''}>${q[0]}</option>`).join('')}</select></label>`;
const months=(y,n)=>{const d=new Date,z=y===d.getFullYear()?d.getMonth()+1:12;return`<label class="yvs">Month, if you know it<select data-pf="${id(y)}|w${n}"><option value="">Some time in ${y}</option>${MON.slice(0,z).map((m,i)=>`<option value="${i+1}"${+raw(y,'w'+n)===i+1?' selected':''}>${m}</option>`).join('')}</select></label>`};
function box(y,[f,l,kind],i,s){const n=f.slice(1),v=esc(raw(y,f)),pf=`data-pf="${id(y)}|${f}"`,name=l||(s[4].filter(b=>!b[1]).length>1?`${s[2]} ${i+1}`:s[2]),lab=l?`<span class="yvl">${l}</span>`:'';
  if(kind==='text'||kind==='long')return`<label class="yvb">${lab}<textarea ${pf} rows="${kind==='text'?3:2}" maxlength="2000"${l?'':` aria-label="${esc(name)}"`} placeholder="Write here">${v}</textarea></label>`;
  const inp=`<label class="yvb">${lab}<input type="text" ${pf} maxlength="${kind==='word'?24:kind==='line'?90:120}"${l?'':` aria-label="${esc(name)}"`} placeholder="${i?'And another, if there is one':'Write here'}" value="${v}"></label>`;
  return kind==='line'||kind==='seed'?`<div class="yvq${said(y,f)?' on':''}">${inp}<div class="yvm">${kind==='line'?months(y,n):''}${areas(y,n)}</div></div>`:inp}
function step(y,k){const S=steps(y),i=S.findIndex(s=>s[0]===k),s=S[i],own=k==='high'?story(y).filter(e=>![1,2,3].some(n=>said(y,'m'+n).toLowerCase()===e.title.toLowerCase())).slice(-8):[];
  return`<div class="sitp yv"><div class="askd">${S.map((q,j)=>`<button data-k="${at(y,q[0])}" aria-label="${esc(q[2])}${q[4].some(b=>said(y,b[0]))?', written':''}"${j===i?' aria-current="step"':''}><i class="${q[4].some(b=>said(y,b[0]))?'w':''}"></i></button>`).join('')}</div>
  <p class="note">${y}, question ${i+1} of ${S.length}</p><h2>${s[2]}</h2>${s[3]?`<p class="ld">${s[3]}</p>`:''}
  <form class="pf yvf">${s[4].map((b,j)=>box(y,b,j,s)).join('')}</form>
  ${own.length?`<div class="spoke" role="group" aria-label="Already in your story"><p>Already in your story. Tap one to use it.</p>${own.map(e=>`<button data-yv="use|${y}|${esc(e.id)}">${esc(cut(e.title,60))}</button>`).join('')}</div>`:''}
  ${Pr.status()}<div class="askn"><button data-k="${i?at(y,S[i-1][0]):at(y,'start')}">Back</button><button class="nx" data-k="${at(y,S[i+1]?.[0]||'read')}">${S[i+1]?'Next':'Read it through'}</button></div><p class="note">Leave blank what does not fit. What you write is kept as you go, so you can stop here and come back.</p></div>`}
function start(y){const S=steps(y),n=S.filter(s=>s[4].some(b=>said(y,b[0]))).length,go=S.find(s=>!s[4].some(b=>said(y,b[0])))?.[0]||'read',O=[...new Set([cur(),cur()-1,...done()])].filter(q=>q!==y).sort((a,b)=>b-a);
  return`<div class="sitp yv">${ring(y)}${hint(y)}<h2>Your ${y} in review</h2><p class="ld">Look back once, take what matters with you, and leave the rest.</p>
  <div class="yvt" role="group" aria-label="How long do you have?">${[['short','5 minutes','Six questions'],['long','15 minutes','Nine questions']].map(([k,t,x])=>`<button data-yv="len|${y}|${k}" aria-pressed="${(long(y)?'long':'short')===k}"><b>About ${t}</b><small>${x}</small></button>`).join('')}</div>
  <p class="ctr"><button class="big" data-k="${at(y,n?go:S[0][0])}">${!n?'Begin':go==='read'?'Read it through':'Carry on'}</button></p>
  <p class="note">At the end you choose what goes into your story, your intentions and your homebase.</p>${n?`<div class="askn"><span></span><button data-k="${at(y,'read')}">Read what you have</button><span></span></div>`:''}
  <div class="lks"><button data-k="wa:year|0"><b>Go deeper</b><span>The same year, season by season</span></button><button data-k="dp"><b>Look further back</b><span>Earlier years, chapters, people and turning points</span></button>${O.map(q=>`<button data-k="${at(q,'start')}"><b>${q} in review</b><span>${has(q)?'Written':'Not written yet'}</span></button>`).join('')}</div></div>`}

/* ---------- where each answer goes ---------- */
const off={};// ticks taken away, or given, on this page
function places(y){const A=ahead(y),L=Pr.ctx().LIFE,all=Object.fromEntries(Pr.all()),o=[],start=n=>+raw(y,'w'+n)?`${y}-${two(+raw(y,'w'+n))}`:String(y),ar=n=>raw(y,'a'+n);
  const life=(n,hard)=>{const t=said(y,'m'+n);if(!t)return;const i=`yv${y}m${n}`,title=cut(t.split('\n')[0],90),e=L.find(q=>q.id===i)||L.find(q=>String(q.start).slice(0,4)===String(y)&&q.title.trim().toLowerCase()===title.toLowerCase());
    o.push({g:'story',i,t:title,x:hard?'As a hard time, which stays folded away':+raw(y,'w'+n)?MON[raw(y,'w'+n)-1]:'Some time in '+y,no:hard,there:e&&'le:'+e.id,put:()=>Pr.write('life/'+i,{change:{kind:'event',title,start:hard?String(y):start(n),...(title!==t&&{note:cut(t,1500)}),...(ar(n)&&{areas:[ar(n)]}),...(hard&&{tone:'hard'})},fresh:true})})};
  [1,2,3,4,5].forEach(n=>life(n));life(6,true);
  const seed=(n,first)=>{const t=said(y,'m'+n);if(!t)return;const i=`aim-yv${y}m${n}`,d=all[i],there=d&&!d.gone;o.push({g:'aims',i,t,x:first?'First step: '+first:`For ${A.y}`,there:there&&'am:'+i,put:()=>{Pr.also(i,{kind:'aim',type:'intention',state:'open',title:t,rhythm:'year',from:A.a,to:A.b,...(first&&{first}),...(ar(n)&&{area:ar(n)})});Pr.set(i,'made',new Date().toISOString().slice(0,10))}})};
  seed(11,said(y,'m12'));[13,14,15].forEach(n=>seed(n));
  const look=(n,f,x)=>{const t=said(y,'m'+n);if(!t)return;const k='look-year-'+y,v=String(Pr.val(k,f)??'').trim();o.push({g:'moon',i:k+f,t:cut(t,120),x,there:v.includes(t)&&'lb:'+k,put:()=>Pr.set(k,f,v?v+'\n\n'+t:t,1)})};
  look(8,'carry','Comes back to you at each new Moon');look(9,'pruned','Kept under what falls away');
  [13,14,15].forEach(n=>{const t=said(y,'m'+n);if(!t)return;const i=`pin-yv${y}m${n}`,d=all[i],there=d&&!d.gone;o.push({g:'board',i,t:cut(t,80),x:'As words on the board',no:true,there:there&&'vb',put:()=>{Pr.also(i,{kind:'pin',words:cut(t,80),...(ar(n)&&{area:ar(n)})});Pr.set(i,'at',Date.now())}})});
  return o.map(p=>({...p,on:!p.there&&(off[p.i]??!p.no)}))}
const GROUP={story:['Your life path','Moments of the year, on your story and your spiral.'],aims:['Your intentions','They wait in Plan ahead, and grow on your homebase when their time comes.'],moon:['Your look back','What you learned, and what you are leaving.'],board:['Your vision board','Your wishes, where you will see them.']};
let told='';
function read(y){const S=steps(y),W=S.filter(s=>s[4].some(b=>said(y,b[0]))),P=places(y),n=P.filter(p=>p.on).length,A=ahead(y);
  return`<div class="sitp yv">${ring(y)}<h2>Your ${y}, read through</h2>${W.length?`<p class="note">Your own words. Tap any of them to change it.</p><div class="askr">${W.map(s=>`<button data-k="${at(y,s[0])}"><small>${s[2]}</small>${s[4].filter(b=>said(y,b[0])).map(b=>`<span>${b[1]?`<em>${b[1]}</em> `:''}${esc(said(y,b[0]))}</span>`).join('')}</button>`).join('')}</div>`:'<p class="ld">Nothing written yet, and that is fine.</p>'}
  ${W.length<S.length?`<div class="askn"><span></span><button data-k="${at(y,S.find(s=>!s[4].some(b=>said(y,b[0])))[0])}">Go back to a question</button><span></span></div>`:''}
  ${P.length?`<section class="yvp"><h3>Where it goes</h3><p class="note">Ticked lines are copied there. Your review stays here as it is.</p>${Object.entries(GROUP).map(([g,[t,x]])=>{const L=P.filter(p=>p.g===g);return L.length?`<h4>${t}</h4><p class="note">${x}</p><ul>${L.map(p=>`<li>${p.there?`<button class="yvd" data-k="${esc(p.there)}"><i aria-hidden="true">✓</i><span>${esc(p.t)}<small>In place. Open it</small></span></button>`:`<button role="checkbox" aria-checked="${p.on}" data-yv="tick|${y}|${esc(p.i)}"><i aria-hidden="true">${p.on?'✓':''}</i><span>${esc(p.t)}<small>${esc(p.x)}</small></span></button>`}</li>`).join('')}</ul>`:''}).join('')}
  ${n?`<p class="ctr"><button class="big" data-yv="put|${y}">Put ${n===1?'it':'them'} in place</button></p>`:''}<p class="note" id="yvo" role="status">${esc(told)}</p></section>`:''}
  ${said(y,'m17')||said(y,'m16')?`<p class="note">${said(y,'m17')?'Your word':'How you want to feel'} stands on your homebase through ${A.y}.</p>`:''}${Pr.status()}
  <div class="wnav"><button data-yv="copy|${y}">Copy it as text</button><button data-k="dp">Look further back</button><button class="big" data-k="home">Homebase</button></div></div>`}
const text=y=>`${y} in review\n\n`+steps(y).filter(s=>s[4].some(b=>said(y,b[0]))).map(s=>s[2]+'\n'+s[4].filter(b=>said(y,b[0])).map(b=>(b[1]?b[1]+': ':'')+said(y,b[0])).join('\n')).join('\n\n');
function view(a){const [q,k]=String(a||'').split('|'),y=/^\d{4}$/.test(q)?+q:cur(),s=STEPS.find(x=>x[0]===k);if(k!=='read')told='';if(k==='read')return read(y);if(!s)return start(y);if(!s[1]&&!steps(y).includes(s))return start(y);return step(y,k)}

/* ---------- the homebase ---------- */
// from November to January it is a door. Once there is something in it, it carries the word, the feeling and the lesson through the year
export function card(){const c=cur(),m=new Date().getMonth(),y=has(c)?c:has(c-1)?c-1:0,open=m>9||m<1,see=(k,t)=>`<button class="lk" data-k="${k}">${t}</button>`,K=(t,x,go)=>`<section class="cd yvc"><header><h3>${t}</h3></header>${x}<p class="cdf">${go}</p></section>`;
  if(open&&!has(c))return K(`Your ${c} in review`,`<p>Highlights, hard parts, what you learned, and what you want next. Five or fifteen minutes.</p><button class="big" data-k="${at(c,'start')}">Begin</button>`,see('dp','Look further back'));
  if(!y)return K('Looking back','<p>Your years, chapters, people and turning points.</p>',see('dp','Look further back'));const w=said(y,'m17'),f=said(y,'m16'),l=said(y,'m8'),s=said(y,'m11'),S=steps(y),rest=S.filter(q=>!q[4].some(b=>said(y,b[0]))).length;
  return K(w?`Your word for ${ahead(y).y}`:`From your ${y} in review`,`${w?`<p class="yvh">${esc(w)}</p>`:''}${[[f,'How you want to feel'],[s,'What needs to shift'],[l,`What ${y} taught you`]].filter(q=>q[0]).slice(0,2).map(q=>`<p><small>${q[1]}</small>${esc(cut(q[0],160))}</p>`).join('')}${open&&y===c&&rest&&!s&&!w?`<button class="big" data-k="${at(y,'start')}">Carry on</button>`:''}`,see(at(y,'read'),'Open')+see('dp','Look further back'))}
// a way in from the pages for looking back
export const door=()=>`<div class="yve"><button class="big" data-k="yv">Your ${cur()} in review</button><small>A guided sitting of 5 or 15 minutes</small></div>`;

export function init({V}){V.yv=view;Rd.HOME.yv='yv';Ci.tapped('yv',day=>{const y=+day.slice(0,4);add(y,day)});const lib=$('lib'),again=(k,sel)=>{const T=$('ltext'),y=T.scrollTop;Rd.show(k,1);T.scrollTop=y;if(sel)lib.querySelector(sel)?.focus({preventScroll:true})};
  lib.addEventListener('input',e=>{const q=e.target.closest?.('.yvq');if(q&&e.target.matches('input'))q.classList.toggle('on',!!e.target.value.trim())});
  lib.addEventListener('submit',e=>{if(!e.target.matches('.yvf'))return;e.preventDefault();const L=[...e.target.querySelectorAll('input,textarea')],n=L[L.indexOf(document.activeElement)+1];(n||lib.querySelector('.yv .nx'))?.focus()});
  lib.addEventListener('click',async e=>{const b=e.target.closest('[data-yv]');if(!b)return;const [a,q,x]=b.dataset.yv.split('|'),y=+q,sel=`[data-yv="${CSS.escape(b.dataset.yv)}"]`;
    if(a==='len'){Pr.set(id(y),'len',x);again(at(y,'start'),sel)}
    if(a==='use'){const s=story(y).find(l=>l.id===x),n=[1,2,3].find(i=>!said(y,'m'+i));if(!s)return;if(!n){b.parentElement.querySelector('p').textContent='All three lines are full. Empty one to use another.';return}
      Pr.also(id(y),{['w'+n]:String(+String(s.start).slice(5,7)||''),['a'+n]:s.areas?.[0]||''});Pr.set(id(y),'m'+n,s.title);again(at(y,'high'),'.yvf input')}
    if(a==='tick'){const p=places(y).find(r=>r.i===x);if(p){off[x]=!p.on;told='';again(at(y,'read'),sel)}}
    if(a==='put'){b.disabled=true;const P=places(y).filter(p=>p.on);let n=0,bad=0;for(const p of P)try{await p.put();n++}catch{bad++}
      told=bad?`${n} in place. ${bad} did not save. Try again in a moment.`:n===1?'It is in place.':`All ${n} are in place.`;const k=at(y,'read');setTimeout(()=>{if(Rd.get().trail.at(-1)===k){again(k);const o=$('yvo');if(o){o.tabIndex=-1;o.focus({preventScroll:true})}}},500)}
    if(a==='copy'){try{await navigator.clipboard.writeText(text(y));b.textContent='Copied'}catch{b.textContent='This browser did not allow it'}}})}
