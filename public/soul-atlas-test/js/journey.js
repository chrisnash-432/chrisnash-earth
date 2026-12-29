// The life under the sky: every year, what was lived beside what the slow planets were doing to the birth chart.
// Things marked as a hard time stay folded until asked for. The sky is never given as a reason for them, or for an ending. What is hard is decided in hard.js.
import * as More from './more.js';
import * as Rd from './readings.js';
import * as Pr from './practice.js';
import * as Mp from './map.js';
import * as Wa from './walk.js';
import * as St from './story.js';
import * as Pe from './people.js';
import * as Pn from './plan.js';
import * as Pi from './ping.js';
import * as Hd from './hard.js';
const {YR,SKYN}=Rd.DX,{esc}=Rd,DAY=864e5,$=i=>document.getElementById(i),yr=t=>new Date(t).getFullYear();let C=null;
const VT=Rd.Voice.VERBS,D=(t,o)=>new Date(t).toLocaleDateString('en-GB',o||{day:'numeric',month:'long',year:'numeric'}),mon=t=>D(t,{month:'long'});
export const name=h=>h.i===h.j?(h.an?`${SKYN[h.i]} ${VT[h.an]} its own birth place`:`${SKYN[h.i]} comes back to its birth place`):`${SKYN[h.i]} ${VT[h.an]} your birth ${SKYN[h.j]}`;
// the contacts the tradition gives most weight: Saturn and beyond, meeting, square to or opposite the five nearest planets or their own birth place
export const strong=h=>!h.e&&h.i>5&&h.an!==120&&(h.j<5||h.i===h.j);
const at=e=>{const s=String(e.start||'');return s.length===10?+new Date(s+'T12:00'):s.length===7?+new Date(s+'-15T12:00'):0};
// a slow planet hovers over its own birth place in the first years, which is not a return
const real=h=>!(h.i===h.j&&h.an===0&&h.t<C.ctx().bday(3));const NEAR=21*DAY,first=()=>C.ctx().bday(0)+40*DAY;
const hitsNear=(t,r)=>[yr(t-r),yr(t+r)].filter((y,i,a)=>a.indexOf(y)===i).flatMap(y=>YR.hits(y)).filter(h=>!h.e&&h.t>=first()&&Math.abs(h.t-t)<=r);
const things=()=>[...Pr.ctx().LIFE.filter(e=>!e.planned&&e.ta<=Date.now()).map(e=>({...e,k:'le:'+e.id,n:e.title})),...St.kept().filter(n=>n.start).map(n=>({...n,k:'in:'+n.id,n:n.text,inner:1}))].sort((a,b)=>String(a.start).localeCompare(String(b.start)));

/* ---------- one thing, and the sky over it ---------- */
const item=h=>`<li><b>${name(h)}</b><small>${D(h.t)}</small><span>${Wa.say(h)}</span></li>`;
function fillOne(e){if(!$('jsky'))return;const t=at(e),ch=e.kind==='chapter',o=[];
  if(t){const L=hitsNear(t,30*DAY).sort((a,b)=>strong(b)-strong(a)||Math.abs(a.t-t)-Math.abs(b.t-t)).slice(0,3).sort((a,b)=>a.t-b.t);
    o.push(L.length?`<p class="note">${ch?'Within a month of the start.':'Within a month of it.'}${e.about?' The date is a guess, so this may not be the right sky.':''}</p><ul class="as">${L.map(item).join('')}</ul>`:`<p>No slow planet made a close contact with your chart within a month of ${ch?'the start':'it'}.</p>`)}
  if(ch||!t){const y=+String(e.start).slice(0,4),E=ch?(e.end?+new Date(e.end.length===4?+e.end+1:+e.end.slice(0,4),e.end.length===4?0:+e.end.slice(5,7),1):Date.now()):+new Date(y+1,0,1),L=Wa.sky({a:t||+new Date(y,0,1),b:Math.min(Date.now(),E)});
    if(L.length)o.push(`<p class="note">${ch?'The strongest while it lasted.':`Only the year is known, so these are the strongest of ${y}.`}</p><ul class="as">${L.map(item).join('')}</ul>`)}
  $('jsky').innerHTML=o.join('')||'<p>Nothing close stands out.</p>'}
