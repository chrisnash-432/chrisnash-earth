// Today, as one picture: the sky of the day laid round a person's own birth chart, with a line for each close contact.
// The outer planets of the drawing are the sky, the inner ones are the birth chart. Without birth details only the sky is drawn.
// Where the planets are is astronomy (seen from Earth, seasonal zodiac). What a contact means is tradition, and says so.
import * as Sm from './symbols.js';
import * as K from './sky.js';
import * as Rd from './readings.js';
import * as Pi from './ping.js';
import * as Vo from './voice.js';
import * as Lk from './look.js';
import * as Sg from './signs.js';
const {DAY,mod,wrap}=K,{esc}=Rd,{SKYN,YR}=Rd.DX,$=i=>document.getElementById(i),D=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'long'});
const GL='☉☽☿♀♂♃♄♅♆♇',ZG='♈♉♊♋♌♍♎♏♐♑♒♓',TINT={0:'#ffd98a',60:'#86d6c2',90:'#ff9d7a',120:'#86d6c2',180:'#ff9d7a'};
const AG={...Pi.AG,60:['Helping','They work well together, if you give them something to do.']};
let pick=0,at=0,key='';
/* the closest contacts of a moment. The slow planets count for more, because they stay */
const lim=(i,g)=>i===1?6:g===60?1.5:3;
export function contacts(t){const c=Rd.get(),N=c.natal,now=SKYN.map(p=>K.lon(p,t)),o=[];
  for(let i=0;i<10;i++)for(let j=c.own?0:i+1;j<10;j++){if(c.own?c.MUSE&&j===1:i===1&&j<0)continue;let b=null;for(const g of[0,60,90,120,180]){const e=Math.abs(Math.abs(wrap(now[i]-(c.own?N[j]:now[j])))-g),l=lim(i,g);if(e<l&&(!b||e/l<b.r))b={i,j,g,e,r:e/l}}
    if(b)o.push({...b,own:c.own,s:b.r-(i>4?.35:0),n:`${i<2?'The '+SKYN[i]:SKYN[i]} ${Vo.verb(b.g)} ${c.own?'your birth '+SKYN[j]:(j<2?'the ':'')+SKYN[j]}`})}
  // one line for each planet of the sky, so that no single planet fills the list
  const seen=new Set;return o.sort((a,b)=>a.s-b.s).filter(q=>!seen.has(q.i)&&seen.add(q.i)).slice(0,3)}
/* the planet of the day, by its contact with the birth chart. A contact counts when it is exact that day: at noon it is no more than half a day of that planet's own movement away.
   First the slow five, because theirs is rare. Then the Moon, on the day she is new or full. Then the Sun, Mercury, Venus and Mars. Two at once: together first, then square and opposite, then the easy ones, then a contact with the birth Sun or Moon. Null on a day with none, and the weekday leads */
const RK={0:0,90:1,180:1,120:2,60:3};
export function exact(t){const c=Rd.get(),H=432e5,o=[];
  if(c.own)for(let i=0;i<10;i++){if(i===1)continue;const l=K.lon(SKYN[i],t),v=Math.abs(wrap(K.lon(SKYN[i],t+H)-K.lon(SKYN[i],t-H)))/2;for(let j=0;j<10;j++){if(c.MUSE&&j===1)continue;for(const g of[0,60,90,120,180]){const e=Math.abs(Math.abs(wrap(l-c.natal[j]))-g);if(e<=v)o.push({i,j,g,e,own:true,s:(i>4?0:100)+RK[g]*10+(j<2?0:5)+e,n:`${i?SKYN[i]:'The Sun'} ${Vo.verb(g)} your birth ${SKYN[j]}`})}}}
  o.sort((p,q)=>p.s-q.s);if(o[0]?.i>4)return o[0];
  const d=x=>wrap(K.lon('Moon',x)-K.lon('Sun',x)),u=d(t-H),v=d(t+H),w=x=>wrap(d(x)-180);if(u<0&&v>=0)return{i:1,moon:'new'};if(w(t-H)<0&&w(t+H)>=0)return{i:1,moon:'full'};
  return o[0]||null}
