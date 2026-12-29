import {shelf as kept_} from './session.js';
// The practice: sittings by the moon, looking back over the longer rounds, and the parts of the next one.
// Dates are astronomy, birthdays or the calendar. The four parts and the questions are for reflection.
import * as Astronomy from 'astronomy-engine';
import * as Hd from './hard.js';
import {PARTS} from './voice.js';
import * as Bd from './birthday.js';
import {keeper} from './safe.js';
import * as Ci from './circle.js';
const $=i=>document.getElementById(i),DAY=864e5,esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const D=(t,o)=>new Date(t).toLocaleDateString('en-GB',o||{day:'numeric',month:'long'}),my=t=>D(t,{month:'long',year:'numeric'}),iso=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
// do: said near the turn itself. late: said for the rest of the week, when the Moon has moved on
export const PH=[
 {n:PARTS[0],at:'New moon',do:'The Moon is dark, and the ground is ready. Choose one seed, and give it its first water.',late:'The Moon is back, a little wider each evening. Choose one seed, and give it its first water.',f:[['intention','What do you want to grow this moon?','One seed is enough.'],['first','When and where will the first step happen?','']]},
 {n:PARTS[1],at:'First quarter',do:'Half the Moon is lit, and the wish needs hands. Guard the hours, and tend what is growing.',late:'More than half the Moon is lit, and she is still filling. Guard the hours, and tend what is growing.',f:[['protect','Which hours will you guard this week, and for what?',''],['giveway','What has to give way, so that it gets the light?','']]},
 {n:PARTS[2],at:'Full moon',late:'The Moon is past full, and rises later each night. Open the door, show what has grown, and listen to what comes back.',do:'The Moon is at her brightest. Open the door, show what has grown, and listen to what comes back.',f:[['who','Who will you share it with?',''],['cameback','What came back?','Their words first, then your own.']]},
 {n:PARTS[3],at:'Last quarter',late:'Less than half the Moon is lit, and she is thinning towards dark. Walk the field once more, gather what is ripe, and keep the seed.',do:'Half the Moon is lit, and the light is drawing in. Walk the field once more, gather what is ripe, and keep the seed.',f:[['prune','What will you prune?','What is finished, or taking light from the rest.'],['weave','Which thread will you weave into the next moon?',''],['plant','What seed do you want to plant next?','It waits for you at the new moon.']]}];
let docs={},st='wait',db=null,H=null,dirty={},timer=0,cur=null,ph=0,said='';
const KEY='sat-practice';try{dirty=JSON.parse(kept_.getItem(KEY))||{}}catch{}
const val=(id,f)=>dirty[id]?.[f]??docs[id]?.[f]??'',any=(id,l)=>l.some(f=>String(val(id,f)).trim());
/* moons */
const cache={},phase=(a,t)=>+Astronomy.SearchMoonPhase(a,new Date(t),40).date;
function build(t){const id='moon-'+new Date(t).toISOString().slice(0,10);if(cache[id])return cache[id];const q=[t];for(const a of[90,180,270,0])q.push(phase(a,q.at(-1)+DAY));return cache[id]={id,q}}
export function moonAt(t){let b=phase(0,t-31*DAY);for(;;){const c=phase(0,b+DAY);if(c>t)break;b=c}return build(b)}
const next=m=>build(m.q[4]),prev=m=>moonAt(m.q[0]-DAY),phaseOf=(m,t)=>{for(let i=3;i>=0;i--)if(t>=m.q[i])return i;return 0},done=(m,i)=>any(m.id,PH[i].f.map(f=>f[0]));
// what the 3D world draws: new and full moons ahead, sittings written, and gates
let mk=null;export function marks(){if(mk)return mk;const o=[];let m=moonAt(Date.now());for(let i=0;i<22;i++){o.push({t:m.q[0],k:'new',on:done(m,0),id:m.id,p:0},{t:m.q[2],k:'full',on:done(m,2),id:m.id,p:2});m=next(m)}
  const w=[];for(const id in docs){const y=/^day-(\d{4}-\d\d-\d\d)$/.exec(id);if(y){if(String(docs[id].note||'').trim())w.push({t:+new Date(y[1]+'T12:00'),id,p:-1});continue}const d=/^moon-(\d{4}-\d\d-\d\d)$/.exec(id);if(!d)continue;const q=build(phase(0,Date.parse(d[1])-2*DAY));PH.forEach((p,i)=>{if(done(q,i))w.push({t:q.q[i],id:q.id,p:i})})}
  return mk={moons:o,written:w,gates:gates()}}