export const box=e=>`<h3>In your own words</h3>${write(e)}`+skyBox(e);
function skyBox(e){if(!C?.ctx().own||!e.start||e.planned||+String(e.start).slice(0,4)>yr(Date.now()))return'';
  if(Hd.quietLink(e))return'';
  setTimeout(()=>fillOne(e));return`<h3>The sky then</h3><div id="jsky" aria-live="polite"><p class="note">Looking at the sky.</p></div><button data-k="jo">See your whole story with the sky</button>`}

/* ---------- the whole journey ---------- */
let run=0;
// one story, two ways to see it: as it was told, or beside the slow planets
export const ways=k=>`<div class="rh vw" role="group" aria-label="Two ways to see your story">${[['li','As I tell it'],['jo','With the sky']].map(([q,t])=>`<button data-k="${q}" aria-pressed="${q===k}">${t}</button>`).join('')}</div>`;
const row=e=>{const s=String(e.start),m=s.length>4?D(at(e),{month:'short'}):e.about?'about':'';if(e.inner?Hd.under(e):Hd.folded(e))return e.inner?'':Hd.row(e,m);return`<li${e.inner?' class="inn"':''}><button data-k="${esc(e.k)}" style="--c:${e.inner?St.INNER[e.type]?.[1]||'#c3a8f0':Mp.AREA[e.areas?.[0]]?.[1]||'#7d8a8c'}"><time>${m}</time><span>${e.kind==='chapter'?`<b>${esc(e.n)}</b>`:esc(e.n)}${e.kind==='chapter'?`<small>${e.end?'to '+esc(Rd.said(e.end)):'still going'}</small>`:e.inner?`<small>${St.INNER[e.type]?.[0]||'Note'}</small>`:''}<small class="jn" data-n="${esc(e.k)}"></small></span></button></li>`};
async function fillAll(){const me=++run,T=things(),b=yr(C.ctx().bday(0)),now=Date.now(),S=[];
  for(let y=yr(now);y>=b;y--){if(me!==run||!$('jo-'+y))return;
    const L=Wa.sky({a:+new Date(y,0,1),b:Math.min(now,+new Date(y+1,0,1))}).filter(real).slice(0,2);S.push(...YR.hits(y).filter(h=>strong(h)&&h.t>=first()&&h.t<=now));
    $('jo-'+y).innerHTML=L.map(h=>`<li><b>${name(h)}</b><small>${mon(h.t)}</small></li>`).join('')||'<li><small>A quiet year for the slow planets.</small></li>';await new Promise(r=>setTimeout(r))}
  const M=T.filter(e=>at(e)&&!e.about&&!Hd.quietLink(e));let k=0;
  for(const e of M){const t=at(e),h=S.filter(q=>Math.abs(q.t-t)<=NEAR).sort((p,q)=>Math.abs(p.t-t)-Math.abs(q.t-t))[0];if(!h)continue;k++;const x=document.querySelector(`[data-n="${CSS.escape(e.k)}"]`);if(x)x.textContent='Near '+name(h)}
  // chance: the same count for every fourth day between the first and the last dated thing
  if(M.length<8){$('jcount').textContent='Once eight things have a month, this will show how often they fell near a strong contact.';return}
  const A=at(M[0]),Z=at(M.at(-1));let on=0,all=0;for(let t=A;t<=Z;t+=4*DAY){all++;if(S.some(q=>Math.abs(q.t-t)<=NEAR))on++}const p=on/all,ex=Math.round(p*M.length),sd=Math.sqrt(p*(1-p)*M.length),d=k-p*M.length;
  $('jcount').innerHTML=`<b>${k} of your ${M.length} dated things</b> fell within three weeks of a strong contact. Picked at random, about ${ex} would. ${Math.abs(d)<2*sd?'So the count is about what chance gives. What each one means to you is a different question.':d>0?'That is more than chance usually gives. Things in one year often belong together, so take it lightly.':'That is fewer than chance usually gives.'}`}
