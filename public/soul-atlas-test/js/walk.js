// The guided path: the year in review by season, then back through seven, nine and twelve years, and on to birth.
// The person's own words come first. The sky stays covered until they choose to look.
import * as Rd from './readings.js';
import * as Pr from './practice.js';
import * as Mp from './map.js';
const {YR,PL,NO,AN,SKYN}=Rd.DX,{esc,up1}=Rd,DAY=864e5,$=i=>document.getElementById(i);let H=null;
const D=(t,o)=>new Date(t).toLocaleDateString('en-GB',o||{day:'numeric',month:'long'}),my=t=>D(t,{month:'long',year:'numeric'}),W=['one','two','three','four','five','six','seven','eight','nine'];
const year=()=>{const L=Pr.looks().find(l=>l.k==='year');return L},south=()=>H().la<0;
let sc={};function turns(y){if(!sc[y]){const s=Rd.seasons(y);sc[y]=s}return sc[y]}
// the stretches of each walk, in the order they are walked
function steps(w){const n=Date.now();if(w==='year'){const l=year(),y=new Date(l.a).getFullYear(),t=turns(y),E=[l.a,...t,+new Date(y+1,0,1)],N=south()?['Summer','Autumn','Winter','Spring','Into summer']:['Winter','Spring','Summer','Autumn','Into winter'];
    // the last few days after the December turning point belong with the season before it
    return[0,1,2,3].map(i=>({id:`walk-year-${y}-${i+1}`,a:E[i],b:Math.min(n,i===3?E[5]:E[i+1]),n:N[i],i})).filter(s=>s.a<n)}
  // each round only asks for the years the shorter one did not reach, so nothing is asked twice
  const {ag,bday}=H(),A=Math.floor(ag(n)),R={seven:[0,7],nine:[7,9],twelve:[9,12]}[w],one=x=>({id:'walk-age-'+x,a:bday(x),b:Math.min(n,bday(x+1)),n:x?`Age ${x}`:'The first year',from:x,to:x});
  if(R)return Array.from({length:R[1]-R[0]},(_,i)=>A-R[0]-i).filter(x=>x>=0).map(one);
  const o=[];for(let hi=A-12;hi>=0;){const lo=Math.floor(hi/7)*7;o.push(lo===hi?one(lo):{id:`walk-ages-${lo}`,a:bday(lo),b:bday(hi+1),n:lo?`Ages ${lo} to ${hi}`:`Birth to ${hi+1}`,from:lo,to:hi});hi=lo-1}return o}
const LAD=['year','seven','nine','twelve','birth'],MAN={seven:7,nine:9,twelve:12};
// every stretch a round covers, including the ones an earlier round has already asked for
const whole=w=>w==='year'?steps(w):LAD.slice(1,LAD.indexOf(w)+1).flatMap(k=>steps(k).map((s,i)=>({...s,go:`wa:${k}|${i}`})));
export const wrote=s=>['happened','who','shifted','name'].some(f=>String(Pr.val(s.id,f)).trim());
export const ages=()=>whole('birth');
// every stretch with words in it, named or not, so the thread can carry it
export const seasons=()=>steps('year').map((s,i)=>({...s,go:'wa:year|'+i})),all=()=>[...seasons(),...ages()];
export const told=()=>H().own?all().filter(wrote).map(s=>({id:s.id,go:s.go,a:s.a,b:s.b,title:String(Pr.val(s.id,'name')).trim()||s.n})):[];
// every word written on the path, as plain sections, for taking it elsewhere
export const pages=()=>{const T=(id,f)=>String(Pr.val(id,f)).trim(),row=(id,l)=>l.map(([f,t])=>[t,T(id,f)]).filter(r=>r[1]),o=[];if(!H().own)return o;
  all().filter(wrote).sort((a,b)=>a.a-b.a).forEach(s=>o.push({title:T(s.id,'name')||s.n,when:range(s),rows:row(s.id,[['happened','What happened'],['who','Who mattered'],['shifted','What shifted']])}));
  LAD.filter(w=>steps(w).length).forEach(w=>{const id=endId(w),rows=row(id,[...asks(w),['name','Its name']]);if(rows.length)o.push({title:w==='year'?`Looking back on ${year().name}`:w==='birth'?'Looking back on the whole life so far':`Looking back on the last ${w} years`,when:'',rows})});return o};
const asks=w=>Pr.LQ[w]||[['returns','What keeps returning?',''],['finished','What is finished?',''],['room','What wants more room now?','']];
const range=s=>`${my(s.a)} to ${Date.now()-s.b<DAY?'now':my(s.b-DAY)}`;
const endId=w=>{if(w==='year')return year().id;const l=w==='birth'?null:Pr.looks().find(l=>l.k===w),s=whole(w).at(-1);return l&&Math.abs(l.a-s.a)<2*DAY&&!l.full?l.id:`walk-end-${w}-${w==='birth'?'all':new Date(s.a).getFullYear()}`};
const count=w=>{const S=steps(w);return[S.filter(wrote).length,S.length]};
// up to three slow events, the plainest first, each planet pair once
export function sky(s){const L=[],seen=new Set;for(let y=new Date(s.a).getFullYear();y<=new Date(s.b).getFullYear();y++)L.push(...YR.hits(y).filter(h=>!h.e&&h.t>=Math.max(s.a,H().bday(0)+40*DAY)&&h.t<s.b));
  return L.map(h=>({...h,w:(h.i===h.j?3:0)+(h.an===0?2:h.an===120?.4:1.5)+(h.j<2?1:0)+(h.i>5?.5:0)})).sort((a,b)=>b.w-a.w).filter(h=>{const k=h.i+'-'+h.j;return seen.has(k)?0:seen.add(k)}).slice(0,3).sort((a,b)=>a.t-b.t)}