const gates=()=>Object.entries(docs).filter(([,d])=>d.kind==='gate'&&/^\d{4}-\d\d/.test(d.date||'')).map(([id,d])=>({id,...d,t:+new Date(d.date.length===7?d.date+'-15T12:00':d.date+'T12:00')})).sort((a,b)=>a.t-b.t);
/* shared pieces */
const field=(id,[k,l,h],rows=3)=>`<label>${l}${h?`<small>${h}</small>`:''}<textarea data-pf="${id}|${k}" rows="${rows}" maxlength="4000">${esc(val(id,k))}</textarea></label>`;
const status=()=>`<p id="prs" role="status" class="note">${note()}</p>`,note=()=>{if(said)return said;if(st==='wait')return'One moment.';if(st==='off')return'Saving is not available here. Your browser is blocking saved data.';if(twice){if(document.querySelector('dialog[open]'))twiceSeen=true;return twice}const F=Object.values(fail);if(!room&&Object.keys(dirty).length)return FULL;return Object.keys(going).length?'Saving…':F.length?navigator.onLine===false?OFFL:F.some(f=>!f.unread)?FAIL:WAIT:Object.keys(dirty).length?'Not saved yet.':'Saves as you write.'};
const tell=t=>{said=t||'';const n=note();document.querySelectorAll('#prs,.prs').forEach(e=>{if(e.textContent!==n)e.textContent=n})};
// the year of moons as a tide: new at the bottom, full at the top
function tide(){const L=[];let m=moonAt(Date.now());const now=m;for(let i=0;i<4;i++)m=prev(m);for(let i=0;i<18;i++){L.push(m);m=next(m)}const w=88,t0=L[0].q[0],y=a=>62+40*Math.cos(a*Math.PI/180);
  const X=t=>{for(let i=0;i<L.length;i++){const q=L[i].q;for(let k=0;k<4;k++)if(t<=q[k+1])return 14+(i+(k+(t-q[k])/(q[k+1]-q[k]))/4)*w}return 14+L.length*w};let d='';for(let a=0;a<=L.length*360;a+=12)d+=(a?'L':'M')+(14+a/360*w).toFixed(1)+' '+y(a).toFixed(1);
  let s=`<path d="${d}" fill="none" stroke="#dfe3e6" stroke-opacity=".32" stroke-width="2"/>`;const nx=X(Date.now()),n=Date.now();s+=`<path d="M${nx} 6V112" stroke="var(--hot)" stroke-width="1.5"/>`;
  gates().forEach(g=>{if(g.t>t0&&g.t<L.at(-1).q[4])s+=`<path d="M${X(g.t)} 14V112" stroke="#d9c9ee" stroke-dasharray="4 4"/><text x="${X(g.t)+4}" y="12" font-size="12" fill="#d9c9ee">${esc(g.title)}</text>`});
  L.forEach((m,i)=>m.q.slice(0,4).forEach((q,k)=>{const x=14+(i+k/4)*w,on=done(m,k),sel=cur&&cur.id===m.id&&ph===k,r=k%2?4:6.5;s+=`<g data-pr="go|${i-4}|${k}" style="cursor:pointer"><circle cx="${x}" cy="${y(k*90)}" r="15" fill="transparent"/>${sel?`<circle cx="${x}" cy="${y(k*90)}" r="${r+5}" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`:''}<circle cx="${x}" cy="${y(k*90)}" r="${r}" fill="${on?'var(--hot)':k===2?'#dfe3e6':k===0?'#0b1417':'#6d787b'}" stroke="${on?'var(--hot)':'#dfe3e6'}" stroke-width="1.5"/></g>${k===0?`<text x="${x}" y="126" text-anchor="middle" font-size="12" fill="var(--dim)">${D(q,{day:'numeric',month:'short'})}</text>`:''}`}));
  return`<div class="tide" tabindex="0" role="group" aria-label="The moons ahead, new at the bottom and full at the top"><svg width="${28+L.length*w}" height="134" viewBox="0 0 ${28+L.length*w} 134">${s}</svg></div>`}
export const centre=()=>{const e=document.querySelector('.tide');if(e&&cur){const i=Math.round((cur.q[0]-moonAt(Date.now()).q[0])/(29.53*DAY))+4;e.scrollLeft=14+(i+ph/4)*88-e.clientWidth/2}};
/* one picture for every sitting: a round with four places on it, dark at the foot and full at the top, like the wheel in The rhythms */
function orb(p4,sel,at,mid,say){const C=173,Y=138,r=98,P=(q,a)=>[(C-q*Math.sin(a*Math.PI/180)).toFixed(1),(Y+q*Math.cos(a*Math.PI/180)).toFixed(1)],arc=(a,b)=>`M${P(r,a).join(' ')}A${r} ${r} 0 ${b-a>180?1:0} 1 ${P(r,b).join(' ')}`,T=[[C,Y+r+29,'middle'],[C-r-16,Y-2,'end'],[C,Y-r-32,'middle'],[C+r+16,Y-2,'start']];
  return`<div class="orb"><svg viewBox="0 0 346 288" role="group" aria-label="${esc(say)}"><circle cx="${C}" cy="${Y}" r="${r}" fill="none" stroke="var(--line)" stroke-width="1.5"/>${at>0?`<path class="obp" pathLength="1" d="${arc(0,Math.min(359.5,at))}" fill="none" stroke="var(--hot)" stroke-width="2"/>`:''}${mid}${p4.map((q,i)=>{const [x,y]=P(r,i*90),t=T[i],on=i===sel;return`<g class="obq${on?' on':''}" data-pr="${q.go}" role="button" tabindex="0" aria-pressed="${on}" aria-label="${esc(q.n+', '+q.s+(q.w?', written':''))}"><circle cx="${x}" cy="${y}" r="26" fill="transparent"/>${on?`<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="var(--ink)" stroke-width="1.3"/>`:''}<circle cx="${x}" cy="${y}" r="7" fill="${q.w?'var(--hot)':'#0e191d'}" stroke="${q.w?'var(--hot)':'#dfe3e6'}" stroke-width="1.6"/><text x="${t[0]}" y="${t[1]}" text-anchor="${t[2]}" font-size="14">${esc(q.n)}<tspan x="${t[0]}" dy="16" font-size="12.5" class="obs">${esc(q.s)}</tspan></text></g>`}).join('')}</svg></div>`}
/* one question at a time. When they are all answered, your own words are read back as one page */
let at={};const said1=(id,k)=>String(val(id,k)).trim();
export const asking=()=>{const e=document.querySelector('[data-ask]');return e?{id:e.dataset.ask,field:e.querySelector('textarea')?.dataset.pf?.split('|')[1]||''}:null};
function askIn(id,F){const n=F.length;let i=at[id];if(i===undefined){i=F.findIndex(f=>!said1(id,f[0]));if(i<0)i=n>1?n:0}
  if(i>=n){const W=F.filter(f=>said1(id,f[0]));return`<div class="askr">${W.map(f=>`<button data-pr="q|${id}|${F.indexOf(f)}"><small>${f[1]}</small><span>${esc(said1(id,f[0]))}</span></button>`).join('')||'<p>Nothing written yet, and that is fine.</p>'}</div><p class="note ctr">${W.length?'Your own words. Tap any of them to change it.':''}</p>${W.length<n?`<div class="askn"><button data-pr="q|${id}|${F.findIndex(f=>!said1(id,f[0]))}">Go back to a question</button></div>`:''}`}
  const [k,l,h]=F[i];return`${n>1?`<div class="askd">${F.map((f,j)=>`<button data-pr="q|${id}|${j}" aria-label="Question ${j+1} of ${n}${said1(id,f[0])?', answered':''}"${j===i?' aria-current="true"':''}><i class="${said1(id,f[0])?'w':''}"></i></button>`).join('')}</div>`:''}<label class="aq"><b>${l}</b>${h?`<small>${h}</small>`:''}<textarea data-pf="${id}|${k}" rows="4" maxlength="4000" placeholder="Write here">${esc(val(id,k))}</textarea></label><div class="askn">${i?`<button data-pr="q|${id}|${i-1}">Back</button>`:'<span></span>'}${n>1?`<button class="nx" data-pr="q|${id}|${i+1}">${i<n-1?'Next question':'Read it through'}</button>`:''}</div><div data-guide="${id}|${k}" hidden></div>`}
