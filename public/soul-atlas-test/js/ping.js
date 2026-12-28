// When two planets meet, square, trine or face one another on the spiral, the moment pulses and sounds.
// The spiral shows the planets going round the Sun, so these angles are measured at the Sun, from the very places drawn. The sky map beside it measures from Earth.
// The note is the slower planet's own year, doubled until it can be heard. The second note is the interval the angle leaves of the whole circle.
import * as K from './sky.js';
import * as Rd from './readings.js';
import * as Pr from './practice.js';
import * as Hd from './hard.js';
import {chime,sound} from './moments.js';
import {tone} from './harmony.js';
const {esc}=Rd,DAY=864e5,YR=365.25*DAY,$=i=>document.getElementById(i),{wrap,mod}=K,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SLOW=['Jupiter','Saturn','Uranus','Neptune','Pluto'],N10=['Sun','Moon','Mercury','Venus','Mars',...SLOW],TINT={0:'#ffd98a',90:'#ff9d7a',120:'#86d6c2',180:'#ff9d7a'};
export const VERB={0:'meets',90:'square to',120:'trine to',180:'opposite'};
// 360 less the angle, beside 360
const NOTE={0:[1,'the same note twice'],90:[4/3,'a fourth'],120:[3/2,'a fifth'],180:[2,'an octave']};
const PAIRS=[...SLOW.flatMap((a,i)=>SLOW.slice(i+1).flatMap(b=>[0,90,120,180].map(g=>({a,b,g,slow:1})))),...[['Venus','Earth'],['Earth','Mars'],['Mars','Jupiter'],['Mars','Saturn']].map(([a,b])=>({a,b,g:0}))];
let C=null,cv=null,btn=null,live=[],prev=null,pt=0,lastNote=0,cap=null;
export const words=q=>`${q.a} ${VERB[q.g]} ${q.b}`;
export function play(q,v=.15){if(!sound.on)return;const f=tone(q.b),r=NOTE[q.g][0];chime(f,v,2.4);if(q.g===0)chime(f/2,v*.8,3);setTimeout(()=>chime(f*r,v*.9,2.6),170)}
const lonOf=v=>Math.atan2(-v.z,v.x)*180/Math.PI,D=(t,o)=>new Date(t).toLocaleDateString('en-GB',o||{day:'numeric',month:'long',year:'numeric'});
/* called on every frame, after the planets have been placed */
export function step(S,t,dt,on){if(!cv){if(!on)return;make()}
  if(cv.hidden===on){cv.hidden=btn.hidden=cap.hidden=!on;btn.textContent=sound.on?'Sound off':'Hear the planets'}if(!on){prev=null;live=[];return}
  const now={};for(const n of['Venus','Earth','Mars',...SLOW])now[n]=lonOf(S.B[n].pos);
  if(prev&&t!==pt){const jump=Math.abs(t-pt)/YR,sp=jump/Math.max(dt,.004),hit=[];
    if(jump<.5)for(const q of PAIRS){if(!q.slow&&(sp>.7||jump>.08))continue;for(const s of q.g===0||q.g===180?[1]:[1,-1]){const x=wrap(prev[q.a]-prev[q.b]-q.g*s),y=wrap(now[q.a]-now[q.b]-q.g*s);if((x<0)===(y<0)||Math.abs(x-y)>90)continue;if(live.some(l=>l.q===q&&l.s===s&&l.age<1.3))continue;hit.push({q,s,age:0,t:pt+(t-pt)*x/(x-y)})}}
    // the rarer the meeting, the more it counts, when several fall together
    hit.sort((a,b)=>SLOW.indexOf(b.q.a)-SLOW.indexOf(a.q.a));for(const h of hit.slice(0,2)){live.push(h);if(performance.now()-lastNote>110){lastNote=performance.now();play(h.q,h.q.slow?.15:.07)}}if(live.length>4)live=live.slice(-4)}
  prev=now;pt=t;draw(S,dt)}
