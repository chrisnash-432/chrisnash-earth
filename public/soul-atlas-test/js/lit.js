// The big turns of a life: Saturn, Jupiter and Uranus against their own birth places, and the Moon's nodes. The life wheel lights up where one falls, and the year page opens it.
// The dates are measured, found in the same way as the rounds in Rhythms find them. What a turn is taken to mean is tradition, said here in two sides and a question.
// It also places the planets round the year circle: the circle of the year is the Sun's own way through the zodiac, so a planet stands on it where the Sun stands when it is in that place.
// Asked for on 30 December 2026. Nothing here is stored.
import * as K from './sky.js';
import * as Rd from './readings.js';
import * as Pr from './practice.js';
import * as Hd from './hard.js';
const DAY=864e5,{esc}=Rd,p2=n=>String(n).padStart(2,'0'),iso=t=>{const d=new Date(t);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())},noon=k=>+new Date(k+'T12:00'),f=q=>q.toFixed(1);
const G=['☉','☽','☿','♀','♂','♃','♄','♅','♆','♇','☊'],N=['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'],V='\ufe0e';
const node=t=>((125.0445479-1934.1362891*((t-946728e6)/DAY/36525))%360+360)%360;
// kind: [name, planet, level 2 for the great ones and 1 for the quieter, what it is, what tradition says, what to ask of the past, what to ask of the future]
const SAT='Saturn takes about 29 and a half years to come round.',KIND={
  s0:['Saturn return',6,2,`Saturn is back where it stood when you were born. ${SAT}`,'Tradition reads it as a time of taking stock. Some feel it as weight, others as firm ground at last.','What became more serious around then, and what fell away?','What would you like to be standing on by then?'],
  s90:['Saturn, first quarter',6,1,`Saturn stands a quarter of the way round from its birth place. ${SAT}`,'Tradition reads it as effort, which can feel like a wall or like a first real step.','What asked for effort around then?','What will need steady work by then?'],
  s180:['Saturn half way round',6,2,`Saturn stands opposite its birth place. ${SAT}`,'Tradition reads it as a test of what has been built. It can feel like pressure, or like seeing clearly.','What did you see from the other side around then?','What would you like to look at honestly by then?'],
  s270:['Saturn, last quarter',6,1,`Saturn stands three quarters of the way round. ${SAT}`,'Tradition reads it as sorting: some things are finished, and some are worth carrying on.','What were you done with around then?','What might you be ready to finish by then?'],
  j0:['Jupiter return',5,2,'Jupiter is back where it stood when you were born. It takes about twelve years to come round.','Tradition reads it as growth and widening. That can be a door opening, or simply too much at once.','What got bigger around then?','Where would you like more room by then?'],
  n0:['Nodes return',10,2,'The places where the Moon’s path crosses the Sun’s are back where they were when you were born. They take about 18.6 years.','Tradition reads it as a question of direction. Some feel a pull, others feel lost for a while.','Which way were you facing around then?','Which way would you like to be facing by then?'],
  n180:['Nodes half way round',10,1,'The places where the Moon’s path crosses the Sun’s have changed sides since you were born. The whole round is about 18.6 years.','Tradition reads it as the old way and the new way pulling at once.','What pulled in two directions around then?','What may need weighing by then?'],
  u90:['Uranus, first quarter',7,1,'Uranus stands a quarter of the way round from its birth place. The whole round is about 84 years.','Tradition reads it as restlessness, which can free a person or scatter them.','What did you break away from around then?','Where do you want more freedom by then?'],
  u180:['Uranus half way round',7,2,'Uranus stands opposite its birth place. The whole round is about 84 years, so this comes once.','Tradition reads it as waking up to what has not been lived. It can feel like freedom or like unrest.','What woke up around then?','What have you not lived yet, that you would like to?'],
  u270:['Uranus, last quarter',7,1,'Uranus stands three quarters of the way round. The whole round is about 84 years.','Tradition reads it as loosening one’s hold, which can be a relief or a wrench.','What did you loosen your hold on around then?','What would you like to hold more lightly by then?'],
  u0:['Uranus return',7,2,'Uranus is back where it stood when you were born, once in about 84 years.','Tradition reads it as a whole round of freedom, seen from the end.','What did you see whole around then?','What would you like to see whole by then?']};