const Fs={};export const ask=(id,F)=>{Fs[id]=F;return`<form class="pf ask1" data-ask="${id}">${askIn(id,F)}</form>`};
// the real face of the Moon, lit as it is on that day
let lit='';function face(){const c=document.getElementById('omoon');if(!c)return;const d=H().disc?.(+c.dataset.a);if(!d)return setTimeout(face,300);c.getContext('2d').drawImage(d,0,0,c.width,c.height);c.classList.add('in')}
// the page written for the thirteen moons this one belongs to, if there is one
const aheadOf=m=>Object.keys(docs).filter(i=>i.startsWith('ahead-')&&Date.parse(i.slice(6))<=m.q[0]+DAY&&Date.parse(i.slice(6))>m.q[0]-375*DAY).sort().at(-1)||'';
function moonView(){const n=Date.now(),now=moonAt(n);if(!cur){cur=now;ph=phaseOf(now,n)}const m=cur,p=PH[ph],is=m.id===now.id,cp=phaseOf(now,n),here=is&&ph===cp,pv=prev(m).id,A=Astronomy.MoonPhase(new Date(n));
  const c=ph===0?[[aheadOf(m),'word','Your word for this cycle'],...looks().filter(l=>l.k==='year').map(l=>[l.id,'carry','Carried from '+l.name]),[pv,'plant','Seed from the last moon'],[pv,'weave','To weave on'],[pv,'prune','Pruned']]:ph===3?[[m.id,'intention','Your intention'],[m.id,'cameback','What came back']]:[[m.id,'intention','Your intention'],[m.id,'first','First step']],C=c.filter(([i,f])=>String(val(i,f)).trim());
  setTimeout(()=>{centre();face()});return`<div class="sitp">${Ci.can('moon')?Ci.moon('mo',{day:Ci.iso(m.q[0]+3*DAY),written:PH.map((_,i)=>i).filter(i=>done(m,i)),at:ph,mid:[['New Moon','First quarter','Full Moon','Last quarter'][ph],D(m.q[ph])],label:`The moon of ${D(m.q[0])}. Chosen: ${p.n}`})+`<div class="phs" role="group" aria-label="The four sittings of this moon">${PH.map((x,i)=>`<button data-pr="ph|${i}" aria-pressed="${i===ph}"${done(m,i)?' class="w"':''} aria-label="${x.n}, ${D(m.q[i])}${done(m,i)?', written':''}"><b>${x.n}</b><small>${D(m.q[i],{day:'numeric',month:'short'})}</small></button>`).join('')}</div>`:orb(PH.map((x,i)=>({n:x.n,s:D(m.q[i],{day:'numeric',month:'short'}),w:done(m,i),go:'ph|'+i})),ph,m.q[0]>n?0:is?A:360,`<defs><radialGradient id="omg"><stop offset=".62" stop-color="#e9e4d6" stop-opacity=".22"/><stop offset="1" stop-color="#e9e4d6" stop-opacity="0"/></radialGradient></defs><circle cx="173" cy="138" r="98" fill="url(#omg)"/><foreignObject x="99.5" y="64.5" width="147" height="147"><canvas id="omoon" width="220" height="220" data-a="${here?A:ph*90}"></canvas></foreignObject>`,'The four sittings of this moon')}
  <h2>${p.n}</h2><p class="ld">${here&&n-m.q[ph]>1.5*DAY?p.late:p.do}</p><p class="note">${here?`You are here, until ${D(m.q[ph+1],{weekday:'long',day:'numeric',month:'long'})}.`:`${p.at}, ${D(m.q[ph],{weekday:'long',day:'numeric',month:'long',year:'numeric'})}. <button class="lk" data-pr="now">Back to today</button>`}</p>
  ${C.length?`<div class="keep">${C.map(([i,f,l])=>`<p><small>${l}</small>${esc(val(i,f))}</p>`).join('')}</div>`:''}
  ${ask(m.id,p.f)}${status()}<details class="mre"><summary>Other moons</summary>${tide()}<p class="note">Filled lights are sittings you have written.</p></details></div>`}
/* looking back */
const ord=['year','seven','nine','twelve'];
function looks(){const {ag,bday}=H(),a=ag(Date.now()),y=new Date().getFullYear(),n=Date.now(),o=[],r=(k,len,off,name)=>{if(a<off+len*.25)return;let s=Math.floor((a-off)/len)*len+off,full=false;if((a-s)/len<.25&&s-len>=off-1e-6){s-=len;full=true}if(s<off)return;o.push({k,id:`look-${k}-${new Date(bday(s)).getFullYear()}`,a:bday(s),b:full?bday(s+len):n,full,s,name,e:s+len})};
  const m=new Date().getMonth(),yy=m<1?y-1:y;o.push({k:'year',id:'look-year-'+yy,a:+new Date(yy,0,1),b:Math.min(n,+new Date(yy+1,0,1)),name:String(yy)});r('seven',7,0,'The last seven');
  // the nine follows the calendar. What was written when it was counted by age keeps its own page, and stands first
  const old=o.length;r('nine',9,1,'The last nine, by your age');const was=o.length>old?o.pop():null;let N=Bd.nine(n);const F=(n-N.from)/(N.to-N.from)<.25;if(F)N=Bd.nine(N.from-DAY);
  if(N.to>bday(0)+365*DAY){const l={k:'nine',id:`look-nine-${N.y}`,a:Math.max(N.from,bday(0)),b:F?N.to:n,full:F,s:Math.max(0,ag(N.from)),name:'The last nine',e:ag(N.to)};if(was&&was.id!==l.id&&any(was.id,['name',...LQ.nine.map(f=>f[0])]))o.push(was);o.push(l)}
  r('twelve',12,0,'The last twelve');return o}