function make(){cv=document.createElement('canvas');cv.id='ping';cv.setAttribute('aria-hidden','true');cv.hidden=true;btn=document.createElement('button');btn.id='pingb';btn.hidden=true;cap=document.createElement('p');cap.id='pingc';cap.hidden=true;document.body.append(cv,btn,cap);
  btn.addEventListener('click',()=>{sound.toggle();btn.textContent=sound.on?'Sound off':'Hear the planets';if(sound.on)play({b:'Saturn',g:120})})}
let clean=true,said='',ends=[];
function draw(S,dt){live=live.filter((l,i)=>(l.age+=dt*(i<live.length-1?2.4:1))<2.8);if(!live.length){if(!clean){cv.getContext('2d').clearRect(0,0,cv.width,cv.height);cap.textContent='';said='';clean=true;ends=[]}return}clean=false;
  const W=S.W,H=S.H,d=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d);cv.style.width=W+'px';cv.style.height=H+'px'}const g=cv.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);g.lineCap='round';
  const V=S.B.Sun.pos,P=(r,a,y=0)=>S.project(V.clone().set(Math.cos(a*K.R)*r,y,-Math.sin(a*K.R)*r)),sun=S.project(V),inn=q=>q.ok&&q.x>22&&q.x<W-22&&q.y>30&&q.y<H-22;
  for(const l of live){const {q}=l,al=Math.min(1,l.age/.12)*Math.pow(1-l.age/2.8,1.3),grow=calm?1:Math.min(1,l.age/.45),e=1-Math.pow(1-grow,3),c=TINT[q.g],w=q.slow?1:.6,L=[q.a,q.b].map(n=>{const p=S.B[n].pos,R=Math.hypot(p.x,p.z),a=lonOf(p);let end=null,out=true;for(let k=1;k<=60;k++){const z=P(R*k/60,a,p.y*k/60);if(!inn(z)){out=false;break}end=z}const top=out&&S.project(p.clone().setY(p.y+S.B[n].r));return{n,a,end:end||sun,here:out,px:top?Math.abs(top.y-end.y):0}});
    // a ring of light opening from the Sun, in the plane of the orbits
    if(!calm){const rr=3+l.age*15;g.globalAlpha=al*.5;g.strokeStyle=c;g.lineWidth=2.2*w;g.beginPath();let up=true;for(let k=0;k<=72;k++){const z=P(rr,k*5);if(!z.ok){up=true;continue}g[up?'moveTo':'lineTo'](z.x,z.y);up=false}g.stroke()}
    // a ray from the Sun through each planet, as far as the picture reaches
    for(const r of L){const x=sun.x+(r.end.x-sun.x)*e,y=sun.y+(r.end.y-sun.y)*e,h=g.createLinearGradient(sun.x,sun.y,x,y);h.addColorStop(0,c+'00');h.addColorStop(.35,c+'cc');h.addColorStop(1,c);g.globalAlpha=al;g.strokeStyle=h;g.lineWidth=(q.g?2:3.4)*w;g.beginPath();g.moveTo(sun.x,sun.y);g.lineTo(x,y);g.stroke();
      const pr=(r.here?r.px+4:5)+(calm?6:l.age*13);g.globalAlpha=al*.9;g.lineWidth=1.6;g.strokeStyle=c;g.beginPath();g.arc(x,y,pr,0,7);g.stroke();if(!r.here){g.fillStyle=c;g.beginPath();g.arc(x,y,3.2,0,7);g.fill()}}
    // the angle itself, swept at the Sun
    if(q.g){const a=L[1].a,b=wrap(L[0].a-a)*e;g.globalAlpha=al;g.strokeStyle=c;g.lineWidth=2;g.beginPath();for(let k=0;k<=36;k++){const z=P(7,a+b*k/36);g[k?'lineTo':'moveTo'](z.x,z.y)}g.stroke()}
    // names at the ends, kept apart when the two stand together
    g.font='500 14px "Hanken Grotesk",sans-serif';g.shadowColor='#05080a';g.shadowBlur=6;g.fillStyle='#f3ece0';g.globalAlpha=Math.min(1,al*1.4);if(l===live.at(-1)){ends=[];L.forEach((r,k)=>{const right=r.end.x>W-90,o=r.px+13,x=r.end.x+(right?-o:o),y=Math.max(44,Math.min(H-8,r.end.y+(q.g?5:k?15:-5)));g.textAlign=right?'right':'left';g.fillText(r.n,x,y);const w=g.measureText(r.n).width;ends.push([right?x-w-6:r.end.x-10,y-18,right?r.end.x+10:x+w+6,y+8])})}g.shadowBlur=0}
  g.globalAlpha=1;const l=live.at(-1),k=words(l.q)+l.t;if(k!==said){said=k;cap.innerHTML=`<b>${words(l.q)}</b><small>${D(l.t,{month:'long',year:'numeric'})}, ${NOTE[l.q.g][1]}</small>`}cap.style.opacity=Math.min(1,(2.8-l.age)*2)}