let ck='',ALL=[];
// every big turn from the third year to the ninetieth. A planet can pass the place three times while it seems to go back and forth, and that is one turn with a first and a last day
export function all(){const c=Pr.ctx();if(!c.own)return[];if(ck===c.birth+'')return ALL;ck=c.birth+'';const b=c.birth,o=[],scan=(k,fn,n,angs,step)=>{const m=[];for(let d=1095.75;d<90*365.25;d+=step)m.push([b+d*DAY,fn(b+d*DAY)]);
    for(const g of angs){let l=null;for(let i=1;i<m.length;i++){const x=K.wrap(m[i-1][1]-n-g),y=K.wrap(m[i][1]-n-g);if((x<0)===(y<0)||Math.abs(x-y)>=60)continue;const t=m[i-1][0]+(m[i][0]-m[i-1][0])*x/(x-y);if(l&&t-l.b<2.2*365*DAY){l.b=t}else o.push(l={k:k+g,a:t,b:t})}}},P=p=>t=>K.lon(p,t);
  scan('s',P('Saturn'),K.lon('Saturn',b),[0,90,180,270],12);scan('j',P('Jupiter'),K.lon('Jupiter',b),[0],8);scan('u',P('Uranus'),K.lon('Uranus',b),[0,90,180,270],15);scan('n',node,node(b),[0,180],20);
  return ALL=o.sort((x,y)=>x.a-y.a).map(x=>{const q=KIND[x.k];return{...x,name:q[0],p:q[1],lv:q[2],from:iso(x.a),to:iso(x.b),ch:Math.floor(x.a)}})}
export const num=n=>N.indexOf(n);
export const glyph=p=>G[p]+V;
// those that touch a day, a month or a year
export const at=(k,g)=>{const n=g==='d'?10:g==='m'?7:4,q=k.slice(0,n);return all().filter(x=>x.from.slice(0,n)<=q&&x.to.slice(0,n)>=q)};
const M=k=>new Date(noon(k)).toLocaleDateString('en-GB',{month:'long',year:'numeric'});
export const when=x=>{const a=M(x.from),b=M(x.to);return a===b?a:a.slice(-4)===b.slice(-4)?`${a.slice(0,-5)} to ${b}`:`${a} to ${b}`};
// the next one after the line in the middle, or the one before it
export const step=(k,g,d)=>{const n=g==='m'?7:4,q=k.slice(0,n),L=all().filter(x=>x.lv===2);return d>0?L.find(x=>x.from.slice(0,n)>q):L.findLast(x=>x.from.slice(0,n)<q)};
// what the person's own story holds within three months of a turn. Only what has a month is counted. Hard times and endings are never set beside the sky
const NEAR=91*DAY;
export const beside=x=>Pr.ctx().LIFE.filter(e=>!e.planned&&!Hd.quiet(e)&&String(e.start).length>=7&&e.ta>=x.a-NEAR&&e.ta<=x.b+NEAR);
export const card=(x,today)=>{const q=KIND[x.k],past=x.from<=today,B=past?beside(x):[];return`<article class="ltc l${x.lv}"><span class="ltg" aria-hidden="true">${glyph(x.p)}</span><div><h4>${q[0]}</h4><p class="note">${when(x)}</p><p>${q[3]}</p><p class="ltt">${q[4]}</p><p class="ltq">${past?q[5]:q[6]}</p>${B.length?`<p class="note">Within three months of it, in your story</p><ul class="yx-l">${B.slice(0,5).map(e=>`<li><button data-k="le:${esc(e.id)}"><time>${esc(String(e.start).length>7?new Date(noon(e.start)).toLocaleDateString('en-GB',{day:'numeric',month:'short'}):M(e.start+'-01').split(' ')[0].slice(0,3))}</time><span>${esc(e.title)}</span></button></li>`).join('')}</ul>`:past?'<p class="note">Nothing with a month in your story falls within three months of it.</p>':''}</div></article>`};
// said once, so that a match is not taken for more than it is
export const chance=()=>{const c=Pr.ctx(),y0=new Date(c.birth).getFullYear(),y1=new Date().getFullYear();let n=0;for(let y=y0;y<=y1;y++)n+=at(y+'-01-01','y').length>0;return`A big turn falls in ${n} of your ${y1-y0+1} years so far, so many things will sit beside one by chance.`};

