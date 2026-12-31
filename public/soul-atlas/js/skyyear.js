// The main events of the shared sky in one year, for the year circle. events() is the same for everyone, own() needs a birth. Every date comes from the sums the rest of Soul Atlas uses:
// eclipses and the slow planets' changes of sign from YR, meetings from the plan, and turning back found on the same day as the daily page finds it.
// Signs are the seasonal zodiac, counted from the March equinox, as in every reading here.
import * as Sm from './symbols.js';
import * as K from './sky.js';
import * as Rd from './readings.js';
import * as Pn from './plan.js';
import * as Jo from './journey.js';
import * as Pr from './practice.js';
const DAY=864e5,noon=k=>+new Date(k+'T12:00'),p2=n=>String(n).padStart(2,'0'),iso=t=>{const d=new Date(t);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())},add=(k,n)=>{const d=new Date(noon(k));return iso(new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12))},start=k=>+new Date(k+'T00:00'),up1=s=>s[0].toUpperCase()+s.slice(1);
const seen={};
// {day, end, kind, t, p}: kind is eclipse, sign (the Sun), slow (slow planets meeting or changing sign) or back (a planet moving backwards from day to end)
export function events(a,b){const id=a+b;if(seen[id])return seen[id];const o=[],y0=+a.slice(0,4),y1=+b.slice(0,4),put=(day,kind,t,x)=>{if(day>=a&&day<b)o.push({day,kind,t,...x})};
  for(let y=y0;y<=y1;y++){for(const [t,w,k] of Rd.YR.ecl(y))put(iso(t),'eclipse',`${up1(String(k))} eclipse of the ${w}`);for(const [t,x] of Rd.YR.shifts(y))if(/enters|goes back into/.test(x))put(iso(t),'slow',x)}
  for(const [t,x] of Pn.shared(noon(a)-DAY/2,noon(b)))put(iso(t),'slow',x);
  let s=Math.floor(K.lon('Sun',start(a))/30);for(let k=a;k<b;){const n=add(k,1),z=Math.floor(K.lon('Sun',start(n))/30);if(z!==s)put(k,'sign',`The Sun enters ${Rd.SIGNS[z]}`,{z});s=z;k=n}
  // a planet seems to stop and slide backwards. The day it stops, and the day it moves on
  const v=(p,t)=>K.wrap(K.lon(p,t+DAY/4)-K.lon(p,t-DAY/4));
  for(const p of['Mercury','Venus','Mars']){let k=add(a,-90),u=v(p,start(k)),from=u<0?k:'';const z=add(b,90);while(k<z){const n=add(k,1),w=v(p,start(n));if(w<0&&u>=0)from=k;if(w>=0&&u<0){if(from<b&&k>a)o.push({day:from,end:k,kind:'back',t:`${p} moves backwards`,p});from=''}u=w;k=n}}
  return seen[id]=o.sort((x,y)=>x.day<y.day?-1:x.day>y.day?1:0)}
// a year of the sky takes a phone a moment to work out. These let a wheel come to rest first: is it known already, and work it out in small pieces
export const ready=(a,b)=>!!seen[a+b];
export async function warm(a,b){const rest=()=>new Promise(y=>setTimeout(y,30));for(let y=+a.slice(0,4);y<=+b.slice(0,4);y++){Rd.YR.ecl(y);await rest();Rd.YR.shifts(y);await rest()}events(a,b)}
// what one day holds, in words
export const said=(L,k)=>L.flatMap(e=>e.kind==='back'?[...(e.day===k?[`${e.p} turns back`]:[]),...(e.end===k?[`${e.p} moves on again`]:[])]:e.day===k?[e.t]:[]);

// the person's own year: the slow planets where the tradition gives them most weight, Jupiter where it meets, eclipses within 3 degrees of a birth place, and the birthday. The dates are those of the Year journal
export const big=h=>Jo.strong(h)||!h.e&&h.i===5&&h.an===0&&(h.j<5||h.i===h.j);
export function own(a,b){const c=Pr.ctx();if(!c.own)return[];const o=[],G=Rd.get(),guess=typeof G.MUSE==='function'?G.MUSE():G.MUSE,N=Rd.DX.SKYN,put=(t,p,x,go)=>{const day=iso(t);if(day>=a&&day<b)o.push({day,kind:'mine',p,t:x,go})};
  for(let y=+a.slice(0,4);y<=+b.slice(0,4);y++){for(const h of Rd.DX.YR.hits(y))if(big(h))put(h.t,N[h.i],Jo.name(h),'y:'+h.id);
    for(const [t,w] of Rd.DX.YR.ecl(y)){const l=K.lon(w,t),q=G.natal.map((n,j)=>[Math.abs(K.wrap(l-n)),j]).filter(x=>x[0]<=3&&!(guess&&x[1]===1)).map(x=>N[x[1]]);if(q.length)put(t,w,`Eclipse of the ${w} close to your birth ${q.length>1?q.slice(0,-1).join(', ')+' and '+q.at(-1):q[0]}`,'now')}
    const d=new Date(c.birth),z=c.bday?c.bday(y-new Date(c.bday(0)).getFullYear()):+d;if(z>=c.bday?.(0))put(z+DAY/2,'Sun','Your birthday','ry')}
  return o.sort((x,y)=>x.day<y.day?-1:x.day>y.day?1:0)}

// its symbol. The words of an event are enough to find it
export const symbol=e=>e.kind==='back'?Sm.turns(['Mercury','Venus','Mars'].indexOf(e.p)+2,0,noon(e.day)):Sm.read(e.t,noon(e.day));