export function view(){if(!C.ctx().own)return'<h2>My story, with the sky</h2><p>Add your birth details first.</p><button class="big" data-k="birth">Add birth details</button>';
  const T=things(),b=yr(C.ctx().bday(0)),n=yr(Date.now()),Y={};T.forEach(e=>(Y[String(e.start).slice(0,4)]??=[]).push(e));if(!T.length)return'<h2>My story, with the sky</h2><p>Nothing is in your story yet.</p><button class="big" data-k="st">Tell your story</button>';
  setTimeout(fillAll);const o=[];
  for(let y=n;y>=b;y--){const a=y-b,L=Y[y]||[],big=Pr.ctx().turn(+new Date(y,0,1),Math.min(Date.now(),+new Date(y+1,0,1))).filter(q=>a>0&&/home|half/.test(q[1])).map(q=>q[1]).filter((q,i,l)=>l.indexOf(q)===i);
    o.push(`<section class="joy"><h3>${y}<small>${a?`Turning ${a}, year ${Rd.RH.nine(+new Date(y,6,1)).n} of nine`:'The year you were born'}</small></h3>${big.length?`<p class="jbig">${big.join('. ')}.</p>`:''}<ul class="jsk" id="jo-${y}"><li><small>Reading the sky.</small></li></ul>${L.length?`<ul class="jl">${L.map(row).join('')}</ul>`:''}</section>`)}
  return`${ways('jo')}<h2>My story, with the sky</h2><p class="ld">What you lived, beside what the slow planets were doing to your birth chart. Now is at the top.</p><p id="jcount" class="note" role="status">Counting.</p><p class="note">Under each year are its two strongest contacts. Tap anything to read the sky over it.</p>${o.join('')}<div class="wnav"><button data-k="pt">Patterns</button><button data-k="ag">The last time the sky did this</button><button class="big" data-k="li:add">Add to it</button></div>`}
/* ---------- adding to one thing: a few open questions under it. Kept in the practice store as 'refl-<id>', saved as you write ---------- */
const opened=new Set,rid=e=>'refl-'+e.id,asks=e=>e.planned?[['more','What do you picture?'],['felt','How does it feel to look towards it?'],['now','What would help it along?']]:Hd.isHard(e)?[['more','What do you want to set down about it?','Only as much as feels right.'],['felt','Who or what helped?'],['now','How do you hold it now?']]:e.kind==='chapter'?[['more','What filled this time?','Places, people, ordinary days.'],['felt','What was it like to be you then?'],['now','What do you see in it now?']]:[['more','What else do you remember?','Who was there, what was said, small details.'],['felt','What was it like to be you then?'],['now','What do you see in it now?']];
export const written=e=>asks(e).map(([k,q])=>[q,String(Pr.val(rid(e),k)).trim()]).filter(q=>q[1]);
const write=(e,inList)=>`<form class="pf rfl">${asks(e).map(q=>Pr.field(rid(e),q,3)).join('')}<p class="note prs" role="status">${esc(Pr.note())}</p>${inList?`<div class="acts"><button type="button" data-rfx="${esc(e.id)}">Done</button>${More.put('entry-write',e)}</div>`:''}</form>`;
const inner1=e=>opened.has(e.id)?More.put('entry-note',e)+write(e,1):written(e).map(([q,v])=>`<p><small>${q}</small>${esc(v)}</p>`).join(''),under=e=>`<div class="rfw" data-rf="${esc(e.id)}">${inner1(e)}</div>`,find=id=>Rd.get().LIFE.find(e=>e.id===id);
function toggle(id){const e=find(id),li=document.querySelector(`.tl li[data-i="${CSS.escape(id)}"]`);if(!e||!li)return;const on=!opened.has(id);on?opened.add(id):opened.delete(id);if(!on)Pr.flush();li.querySelector('.rfw').innerHTML=inner1(e);const b=li.querySelector('[data-l]');b.setAttribute('aria-expanded',on);if(!on)b.focus({preventScroll:true})}
// words that arrive from the store fill in, and never write over the box being typed in
export function refresh(){document.querySelectorAll('#ltext .rfl textarea').forEach(t=>{if(t!==document.activeElement){const [i,f]=t.dataset.pf.split('|');t.value=Pr.val(i,f)}});document.querySelectorAll('.tl .rfw').forEach(d=>{const e=!opened.has(d.dataset.rf)&&find(d.dataset.rf);if(e)d.innerHTML=inner1(e)})}
export function init(c){C=c;c.V.jo=()=>view();$('lib').addEventListener('click',e=>{const b=e.target.closest('.tl li>[data-l],[data-rfx]');if(b)toggle(b.dataset.rfx||b.dataset.l)})}