const LQ={year:[['grew','What grew this year?','People, work, home, body, spirit.'],['pruned','What fell away, or needs to?',''],['carry','What do you carry into the new year?','']],seven:[['built','What did you build that still holds weight?','Seven follows Saturn, the planet of what lasts.'],['freed','Where did you break free?','And Uranus, the planet of openings.'],['learnt','What did these seven years teach you?','']],nine:[['planted','What did you plant at the start of these nine years?',''],['fruit','What has borne fruit?',''],['finish','What is ready to be finished?','The ninth year is for completing and clearing.']],twelve:[['threads','Which threads run through all of these chapters?',''],['turn','What was the turning point?',''],['stand','What do you want the next twelve to stand on?','']]};
const inside=(l)=>H().LIFE.filter(e=>!e.planned&&e.ta<l.b&&(e.kind==='chapter'?e.tb>l.a+20*DAY:e.ta>=l.a-DAY));
// a life as the rings of a tree: one ring a year, brighter where more is written down
function rings(a0,a1){const {ag,LIFE}=H(),N=Math.max(1,Math.ceil(ag(Date.now()))),c=Array(N).fill(0);LIFE.forEach(e=>{if(e.planned)return;const y=Math.floor(ag(e.ta));if(y>=0&&y<N)c[y]++});const mx=Math.max(...c,1),R=132,r0=7,gap=(R-r0)/N;let s='';
  for(let y=0;y<N;y++){const r=r0+gap*(y+1),on=a0===undefined?0:y>=Math.floor(a0+.01)&&y<a1-.01;let d='';for(let k=0;k<72;k++){const t=k/72*2*Math.PI,w=1+.022*Math.sin(t*3+.8)+.012*Math.sin(t*5+y*.13)+.006*Math.sin(t*9+y*.9);d+=(k?'L':'M')+(150+r*w*Math.cos(t)).toFixed(1)+' '+(146+r*w*Math.sin(t)).toFixed(1)}s+=`<path d="${d}Z" fill="none" stroke="${on?'var(--hot)':'#e6c9a0'}" stroke-opacity="${a0===undefined?(.16+.8*Math.sqrt(c[y]/mx)).toFixed(2):on?.95:.13}" stroke-width="${(gap*(on?.6:.34)).toFixed(2)}" style="--k:${y}"/>`}
  return`<svg class="trk" viewBox="0 0 300 292" role="img" aria-label="${N} rings, one for each year of your life">${s}</svg>`}
// one look back, two ways to do it: a few questions for each round, or your path, led one stretch at a time
export const backs=k=>`<div class="rh vw" role="group" aria-label="Two ways to look back">${[['lk','A few questions'],['wa','Your path, step by step']].map(([q,t])=>`<button data-k="${q}" aria-pressed="${q===k}">${t}</button>`).join('')}</div>`;
// the whole life on one circle, a line for each moment that has a date
const dots=()=>H().LIFE.filter(e=>!e.planned&&e.kind!=='chapter'&&!Hd.folded(e)).map(e=>({day:Ci.iso(e.ta+DAY/2),c:'var(--hot)',t:e.title}));
const whole=()=>Ci.can('life')?Ci.life('life',{marks:dots(),mid:['Your life',`${dots().length} ${dots().length===1?'moment':'moments'}`],label:'Your life as one circle'}):rings();
// the close up, turned to a day of the life, where something can be added
const near=a=>{const d=/^\d{4}-\d\d-\d\d$/.test(a||'')?a:Ci.iso(Date.now());return`<div class="sitp cup"><h2>Close up</h2><p class="ld">Turn it to any point of your life, or into the years ahead. Tap a line to add something there.</p>${Ci.closeup({day:d,gear:'m'})}<div class="wnav"><button data-k="lk">Look back</button><button class="big" data-k="pn">Plan ahead</button></div></div>`};
function lookView(){if(!H().own)return'<h2>Look back</h2><p>Add your birth details first, so the longer rounds can be counted from your birthday.</p><button class="big" data-k="birth">Add birth details</button>';const L=looks(),m=moonAt(Date.now()),sq=m.q[3]>Date.now()?m.q[3]:0;
  return`<div class="sitp">${backs('lk')}${whole()}<h2>Look back</h2><p class="ld">Before planting, see what has grown.</p><p class="note">${Ci.can('life')?'Your whole life as one circle. Tap any year to go there, read what is on it, and add to it.':'One ring for each year, brighter where you have written more.'}</p>${H().review?.()||''}<div class="lks">${L.map(l=>{const q=LQ[l.k],w=q.filter(f=>said1(l.id,f[0])).length;return`<button data-k="lb:${l.id}"><b>${l.name}</b><span>${my(l.a)} to ${l.full?my(l.b-DAY*20):'now'}</span><i aria-label="${w} of ${q.length} answered">${q.map((_,k)=>`<u class="${k<w?'w':''}"></u>`).join('')}</i></button>`}).join('')}</div><p class="note">${sq?`The last quarter, on ${D(sq)}, is the Moon’s own time for this.`:`The next new Moon is on ${D(m.q[4])}.`}</p><div class="askn"><button data-k="ls">Lessons</button></div></div>`}
