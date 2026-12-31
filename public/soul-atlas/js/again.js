// The last time the sky did this: a slow planet at the birth chart now, the earlier visits it made to the very same place, and what the person has already written around then.
// Only reads. Nothing is written, nothing is sent anywhere, and an empty visit is shown as an empty visit.
// A hard time, an ending, and what is linked to either are never set beside the sky here (hard.js decides which those are).
import * as Sm from './symbols.js';
import * as Rd from './readings.js';
import * as Pr from './practice.js';
import * as Wa from './walk.js';
import * as St from './story.js';
import * as Jo from './journey.js';
import * as Hd from './hard.js';
const {YR}=Rd.DX,{esc}=Rd,DAY=864e5,$=i=>document.getElementById(i),ROOM=30*DAY,yr=t=>new Date(t).getFullYear(),my=t=>new Date(t).toLocaleDateString('en-GB',{month:'long',year:'numeric'}),dl=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});let C=null,run=0;
// the same planet at the same angle to the same birth place, on the same side of it
const key=h=>h.id.replace(/^y\d+-/,'').replace(/-\d+$/,''),span=v=>my(v.a)===my(v.b)?my(v.a):`${my(v.a)} to ${my(v.b)}`,first=()=>C.ctx().bday(0)+40*DAY;
// a planet can pass one place up to three times as it turns back and forth. Passes close together are one visit
const visits=L=>L.sort((a,b)=>a.t-b.t).reduce((o,h)=>{const v=o.at(-1);if(v&&h.t-v.b<400*DAY)v.b=h.t,v.n++;else o.push({a:h.t,b:h.t,n:1,h});return o},[]);
// the visits that today falls in, the weightiest first
export function now(){const n=Date.now(),G={};for(let y=yr(n)-1;y<=yr(n)+1;y++)for(const h of YR.hits(y))(G[key(h)]??=[]).push(h);
  return Object.entries(G).map(([k,L])=>({k,v:visits(L).find(v=>n>=v.a-ROOM&&n<=v.b+ROOM)})).filter(q=>q.v).map(q=>({...q,h:q.v.h})).sort((a,b)=>Jo.strong(b.h)-Jo.strong(a.h)||a.h.i-b.h.i||a.h.j-b.h.j)}
const things=()=>[...Pr.ctx().LIFE.filter(e=>!e.planned).map(e=>({...e,k:'le:'+e.id,n:e.title})),...St.kept().map(n=>({...n,k:'in:'+n.id,n:n.text,inner:1}))].filter(e=>e.start&&!Hd.quietLink(e));
// the stretch of time a date covers: a day, a month or a whole year
const reach=s=>{s=String(s);const y=+s.slice(0,4),m=+s.slice(5,7)-1,d=+s.slice(8,10);return s.length===4?[+new Date(y,0,1),+new Date(y+1,0,1)]:s.length===7?[+new Date(y,m,1),+new Date(y,m+1,1)]:[+new Date(y,m,d),+new Date(y,m,d+1)]};
function around(v){const A=v.a-ROOM,B=v.b+ROOM,o={near:[],year:[],in:[]},put=(e,s,w)=>{const [a,b]=reach(s);if(b<=A||a>=B)return 0;(String(s).length===4?o.year:o.near).push({e,s,w,a});return 1};
  for(const e of things()){const ch=e.kind==='chapter';let on=put(e,e.start,ch?'Began':'');if(ch&&e.end)on+=put(e,e.end,'Ended');
    if(ch&&!on&&reach(e.start)[1]<=A&&(!e.end||reach(e.end)[0]>=B))on=o.in.push({e})}
  o.near.sort((p,q)=>p.a-q.a);o.year.sort((p,q)=>p.a-q.a);return o}