/* ---------- my story beside the spiral: a strip of sky, year by year ---------- */
const HIT={};let strips=0,lit=null,litT=0;
const mo=e=>{const s=String(e.start),t=at(e);return t?(e.about?'about ':'')+D(t,s.length===10?{day:'numeric',month:'short'}:{month:'long'}):e.about?'about then':''};
const entry=(e,o)=>Hd.folded(e)?`<li class="fold" data-a="${Math.max(0,e.a-o.y0)}" data-i="${esc(e.id)}"${e.kind==='chapter'?` style="--c:${o.col(e.id)}"`:''}>${Hd.row(e,mo(e),'fb')}</li>`:`<li data-a="${Math.max(0,e.a-o.y0)}" data-i="${esc(e.id)}"${e.kind==='chapter'?` style="--c:${o.col(e.id)}"`:''}><button data-l="${esc(e.id)}" aria-expanded="${opened.has(e.id)}"><time>${esc(mo(e))}</time><span>${e.kind==='chapter'?`<b>${esc(e.title)}</b>`:esc(e.title)}<i class="mk" hidden> ✦<span class="vh"> close to a sky event</span></i><i class="rfp" aria-hidden="true"></i>${e.kind==='chapter'?`<small>${e.end?'to '+esc(Rd.said(e.end)):'still going'}</small>`:''}${e.planned?'<small>planned</small>':''}</span></button><button class="lk" data-k="le:${esc(e.id)}" aria-label="Open ${esc(e.title)}">Open</button>${Hd.isHard(e)?Hd.again(e.id,'lk'):''}${e.note?`<p class="lx">${esc(e.note)}</p>`:''}${under(e)}</li>`;
export function strip(LIFE,o){if(!LIFE.length)return'<p>Nothing yet.</p><button class="big" data-k="st">Tell your story</button>';const own=C.ctx().own,Y={};LIFE.forEach(e=>(Y[String(e.start).slice(0,4)]??=[]).push(e));
  const K=Object.keys(Y).map(Number),b=own?yr(C.ctx().bday(0)):Math.min(...K),z=Math.max(yr(Date.now()),...K),S=[];
  for(let y=Math.min(b,...K);y<=z;y++){const L=Y[y]||[];if(!L.length&&(!own||y>yr(Date.now())))continue;S.push(`<section class="yb" data-y="${y}"><h3 data-a="${Math.max(0,y-o.y0)}">${y}${own&&y>=b?`<small>${y===b?'born':'turning '+(y-b)}</small>`:''}</h3>${own?Pe.line(y):''}${own?`<div class="skc" id="sk-${y}" role="group" aria-label="The sky in ${y}"></div>`:''}<ul class="lst">${L.map(e=>entry(e,o)).join('')}</ul></section>`)}
  setTimeout(Pn.paint);if(own)setTimeout(Pe.mount);const wv=own?Pe.col():'';if(own)setTimeout(()=>fillStrip(LIFE));
  return`<p><span class="bsd">Scroll, and the sky moves through the same years. Or move the spiral, and the story follows. </span>Tap any moment or chapter to add to it.</p>${own?'<p class="note">The strip of sky in each year is the slow planets meeting your birth chart. A <i class="mk">✦</i> on both sides means the two fell within three weeks of each other.</p>':''}<div class="tl${own?' tw':''}${wv?' wv':''}">${wv}${S.join('')}</div>`}
