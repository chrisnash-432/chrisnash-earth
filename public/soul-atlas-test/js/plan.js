// One loop at every size of time: plant, tend, share, gather, and plant again with what was learned.
// Plan ahead (pn), one seed (am), lessons from chapters and relationships (ls), and the long threads of a life (th).
// Everything is a document in the practice store, so it saves as you write and only the owner can read it.
import * as More from './more.js';
import * as Sm from './symbols.js';
import * as K from './sky.js';
import {under,hit} from './wheel.js';
import * as Rd from './readings.js';
import * as Pr from './practice.js';
import * as Mp from './map.js';
import * as Jo from './journey.js';
import * as Sg from './signs.js';
import * as Ft from './fit.js';
import * as Cm from './compass.js';
import * as Hd from './hard.js';
import * as Mi from './mine.js';
import * as Af from './after.js';
import * as Gl from './goals.js';
const {YR}=Rd.DX,{esc}=Rd,{AREA}=Mp,DAY=864e5,$=i=>document.getElementById(i);let C=null,cur={r:'moon',t:Date.now(),day:''},draft=null,only='';
const iso=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')},noon=s=>+new Date(s+'T12:00'),D=(t,o)=>new Date(t).toLocaleDateString('en-GB',o||{day:'numeric',month:'long'}),full=t=>D(t,{day:'numeric',month:'long',year:'numeric'}),dm=t=>D(t,{day:'numeric',month:'short'}),pl=(n,w)=>`${n} ${w}${n===1?'':'s'}`,mid=(y,m,d)=>+new Date(y,m,d);
const val=(i,f)=>String(Pr.val(i,f)??''),has=(i,f)=>val(i,f).trim(),uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,5),kinds=k=>Pr.all().filter(([,d])=>d.kind===k&&!d.gone).map(([id,d])=>({...d,id}));
const R={week:'Week',month:'Month',moon:'Moon',season:'Season',year:'Year',nine:'Nine years'},KIND={intention:'Intention',goal:'Goal',project:'Project',idea:'Idea'},STATE={open:'Growing',done:'Grown',let:'Let go'};
export const aims=()=>kinds('aim');
// goals and intentions live on Homebase, with a time or without. Projects and ideas with no time wait in the seed box
export const main=a=>['goal','intention'].includes(a.type||'intention');
const threads=()=>kinds('thread').sort((a,b)=>(a.at||0)-(b.at||0)),open_=a=>(a.state||'open')==='open';

/* ---------- stretches of time ---------- */
const next=e=>mid(new Date(e).getFullYear(),new Date(e).getMonth(),new Date(e).getDate()+1),day0=t=>+new Date(iso(t)+'T00:00');
function span(r,t){const d=new Date(t),y=d.getFullYear(),m=d.getMonth();
  if(r==='week'){const a=mid(y,m,d.getDate()-(d.getDay()+6)%7),e=new Date(a);return{a,b:mid(e.getFullYear(),e.getMonth(),e.getDate()+7),n:`Week of ${dm(a)}`}}
  if(r==='month')return{a:mid(y,m,1),b:mid(y,m+1,1),n:D(t,{month:'long',year:'numeric'})};
  if(r==='moon'){const q=Pr.moonAt(t).q,a=day0(q[0]),b=day0(q[4]);return t<b?{a,b,n:`Moon of ${dm(a)}`,q}:span('moon',q[4]+DAY)}
  if(r==='season'){const L=[y-1,y,y+1].flatMap(q=>Rd.begins(q)),k=L.findLastIndex(s=>s[0]<=t),N=C.ctx().la<0?['Autumn','Winter','Spring','Summer']:['Spring','Summer','Autumn','Winter'];return{a:L[k][0],b:L[k+1][0],n:`${N[L[k][1]]} ${new Date(L[k][0]).getFullYear()}`}}
  if(r==='year')return{a:mid(y,0,1),b:mid(y+1,0,1),n:String(y)};
  const q=Rd.RH.nine(t);return{a:day0(q.from),b:day0(q.to),n:`${q.y} to ${q.y+8}`,s:q.y}}
const words=p=>`${full(p.a)} to ${full(p.b-DAY)}`,step=(r,k)=>{const p=span(r,cur.t);return k>0?p.b+DAY/2:p.a-DAY/2};export const label=a=>a.by&&a.to?`By ${full(noon(a.to))}`:a.years===0?'One day, further off':a.years?`By ${D(noon(a.to),{month:'long',year:'numeric'})}`:a.from?`${a.rhythm&&R[a.rhythm]?span(a.rhythm,noon(a.from)).n:full(noon(a.from))}`:'Seed box';
// how far through its time a seed is, in the four steps
const phase=(a,t=Date.now())=>{if(!a.from)return-1;const x=noon(a.from),z=noon(a.to)+DAY/2;return t<x?-1:t>=z?4:Math.min(3,Math.floor((t-x)/(z-x)*4))},PH=['Plant','Tend','Share','Gather'];
export const now=()=>aims().filter(a=>open_(a)&&phase(a)>=0&&phase(a)<4),due=()=>aims().filter(a=>open_(a)&&phase(a)===4);