/* ---------- what the sky map is showing, in a few words ---------- */
export const TH={Sun:'who you are, and your purpose',Moon:'feeling, care and home',Mercury:'thought and speech',Venus:'love and beauty',Mars:'drive and courage',Jupiter:'growth and trust',Saturn:'limits, and what lasts',Uranus:'freedom and surprise',Neptune:'dream and longing',Pluto:'depth and renewal'};
export const AG={0:['Joined','The two act as one.'],90:['In tension','They pull against each other, and something has to move.'],120:['Flowing','They help each other along.'],180:['Face to face','Each shows the other what it is missing.']};
const MORE={'Saturn-Uranus':'Limits meet freedom. The old order and the new one test each other, until one gives way or both change.','Jupiter-Saturn':'Growth meets limits. A twenty-year beat of building, and of asking what is worth building.','Jupiter-Neptune':'Growth meets dream. Faith, art and big hopes, some of them too big to hold.','Jupiter-Pluto':'Growth meets depth. Ambition and influence, and the wish to change things from the root.','Neptune-Pluto':'Dream meets depth. A turning so slow that it colours a whole age.'};
const pair=(a,b)=>{const k=a+'-'+b;return Rd.CYC.find(c=>c[0]===k)?.[1]||MORE[k]||`${Rd.up1(TH[a])}, with ${TH[b]}.`};
let box=null,sig='',pick=0,list=[],tt=0,wait=0;
export const hard=t=>Pr.ctx().LIFE.some(e=>Hd.quiet(e)&&e.ta-20*DAY<=t&&(e.kind==='chapter'?e.tb:e.ta+20*DAY)>=t);
const natal=(q,t)=>[-1,0,1].flatMap(k=>Rd.YR.hits(new Date(t).getFullYear()+k)).filter(h=>!h.e&&h.i===q.i&&h.j===q.j&&h.an===q.an).sort((a,b)=>Math.abs(a.t-t)-Math.abs(b.t-t))[0];
function fill(){const q=list[pick]||list[0];if(!box)return;if(!q){box.innerHTML='';box.classList.add('none');return}box.classList.remove('none');const own=q.j>=0,a=N10[q.i],b=N10[own?q.j:q.k],same=own&&q.i===q.j,h=hard(tt),go=own?(x=>x?'y:'+x.id:'')(natal(q,tt)):`al:${q.i}.${q.k}.${q.an}.${Math.round(tt/DAY)}`;
  box.style.setProperty('--c',TINT[q.an]);box.innerHTML=`<b>${esc(q.n)}</b>${h?'<p>You marked this as a hard time or an ending, so nothing is read into the sky here.</p>':`<p>${same?`${a} stands for ${TH[a]}. A checkpoint, by tradition.`:own?`${a} brings ${TH[a]}. Your birth ${b} is ${TH[b]}.`:pair(a,b)}</p><small><i>${AG[q.an][0]}.</i> ${AG[q.an][1]}</small>${go?`<button data-go="${go}">Read more</button>`:''}`}`}
/* told by the sky map whenever it is drawn again: waits until the scrolling rests, so that it can be read */
export function themes(L,t,on){if(!box){if(!on)return;box=document.createElement('section');box.id='theme';box.setAttribute('aria-label','What the sky map is showing');document.body.append(box);box.addEventListener('click',e=>{const k=e.target.closest('[data-go]')?.dataset.go;if(k)Rd.show(k)})}
  box.hidden=!on;if(!on)return;tt=t;list=L;const k=L.slice(0,3).map(q=>q.n).join('|');if(k===sig)return;sig=k;pick=0;box.classList.add('wait');clearTimeout(wait);wait=setTimeout(()=>{fill();box.classList.remove('wait')},280)}