const fk=h=>'fit_'+h.id.replace(/[^A-Za-z0-9]/g,'_'),ANS=[['yes','Yes'],['partly','Partly'],['no','No']],low=t=>t[0].toLowerCase()+t.slice(1);
export const say=h=>{const p=SKYN[h.i],q=SKYN[h.j];return h.i===h.j?`${p} ${h.an?'made an angle to':'came back to'} its own birth place. The tradition reads this as a checkpoint in ${PL[p].a}.`:`${up1(NO[h.i])} ${AN[h.k][5]} ${NO[h.j]}. ${p} stands for ${PL[p].a}. At its best that is ${low(PL[p].g)}, and when strained ${low(PL[p].h)}.`};
// a thread of beads: filled where there are words
function thread(w,at){const S=steps(w),n=S.length+1,X=i=>26+(i*(328/Math.max(1,n-1))),Y=i=>40-18*Math.sin(i/(n-1)*Math.PI);let d='';for(let k=0;k<=40;k++){const i=k/40*(n-1);d+=(k?'L':'M')+X(i).toFixed(1)+' '+Y(i).toFixed(1)}
  return`<svg class="wth" viewBox="0 0 380 64" role="img" aria-label="${at<S.length?`Stretch ${at+1} of ${S.length}`:'Standing back'}"><path d="${d}" fill="none" stroke="#dfe3e6" stroke-opacity=".35" stroke-width="1.5"/>${Array.from({length:n},(_,i)=>{const end=i===n-1,on=end?0:wrote(S[i]);return`<circle cx="${X(i)}" cy="${Y(i)}" r="${end?9:6}" fill="${on?'var(--hot)':'#0e191d'}" stroke="${on?'var(--hot)':'#dfe3e6'}" stroke-width="1.4"/>${i===at?`<circle cx="${X(i)}" cy="${Y(i)}" r="${end?14:11.5}" fill="none" stroke="var(--ink)" stroke-width="1.4"/>`:''}`}).join('')}</svg>`}
const F=(id,l,rows)=>Pr.field(id,l,rows);
export function home(){if(!H().own)return'<h2>Your path</h2><p>Add your birth details first, so the years can be counted from your birthday.</p><button class="big" data-k="birth">Add birth details</button>';
  const y=year(),card=(w,t,x)=>{const [a,n]=count(w),S=steps(w),f=S.findIndex(s=>!wrote(s)),go=f<0?S.length:f;return`<section class="wc"><h3>${t}</h3>${thread(w,a?go:-1)}<p>${x}</p><button class="big" data-k="wa:${w}|${go}">${a===0?'Begin':a<n?'Carry on':'Stand back and look'}</button>${a?`<p class="note">${a} of ${n} stretches have your words in them.</p>`:''}</section>`};
  const N=LAD.filter(w=>steps(w).length),T={year:[`${y.name} in review`,`Season by season, from January${Date.now()<y.b+DAY?' to now':''}. A few lines for each is plenty.`],seven:['The last seven years','One birthday year at a time, from now backwards.'],nine:['Nine years','Two years further back. Then you see the whole nine together.'],twelve:['Twelve years','Three years further back. Then you see all twelve.'],birth:['Back to birth','The rest, in sevens, all the way to the day you arrived.']};return`${Pr.backs('wa')}<h2>Your path</h2><p class="ld">You tell it first. Then the sky comes in beside it.</p>${N.map(w=>card(w,...T[w])).join('')}<button class="big" data-k="pt">See your whole story</button><p class="note">Any stretch can be passed over, without a reason. What you write stays in this browser, or locked in your account if you have one.</p>`}