/* ---------- what is in the sky, and in the diary ---------- */
// planets meeting, squaring or facing one another in the shared sky, found by scanning and then halving down to the hour
const SL=['Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'],seen={};
function meets(p,wide){const k=wide+'|'+p.a;if(seen[k])return seen[k];const o=[],st=(wide===2?12:2)*DAY,N=wide===2?SL.slice(2):SL,L=t=>N.map(n=>K.lon(n,t));let t=p.a,a=L(t);while(t<p.b){const u=Math.min(t+st,p.b),b=L(u);for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++)for(const g of wide===2||SL.indexOf(N[i])<2?[0]:[0,90,-90,180]){const x=K.wrap(a[i]-a[j]-g),y=K.wrap(b[i]-b[j]-g);if((x<0)===(y<0)||Math.abs(x-y)>40)continue;let q=t,z=u;for(let n=0;n<14;n++){const m=(q+z)/2;(K.wrap(K.lon(N[i],m)-K.lon(N[j],m)-g)<0)===(x<0)?q=m:z=m}o.push([z,`${N[i]} ${Rd.Voice.verb(Math.abs(g))} ${N[j]}`])}t=u;a=b}return seen[k]=o}
// the slow planets only, for the year circle
export const shared=(a,b)=>meets({a,b},1).filter(q=>SL.slice(2).some(n=>q[1].startsWith(n)));
export function dates(p,wide){const o=[],own=C.ctx().own,y0=new Date(p.a).getFullYear(),y1=new Date(p.b-1).getFullYear(),add=(t,k,x,go)=>{if(t>=p.a&&t<p.b)o.push({t,k,x,go})};
  if(wide<2)for(let y=y0;y<=y1;y++){Rd.seasons(y).forEach((t,i)=>add(t,'sun',i%2?'Solstice':'Equinox','ry'));YR.ecl(y).forEach(e=>add(e[0],'sun',`Eclipse of the ${e[1]}`,'now'))}
  meets(p,wide).forEach(q=>add(q[0],'sun',q[1],'now'));if(wide<2)for(let y=y0;y<=y1;y++)YR.shifts(y).filter(q=>/enters/.test(q[1])).forEach(q=>add(q[0],'sun',q[1],'p:'+q[1].split(' ')[0]));
  if(wide<1){let m=Pr.moonAt(p.a);for(let i=0;i<4&&m.q[0]<p.b;i++){['New Moon','First quarter','Full Moon','Last quarter'].forEach((n,k)=>add(m.q[k],'moon'+k,n,'mo'));m=Pr.moonAt(m.q[4]+DAY)}}
  if(own&&wide<2)for(let y=y0;y<=y1;y++)YR.hits(y).filter(h=>!h.e&&(wide<1||Jo.strong(h))).forEach(h=>add(h.t,'hit',Jo.name(h),'y:'+h.id));
  if(own&&wide===2)Pr.ctx().turn(p.a,p.b).forEach(q=>add(q[0],'hit',q[1],'ry'));
  Pr.gates().forEach(g=>add(g.t,'own',g.title,'ga:'+g.id));Pr.ctx().LIFE.filter(e=>e.planned&&String(e.start).length>(wide?0:7)).forEach(e=>add(e.ta+DAY/2,'own',Hd.name(e),'le:'+e.id));
  return o.sort((a,b)=>a.t-b.t)}
const MO={moon0:'<i class="m0" title="New Moon"></i>',moon1:'<i class="m1"></i>',moon2:'<i class="m2" title="Full Moon"></i>',moon3:'<i class="m3"></i>'};
function cell(a,b,t,E,A,o={}){const L=E.filter(e=>e.t>=a&&e.t<b),n=Date.now(),mk=L.filter(e=>MO[e.k]).map(e=>MO[e.k]).join(''),dots=[L.some(e=>e.k==='hit')&&'hit',L.some(e=>e.k==='sun')&&'sun',L.some(e=>e.k==='own')&&'own',A.some(x=>noon(x.from)>=a&&noon(x.from)<b)&&'aim',o.wrote&&'wrote'].filter(Boolean),say=[...L.map(e=>e.x),...A.filter(x=>noon(x.from)>=a&&noon(x.from)<b).map(x=>'Planted: '+x.title)].join(', ');
  return`<button data-pl="${o.go}" class="${n>=a&&n<b?'now ':''}${o.off?'off':''}"${o.on?' aria-pressed="true"':''} aria-label="${esc(o.say+(say?'. '+say:''))}"><b>${t}</b><span class="mm">${mk}</span><span class="dd">${dots.map(d=>`<i class="${d}"></i>`).join('')}</span></button>`}
let ring=null,flip=null;export const useFlip=f=>flip=f;export const useRing=f=>ring=f;
// Year and Season are drawn on the year circle that Homebase uses. A tap on it opens the month, or the week
function circle(p){const r=cur.r,a=r==='year'?iso(p.a+DAY/2):iso((p.a+p.b)/2-182*DAY),b=r==='year'?iso(p.b+DAY/2):iso((p.a+p.b)/2+183*DAY),A=aims().filter(x=>x.from&&x.state!=='let'&&x.to>=a&&x.from<b).sort((x,y)=>x.from<y.from?-1:1),k=A.filter(x=>x.from<=iso(p.b-DAY/2)&&x.to>=iso(p.a+DAY/2)).length,E=dates({a:day0(noon(a)),b:day0(noon(b))},1).filter(e=>e.k==='own'),n=Math.round((p.b-p.a)/DAY),d=Math.floor((Date.now()-p.a)/DAY)+1;
  return ring({a,b,lit:r==='season'?[iso(p.a+DAY/2),iso(p.b+DAY/2)]:null,seeds:A,marks:E.map(e=>({day:iso(e.t),c:e.k==='hit'?'var(--lil2,#b78cff)':'var(--rose,#f5a9c0)'})),mid:[r==='season'?p.n.split(' ')[0]:p.n,k?pl(k,'seed'):r==='season'?d>0&&d<=n?`day ${d} of ${n}`:`${n} days`:'no seeds yet'],label:esc(`${p.n} on the circle of the year. ${pl(k,'seed')}. Each month name opens that month`),go:k=>'zoom|month|'+(noon(k)+2*DAY)})}