export const choose=i=>{pick=i;fill()};
export const boxes=(W,H)=>{const o=[...ends],h=rect();if(h)o.push([h.left-4,h.top-8,h.right+6,H]);if(live.length)o.push([W/2-130,40,W/2+130,100]);return o};
const rect=()=>box&&!box.hidden&&!box.classList.contains('none')?box.getBoundingClientRect():null;
/* ---------- the page behind it: two slow planets and the angle between them ---------- */
const root=(f,a,b)=>{const x0=f(a)<0;for(let i=0;i<24;i++){const m=(a+b)/2;(f(m)<0)===x0?a=m:b=m}return b};
function finds(lon,A,B,g,t,r){const o=[];for(const s of g===0||g===180?[1]:[1,-1]){const f=x=>wrap(lon(A,x)-lon(B,x)-g*s);let p=f(t-r);for(let x=t-r+6*DAY;x<=t+r;x+=6*DAY){const y=f(x);if((p<0)!==(y<0)&&Math.abs(p-y)<60)o.push(root(f,x-6*DAY,x));p=y}}return o.sort((a,b)=>a-b)}
const helio=(n,t)=>{const h=K.helio(n,t);return Math.atan2(h[1],h[0])*180/Math.PI};
function page(id){const [i,k,g,d]=id.split('.').map(Number),A=N10[i],B=N10[k],t=d*DAY;if(!A||!B||!NOTE[g])return'<h2>Not found</h2>';const {PL}=Rd.DX,E=finds(K.lon,A,B,g,t,1.5*YR),S=finds(helio,A,B,g,t,2.5*YR).sort((a,b)=>Math.abs(a-t)-Math.abs(b-t))[0],two=n=>`<h3>${n}</h3><p>${Rd.up1(PL[n].a)}.</p><div class="two"><p><small>At its best</small>${PL[n].g}</p><p><small>When strained</small>${PL[n].h}</p></div>`;
  return`<h2>${A} ${VERB[g]} ${B}</h2><p class="ld">${pair(A,B)}</p><p class="src">Tradition<span class="note">everyone alive then shared this sky</span></p><p><b>${AG[g][0]}.</b> ${AG[g][1]}</p>${two(A)}${two(B)}
  <h3>When it was exact</h3><p>${E.length?`From Earth, on ${E.map(x=>D(x)).join(', ').replace(/, ([^,]*)$/,' and $1')}.${E.length>1?' It came more than once because the planets seem to turn back and pass again.':''}`:'From Earth, it came close but was not exact.'}${S?` From the Sun, once, on ${D(S)}. That is the moment that pulses on the spiral.`:''}</p>
  <h3>How it sounds</h3><p>${B}’s own year, doubled until you can hear it, then ${g===0?'the same note again, because they stand together':`${NOTE[g][1]} above it`}. ${g===0?'':`An angle of ${g}° leaves ${360-g} of the circle’s 360 degrees, and that proportion is the interval. Kepler built his harmonies from cuts of the circle in the same way.`}</p><button class="big" data-hear="${B}|${g}">Hear it</button><div class="wnav">${LK[A+"-"+B]?`<button data-k="xa:e.${LK[A+"-"+B]}">Go deeper into this pair</button>`:""}<button data-k="p:${A}">${A}</button><button data-k="p:${B}">${B}</button><button class="big" data-k="li">My story</button></div>`}
const LK={'Uranus-Pluto':'upl','Uranus-Neptune':'une','Saturn-Pluto':'spl','Saturn-Neptune':'sne','Jupiter-Uranus':'jur','Jupiter-Saturn':'jsa','Saturn-Uranus':'sur','Neptune-Pluto':'npl','Jupiter-Neptune':'jne','Jupiter-Pluto':'jpl'};
export function init(V){V.al=page;$('lib').addEventListener('click',e=>{const b=e.target.closest('[data-hear]');if(!b)return;const [n,g]=b.dataset.hear.split('|');if(!sound.on)sound.toggle();if(btn)btn.textContent='Sound off';play({b:n,g:+g},.2)})}
