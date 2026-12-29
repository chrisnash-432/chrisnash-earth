// Find a fitting day (fd): choose a part of life and what the day is for, and see three days with the reasons for each.
// The times are astronomy, from the person's own chart where there is one. What they are said to suit is tradition,
// so every day shows its reasons in full, no day is called bad, and nothing is given a score.
// Rule kept here: a sign may open a question, it may not close a decision. Nothing large, binding or medical is offered a day.
import * as K from './sky.js';
import * as Rd from './readings.js';
import * as Pr from './practice.js';
import * as Vo from './voice.js';
import {AREA} from './map.js';
import * as Cm from './compass.js';
import {planet} from './signs.js';
const {esc}=Rd,{SKYN}=Rd.DX,DAY=864e5,HOUR=36e5,$=i=>document.getElementById(i);
const iso=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')},noon=s=>+new Date(s+'T12:00'),hm=t=>new Date(t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}),D=(t,o)=>new Date(t).toLocaleDateString('en-GB',o||{weekday:'long',day:'numeric',month:'long'}),nice=l=>l.length>1?l.slice(0,-1).join(', ')+' and '+l.at(-1):l[0]||'';
const TH=p=>p==='Sun'||p==='Moon'?'the '+p:p,up=s=>s[0].toUpperCase()+s.slice(1),ORD=['first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth'];
// what each helping planet is said to bring to an act
const WHY={Sun:'warmth and a clear centre',Moon:'feeling and care',Mercury:'words and figures',Venus:'love, taste and worth',Mars:'starting and courage',Jupiter:'openness and trust',Saturn:'patience and careful work',Uranus:'fresh air',Neptune:'dream and stillness'};
// each part of life: its houses, what the planets and the Moon are said to say about it, a real question that comes first,
// and what a day can be for: name, helping planet, quarters of the Moon (0 plant, 1 tend, 2 share, 3 gather)
export const LIFE={
love:{h:[7],p:'Venus speaks of love, and of what each person values. The seventh house is the place of the other person.',m:'The growing Moon is linked with drawing closer, and the full Moon with saying what is true. The thinning Moon suits forgiving.',q:'Is it a good time for them too? The sky says nothing about what the other person feels.',
  do:{time:['Spend time together','Venus',[1,2]],talk:['Have an honest talk','Mercury',[2]],reach:['Invite someone','Jupiter',[0,1]],mend:['Say sorry or mend something','Venus',[3]]}},
home:{h:[4],p:'The Moon herself looks after home. The fourth house is the root of the chart: family, land and ancestors.',m:'She is at home here in every quarter. The growing Moon is linked with making and planting, the thinning Moon with clearing out.',q:'Who shares this home, and does the day suit them?',
  do:{begin:['Start something at home','Mars',[0]],care:['Care for the house or garden','Venus',[1]],gather:['Bring the family together','Jupiter',[2]],clear:['Clear out','Saturn',[3]]}},
work:{h:[10],real:1,p:'Saturn speaks of time, craft and what you take responsibility for. The tenth house is the top of the chart, where work is seen.',m:'The new Moon is linked with starting, the growing Moon with steady effort, the full Moon with showing it, and the thinning Moon with finishing.',q:'Is there a deadline, who else is involved, and how rested will you be?',
  do:{begin:['Start a piece of work','Mars',[0]],deep:['Do deep, careful work','Saturn',[1]],talk:['Have a work talk','Mercury',[2]],show:['Show or offer your work','Jupiter',[2]],finish:['Finish and hand over','Saturn',[3]]}},
money:{h:[2],real:1,p:'Venus speaks of worth, and Jupiter of openness and plenty. The second house is what you live on.',m:'The growing Moon is linked with building up, the full Moon with asking, and the thinning Moon with settling and clearing.',q:'What is due, and what do the real figures say? They come before any sign.',
  do:{plan:['Make or review a plan','Saturn',[0,1]],look:['Sit down with the figures','Mercury',[3]],ask:['Send an invoice or ask for payment','Jupiter',[2]],talk:['Talk about money','Mercury',[2]],clear:['Tidy the accounts','Saturn',[3]]}},
body:{h:[6],p:'Mars speaks of strength and effort. The sixth house is daily work and the care of the body.',m:'The growing Moon is linked with building strength, and the thinning Moon with rest.',q:'How does your body feel, and did you sleep? Listen to that first.',
  do:{begin:['Begin a gentle habit','Mars',[0]],move:['Move and get outside','Mars',[1,2]],rest:['Rest','Moon',[3]]}},
make:{h:[5],p:'The Sun speaks of what you do for the joy of being yourself. The fifth house is play, children and creative work.',m:'The new Moon is linked with the first idea, the growing Moon with practice, and the full Moon with showing it.',q:'When will you have a clear stretch of time?',
  do:{begin:['Start making something','Sun',[0]],craft:['Practise the craft','Venus',[1]],show:['Show or perform it','Sun',[2]],play:['Play','Venus',[2,3]]}},
learn:{h:[3,9],p:'Mercury speaks of words and near things, Jupiter of the wide view. The third house is learning close by, the ninth is travel and teaching.',m:'The new Moon is linked with opening a book, the growing Moon with study, and the full Moon with teaching what you know.',q:'What do you want to be able to do once you have learned it?',
  do:{begin:['Begin a subject','Mercury',[0]],study:['Study','Mercury',[1]],teach:['Teach or write','Jupiter',[2]],plan:['Plan a journey','Jupiter',[0,1]]}},
friends:{h:[11],p:'Uranus speaks of fresh air and of meeting as equals. It was found in 1781, so this link is a modern one. The eleventh house is friends and shared hopes.',m:'The growing Moon is linked with reaching out, and the full Moon with gathering.',q:'Who have you been missing?',
  do:{reach:['Reach out to someone','Mercury',[0,1]],gather:['Bring people together','Venus',[2]],help:['Give someone a hand','Jupiter',[2,3]]}},
spirit:{h:[12],p:'Neptune speaks of dream and stillness. It was found in 1846, so this link is a modern one. The twelfth house is solitude and what is hidden.',m:'The thinning Moon and the dark before the new Moon are linked with going inward.',q:'Where can you be quiet, with nobody needing you?',
  do:{begin:['Begin a practice','Sun',[0]],sit:['Sit in silence','Moon',[3]],write:['Write and listen inward','Mercury',[3]],let:['Let something go','Saturn',[3]]}}};