function grid(p,E){const A=aims().filter(a=>a.from),r=cur.r,o=[];if(r==='year'&&ring)return circle(p);
  if(r==='week'||r==='month'||r==='moon'){const s=new Date(p.a);let a=mid(s.getFullYear(),s.getMonth(),s.getDate()-(s.getDay()+6)%7);while(a<p.b){for(let i=0;i<7;i++){const b=next(a),k=iso(a+DAY/2);o.push(cell(a,b,new Date(a+DAY/2).getDate(),E,A,{go:'day|'+k,off:a<p.a||a>=p.b,on:cur.day===k,say:full(a+DAY/2),wrote:has('day-'+k,'note')}));a=b}}
    return`<div class="cal d7" role="group" aria-label="Days">${['M','T','W','T','F','S','S'].map(d=>`<small aria-hidden="true">${d}</small>`).join('')}${o.join('')}</div>`}
  if(r==='season'){for(let a=span('week',p.a+DAY/2).a;a<p.b;){const q=span('week',a+DAY/2);o.push(cell(q.a,q.b,dm(q.a),E,A,{go:'zoom|week|'+q.a,say:q.n}));a=q.b}return`${ring?circle(p):''}<div class="cal c4 wks" role="group" aria-label="Weeks">${o.join('')}</div>`}
  if(r==='year'){const y=new Date(p.a).getFullYear();for(let m=0;m<12;m++)o.push(cell(mid(y,m,1),mid(y,m+1,1),D(mid(y,m,2),{month:'short'}),E,A,{go:'zoom|month|'+mid(y,m,2),say:D(mid(y,m,2),{month:'long',year:'numeric'})}));return`<div class="cal c4" role="group" aria-label="Months">${o.join('')}</div>`}
  for(let k=0;k<9;k++){const a=mid(p.s+k,0,1),b=mid(p.s+k+1,0,1);o.push(cell(a,b,`${p.s+k}`,E,A,{go:'zoom|year|'+(a+20*DAY),say:`${p.s+k}, year ${k+1} of nine`}).replace('<span class="mm"></span>',`<span class="mm">${k+1}</span>`))}return`<div class="cal c3" role="group" aria-label="The nine years">${o.join('')}</div>`}

/* ---------- plan ahead ---------- */
export const row=a=>{const f=phase(a),s=open_(a)?(f===4?'Ready to look back':f<0?(a.from?'Waiting':main(a)?'No time set':'In the seed box'):PH[f]):STATE[a.state];return`<button class="yr sd" data-k="am:${esc(a.id)}" style="--c:${AREA[a.area]?.[1]||'#7d8a8c'}"><b>${esc(a.title)}</b><small>${KIND[a.type]||'Seed'}. ${AREA[a.area]?AREA[a.area][0]+'. ':''}${a.from?esc(label(a))+'. ':''}${s}.</small></button>`};
const lessons=()=>{const o=[];for(const [id,d] of Pr.all()){const x=String(d.learnt??'').trim();if(!x||d.gone)continue;
    if(d.kind==='aim')o.push({id,x,from:d.title,go:'am:'+id,area:d.area?[d.area]:[],th:d.thread||'',t:d.to||''});else if(id.startsWith('learn-')){const e=Pr.ctx().LIFE.find(q=>q.id===id.slice(6));if(e)o.push({id,x,from:e.title,go:'ls:'+e.id,area:e.areas||[],life:e.id,t:String(e.start),fold:Hd.folded(e)})}else if(d.kind==='person')o.push({id,x,from:d.name,go:'pe:'+id,area:['love'],t:String(d.spans?.[0]?.from||'')});else if(id.startsWith('look-'))o.push({id,x,from:'Looking back',go:'lb:'+id,area:[],t:id.slice(-4)});else if(id.startsWith('turn-'))o.push({id,x,from:'The turning year',go:'tu:gather',area:[],t:id.slice(5)})}return o.sort((a,b)=>a.t<b.t?1:-1)};
// the lesson of a hard time is folded with it
const lesson=l=>l.fold?Hd.row(Hd.find(l.life),undefined,'ln'):`<button class="ln" data-k="${esc(l.go)}"><span>${esc(l.x)}</span><small>From ${esc(l.from)}</small></button>`;
const opts=(L,v,none)=>`${none?`<option value="">${none}</option>`:''}${L.map(([k,n])=>`<option value="${esc(k)}"${k===v?' selected':''}>${esc(n)}</option>`).join('')}`;
function sow(p){const d=draft||{},big=aims().filter(a=>open_(a)&&a.from&&noon(a.to)-noon(a.from)>p.b-p.a),L=lessons().filter(l=>!l.fold),T=threads();
  return`<section class="sow"><h3 id="sowh">${d.prev?'Plant again':`Plant a seed ${cur.day&&cur.r!=='season'?'on':'in'} ${esc(cur.day&&cur.r!=='season'?D(noon(cur.day)):p.n[0]==='M'&&cur.r==='moon'?'the '+p.n.toLowerCase().replace(/ [a-z]/g,x=>x.toUpperCase()).replace('Moon Of','moon of').replace('moon Of','moon of'):p.n)}`}</h3>${d.prev&&d.taught?`<div class="keep"><p><small>Last time you learned</small>${esc(d.taught)}</p></div>`:L.length?`<div class="keep"><p><small>${esc(L[0].from)} taught you</small>${esc(L[0].x)}</p></div>`:''}
  <form id="plf"><label class="aq"><b>What do you want to grow?</b><input id="plt" placeholder="Write here" maxlength="120" value="${esc(d.title||'')}"></label>
  <details${d.first||d.sign?' open':''}><summary>Say a little more</summary><div class="two2"><label>What is it<select id="plk">${opts(Object.entries(KIND),d.type||'intention')}</select></label><label>When<select id="plw"><option value="in">${esc(cur.day&&cur.r!=='season'?D(noon(cur.day),{weekday:'long',day:'numeric',month:'long'}):p.n)}</option><option value="box">Later, no time yet</option></select></label></div>
  <label>The first small step<input id="pl1" maxlength="200" value="${esc(d.first||'')}"></label><label>How will you know it has grown?<input id="pl2" maxlength="200" value="${esc(d.sign||'')}"></label><label>Part of life<select id="pla">${opts(Object.entries(AREA).map(([k,q])=>[k,q[0]]),d.area,'Not said')}</select></label>${T.length?`<label>Thread<select id="plth">${opts(T.map(t=>[t.id,t.name]),d.thread,'None')}</select></label>`:''}${big.length?`<label>Part of something larger<select id="plu">${opts(big.map(a=>[a.id,a.title]),d.up,'No')}</select></label>`:''}</details>
  <button class="big" type="submit">Plant it</button> <button type="button" data-pl="fit">Find a fitting day</button><p id="pls" class="prs note" role="status">${Pr.note()}</p></form></section>`}