const row=({e,s,w})=>{const x=e.inner?'':Jo.written(e)[0]?.[1]||'';return`<li><button data-k="${esc(e.k)}"><time>${s?`${e.about?'About ':''}${esc(Rd.said(s))}`:''}</time><span>${w?`<small>${w}</small>`:''}${esc(e.n)}${x?`<small class="agw">${esc(x.length>140?x.slice(0,140).replace(/\s+\S*$/,'')+' ...':x)}</small>`:''}</span></button></li>`};
function visit(v,k){v.id=k+v.a;const o=around(v),yo=t=>Math.floor((t-C.ctx().bday(0))/(365.2425*DAY)),age=yo(v.a),any=o.near.length+o.year.length;
  return`<section class="agv"><h4>${span(v)}</h4><p class="note">${age<1?'You were not yet one.':`You were ${age}${yo(v.b)>age?` to ${yo(v.b)}`:''}.`}${v.n>1?` It came by ${v.n===2?'twice':v.n===3?'three times':v.n+' times'}.`:''}</p>${o.near.length?`<ul class="lst ag">${o.near.map(row).join('')}</ul>`:''}${o.year.length?`<p class="note">Only the year is known, so ${o.year.length>1?'these':'this'} may not belong here:</p><ul class="lst ag">${o.year.map(row).join('')}</ul>`:''}${any?'':`<p>Nothing in your story within a month of this.</p>`}${o.in.length?`<p class="note">You were in the middle of ${o.in.map(q=>`<button class="lk" data-k="${esc(q.e.k)}">${esc(q.e.n)}</button>`).join(', ')}.</p>`:''}</section>`}
async function fill(){const me=++run,N=now(),n=Date.now(),b=yr(first()),G={},want=new Set(N.map(q=>q.k));
  for(let y=b;y<=yr(n);y++){if(me!==run||!$('agl'))return;for(const h of YR.hits(y)){const k=key(h);if(want.has(k)&&h.t>=first())(G[k]??=[]).push(h)}if(y%4===0)await new Promise(r=>setTimeout(r))}
  if(me!==run||!$('agl'))return;
  const L=N.map(q=>({...q,past:visits(G[q.k]||[]).filter(v=>v.b<q.v.a-400*DAY).reverse()})),old=L.filter(q=>q.past.length),fresh=L.filter(q=>!q.past.length);
  const one=q=>`<section class="agc"><h3>${Jo.name(q.h)}</h3>${Sm.line(Jo.name(q.h))}<p class="note">${q.v.a>n?'Closest on':q.v.b<n?'Last closest on':'Closest more than once between'} ${q.v.a<=n&&q.v.b>=n&&q.v.n>1?`${dl(q.v.a)} and ${dl(q.v.b)}`:dl(q.v.a>n?q.v.a:q.v.b)}.</p>${q.past.map(v=>visit(v,q.k)).join('')}<details><summary>What the tradition says about it</summary><p>${Wa.say(q.h)}</p></details></section>`;
  $('agl').innerHTML=old.slice(0,3).map(one).join('')+(old.length>3?`<details class="agm"><summary>${old.length-3} more at your chart now</summary>${old.slice(3).map(one).join('')}</details>`:'')
   +(fresh.length?`<section class="agc"><h3>For the first time in your life</h3><ul class="as">${fresh.map(q=>`<li><b>${Jo.name(q.h)}</b>${Sm.line(Jo.name(q.h))}<small>${span(q.v)}</small></li>`).join('')}</ul><p class="note">There is no earlier time to look back to.</p></section>`:'')
   ||'<p>No slow planet is within a month of your birth chart now. It is a quiet stretch.</p>'}
export const door=()=>{if(!C?.ctx().own)return'';const N=now();return N.length?`<p class="agd">${Jo.name(N[0].h)}.<br><button class="lk" data-k="ag">The last time the sky did this</button></p>`:''};
function view(){if(!C.ctx().own)return'<h2>The last time the sky did this</h2><p>Add your birth details first.</p><button class="big" data-k="birth">Add birth details</button>';setTimeout(fill);
  return`<h2>The last time the sky did this</h2><p class="ld">The slow planets at your birth chart now, when they last stood in the same place, and what you have written about that time.</p><div id="agl" aria-live="polite"><p class="note">Looking back through the years.</p></div><p class="q">Is anything from then alive in you now?</p><p class="note">The dates are astronomy. Everything beside them is there because of its date, not because it is alike. Most lives have something near any date, so this shows no cause and says nothing about what comes next.</p>${Hd.life().some(Hd.quiet)?'<p class="note">Hard times and endings are left out of this room. Nothing is read into them from the sky.</p>':''}<div class="wnav"><button data-k="lk">Look back</button><button class="big" data-k="jo">Your whole life under the sky</button></div>`}
export function init(c){C=c;c.V.ag=view;Rd.HOME.ag='lk'}