const QW=['The Moon is newly growing. This is the planting quarter.','The Moon is growing towards full. This is the tending quarter.','The Moon is past full. This is the sharing quarter.','The Moon is thinning towards dark. This is the gathering quarter.'];
const AN=[0,60,120].map(a=>[a,Vo.verb(a)]),LEN={4:'Four weeks',12:'Three months'},NOT={work:'Resigning, signing or taking a post',money:'Investing, borrowing, signing or a large purchase',body:'Tests, treatment, surgery or medicine'};
let C=null,X=null,fit={key:'',id:'',a:'',w:'',len:4,page:0};
// every moment in a stretch when a moving body meets a place in the birth chart, or stands at an easy angle to it
function touches(p,q,a,b,st){const o=[];let t=a,l=K.lon(p,t);while(t<b){const u=Math.min(t+st,b),m=K.lon(p,u);for(const [g,v] of AN)for(const s of g?[g,-g]:[g]){const x=K.wrap(l-q-s),y=K.wrap(m-q-s);if((x<0)===(y<0)||Math.abs(x-y)>40)continue;let i=t,j=u;for(let n=0;n<14;n++){const c=(i+j)/2;(K.wrap(K.lon(p,c)-q-s)<0)===(x<0)?i=c:j=c}o.push([j,v])}t=u;l=m}return o}
// the sign that holds a house of this chart, counting whole signs from the rising one; null when the birth time is not known
const houses=a=>{const g=Rd.get();return g.own&&!g.MUSE&&g.asc!==null&&g.asc!==undefined?LIFE[a].h.map(h=>[h,(Math.floor(((g.asc%360)+360)%360/30)+h-1)%12]):[]},inSign=(p,t)=>Math.floor((((K.lon(p,t)%360)+360)%360)/30);
const memo={};
export function days(area,w,from,weeks){const {own,natal,MUSE,asc}=Rd.get(),key=[area,w,from,weeks,own&&natal.map(x=>x.toFixed(2)).join(),MUSE,asc].join('|');if(memo[key])return memo[key];
  const [,P,Q]=LIFE[area].do[w],T=[...new Set([P,...AREA[area][2]])],HS=houses(area),d0=new Date(from+'T00:00'),L=Array.from({length:weeks*7},(_,i)=>{const a=+new Date(d0.getFullYear(),d0.getMonth(),d0.getDate()+i),b=+new Date(d0.getFullYear(),d0.getMonth(),d0.getDate()+i+1);return{k:iso(a+DAY/2),a,b,r:[],n:0}}),A=L[0].a,B=L.at(-1).b,on=t=>L.find(d=>t>=d.a&&t<d.b);
  if(own)for(const q of T){if(MUSE&&q==='Moon')continue;const j=SKYN.indexOf(q);for(const [t,v] of touches('Moon',natal[j],A,B,6*HOUR)){const d=on(t),h=new Date(t).getHours();if(!d)continue;d.r.push(`The Moon ${v} your birth ${q} at ${hm(t)}.`);d.n+=h>=7&&h<21?2:1}
    for(const p of['Sun','Mercury','Venus','Mars'])for(const [t,v] of touches(p,natal[j],A,B,DAY)){const d=on(t);if(d){d.r.unshift(`${up(TH(p))} ${v} your birth ${q} on this day.`);d.n+=3}}}
  let m=Pr.moonAt(A);for(const d of L){const t=(d.a+d.b)/2;while(t>=m.q[4])m=Pr.moonAt(m.q[4]+DAY);let q=0;for(let i=3;i>=0;i--)if(t>=m.q[i]){q=i;break}
    for(const [h,s] of HS)if(inSign('Moon',t)===s){d.r.push(`The Moon is in your ${ORD[h-1]} house, the place of ${AREA[area][0].toLowerCase()}.`);d.n+=2;break}
    if(Q.includes(q)){d.r.push(QW[q]);d.n+=2}const wd=planet(d.k);if(T.includes(wd)){d.r.push(`${D(t,{weekday:'long'})} is the day of ${TH(wd)} in the old week.`);d.n+=1}}
  // a day needs two reasons, and the chosen days are kept apart so that they are a real choice; the one with the most behind it comes first
  const G=L.filter(d=>d.r.length>1).sort((x,y)=>y.n-x.n||x.a-y.a),out=[];while(G.length){const pick=[];for(let gap=3;gap>=1&&pick.length<3;gap--)for(const d of[...G]){if(pick.length===3)break;if(pick.every(p=>Math.abs(Math.round((p.a-d.a)/DAY))>=gap)){pick.push(d);G.splice(G.indexOf(d),1)}}out.push(pick)}
  return memo[key]={out,P,T,HS,total:out.flat().length}}