export function view(){const own=C.ctx().own;if(!own&&cur.r==='nine')cur.r='year';const r=cur.r,p=span(r,cur.t),w=r==='nine'?2:r==='season'||r==='year'?1:0,E=dates(p,w),A=aims(),a0=iso(p.a+DAY/2),b0=iso(p.b-DAY/2),is=Date.now()>=p.a&&Date.now()<p.b;
  const here=A.filter(a=>a.from&&a.rhythm===r&&a.from<=b0&&a.to>=a0),inside=A.filter(a=>a.from&&a.rhythm!==r&&a.from>=a0&&a.to<=b0),above=A.filter(a=>open_(a)&&a.from&&!inside.includes(a)&&!here.includes(a)&&a.from<=b0&&a.to>=a0),box=A.filter(a=>!a.from&&open_(a)&&!main(a)),loose=A.filter(a=>!a.from&&open_(a)&&main(a)).length,W=due(),on=cur.day&&cur.day>=a0&&cur.day<=b0&&!w,X=on?E.filter(e=>iso(e.t)===cur.day):E;
  return`<h2 class="pnt">Plan ahead</h2><p class="ld pnt">Plant, tend, share, gather. Then plant again with what you learned.</p>
  ${W.length?`<section class="duo"><h3>Ready to look back on</h3>${W.slice(0,4).map(row).join('')}</section>`:''}
  <div class="rh" role="group" aria-label="Size of time">${Object.entries(R).filter(([k])=>own||k!=='nine').map(([k,n])=>`<button data-pl="r|${k}" aria-pressed="${k===r}">${k==='nine'?'Nine':n}</button>`).join('')}</div>
  <div class="yh pnh"><button data-pl="go|-1" aria-label="Before">‹</button><h2>${p.n}</h2><button data-pl="go|1" aria-label="After">›</button></div><p class="note ctr">${words(p)}.${is?'':' <button class="lk" data-pl="today">Back to now</button>'}</p>
  ${grid(p,E)}<p class="leg">${[['hit','Your chart',E.some(e=>e.k==='hit')],['sun','The shared sky',r!=='year'&&E.some(e=>e.k==='sun')],['own','Your dates',E.some(e=>e.k==='own')],['aim','Seeds',here.length||inside.length],['wrote','You wrote',!w&&Pr.all().some(([i,d])=>i.startsWith('day-')&&i.slice(4)>=a0&&i.slice(4)<=b0&&String(d.note||'').trim())]].filter(q=>q[2]).map(q=>`<span><i class="${q[0]}"></i>${q[1]}</span>`).join('')}</p>
  ${on?`<div class="wnav"><h3>${D(noon(cur.day),{weekday:'long',day:'numeric',month:'long'})}</h3><button class="lk" data-pl="open|${cur.day}">Open the day</button></div>${Sg.row(cur.day)}`:''}
  ${X.length?`<details class="mre"${on||cur.all?' open':''}><summary>${pl(X.length,'date')} ${on?'on this day':'to know about'}</summary><ul class="lst pd">${X.slice(0,r==='year'&&!cur.all?14:99).map(e=>`<li><button data-k="${esc(e.go)}"><time>${w===2?D(e.t,{month:'short',year:'numeric'}):dm(e.t)}</time><span>${esc(e.x)}${e.k==='own'?'':Sm.line(e.x)}</span></button></li>`).join('')}</ul>${r==='year'&&X.length>14&&!cur.all?`<button class="lk" data-pl="all">Show all ${X.length}</button>`:''}</details>`:''}
  ${here.length?`<h3>Planted here</h3>${here.map(row).join('')}`:''}${inside.length?`<h3>Smaller seeds inside</h3>${inside.map(row).join('')}`:''}${above.length?`<h3>Growing around it</h3>${above.map(row).join('')}`:''}
  ${sow(p)}${loose?`<p class="note">${loose===1?'One goal or intention has':loose+' goals and intentions have'} no time yet. <button class="lk" data-k="vis:intent">See all goals and intentions</button></p>`:''}${box.length?`<h3>Seed box</h3><p class="note">Ideas with no time yet. Open one to give it a season.</p>${box.map(row).join('')}`:''}
  <div class="wnav"><button data-k="th">Threads</button><button data-k="df">Did it fit?</button><button class="big" data-k="ls">Lessons</button></div><p class="note">The sky marks when to sit down. It never decides for you.</p>`}