async function fillStrip(LIFE){const me=++strips,secs=[...document.querySelectorAll('.tw .yb')].map(s=>+s.dataset.y);lit=null;
  for(const y of secs){if(me!==strips||!$('sk-'+y))return;const a=+new Date(y,0,1),b=+new Date(y+1,0,1),F=first();
    // what falls close to something lived comes first, then the two strongest of the year
    const all=[y-1,y,y+1].flatMap(q=>YR.hits(q)).filter(h=>strong(h)&&h.t>=F&&h.t>=a-NEAR&&h.t<b+NEAR),M=new Map;
    for(const e of LIFE){const t=at(e);if(!t||yr(t)!==y||e.about||Hd.quiet(e)||e.planned)continue;const h=all.filter(q=>Math.abs(q.t-t)<=NEAR).sort((p,q)=>Math.abs(p.t-t)-Math.abs(q.t-t))[0];if(h){M.has(h.id)||M.set(h.id,{h,f:[]});M.get(h.id).f.push(e.id)}}
    for(const h of Wa.sky({a,b}).filter(real).slice(0,2))M.has(h.id)||M.set(h.id,{h,f:[]});
    const T=C.ctx().bday(0)>a?[]:Pr.ctx().turn(a,b).filter(q=>/home|half/.test(q[1])),L=[...M.values()].sort((p,q)=>p.h.t-q.h.t);HIT[y]=L.map(q=>({...q.h,near:q.f.length>0}));
    $('sk-'+y).innerHTML='<div>'+[...new Set(T.map(q=>q[1]))].map(t=>`<p class="big1">${t}</p>`).join('')+L.map(({h,f})=>`<button data-k="y:${esc(h.id)}" data-t="${h.t}" data-for="${esc(f.join(' '))}"${f.length?' class="near"':''}><time>${D(h.t,{day:'numeric',month:'short'})}</time>${f.length?'<i class="mk">✦</i> ':''}${name(h)}</button>`).join('')+'</div>';
    L.forEach(q=>q.f.forEach(id=>document.querySelector(`.tl [data-i="${CSS.escape(id)}"] .mk`)?.removeAttribute('hidden')));litT=0;await new Promise(r=>setTimeout(r))}}
const closest=t=>{const y=yr(t);let b=null;for(const q of[y-1,y,y+1])for(const h of HIT[q]||[]){const d=Math.abs(h.t-t);if(d<30*DAY&&(!b||d<b.d))b={h,d}}return b?.h};
// the year being passed, what the sky did beside the thing on the reading line, and what it is doing at this moment
export function light(e,t){if(e===lit&&Math.abs(t-litT)<2*DAY)return;lit=e;litT=t;const s=e?.closest('.yb'),id=e?.dataset.i,h=closest(t)?.t;
  document.querySelectorAll('.tw .yb.now').forEach(q=>q!==s&&q.classList.remove('now'));s?.classList.add('now');
  document.querySelectorAll('.tw .skc .lit').forEach(q=>q.classList.remove('lit'));
  s?.querySelectorAll('.skc button').forEach(q=>q.classList.toggle('lit',id&&q.dataset.for.split(' ').includes(id)||+q.dataset.t===h))}