// where the planets of this part of life stand now, and where they stood at birth
function sky(a){const {own,natal,MUSE}=Rd.get(),t=Date.now(),S=K.SIGNS,HS=houses(a),out=[];
  for(const p of AREA[a][2]){const l=K.lon(p,t);let best=null;if(own)natal.forEach((q,j)=>{if(MUSE&&j===1)return;for(const [g,v] of[0,60,90,120,180].map(a=>[a,Vo.verb(a,3)])){const e=Math.abs(Math.abs(K.wrap(l-q))-g);if(e<(p==='Moon'?6:2.5)&&(!best||e<best.e))best={e,v,j}}});
    out.push(`<b>${up(TH(p))}</b> is in ${S[inSign(p,t)]} now${best?`, ${best.v} your birth ${SKYN[best.j]}`:''}.${own&&!(MUSE&&p==='Moon')?` At your birth ${p==='Moon'?'she':'it'} stood in ${S[Math.floor(natal[SKYN.indexOf(p)]/30)]}.`:''}`)}
  const m=Pr.moonAt(t);let q=0;for(let i=3;i>=0;i--)if(t>=m.q[i]){q=i;break}
  let next='';if(HS.length){const s=HS.map(h=>h[1]);let u=t;if(!s.includes(inSign('Moon',u))){for(let i=0;i<120&&!s.includes(inSign('Moon',u));i++)u+=6*HOUR;const h=HS.find(x=>x[1]===inSign('Moon',u))[0];next=` She next enters your ${ORD[h-1]} house, the place of ${AREA[a][0].toLowerCase()}, around ${D(u)}.`}else next=` She is in your ${ORD[HS.find(x=>x[1]===inSign('Moon',t))[0]-1]} house now, the place of ${AREA[a][0].toLowerCase()}.`}
  out.push(`<b>The Moon</b> is in ${S[inSign('Moon',t)]}, in her ${['planting','tending','sharing','gathering'][q]} quarter.${next}`);
  const who=HS.length&&natal?HS.flatMap(([h,s])=>SKYN.filter((p,j)=>Math.floor(natal[j]/30)===s).map(p=>[p,h])):[];
  if(who.length)out.push(`You were born with ${nice(who.map(([p,h])=>`<b>${TH(p)}</b> in the ${ORD[h-1]} house`))}.`);
  return`<ul class="now">${out.map(x=>`<li>${x}</li>`).join('')}</ul>`}