/* ---------- one seed ---------- */
const F=(id,k,l,h,rows)=>Pr.field(id,[k,l,h],rows);
function seed(id){const a=aims().find(q=>q.id===id);if(!a)return'<h2>Not found</h2><button data-k="pn">Plan ahead</button>';const f=phase(a),up=aims().find(q=>q.id===a.up),pv=aims().find(q=>q.id===a.prev),kids=aims().filter(q=>q.up===id),log=a.log||[],T=threads(),p=span(cur.r,cur.t);
  return`<p class="note">${KIND[a.type]||'Seed'}${a.area?', '+AREA[a.area][0].toLowerCase():''}${a.value?`, for ${esc(String(a.value).toLowerCase())}`:''}</p><h2>${esc(a.title)}</h2><p class="ld">${a.from?a.from===a.to?`${D(noon(a.from),{weekday:'long',day:'numeric',month:'long',year:'numeric'})}.`:`${esc(label(a))}. ${dm(noon(a.from))} to ${full(noon(a.to))}.`:main(a)?'No time set yet.':'In the seed box, with no time yet.'}</p>${(L=>L.length?`<p class="note">You named it ${L.slice(0,4).map(q=>`${q.p} on ${full(noon(q.k))}`).join(', ')}.</p>`:'')(Sg.named(a))}
  ${a.from?`<ol class="four">${PH.map((n,i)=>`<li class="${open_(a)&&i===Math.min(3,f)?'on':''}${i<f||!open_(a)?' past':''}">${n}</li>`).join('')}</ol>`:`<button class="big" data-pl="place|${id}">Plant it in ${esc(p.n)}</button>`}
  ${open_(a)&&f<4?`<div class="acts">${Ft.door(id)}${a.was?`<button data-pl="back|${id}">Put it back ${a.was.from?`to ${esc(label(a.was))}`:main(a)?'to no set time':'in the seed box'}</button>`:''}</div>`:''}
  ${Af.why(a)}${Af.on(a)}
  ${pv?`<div class="keep"><p><small>Grown from ${esc(pv.title)}</small>${esc(val(pv.id,'learnt'))||'No lesson written yet.'}</p></div>`:''}${up?`<p>Part of <button class="lk" data-k="am:${esc(up.id)}">${esc(up.title)}</button></p>`:''}${kids.length?`<h3>Smaller seeds</h3>${kids.map(row).join('')}`:''}
  ${Gl.page(a)}
  <form class="pf">${T.length?`<label>Thread<select data-pf="${id}|thread">${opts(T.map(t=>[t.id,t.name]),a.thread,'None')}</select></label>`:''}</form>
  <h3>Tend</h3><form id="plog" data-id="${esc(id)}"><label>What happened?<textarea id="plx" rows="2" maxlength="600"></textarea></label><button type="submit" class="big">Add a note</button></form>${log.length?`<ul class="lst pd">${[...log].reverse().map(l=>`<li><div><time>${dm(noon(l.d))}</time><span>${esc(l.x)}</span></div></li>`).join('')}</ul>`:''}
  <h3>Share</h3><form class="pf">${F(id,'cameback','Who did you show it to, and what came back?','',2)}</form>
  <h3>Gather</h3><form class="pf">${F(id,'went','What grew, and what did not?','',3)}${F(id,'helped','What helped, and what got in the way?','',2)}${F(id,'learnt','What did you learn?','One line you would tell yourself next time.',2)}</form>
  <div class="spoke" role="group" aria-label="Where it stands">${Object.entries(STATE).map(([k,n])=>`<button data-pl="state|${id}|${k}" aria-pressed="${(a.state||'open')===k}">${n}</button>`).join('')}</div>${Pr.status()}
  <div class="acts"><button data-pl="again|${id}">Plant again from here</button><button data-pl="del|${id}">Delete this seed</button></div>`}

/* ---------- lessons ---------- */
const isRel=e=>(e.areas||[]).includes('love')&&!(e.areas||[]).includes('home');
function learn(id){const L=Pr.ctx().LIFE.filter(e=>!e.planned&&e.ta<=Date.now());if(id)return Hd.foldedId(id)?Hd.gate(id):one(L.find(e=>e.id===id));const all=lessons(),S=all.filter(l=>!only||l.area.includes(only)),wrote=e=>has('learn-'+e.id,'learnt'),li=e=>Hd.folded(e)?Hd.row(e,undefined,'yr sd'):`<button class="yr sd" data-k="ls:${esc(e.id)}" style="--c:${AREA[e.areas?.[0]]?.[1]||'#7d8a8c'}"><b>${esc(e.title)}</b><small>${e.about?'About ':''}${Rd.said(e.start)}${e.kind==='chapter'?' to '+(e.end?Rd.said(e.end):'now'):''}${wrote(e)?'. Lesson kept':''}</small></button>`,love=L.filter(e=>isRel(e)).reverse(),ch=L.filter(e=>e.kind==='chapter'&&!love.includes(e)).reverse(),rest=L.filter(e=>!love.includes(e)&&!ch.includes(e)).reverse();
  return`<h2>Lessons</h2><p class="ld">What your own life has taught you, in your words.</p>${all.length?`<div class="spoke" role="group" aria-label="Part of life"><button data-pl="only|" aria-pressed="${!only}">All</button>${Object.entries(AREA).filter(([k])=>all.some(l=>l.area.includes(k))).map(([k,q])=>`<button data-pl="only|${k}" aria-pressed="${only===k}"><i style="background:${q[1]}"></i>${q[0]}</button>`).join('')}</div>${S.map(lesson).join('')||'<p>None here yet.</p>'}`:'<p>Choose a chapter or a relationship below. One line is enough.</p>'}
  <h3>Look back on a relationship</h3>${love.map(li).join('')||'<p class="note">None in your story yet.</p>'}<h3>Look back on a chapter</h3>${ch.map(li).join('')||'<p class="note">None in your story yet.</p>'}${rest.length?`<details><summary>Look back on a single moment</summary>${rest.map(li).join('')}</details>`:''}<div class="wnav"><button data-k="lk">A year or longer</button><button class="big" data-k="pn">Plan ahead</button></div>`}