function lookOne(id){const l=looks().find(x=>x.id===id);if(!l)return'<h2>Not found</h2>';const E=inside(l),{ag}=H();
  return`<div class="sitp">${l.k==='year'?Ci.year('lb',+l.name,{marks:Ci.moments(l.name+'-01-01',+l.name+1+'-01-01').map(q=>({day:q.day,c:'var(--hot)',t:q.e.title})),mid:[l.name,E.length?`${E.length} ${E.length===1?'entry':'entries'}`:''],label:`${l.name} as a circle, with your entries on it`}):Ci.can('life')?Ci.life('life',{lit:[Ci.iso(l.a),Ci.iso(l.b)],marks:dots(),mid:[String(new Date(l.a).getFullYear()),`to ${l.full?new Date(l.b).getFullYear():'now'}`],label:`${l.name}, lit on the circle of your life`}):rings(l.s,l.full?l.e:99)}<h2>${l.name}</h2><p class="ld">${my(l.a)} to ${l.full?my(l.b-DAY*20):'now'}${l.k==='year'?'':`, age ${Math.floor(l.s)} to ${l.full?Math.floor(l.e):Math.floor(ag(Date.now()))}`}.</p>${ask(id,LQ[l.k])}${status()}${E.length?`<details class="mre"><summary>What happened then, ${E.length} ${E.length===1?'entry':'entries'}</summary><ul class="lst">${E.map(e=>Hd.folded(e)?Hd.row(e,String(e.start).slice(0,4)):`<li><button data-f="life|${e.at}"><time>${esc(String(e.start).slice(0,4))}</time><span>${e.kind==='chapter'?'<b>'+esc(e.title)+'</b>':esc(e.title)}</span></button></li>`).join('')}</ul></details>`:''}</div>`}
/* the next round */
const NP=[[0,2],[2,5],[5,7],[7,9]];
function nextNine(){const {ag,bday}=H(),t=Bd.nine(Date.now()).to,y=new Date(t).getFullYear(),B=Bd.nineParts(t),a=Math.floor((ag(Date.now())-1)/9)*9+10,z=new Date(bday(a)).getFullYear();
  // the parts as they were when this round was counted by age: words written there stay readable, and can still be changed
  return{old:z===y?[]:NP.map(([x,w],i)=>({i,id:`part-${z}-${i}`,a:bday(a+x),b:bday(a+w)})).filter(q=>any(q.id,['name','note'])),p:NP.map((_,i)=>({i,id:`part-${y}-${i}`,a:B[i],b:B[i+1],s:ag(B[i]),e:ag(B[i+1])}))}}
const NQ=['What wants to take root?','What will you build and tend?','What will you share, and with whom?','What will you gather, and let go?'];
let cp=null;function cycleView(){if(!H().own)return'<h2>Next cycle</h2><p>Add your birth details first.</p><button class="big" data-k="birth">Add birth details</button>';const N=nextNine(),{bday,LIFE,turn}=H(),G=gates(),mark=p=>{const o=[];for(let a=Math.ceil(p.s);a<p.e;a++){if(a%7===0)o.push([bday(a),`A new seven opens, at ${a}`]);if(a%12===0)o.push([bday(a),`A new twelve opens, at ${a}`])}turn(p.a,p.b).forEach(x=>o.push(x));LIFE.filter(e=>e.planned&&e.ta>=p.a+DAY&&e.ta<p.b).forEach(e=>o.push([e.ta,e.title]));return o.sort((x,y)=>x[0]-y[0])};
  const n=Date.now();if(cp===null)cp=Math.max(0,N.p.findIndex(p=>n>=p.a&&n<p.b));const p=N.p[cp],M=mark(p),y=t=>new Date(t).getFullYear(),whole=N.p[3].b-N.p[0].a,frac=n<N.p[0].a?0:N.p.reduce((a,q)=>a+90*Math.max(0,Math.min(1,(n-q.a)/(q.b-q.a))),0),nm=String(val(p.id,'name')).trim();
  return`<div class="sitp">${Ci.can('life')?Ci.life('cy',{lit:[Ci.iso(p.a+DAY/2),Ci.iso(p.b-DAY/2)],marks:M.map(([t,x])=>({day:Ci.iso(t),c:'var(--hot)',t:x})),mid:[PH[cp].n,`${y(p.a)} to ${y(p.b-DAY)}`],label:`Your next nine years, ${PH[cp].n} lit`})+`<div class="phs" role="group" aria-label="The four parts of the nine years">${N.p.map((q,i)=>`<button data-pr="cp|${i}" aria-pressed="${i===cp}"${any(q.id,['name','note'])?' class="w"':''}><b>${PH[i].n}</b><small>from ${y(q.a)}</small></button>`).join('')}</div>`:orb(N.p.map((q,i)=>({n:PH[i].n,s:'from '+y(q.a),w:any(q.id,['name','note']),go:'cp|'+i})),cp,frac,`<text x="173" y="134" text-anchor="middle" class="obn">${y(N.p[0].a)}</text><text x="173" y="160" text-anchor="middle" font-size="14" class="obs">to ${y(N.p[3].b-DAY)}</text>`,'The four parts of the next nine years')}
  <h2>${nm?esc(nm):PH[cp].n}</h2><p class="ld">${my(p.a)} to ${my(p.b-20*DAY)}, age ${Math.floor(p.s)} to ${Math.floor(p.e)}.</p><form class="pf nmf"><label>A name for this chapter<input data-pf="${p.id}|name" maxlength="90" placeholder="It can wait until you reach it" value="${esc(val(p.id,'name'))}"></label></form>${ask(p.id,[['note',NQ[cp],'']])}${status()}
  ${M.length?`<details class="mre"><summary>What turns in these years, ${M.length}</summary><ul class="pt">${M.map(m=>`<li><b>${my(m[0])}</b> ${esc(m[1])}</li>`).join('')}</ul></details>`:''}
  ${N.old.length?`<details class="mre" open><summary>Kept from the older count, by age</summary><form class="pf">${N.old.map(q=>`<p class="note">${PH[q.i].n}, ${my(q.a)} to ${my(q.b-20*DAY)}</p><label>Its name<input data-pf="${q.id}|name" maxlength="90" value="${esc(val(q.id,'name'))}"></label>${field(q.id,['note',NQ[q.i],''])}`).join('')}</form></details>`:''}
  <h3>Gates</h3><p class="note">Days to stop and look, before and as the round opens.</p><div class="lks">${G.map(g=>`<button data-k="ga:${esc(g.id)}"><b>${esc(g.title)}</b><span>${g.date.length===7?my(g.t):D(g.t,{day:'numeric',month:'long',year:'numeric'})}</span><i><u class="${String(val(g.id,'note')).trim()?'w':''}"></u></i></button>`).join('')||'<p>None yet.</p>'}</div><div class="askn"><button data-k="ga:new">Add a gate</button></div><p class="note">The nine is a number tradition, counted from your birthday and the calendar year, so it opens on 1 January. Its four parts are Soul Atlas’s own suggestion. Planet dates are measured.</p></div>`}