const already=k=>[...X.aims().filter(a=>(a.state||'open')==='open'&&a.rhythm==='day'&&a.from===k&&a.id!==fit.id).map(a=>a.title),...Pr.ctx().LIFE.filter(e=>e.planned&&String(e.start)===k).map(e=>e.title),...Pr.gates().filter(g=>g.date===k).map(g=>g.title)];
let said='';/* what the person typed, for the page and for the plan */export const name=t=>{said=t;fit.key=''};
function view(id){const [base,ar,wo]=String(id).split('|'),s=X.aims().find(a=>a.id===base);if(id!==fit.key)fit={key:id,id:s?base:'',a:AREA[ar]?ar:AREA[s?.area]?s.area:base==='new'&&AREA[X.area()]?X.area():'',w:LIFE[ar]?.do[wo]?wo:'',len:fit.len,page:0};
  const {own,MUSE}=Rd.get(),a=fit.a,w=fit.w,title=s?.title||(base==='new'?X.title():base==='any'?said:''),head=`<h2 class="pnt">Find a fitting day</h2>${title?`<p class="ld pnt">For “${esc(title)}”.</p>`:''}`,foot=`<div class="wnav"><button data-k="${s?'am:'+esc(base):'pn'}">${s?'Back to the seed':'Plan ahead'}</button><button data-k="home">Homebase</button></div>`;
  if(!a)return`${head}<p class="ld pnt">Which part of life is it for?</p><div class="spoke" role="group" aria-label="Part of life">${Cm.order().map(k=>`<button data-fd="a|${k}"><i style="background:${AREA[k][1]}"></i>${AREA[k][0]}</button>`).join('')}</div>${foot}`;
  const F0=LIFE[a],real=`<div class="keep first"><p><small>First, the real things</small>${F0.q}</p></div>`;let body='';
  if(w){const F=days(a,w,iso(Date.now()+DAY),fit.len),n=fit.page%Math.max(1,F.out.length),S=F.out[n]||[],rest=F.total-S.length,others=F.T.filter(p=>p!==F.P);
    body=S.length?`${S.map((d,i)=>{const h=already(d.k);return`<section class="fd${!n&&!i?' top':''}">${!n&&!i?'<small>The closest fit</small>':''}<h3>${D(noon(d.k))}</h3><ul>${d.r.map(r=>`<li>${r}</li>`).join('')}</ul>${h.length?`<p class="note">You already have this here: ${esc(h.join(', '))}.</p>`:''}<div class="acts"><button class="lk" data-fd="use|${d.k}">${s?'Give it this day':'Plant on this day'}</button><button class="lk" data-fd="open|${d.k}">Look at the day</button></div></section>`}).join('')}
      ${F.total<3?`<p class="note">Only ${F.total===1?'one day':'two days'} in this stretch ${F.total===1?'has':'have'} two reasons behind ${F.total===1?'it':'them'}.${fit.len===4?' Three months gives more choice.':''}</p>`:''}${F0.real?'<p class="note">Would you still do it on another day? If not, the day is not the reason to do it.</p>':''}${F.out.length>1?`<button data-fd="more" id="fdm">Show ${n===F.out.length-1?'the first three again':'other days'}</button>`:''}`:`<p>No day in this stretch has two reasons behind it. ${fit.len===4?'Try three months, or simply choose':'Simply choose'} the day that suits your life.</p>`;
    body+=`<details class="mre"><summary>How these were chosen</summary><p>For “${F0.do[w][0].toLowerCase()}”, astrology would look to ${TH(F.P)}, for ${WHY[F.P]}${others.length?`, and to ${nice(others.map(TH))}, who ${others.length>1?'look':'looks'} after this part of life`:''}. A day is shown when at least two of these fall on it: ${own?`the Moon, Sun, Mercury, Venus or Mars touches one of those places in your birth chart at an easy angle; `:''}${F.HS.length?`the Moon is in your ${nice(F.HS.map(h=>ORD[h[0]-1]))} house; `:''}the quarter of the Moon suits it; or it is that planet’s own weekday. The closest fit has the most behind it.</p><p>${F.total} of the next ${fit.len*7} days have two reasons or more${rest>0?', so these are not the only ones':''}. The times are astronomy, in the seasonal (tropical) zodiac. What they are good for is tradition, and nobody has shown that it works. Which act belongs to which planet and quarter is Soul Atlas’s own sorting.</p>${own&&MUSE?`<p>Your birth time is a guess, so houses and your birth Moon are left out.</p>`:''}</details>`}
  return`${head}<div class="fda" style="--c:${AREA[a][1]}"><h3>${AREA[a][0]}</h3><button class="lk" data-fd="a|">Another part of life</button></div>
  <p>${F0.p}</p><p>${F0.m}</p><details class="mre"><summary>What the sky holds for this now</summary>${sky(a)}<p class="note">In the seasonal (tropical) zodiac. Positions are measured, meanings are tradition.</p></details>${Cm.said(a)}
  ${real}<h3 class="mid">What is the day for?</h3><div class="spoke" role="group" aria-label="What the day is for">${Object.entries(F0.do).map(([k,q])=>`<button data-fd="w|${k}" aria-pressed="${k===w}">${q[0]}</button>`).join('')}</div>
  ${w?`<div class="rh fdl" role="group" aria-label="How far ahead">${Object.entries(LEN).map(([k,n])=>`<button data-fd="len|${k}" aria-pressed="${+k===fit.len}">${n}</button>`).join('')}</div>`:''}
  <div id="fdo" aria-live="polite">${body}</div>${NOT[a]?`<p class="note">${NOT[a]}? No day is offered for those here. ${a==='body'?'Take the first appointment you can get.':'Decide them on the facts, with someone who knows the field.'}</p>`:''}${own?'':'<p class="note">Add your birth details and the days will be read from your own chart too.</p><button data-k="birth">Add birth details</button>'}
  ${foot}<p class="note">In astrology these days are linked with what you chose. Any day you choose will do.</p>`}