function one(e){if(!e)return'<h2>Not found</h2>';const id='learn-'+e.id,rel=isRel(e),same=lessons().filter(l=>l.id!==id&&l.area.some(a=>(e.areas||[]).includes(a))).slice(0,4);
  return`<h2>${esc(e.title)}</h2><p class="ld">${e.about?'About ':''}${Rd.said(e.start)}${e.kind==='chapter'?' to '+(e.end?Rd.said(e.end):'now'):''}</p><p class="note">${rel?'Write only your own side. Leave anything blank, or stop whenever you like.':'Leave anything blank. One line is plenty.'}</p>
  <form class="pf">${F(id,'gave',rel?'What did this relationship give you?':'What did this time give you?','',3)}${F(id,'asked',rel?'Who were you in it?':'What did it ask of you?','',3)}${F(id,'again','What have you met before, or since, that feels the same?','',3)}${F(id,'learnt','What did you learn?','The one line you want to keep.',2)}${F(id,'carry','What do you carry on from it, and what can you put down?','',3)}</form>${Pr.status()}
  <div class="wnav">${More.put('event',e)}<button class="big" data-pl="from|${esc(e.id)}">Plant a seed from this</button></div>${same.length?`<h3>Other lessons near this one</h3>${same.map(lesson).join('')}`:''}<div class="wnav"><button data-k="ls">All lessons</button><button data-k="le:${esc(e.id)}">The entry</button></div>`}

/* ---------- threads: the few things that keep coming back ---------- */
const things=()=>[...Pr.ctx().LIFE.map(e=>({id:e.id,n:e.title,s:String(e.start),k:'le:'+e.id,about:e.about,pl:e.planned,fold:Hd.folded(e)})),...C.inner().filter(n=>!Hd.under(n)).map(n=>({id:n.id,n:n.text,s:String(n.start||''),k:'in:'+n.id,about:n.about,inner:1}))].sort((a,b)=>a.s<b.s?-1:1);
function weave(id){const T=threads().sort((a,b)=>(a.at||0)-(b.at||0)),X=things(),own=t=>X.filter(e=>(t.ids||[]).includes(e.id));if(id){const t=T.find(q=>q.id===id);if(!t)return'<h2>Not found</h2>';const L=own(t),A=aims().filter(a=>a.thread===id),S=lessons().filter(l=>l.th===id||(t.ids||[]).includes(l.life));
    return`<h2>${esc(t.name)}</h2>${L.length?`<p class="ld">${pl(L.length,'moment')}, from ${L[0].s.slice(0,4)||'no date'} to ${L.at(-1).s.slice(0,4)}.</p>`:''}<ul class="lst thl">${L.map(e=>e.fold?Hd.row(Hd.find(e.id),(e.about?'c. ':'')+e.s.slice(0,4)):`<li><button data-k="${esc(e.k)}"><time>${e.about?'c. ':''}${e.s.slice(0,4)}</time><span${e.inner?' class="inn"':''}>${esc(e.n)}${e.pl?' <small>ahead</small>':''}</span></button></li>`).join('')||'<li>No moments yet. Open anything in My story to add it here.</li>'}</ul>
    <button class="big" data-pl="light|${id}">See it on the spiral</button>
    <h3>Its symbol</h3><form class="pf"><label>A symbol, in a word or two<input data-pf="${id}|sym" maxlength="60" value="${esc(val(id,'sym'))}"></label>${F(id,'mean','What does it mean to you?','Your own meaning, not a dictionary’s.',3)}${F(id,'asks','What is this thread asking of you now?','',3)}<label>Name of the thread<input data-pf="${id}|name" maxlength="80" value="${esc(val(id,'name'))}"></label></form>${Pr.status()}
    ${A.length?`<h3>Planted for it</h3>${A.map(row).join('')}`:''}<button data-pl="seedth|${id}">Plant a seed for this thread</button>${S.length?`<h3>What it has taught you</h3>${S.map(lesson).join('')}`:''}<div class="acts"><button data-pl="del|${id}">Let this thread go</button></div>`}
  return`<h2>Threads</h2><p class="ld">The few things that keep coming back through your whole life.</p>${T.map(t=>{const L=own(t);return`<button class="yr sd" data-k="th:${esc(t.id)}" style="--c:#d9b8ff"><b>${esc(t.name)}</b><small>${L.length?`${L[0].s.slice(0,4)} to ${L.at(-1).s.slice(0,4)}, ${pl(L.length,'moment')}`:'No moments yet'}${t.sym?'. '+esc(t.sym):''}</small></button>`}).join('')}
  <form id="thf"><label>Name a thread of your own<input id="tht" maxlength="80"></label><button class="big" type="submit">Add it</button><p class="prs note" role="status">${Pr.note()}</p></form><p class="note">Which moments belong together is a reading, not a fact. Rename a thread, change what is on it, or let it go.</p><div class="wnav"><button data-k="ls">Lessons</button><button class="big" data-k="pn">Plan ahead</button></div>`}