export function step(arg){if(!H().own)return home();const [w,k]=arg.split('|'),S=steps(w),i=Math.min(+k||0,S.length);if(i>=S.length)return stand(w,S);const s=S[i],open=Pr.val(s.id,'sky')===1,L=open?sky(s):[],prev=S[i-1];
  const kid=s.to<14&&w!=='year',Q=kid?[['happened','What do you remember, or what have you been told?','A house, a smell, a person, a game.'],['who','Who was around you?',''],['shifted','What were you like?','']]:w==='year'?[['happened','What happened?','Homes, work, people, places. Whatever comes first.'],['who','Who mattered?',''],['shifted','What shifted in you?','']]:[['happened',s.from===s.to?'What was this year really about?':'What were these years really about?','Where you lived, what you gave yourself to.'],['who','Who mattered?',''],['shifted','What began, and what ended?','']];
  return`${thread(w,i)}<h2>${s.n}</h2><p class="ld">${range(s)}.</p>${w==='birth'&&!i?'<p class="note">Some years are harder to go back to. Pass over any of them, or stop here.</p>':''}${w!=='year'&&s.from===s.to&&s.from?`<p class="note">${Rd.RH.nineSay(s.a,s.b)}. In this app’s own reading, it opens in the ${Rd.RH.part(s.a).toLowerCase()}.</p>`:''}
  
  <form class="pf">${Q.map((f,j)=>F(s.id,f,j?2:4)).join('')}<label>Give it a name<small>A word or a few.</small><input data-pf="${s.id}|name" maxlength="90" value="${esc(Pr.val(s.id,'name'))}"></label></form>${Pr.status()}${Mp.events(s)}
  <section class="wsky"><h3>The sky, afterwards</h3>${!open?`<p>It is covered for now, so that it does not lead your memory. Uncover it when you have written what you want to.</p><button class="big" data-wa="sky|${s.id}">Uncover the sky</button>`:L.length?`${L.map(h=>{const v=Pr.val(s.id,fk(h));return`<article><h4>${SKYN[h.i]} ${h.an===0&&h.i===h.j?'came home':Rd.Voice.verb(h.an,2)} ${h.i===h.j&&h.an===0?'':h.i===h.j?'its birth place':'your birth '+SKYN[h.j]}</h4><small>Exact on ${D(h.t,{day:'numeric',month:'long',year:'numeric'})}</small><p>${say(h)}</p><div class="spoke" role="group" aria-label="Does anything here fit?"><p>Does anything here fit?</p>${ANS.map(([a,t])=>`<button data-wa="fit|${s.id}|${fk(h)}|${a}" aria-pressed="${v===a}">${t}</button>`).join('')}</div></article>`}).join('')}<p class="note">Dates are measured. Meanings come from astrology. A no is as useful as a yes.</p>`:'<p>No slow planet made a close contact with your chart in this stretch. That is worth knowing too.</p>'}</section>
  <div class="wnav">${i?`<button data-k="wa:${w}|${i-1}">${prev.n}</button>`:'<button data-k="wa">Your path</button>'}<button class="big" data-k="wa:${w}|${i+1}">${S[i+1]?S[i+1].n:'Stand back'}</button></div>`}
function stand(w,S){const id=endId(w),all=whole(w),o=w==='year'?S:[...all].reverse(),nx=LAD.slice(LAD.indexOf(w)+1).find(k=>steps(k).length),T={yes:0,partly:0,no:0};all.forEach(s=>Pr.val(s.id,'sky')===1&&sky(s).forEach(h=>{const v=Pr.val(s.id,fk(h));if(v)T[v]++}));const n=T.yes+T.partly+T.no;
  return`${thread(w,S.length)}<h2>Stand back</h2><p class="ld">${w==='year'?year().name+', all of it.':w==='birth'?'Your whole life so far, from the first years to this one.':`The last ${w} years together.`}</p><ul class="lst">${o.map(s=>`<li><button data-k="${s.go||`wa:${w}|${S.indexOf(s)}`}"><time>${w==='year'?esc(s.n):new Date(s.a).getFullYear()}</time><span>${esc(String(Pr.val(s.id,'name')).trim()||String(Pr.val(s.id,'happened')).trim().slice(0,70)||'Not written')}</span></button></li>`).join('')}</ul>
  ${n?`<p>You said yes to ${T.yes}, partly to ${T.partly} and no to ${T.no}. The meanings are broad, so some would fit by luck.</p>`:''}
  <form class="pf">${asks(w).map(f=>F(id,f,4)).join('')}<label>A name for the ${w==='year'?'year':w==='birth'?'life so far':w+' years'}<input data-pf="${id}|name" maxlength="90" value="${esc(Pr.val(id,'name'))}"></label></form>${Pr.status()}
  ${w==='year'?'<p class="note">What you carry will be waiting for you on the page for the next new moon.</p>':''}<div class="wnav"><button data-k="wa">Your path</button>${nx?`<button class="big" data-k="wa:${nx}|0">${{seven:'The last seven',nine:'On to nine',twelve:'On to twelve',birth:'Back to birth'}[nx]}</button>`:'<button class="big" data-k="cy">Look ahead</button>'}</div>`}
export function init({V,redraw,ctx}){H=ctx;V.wa=a=>a?step(a):home();
  $('lib').addEventListener('click',e=>{const b=e.target.closest('[data-wa]');if(!b)return;const [a,id,f,v]=b.dataset.wa.split('|'),k=Rd.get().trail.at(-1);if(a==='sky'){Pr.set(id,'sky',1);redraw(k);const h=document.querySelector('.wsky h3');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
    if(a==='fit'){Pr.set(id,f,v);b.parentElement.querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q===b))}})}
// has this year been looked back on yet?
export const due=()=>{if(!H?.().own)return null;const m=new Date().getMonth();if(m>0&&m<11)return null;const [a,n]=count('year');return a<n?{y:year().name,a}:null};