/* the drawing, in a box of 400. With a known birth time the rising point stands on the left, as in a printed chart */
export function wheel(t,L,hot=-1,small){const c=Rd.get(),own=c.own,now=SKYN.map(p=>K.lon(p,t)),asc=own&&!c.MUSE&&c.asc!=null?c.asc:null,base=asc??0,pt=(l,r)=>{const a=(l-base)*Math.PI/180;return[200-Math.cos(a)*r,200+Math.sin(a)*r]},f=p=>p.map(v=>v.toFixed(1)).join(' '),col=q=>Lk.c(TINT[q.g]);
  const RO=196,RZ=166,RT=own?141:128,RM=116,RB=94,RI=own?74:104,ln=(l,a,b,x)=>`<path d="M${f(pt(l,a))}L${f(pt(l,b))}" ${x}/>`,ring=(r,x='')=>`<circle cx="200" cy="200" r="${r}" ${x}/>`;
  const sym=(ch,p,z,x)=>`<text x="${p[0].toFixed(1)}" y="${p[1].toFixed(1)}" font-size="${z}" text-anchor="middle" dominant-baseline="central" ${x}>${ch}\uFE0E</text>`;
  let o=`<g fill="none" stroke="var(--edge)">${ring(RO)}${ring(RZ)}${own?ring(RM,'stroke-opacity=".6"'):''}${ring(RI)}</g>`;
  for(let s=0;s<12;s++)o+=ln(s*30,RZ,RO,'stroke="var(--edge)"')+ln(s*30,RI,RZ,'stroke="var(--line)" stroke-width=".7"')+sym(ZG[s],pt(s*30+15,181),small?19:17,'fill="var(--dim)"');
  if(!small)for(let d=0;d<360;d+=5)if(d%30)o+=ln(d,RZ,RZ+(d%10?3:5),'stroke="var(--edge)" stroke-width=".8"');
  if(asc!==null)o+=ln(asc,RI,RO,'stroke="var(--hot)" stroke-width="1.8"');
  // the contacts, drawn across the middle. Two planets in one place have no distance between them, so they are joined outside it
  L.forEach((q,m)=>{const on=hot<0||hot===m,a=now[q.i],b=own?c.natal[q.j]:now[q.j],x=`stroke="${col(q)}" stroke-width="${on?2.4:1.3}" opacity="${on?1:.45}" fill="none"`;o+=q.g?`<path d="M${f(pt(a,RI))}L${f(pt(b,RI))}" ${x}/>`:ln(b,own?RB+14:RI,own?RT-15:RT-15,x.replace(/stroke-width="[\d.]+"/,`stroke-width="${on?4:2.5}"`));if(q.g)for(const [l,r] of[[a,RT-15],[b,own?RB-13:RT-15]])o+=ln(l,RI,r,x+' stroke-dasharray="2 3"')});
  const lit=new Set(L.map(q=>q.i)),kin=new Set(L.map(q=>q.j));if(!own)kin.forEach(j=>lit.add(j));
  // symbols are nudged apart where planets crowd. The short tick keeps the true place
  const put=(A,r,z,sky)=>{const Q=A.map((l,i)=>({i,l:mod(l,360),s:mod(l,360)})).filter(q=>sky||!(q.i===1&&c.MUSE)).sort((x,y)=>x.l-y.l),n=Q.length,gap=(sky?z*62:z*80)/r;for(let k=0;k<60;k++)Q.forEach((x,i)=>{const y=Q[(i+1)%n],d=gap-mod(y.s-x.s+180,360)+180;if(d>0&&d<gap+40){x.s-=d/4;y.s+=d/4}});
    for(const q of Q){const p=pt(q.s,r),L1=sky?lit.has(q.i):kin.has(q.i),C=Lk.c(sky?PC[q.i]:'#c9cfcc');o+=ln(q.l,sky?RZ:RM,sky?RZ-6:RM-5,`stroke="${C}" stroke-width="1.5"`);
      o+=`<g ${small?'':`class="pb" data-dr="p:${SKYN[q.i]}" role="button" tabindex="0" aria-label="${sky?`${SKYN[q.i]} now, in ${Rd.SIGNS[Math.floor(q.l/30)]}`:`Your birth ${SKYN[q.i]}, in ${Rd.SIGNS[Math.floor(q.l/30)]}`}"`}><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(z*.62).toFixed(1)}" fill="var(--deep)" ${sky?'':`stroke="${L1?'var(--ink2)':'var(--edge)'}"`}/>${sym(GL[q.i],p,z,`fill="${sky?C:L1?'var(--ink)':'var(--dim)'}"`)}</g>`}};
  if(own)put(c.natal,RB,17,false);put(now,RT,small?25:23,true);
  return`<svg viewBox="0 0 400 400" ${small?'aria-hidden="true"':`role="group" aria-label="${own?'Today’s sky around your birth chart':'Today’s sky around the zodiac'}"`}>${o}</svg>`}