function gateView(id){const g=docs[id]||{};if(id==='new')return`<h2>Add a gate</h2><form class="pf" id="gf"><label>Name<input id="gt" maxlength="60"></label><label>Day<input id="gd" type="date"></label><label>What it asks<input id="gq" maxlength="140"></label><button class="big" type="button" data-pr="gnew">Add gate</button></form>${status()}`;
  if(g.kind!=='gate')return'<h2>Not found</h2>';return`<div class="sitp sgt"><h2>${esc(g.title)}</h2><p class="note">${g.date.length===7?my(g.date+'-15'):D(g.date+'T12:00',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</p>${ask(id,[['note',esc(g.ask),'']])}${status()}<div class="askn"><button data-k="cy">Next cycle</button><button data-pr="gdel|${esc(id)}">Remove this gate</button></div></div>`}
export function sit(id,p){let m=moonAt(Date.now());for(let i=0;i<60&&m.id!==id;i++)m=m.id<id?next(m):prev(m);cur=m;ph=p}
export function today(){cur=null}
/* saving */
// One way to write, used by every room. Before a document is written it is read, only the fields changed on this device are sent
// (never a whole copy that may be older than what is stored), and running text is never replaced by a different text:
// where the stored words changed since this draft began, both are kept in the field, one below the other.
// Assumed of the store: get() and set() work as documented, and a read says when its answer comes from the cache (metadata.fromCache).
// Nothing is written on a cached answer. A real read is a get() not from the cache or, failing that, the running copy of the collection when that is not from the cache.
// Until one of the two has answered, the words wait on the device. update() is used when the document exists and the field names are plain;
// otherwise (no update(), a field to take away, or a name with a dot in it, which some stores read as a path) the whole document is rebuilt from the real read made a moment before.
// set() alone is only used to make a document that a real read did not find.
const KEYB=KEY+'-base',LIMIT=10000,SETTLE=3000,WAITS=[2,4,8,16,30,60];
const FULL='This browser has no room left, so your latest words are only on this open page. Save a copy in Settings before you close it.';let room=true;
const FAIL='That did not save. Your words are kept on this device. It will try again by itself.',WAIT='Not saved yet. Your words are kept on this device until the store answers.',OFFL='You are offline. Your words are kept on this device, and will be saved when you are back.',TWICE='One of your notes was also changed on another device. Both versions are kept in its box, one below the other.';
let B={},going={},fail={},redo=0,live=false,okAt=0,twice='',twiceSeen=false,shown={};try{B=JSON.parse(kept_.getItem(KEYB))||{}}catch{}
for(const i in B){if(!dirty[i])delete B[i];else for(const k in B[i])if(dirty[i][k]===undefined)delete B[i][k]}
// drafts left on this device by an earlier visit: these wait a moment longer before they may make a new document
const carried=new Set(Object.keys(dirty)),tick=()=>performance.now();
const err=c=>Object.assign(new Error(c),{code:c}),eq=(a,b)=>a===b||JSON.stringify(a??null)===JSON.stringify(b??null),plain=o=>JSON.parse(JSON.stringify(o));
const within=(p,ms=LIMIT)=>new Promise((y,n)=>{const t=setTimeout(()=>n(err('slow')),ms);Promise.resolve(p).then(v=>{clearTimeout(t);y(v)},e=>{clearTimeout(t);n(e)})});
export const BOTH='\n\n(Below is what was saved from another device. Both are kept.)\n\n';
const holds=(a,b)=>a===b||a.startsWith(b)||a.endsWith(b);
// two texts for one field: if one already holds the other it is kept alone, otherwise both are kept, word for word
export function both(mine,theirs){const m=String(mine??''),t=String(theirs??''),a=m.trim(),b=t.trim();if(!b||holds(a,b))return m;if(!a||holds(b,a))return t;return m.replace(/\s+$/,'')+BOTH+t.replace(/^\s+/,'')}
async function read(ref){const s=await within(ref.get()),ex=typeof s.exists==='function'?!!s.exists():!!s.exists;return{ex,cur:ex?{...(s.data?.()||{})}:null,cached:s.metadata?.fromCache===true}}
// the running copy of each collection, and whether it came from the store itself or from the cache. Each room that listens to a collection reports here
const run={};export const seen=(col,s)=>{try{const o={};s.docs.forEach(x=>o[x.id]=x.data());run[col]={live:s.metadata?.fromCache!==true,docs:o}}catch{}};
async function real(path){const [col,id]=path.split('/'),r=await read(db.doc(path)),c=run[col];return r.cached&&c?.live?{ex:id in c.docs,cur:c.docs[id]?{...c.docs[id]}:null,cached:false}:r}
const simple=o=>Object.keys(o).every(k=>/^[A-Za-z_][A-Za-z0-9_]*$/.test(k));
// change: the fields to write. base: what each field held when this device began to change it (a field left out means not known).
// prose: fields of running text. drop: fields to take away. whole: the document to make if none is stored. fresh: a new id, so nothing can be stored yet.
const obj=o=>!!o&&typeof o==='object'&&!Array.isArray(o),shed=(a,t)=>obj(a)&&obj(t)&&Object.keys(t).some(k=>!(k in a)||shed(a[k],t[k]));
export async function write(path,{change={},base={},prose=[],drop=[],whole,stamp,fresh,known}={}){if(!db)throw err('off');const ref=db.doc(path),made=()=>plain({...(whole||change),...stamp});
  if(fresh){await within(ref.set(made()));return{final:{...change},both:[],theirs:{},made:true}}
  const can=typeof ref.update==='function',r=known||await real(path);if(r.cached)throw err('unread');
  if(!r.ex){await within(ref.set(made()));return{final:{...change},both:[],theirs:{},made:true}}
  const out={},final={},kept=[],theirs={};
  for(const k in change){const mine=change[k],t=r.cur[k];final[k]=mine;if(eq(mine,t))continue;
    if(prose.includes(k)&&typeof mine==='string'&&typeof t==='string'&&t.trim()&&!(k in base&&String(base[k]??'')===t)){const m=both(mine,t);if(m!==mine){kept.push(k);theirs[k]=t;final[k]=m}if(m===t)continue;out[k]=m;continue}
    out[k]=mine}
  // a field emptied here is taken away, unless its words were changed on another device meanwhile: then those are kept
  const gone=drop.filter(k=>{if(!(k in r.cur))return false;const t=r.cur[k];if(prose.includes(k)&&typeof t==='string'&&t.trim()&&!(k in base&&String(base[k]??'')===t)){kept.push(k);theirs[k]=t;final[k]=t;return false}return true});
  // two texts are only ever joined on a read made just now, never on the running copy alone
  if(kept.length&&r.soft)throw err('unread');
  if(!Object.keys(out).length&&!gone.length)return{final,both:kept,theirs,same:true};
  // update() joins an object with the one stored, so a part taken away inside it would stay. Such a field goes with the whole document
  if(can&&!gone.length&&simple({...out,...stamp})&&!Object.keys(out).some(k=>shed(out[k],r.cur[k])))await within(ref.update(plain({...out,...stamp})));
  else{if(r.soft)throw err('unread');const w={...r.cur,...out,...stamp};gone.forEach(k=>delete w[k]);await within(ref.set(plain(w)))}
  return{final,both:kept,theirs}}