// on every entry of the story: its lesson, and the threads it sits on
export function box(id,life){if(!C?.ctx().own)return'';const T=threads();return`${life?`<button class="big" data-k="ls:${esc(id)}">${has('learn-'+id,'learnt')?'Read what it taught you':'What did it teach you?'}</button>`:''}${T.length?`<details class="thd"><summary>${(L=>L.length?`On ${L.length===1?'the thread':'the threads'}: ${esc(L.map(t=>t.name).join(', '))}`:'Add it to a thread')(T.filter(t=>(t.ids||[]).includes(id)))}</summary><div class="spoke" role="group" aria-label="Threads">${T.map(t=>`<button data-pl="tie|${esc(t.id)}|${esc(id)}" aria-pressed="${(t.ids||[]).includes(id)}">${esc(t.name)}</button>`).join('')}</div></details>`:''}`}
let shown='',set_=new Set;const pickT=id=>{shown=id;set_=new Set(threads().find(t=>t.id===id)?.ids||[])};export const lit=id=>set_.has(id);
export const chips=()=>{const T=threads();if(shown&&!T.some(t=>t.id===shown))pickT('');return T.length?`<details class="thd thc"><summary>${lab()}</summary><div class="spoke" role="group" aria-label="Light up a thread">${T.map(t=>`<button data-pl="light|${esc(t.id)}" aria-pressed="${t.id===shown}">${esc(t.name)}</button>`).join('')}</div></details>`:''},lab=()=>shown?`Lit: ${esc(threads().find(t=>t.id===shown)?.name||'')}`:'Light up a thread';
// for Today: what is growing, and what is ready to be looked back on
export function today(){const N=now().slice(0,3),W=due().slice(0,2);if(!N.length&&!W.length)return'';const f=a=>`<li><button class="go" data-dr="am:${esc(a.id)}">${esc(a.title)}</button></li>`;return`<div class="grow">${N.length?`<p>You are growing</p><ul>${N.map(f).join('')}</ul>`:''}${W.length?`<p>Ready to look back on</p><ul>${W.map(f).join('')}</ul>`:''}</div>`}