const PC=['#ffd08a','#e9e6dc','#cfc0b0','#f3dca6','#ef8a66','#efc9a0','#e8d49c','#9adcdc','#86a9f0','#b9a394'];
/* one contact, in a few words */
function when(q){if(q.i===1)return'The Moon moves on in a few hours.';if(q.i<5)return'A short visit, a few days at most.';
  if(!q.own)return'A slow meeting, shared by everyone alive.';const h=hit(q);if(!h)return'A slow visit, for weeks or months.';const d=Math.round((h.t-at)/DAY);return Math.abs(d)<1?'Exact today, and near for some weeks.':d>0?`Exact on ${D(h.t)}, and growing until then.`:`It was exact on ${D(h.t)}, and is easing now.`}
const hit=q=>[-1,0,1].flatMap(k=>YR.hits(new Date(at).getFullYear()+k)).filter(h=>!h.e&&h.i===q.i&&h.j===q.j&&h.an===q.g&&Math.abs(h.t-at)<120*DAY).sort((a,b)=>Math.abs(a.t-at)-Math.abs(b.t-at))[0];
function say(q){if(Pi.hard(at))return'<p>You marked this as a hard time or an ending, so nothing is read into the sky here.</p>';const a=SKYN[q.i],b=SKYN[q.j],T=Pi.TH,h=q.own&&q.i>4&&hit(q);
  return`${Sm.card(symOf(q))}<p>${q.own?a===b?`${a} stands for ${T[a]}. A checkpoint, by tradition.`:`${a} brings ${T[a]}. Your birth ${b} is ${T[b]}.`:`${Rd.up1(T[a])}, with ${T[b]}.`}</p><p class="tdw"><i>${AG[q.g][0]}.</i> ${AG[q.g][1]} ${when(q)}</p><button class="lk" data-dr="${h?'y:'+h.id:'p:'+a}">Read more</button>`}
const rows=L=>L.map((q,m)=>`<li style="--c:${Lk.c(TINT[q.g])}"><button data-tc="${m}" aria-expanded="${m===pick}">${esc(q.n)}${m===pick?'':Sm.line(symOf(q),1)}</button>${m===pick?`<div>${say(q)}</div>`:''}</li>`).join('');
let L=[];
/* t: the moment shown. Today it is now, any other day it is noon */
export function side(k,t,name){if(k!==key)pick=0;key=k;at=t;L=contacts(t);if(pick>=L.length)pick=0;const own=Rd.get().own;
  return`<section class="tds1"><h1>${name} in ${own?'your chart':'the sky'}</h1>${L.length?`<ul class="tdl">${rows(L)}</ul>`:`<p>${own?'No planet makes a close angle to your birth chart. A quiet sky.':'No close angles between the planets. A quiet sky.'}</p>`}${own?'':'<button class="big" data-dr="birth">Lay it over your birth chart</button>'}</section><section class="tds2"><h2>Of the day</h2>${Sg.six(k,'data-dr')}</section>`}
export function paint(){const w=$('dwheel');if(!w||!at)return;const c=Rd.get(),tm=new Date(at).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
  w.innerHTML=wheel(at,L,L.length>1?pick:-1)+`<p class="note">${c.own?`Outside, the sky at ${tm}. Inside, your birth chart.${c.MUSE?' Your birth time is a guess, so your Moon is left out.':c.asc!=null?` The bright line is your rising sign, ${Rd.SIGNS[Math.floor(c.asc/30)]}.`:''}`:`The sky at ${tm}.`} Seasonal zodiac.</p>`}
export const symOf=q=>Sm.of({i:q.i,j:q.j,g:q.g,own:!!q.own,at});
export const top=t=>{at=t;return contacts(t)};
export function init(){$('day').addEventListener('click',e=>{const b=e.target.closest('[data-tc]');if(!b)return;pick=+b.dataset.tc;const l=document.querySelector('.tdl');l.innerHTML=rows(L);l.querySelector(`[data-tc="${pick}"]`).focus({preventScroll:true});paint()});
  $('dwheel').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('.pb')){e.preventDefault();e.target.closest('.pb').dispatchEvent(new MouseEvent('click',{bubbles:true}))}})}