export const door=(id,t)=>`<button type="button" data-k="fd:${esc(id||'new')}">${t||'Find a fitting day'}</button>`;
export function init(c,x){C=c;X=x;c.V.fd=view;Rd.HOME.fd='pn';
  $('lib').addEventListener('click',e=>{const b=e.target.closest('[data-fd]');if(!b)return;const [a,v]=b.dataset.fd.split('|');
    if(a==='open')return c.day(v);
    if(a==='use'){const t=fit.key.startsWith('any')?said:'';said='';return x.use(fit.id,v,fit.a,fit.key!=='new',t)}
    if(a==='a'){fit.a=v;fit.w='';fit.page=0;if(fit.key.startsWith('any'))fit.key='any|'+v}if(a==='w'){fit.w=v;fit.page=0}if(a==='len'){fit.len=+v;fit.page=0}if(a==='more')fit.page=(fit.page+1);
    const s=$('ltext').scrollTop;Rd.show('fd:'+fit.key,1);if(a!=='a')$('ltext').scrollTop=s;const n=$('lib').querySelector(`[data-fd="${CSS.escape(b.dataset.fd)}"]`);n?.focus({preventScroll:true});if(a==='w')$('fdo').scrollIntoView({block:'nearest'});if(a==='more')$('fdo').scrollIntoView({block:'start'})})}