export const wipe=path=>{if(!db)throw err('off');return within(db.doc(path).delete())},kept=()=>run,forget=id=>{for(const i of id?[id]:Object.keys({...docs,...dirty}))for(const o of[docs,dirty,B,fail])delete o[i];keep();mk=null};
// a draft from before bases were kept: running text is told apart from lists and settings by its look
const wordy=(k,v)=>typeof v==='string'&&!/^(turns|finds)$/.test(k)&&/\S\s+\S/.test(v)&&!/^[[{]/.test(v.trim());
// the box on screen takes a new value without being replaced, and the cursor stays where it was
const patch=(k,v)=>document.querySelectorAll('[data-pf]').forEach(e=>{if(e.dataset.pf!==k||e.value===v)return;const f=e===document.activeElement,a=e.selectionStart,z=e.selectionEnd;e.value=v;if(f&&a!=null)try{e.setSelectionRange(a,z)}catch{}});
// words that arrive from the store fill a box that has no unsaved words of its own. A box that holds the cursor only ever grows
const fill=()=>document.querySelectorAll('textarea[data-pf]').forEach(e=>{const k=e.dataset.pf,[id,f]=k.split('|');if(dirty[id]?.[f]!==undefined)return;const v=String(docs[id]?.[f]??'');if(e.value===v)return;if(e===document.activeElement){if(!e.value||!v.startsWith(e.value))return;shown[k]=v}patch(k,v)});
// fast: the page is closing, so there is no time to read first. Then the running copy stands in for the read, if it is a real one and the store can update
async function push(id,fast){going[id]=1;const d={...dirty[id]},b=B[id]||{},base={},prose=[];for(const k in d){if(b[k]){base[k]=b[k][0];if(b[k][1])prose.push(k)}else if(wordy(k,d[k]))prose.push(k)}tell();
  try{const ref=db.doc('practice/'+id);let known=fast&&live&&docs[id]&&typeof ref.update==='function'?{ex:true,cur:docs[id],cached:false,soft:true}:null;
    if(!known){known=await real('practice/'+id);if(!known.ex&&!known.cached&&carried.has(id)&&tick()-okAt<SETTLE)throw err('unread')}
    const r=await write('practice/'+id,{change:d,base,prose,known,stamp:{saved:iso(Date.now())}});
    carried.delete(id);delete fail[id];delete going[id];docs[id]={...docs[id],...r.final,...(r.same?{}:{saved:iso(Date.now())})};let m=false;
    for(const k in d){const now=dirty[id]?.[k];if(now===undefined)continue;const F=r.final[k];
      if(r.both.includes(k)){m=true;const N=both(now,r.theirs[k]);patch(id+'|'+k,N);if(N===F){delete dirty[id][k];if(B[id])delete B[id][k]}else{dirty[id][k]=N;(B[id]??={})[k]=[F,1]}}
      else if(eq(now,d[k])){delete dirty[id][k];if(B[id])delete B[id][k]}
      else(B[id]??={})[k]=[F??null,b[k]?b[k][1]:prose.includes(k)?1:0]}
    if(dirty[id]&&!Object.keys(dirty[id]).length){delete dirty[id];delete B[id]}keep();mk=null;if(m){twice=TWICE;twiceSeen=false}
    tell(m||Object.keys(dirty).length?'':'Saved.');if(dirty[id])flush()}
  catch(e){delete going[id];const n=fail[id]?.n||0,u=e?.code==='unread';fail[id]={n:n+1,unread:u,at:tick()+(u?Math.min(30000,1500*2**n):WAITS[Math.min(n,WAITS.length-1)]*1000)};tell();plan()}}
// each document saves on its own, so one that cannot save does not hold the others back. A failed one waits, then tries again by itself
const plan=()=>{clearTimeout(redo);const t=Math.min(...Object.keys(dirty).filter(i=>fail[i]&&!going[i]).map(i=>fail[i].at));if(isFinite(t))redo=setTimeout(flush,Math.max(60,t-tick()+30))};
function flush(fast){clearTimeout(timer);if(st!=='ok'||!db)return tell();const t=tick();let n=0;for(const id of Object.keys(dirty)){if(going[id])continue;if(!Object.keys(dirty[id]).length){delete dirty[id];delete B[id];continue}if(fail[id]&&fail[id].at>t)continue;n++;push(id,fast===true)}for(const i in fail)if(!dirty[i])delete fail[i];plan();if(!n&&!Object.keys(going).length)tell()}
const retry=()=>{for(const i in fail)fail[i].at=0;flush()};
// where a draft starts from: what the box showed before the first change, or what the store last gave
const begin=(id,f,typed,k)=>{const o=B[id]??={};if(dirty[id]?.[f]===undefined)o[f]=[(typed?shown[k]:undefined)??docs[id]?.[f]??null,typed?1:0];else if(o[f])o[f][1]=typed?1:0;delete shown[k]};
export const listen=el=>{const see=e=>{const k=e.target.dataset?.pf;if(k&&shown[k]===undefined){const [id,f]=k.split('|');if(dirty[id]?.[f]===undefined)shown[k]=e.target.value}};el.addEventListener('focusin',see);el.addEventListener('beforeinput',see);el.addEventListener('focusout',e=>{const k=e.target.dataset?.pf;if(k)delete shown[k]});
  el.addEventListener('input',e=>{const k=e.target.dataset?.pf;if(!k)return;const [id,f]=k.split('|'),t=e.target;begin(id,f,t.tagName==='TEXTAREA'||t.tagName==='INPUT'&&t.type==='text',k);(dirty[id]??={})[f]=t.value;keep();mk=null;if(twiceSeen)twice='';tell('Not saved yet.');clearTimeout(timer);timer=setTimeout(flush,1200)})};
// p says the value is running text, to be kept beside newer words rather than replace them
export const set=(id,f,v,p)=>{begin(id,f,p?1:0,id+'|'+f);(dirty[id]??={})[f]=v;keep();mk=null;clearTimeout(timer);timer=setTimeout(flush,200)},also=(id,o)=>{for(const f in o)begin(id,f,0,id+'|'+f);Object.assign(dirty[id]??={},o);keep()},all=()=>{const o={...docs};for(const i in dirty)o[i]={...o[i],...dirty[i]};return Object.entries(o)};
export const ctx=()=>H();
export const ready=()=>st==='ok';
export{val,note,flush,gates,looks,LQ,inside,field,status};
const hold=keeper(KEY,true),holdB=keeper(KEYB,true),keep=()=>{const a=hold(dirty),b=holdB(B);room=a&&b};
const typing=()=>{const a=document.activeElement;return!!(a&&/^(TEXTAREA|INPUT|SELECT)$/.test(a.tagName)&&$('lib').contains(a))};
export function init({V,show,redraw,ctx,done}){H=ctx;Object.assign(V,{mo:moonView,lk:()=>H().empty?.('lk')||lookView(),lb:lookOne,cy:cycleView,ga:gateView,cu:near});Ci.tapped('cy',d=>{const i=nextNine().p.findIndex(q=>Ci.noon(d)>=q.a&&Ci.noon(d)<q.b);if(i>=0&&i!==cp)document.querySelector(`.phs [data-pr="cp|${i}"]`)?.click()});Ci.tapped('mo',d=>{if(!cur)return;const i=phaseOf(cur,Ci.noon(d)+DAY/2);if(i!==ph)document.querySelector(`.phs [data-pr="ph|${i}"]`)?.click()});
  listen($('lib'));
  $('lib').addEventListener('submit',e=>{if(e.target.closest('.pf'))e.preventDefault()});
  $('lib').addEventListener('click',async e=>{const b=e.target.closest('[data-pr]');if(!b)return;const [a,x,y]=b.dataset.pr.split('|');
    if(a==='go'||a==='ph'||a==='now'){flush();at={};if(a==='go'){let m=moonAt(Date.now());for(let i=0;i<Math.abs(+x);i++)m=+x<0?prev(m):next(m);cur=m;ph=+y}else if(a==='ph')ph=+x;else cur=null;const l=document.querySelector('.tide')?.scrollLeft;redraw('mo');if(a==='ph')document.querySelector(`button[data-pr="ph|${x}"]`)?.focus({preventScroll:true})}
    if(a==='q'){at[x]=+y;const f=b.closest('.ask1');f.innerHTML=askIn(x,Fs[x]);f.classList.remove('nw');void f.offsetWidth;f.classList.add('nw');const q=f.querySelector('.aq,.askr');q.tabIndex=-1;q.focus({preventScroll:true});if(f.getBoundingClientRect().top<120)f.scrollIntoView({block:'center'})}
    if(a==='cp'){flush();cp=+x;redraw('cy');document.querySelector(`[data-pr="cp|${x}"]`)?.focus({preventScroll:true})}
    if(a==='gnew'){const t=$('gt').value.trim(),d=$('gd').value;if(!t||!d)return tell('Give it a name and a day.');if(st!=='ok')return tell();b.disabled=true;tell('Saving…');try{await write('practice/gate-'+Date.now().toString(36),{change:{kind:'gate',title:t,date:d,ask:$('gq').value.trim(),note:''},fresh:true});done?.('gf');said='';show('cy')}catch{b.disabled=false;tell('That did not save. Your words are still here. Try again in a moment.')}}
    if(a==='gdel'){if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Tap again to remove it and its notes';return}try{await wipe('practice/'+x);delete docs[x];delete dirty[x];delete B[x];delete fail[x];keep();mk=null;show('cy')}catch{tell('That did not work. Try again.')}}});
  $('lib').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('.obq')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
  const shut=()=>{if(twiceSeen){twice='';twiceSeen=false}flush()};
  addEventListener('pagehide',()=>flush(true));$('lib').addEventListener('close',shut);$('day')?.addEventListener('close',shut);addEventListener('online',retry);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();else if(Object.keys(fail).length)retry()})}
// new data redraws the room, but never while a box in it holds the cursor: that redraw waits until the cursor has left
export function open(d,redraw){db=d;if(!d){st='off';return}let owed=false,owedT=0;
  $('lib').addEventListener('focusout',()=>{if(!owed)return;clearTimeout(owedT);owedT=setTimeout(()=>{if(owed&&!typing()){owed=false;redraw()}},700)});
  db.collection('practice').onSnapshot(s=>{const o={};s.docs.forEach(x=>o[x.id]=x.data());docs=o;seen('practice',s);mk=null;const first=st!=='ok';st='ok';if(first)okAt=tick();live=s.metadata?.fromCache!==true;
    fill();if(typing())owed=true;else{owed=false;redraw()}tell(said);
    let go=first;if(live)for(const i in fail)if(fail[i].unread){fail[i].at=0;go=true}if(go&&Object.keys(dirty).length)flush()},()=>{if(st!=='ok'){st='off';tell()}})}