// the contacts close to a moment, for drawing on the spiral itself
export const beads=(t,r)=>{if(!C?.ctx().own)return[];const o=[];for(let y=yr(t-r);y<=yr(t+r);y++)for(const h of HIT[y]||[])if(Math.abs(h.t-t)<=r)o.push({t:h.t,n:name(h),near:h.near});return o};
/* a small wheel: the birth chart inside, the slow planets passing outside, and a line wherever they make an angle */
const GL='☉☽☿♀♂♃♄♅♆♇',SG='♈♉♊♋♌♍♎♏♐♑♒♓',TINT={0:'#ffd98a',90:'#ff9d7a',120:'#86d6c2',180:'#ff9d7a'},gap=(a,b)=>Math.abs(((a-b)%360+540)%360-180),tx=(c,x,y,s,f)=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${s}" fill="${f}" text-anchor="middle" dominant-baseline="central">${c}\uFE0E</text>`;let wh=null,wt=0;
export function wheel(now,t,on){on=on&&C?.ctx().own;if(!wh){if(!on)return;wh=document.createElement('div');wh.id='wheel';wh.tabIndex=0;wh.setAttribute('role','group');wh.setAttribute('aria-label','Your birth chart, with the planets of this time around it. Press Enter to open or close the words.');wh.addEventListener('keydown',e=>{if(e.target===wh&&(e.key==='Enter'||e.key===' ')){e.preventDefault();wh.click()}});document.body.append(wh);wh.addEventListener('click',e=>{const b=e.target.closest('[data-w3]');if(b)Pi.choose(+b.dataset.w3);const c=document.documentElement.classList;if(c.contains('lone'))c.toggle('told',b?true:!c.contains('told'))})}if(!on)Pi.themes([],t,false);wh.hidden=!on;if(!on){wt=0;return}if(Math.abs(t-wt)<DAY*2)return;wt=t;
  const N=Rd.birthLons(),pt=(l,q)=>[100-Math.cos(l*Math.PI/180)*q,100+Math.sin(l*Math.PI/180)*q],L=[];
  // t before the birth has settled would compare the chart with itself
  if(t>=first())for(let i=5;i<10;i++){for(let j=0;j<10;j++){if(j===1&&Rd.MUSE())continue;for(const an of[0,90,120,180]){const d=Math.abs(gap(now[i],N[j])-an);if(d<=2&&real({i,j,an,t}))L.push({d,an,a:pt(now[i],62),b:pt(N[j],50),i,j,n:name({i,j,an})})}}
    for(let j=i+1;j<10;j++)for(const an of[0,90,120,180]){const d=Math.abs(gap(now[i],now[j])-an);if(d<=2)L.push({d,an,a:pt(now[i],62),b:pt(now[j],62),i,j:-1,k:j,n:`${SKYN[i]} ${an?VT[an]:'meets'} ${SKYN[j]}`})}}
  L.sort((p,q)=>p.d-q.d);const T=L.slice(0,6),I=new Set(T.flatMap(q=>q.k?[q.i,q.k]:[q.i])),J=new Set(T.map(q=>q.j));let o='<circle cx="100" cy="100" r="98" fill="#070c10" fill-opacity=".93" stroke="#54656a"/><circle cx="100" cy="100" r="84" fill="none" stroke="#33454a"/><circle cx="100" cy="100" r="50" fill="none" stroke="#33454a"/>';
  for(let s=0;s<12;s++){const [x,y]=pt(s*30,84),[u,v]=pt(s*30,98),[a,b]=pt(s*30+15,91);o+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${u.toFixed(1)} ${v.toFixed(1)}" stroke="#54656a"/>`+tx(SG[s],a,b,10,'#a9b4b3')}
  // an exact meeting has no length, so it is drawn as a short thick join
  T.forEach((q,n)=>o+=`<path d="M${q.a.map(v=>v.toFixed(1)).join(' ')}L${q.b.map(v=>v.toFixed(1)).join(' ')}" stroke="${TINT[q.an]}" stroke-width="${q.an?1.6:3}" opacity="${n<3?1:.5}"/>`);
  const near=(A,r,s,set,c)=>{const S=A.map((l,i)=>({l:((l%360)+360)%360,i})).filter(q=>r>60?q.i>4:!(q.i===1&&Rd.MUSE())).sort((p,q)=>p.l-q.l),g=s*57/r;for(let k=0;k<8;k++)for(let m=1;m<S.length;m++){const d=S[m].l-S[m-1].l;if(d<g){S[m].l+=(g-d)/2;S[m-1].l-=(g-d)/2}}S.forEach(q=>{const [x,y]=pt(q.l,r),hot=set.has(q.i);o+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${s*.52}" fill="#070c10"/>`+tx(GL[q.i],x,y,s,hot?'#fff':c)})};
  near(N,40,12,J,'#8d9a9b');near(now,72,16,I,'#c6b4e6');
  wh.innerHTML=`<svg viewBox="0 0 200 200" role="img" aria-label="The slow planets around your birth chart">${o}</svg><ul>${T.slice(0,3).map((q,m)=>`<li style="--c:${TINT[q.an]}"><button data-w3="${m}">${q.n}</button></li>`).join('')||'<li>No close angle just now</li>'}</ul>`;Pi.themes(T,t,true)}
export const over=t=>{if(!C?.ctx().own)return'';const h=closest(t);return h?name(h):''};