/* ---------- the planets round the year circle ---------- */
const LR=344,ON='sat-circle-planets';let tab='',T=[];
// for each day of the drawing, how far the Sun has gone. Then any place in the zodiac has a day
function table(a,n){if(tab===a+n)return T;tab=a+n;T=[];let l=null,s=0;for(let d=0;d<=n+8;d+=8){const q=K.lon('Sun',noon(a)+d*DAY);s=l===null?q:s+((q-l)%360+360)%360;l=q;T.push([d,s])}return T}
export const dayOf=(L,a,n)=>{const t=table(a,n),x=t[0][1]+(((L-t[0][1])%360)+360)%360,i=Math.max(1,t.findIndex(q=>q[1]>=x));return Math.min(n,t[i-1][0]+(t[i][0]-t[i-1][0])*(x-t[i-1][1])/(t[i][1]-t[i-1][1]))};
const ang=(L,s)=>2*Math.PI*(dayOf(L,s.a,s.n)-s.top)/s.n-Math.PI/2;
export const who=slow=>slow?[5,6,7,8,9]:[2,3,4,5,6,7,8,9];
// where each one is drawn: its true place, and its coin moved aside when two stand close together
function spots(t,s,W,r){const gap=2.15*r/LR,L=W.map(p=>({p,g:ang(K.lon(N[p],t),s)})).sort((x,y)=>x.g-y.g);for(let k=0;k<12;k++){let moved=false;for(let i=0;i<L.length;i++){const x=L[i],y=L[(i+1)%L.length],w=i===L.length-1?2*Math.PI:0,d=(y.c??y.g)+w-(x.c??x.g);if(L.length>1&&d<gap-1e-4){const q=(gap-d)/2;x.c=(x.c??x.g)-q;y.c=(y.c??y.g)+q;moved=true}}if(!moved)break}return L}
// come back to its birth place: that very day, or, while whole years are being looked at, some time in that year
const near=(p,t,slow)=>{const c=Pr.ctx();if(!c.own||p<5||p>7)return false;if(slow)return at(iso(t),'y').some(x=>x.p===p&&/^[sju]0$/.test(x.k));return Math.abs(K.wrap(K.lon(N[p],t)-K.lon(N[p],c.birth)))<4&&t-c.birth>1095*DAY};
export function lane(t,s,{slow,r=14}){const c=Pr.ctx(),L=spots(t,s,who(slow),r),own=c.own?[5,6,7].map(p=>{const g=ang(K.lon(N[p],c.birth),s);return`<g class="lnb" transform="translate(${f(Math.cos(g)*LR)} ${f(Math.sin(g)*LR)})"><circle r="${r+3.5}"/><text y="${f(r*.45)}">${glyph(p)}</text></g>`}).join(''):'';
  return own+L.map(({p,g,c})=>`<g class="lnp${near(p,t,slow)?' hm':''}" data-lp="${p}"><path d="${tick(g,c??g,r)}"/><g transform="${put(c??g)}"><circle r="${r}"/><text y="${f(r*.5)}">${glyph(p)}</text></g></g>`).join('')}
const put=g=>`translate(${f(Math.cos(g)*LR)} ${f(Math.sin(g)*LR)})`,tick=(g,c,r)=>`M${f(Math.cos(g)*(LR-r-7))} ${f(Math.sin(g)*(LR-r-7))}L${f(Math.cos(c)*(LR-r))} ${f(Math.sin(c)*(LR-r))}`;
// the same coins moved along while a wheel turns, with nothing drawn again
export function moveLane(top,t,s,{slow,r=14}){for(const {p,g,c} of spots(t,s,who(slow),r)){const e=top.querySelector(`[data-lp="${p}"]`);if(!e)continue;e.firstChild.setAttribute('d',tick(g,c??g,r));e.lastChild.setAttribute('transform',put(c??g));e.classList.toggle('hm',near(p,t,slow))}}
export const said=(t,slow)=>who(slow).map(p=>`${N[p]} in ${Rd.SIGNS[Math.floor(((K.lon(N[p],t)%360)+360)%360/30)]}`).join(', ');
export {ON};