/* ---------- wiring ---------- */
const save=(id,o)=>{const [k,...r]=Object.entries(o).reverse();Pr.also(id,Object.fromEntries(r));Pr.set(id,k[0],k[1])},go=k=>Rd.show(k);
const far=n=>{const d=new Date;return{years:n,...(n&&{from:iso(d),to:iso(+new Date(d.getFullYear()+n,d.getMonth(),d.getDate()))})}},put=(a,p,r)=>({rhythm:r,from:iso(p.a+DAY/2),to:iso(p.b-DAY/2)});
// a day chosen on Find a fitting day: a seed moves there and remembers where it was, or a new one is started there
const useDay=(id,k,area,fresh,title,why)=>{const a=aims().find(q=>q.id===id);if(a){save(id,{...why,fita:'',...(!a.area&&area&&{area}),was:a.was||{rhythm:a.rhythm||'',from:a.from||'',to:a.to||''},rhythm:'day',from:k,to:k});go('am:'+id)}else{draft={...(fresh?{}:draft),area,fits:why,...(title&&{title:title[0].toUpperCase()+title.slice(1)})};cur={r:'week',t:noon(k),day:k};go('pn');$('sowh')?.scrollIntoView();$('plt')?.focus({preventScroll:true})}};
// seeds planted from The turning year: from one new moon to the end of the thirteen
// planted from the wheel of a life, at the day, the month or the year that was chosen
export const plantAt=(o,g,t)=>{const id=uid('aim-');save(id,{kind:'aim',state:'open',made:iso(Date.now()),...(g==='d'?{rhythm:'day',from:iso(t),to:iso(t)}:put({},span(g==='m'?'month':'year',t),g==='m'?'month':'year')),...Object.fromEntries(Object.entries(o).filter(q=>q[1]))});return id};
export const plant=o=>{const id=uid('aim-');save(id,{kind:'aim',type:'intention',state:'open',made:iso(Date.now()),...Object.fromEntries(Object.entries(o).filter(q=>q[1]))});return id};
export function init(c){C=c;Object.assign(c.V,{pn:k=>!draft&&Rd.RH.empty?.('pn')||view(k),am:seed,ls:learn,th:weave});Ft.init(c,{aims,use:useDay,title:()=>draft?.title||'',area:()=>draft?.area||''});
  // the compass plants its intentions here, so that they are ordinary seeds
  Cm.init(c,{aims,row,start:d=>{draft=d;go('pn');$('sowh')?.scrollIntoView()},plant:(o,r)=>save(uid('aim-'),{kind:'aim',state:'open',made:iso(Date.now()),...(/^y\d$/.test(r)?far(+r[1]):put({},span(r,Date.now()),r)),...Object.fromEntries(Object.entries(o).filter(q=>q[1]))})});const lib=$('lib');
  lib.addEventListener('keydown',e=>{const t=e.target.closest?.('text[data-pl],g[data-pl]');if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();t.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
  lib.addEventListener('click',async e=>{const b=e.target.closest('[data-pl]');if(!b)return;const [a,x,y]=b.dataset.pl.split('|'),re=()=>{const s=$('ltext').scrollTop;Rd.show('pn',1);$('ltext').scrollTop=s;lib.querySelector(`[data-pl="${CSS.escape(b.dataset.pl)}"]`)?.focus({preventScroll:true})};
    if(a==='r'){cur.r=x;cur.day='';re()}
    if(a==='sky'||a==='your'){flip?.(a==='your');re()}
    if(a==='mine')return;if(a==='ring'){const H=hit(e,b);if(H.length)return go('ev:'+H[0]);const i=under(e,b);if(i<0)return;const t=noon(b.dataset.a)+i*DAY,q=span(cur.r,cur.t);if(cur.r==='year'){cur.r='month';cur.t=t}else if(t>=q.a&&t<q.b){cur.r='week';cur.t=t}else cur.t=t;cur.day='';re();$('lib').querySelector('.rh [aria-pressed=true]')?.focus({preventScroll:true})}
    if(a==='go'){cur.t=step(cur.r,+x);cur.day='';re()}
    if(a==='today'){cur.t=Date.now();cur.day='';re()}
    if(a==='all'){cur.all=1;re()}
    if(a==='zoom'){cur.r=x;cur.t=+y;cur.day='';re()}
    if(a==='day'){cur.day=cur.day===x?'':x;if(cur.day){const q=span(cur.r,cur.t);if(noon(x)<q.a||noon(x)>=q.b)cur.t=noon(x)}re()}
    if(a==='open')c.day(x);
    if(a==='only'){only=x;Rd.show('ls',1)}
    if(a==='state'){save(x,{state:y});Rd.show('am:'+x,1)}
    if(a==='place'){save(x,put({},span(cur.r,cur.t),cur.r));Rd.show('am:'+x,1)}
    if(a==='fit'){draft={...draft,title:$('plt').value.trim(),area:$('pla').value};go('fd:new')}
    if(a==='back'){const w=aims().find(q=>q.id===x)?.was;if(w)save(x,{...w,was:null});Rd.show('am:'+x,1)}
    if(a==='again'){const q=aims().find(s=>s.id===x),r=q.rhythm||cur.r;cur={r,t:q.to?Math.max(Date.now(),noon(q.to)+DAY):Date.now(),day:''};draft={prev:x,title:q.title,type:q.type,area:q.area,thread:q.thread,up:q.up,taught:val(x,'learnt'),sign:val(x,'sign')};if(r==='day')cur.r='week';go('pn');$('sowh')?.scrollIntoView()}
    if(a==='from'){const q=Pr.ctx().LIFE.find(s=>s.id===x);draft={prev:'learn-'+x,area:q?.areas?.[0],taught:val('learn-'+x,'learnt')||val('learn-'+x,'carry')};go('pn');$('sowh')?.scrollIntoView()}
    if(a==='seedth'){draft={thread:x};go('pn');$('sowh')?.scrollIntoView()}
    if(a==='tie'){const t=threads().find(q=>q.id===x),s=new Set(t.ids||[]);s.has(y)?s.delete(y):s.add(y);Pr.set(x,'ids',[...s]);if(shown===x)pickT(x);b.setAttribute('aria-pressed',s.has(y))}
    if(a==='light'){pickT(shown===x&&Rd.get().trail.at(-1)==='li'?'':x);if(Rd.get().trail.at(-1)==='li'){lib.querySelectorAll('.thc button').forEach(q=>q.setAttribute('aria-pressed',q.dataset.pl==='light|'+shown));const h=lib.querySelector('.thc summary');if(h)h.innerHTML=lab();paint()}else go('li')}
    if(a==='del'){if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Tap again to delete it for good';return}try{await Mi.out(x)}catch{b.dataset.sure='';b.textContent='That did not work. Try again in a moment.';return}go(x.startsWith('thread-')?'th':'pn')}});
  lib.addEventListener('submit',e=>{const f=e.target;if(!['plf','plog','thf'].includes(f.id))return;e.preventDefault();
    if(f.id==='plf'){const t=$('plt').value.trim();if(!t){$('pls').textContent='Give it a few words first.';$('plt').focus();return}const id=uid('aim-'),v=i=>$(i)?.value.trim()||'',box=$('plw').value==='box',w=cur.day&&!['season','year','nine'].includes(cur.r)?{rhythm:'day',from:cur.day,to:cur.day}:put({},span(cur.r,cur.t),cur.r);
      save(id,{kind:'aim',title:t,type:v('plk'),state:'open',made:iso(Date.now()),...(box?{}:w),...(v('pl1')&&{first:v('pl1')}),...(v('pl2')&&{sign:v('pl2')}),...(v('pla')&&{area:v('pla')}),...(v('plth')&&{thread:v('plth')}),...(v('plu')&&{up:v('plu')}),...(draft?.prev&&{prev:draft.prev}),...(draft?.value&&{value:draft.value}),...(!box&&draft?.fits&&w.rhythm==='day'&&w.from===draft.fits.fitk&&draft.fits)});draft=null;go('am:'+id)}
    if(f.id==='plog'){const x=$('plx').value.trim(),id=f.dataset.id;if(!x)return;Pr.set(id,'log',[...(aims().find(a=>a.id===id).log||[]),{d:iso(Date.now()),x}]);Rd.show('am:'+id,1)}
    if(f.id==='thf'){const x=$('tht').value.trim();if(!x)return;const id=uid('thread-');save(id,{kind:'thread',name:x,ids:[],at:Date.now()});go('th:'+id)}});
  // choosing from a list is saved like writing is
  lib.addEventListener('change',e=>{if(e.target.matches('select[data-pf]'))Pr.flush()})}
export const paint=()=>document.querySelectorAll('.tl li[data-i]').forEach(l=>{l.classList.toggle('thr',lit(l.dataset.i));l.classList.toggle('dimmed',!!shown&&!lit(l.dataset.i))});
