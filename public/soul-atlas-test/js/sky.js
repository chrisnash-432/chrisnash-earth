// The measured part: where everything is. Ecliptic of date, degrees and AU. No drawing here.
import * as A from 'astronomy-engine';
export const R=Math.PI/180,DAY=864e5,TAU=Math.PI*2;
export const mod=(a,n)=>((a%n)+n)%n,wrap=a=>mod(a+180,360)-180,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const SIGNS=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
export const GLYPH=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'].map(x=>x+'\uFE0E');
// name, sign, period in days, colour, radius in Earth radii
export const BODIES=[['Sun','☉',365.256,'#ffd9a0',109],['Moon','☽',27.3217,'#d8d4cc',.2727],['Mercury','☿',87.969,'#b7a493',.383],['Venus','♀',224.701,'#e9d3a3',.949],['Mars','♂',686.98,'#c8623c',.532],['Jupiter','♃',4332.59,'#d3ab82',11.2],['Saturn','♄',10759.2,'#dcc48f',9.45],['Uranus','♅',30688.5,'#9fcfd2',4.01],['Neptune','♆',60182,'#5f84c9',3.88],['Pluto','♇',90560,'#b59a86',.186]].map((b,i)=>({i,name:b[0],glyph:b[1]+'\uFE0E',period:b[2],col:b[3],size:b[4]}));
const T=ms=>A.MakeTime(new Date(ms));
let rk=NaN,rm=null;const rot=t=>{const k=Math.round(t.ut);if(k!==rk){rk=k;rm=A.Rotation_EQJ_ECT(t)}return rm};
const turn=(v,t)=>{const w=A.RotateVector(rot(t),v);return[w.x,w.y,w.z]};
export const helio=(name,ms)=>{const t=T(ms);return turn(A.HelioVector(name,t),t)};
export const geo=(name,ms)=>{const t=T(ms);return turn(A.GeoVector(name,t,true),t)};
export const lonOf=v=>mod(Math.atan2(v[1],v[0])/R,360),latOf=v=>Math.asin(v[2]/Math.hypot(...v))/R;
export const lon=(name,ms)=>lonOf(geo(name,ms));
// mean lunar node
export const node=ms=>mod(125.0445479-1934.1362891*((ms-946728e6)/DAY/36525),360);
export const tilt=ms=>A.e_tilt(T(ms)).tobl;
export const sidereal=(ms,lo)=>mod(A.SiderealTime(T(ms))*15+lo,360);
export function angles(ms,la,lo){const th=sidereal(ms,lo)*R,e=tilt(ms)*R,over=Math.cos(e)+Math.sin(th)*Math.tan(la*R)*Math.sin(e)<0?180:0;/* beyond the polar circles the rising point can be on the other side */return[mod(over+Math.atan2(Math.cos(th),-(Math.sin(th)*Math.cos(e)+Math.tan(la*R)*Math.sin(e)))/R,360),mod(Math.atan2(Math.sin(th),Math.cos(th)*Math.cos(e))/R,360)]}
// a direction on the ecliptic to altitude and azimuth (from north, through east)
export function horizon(name,ms,la,lo){const t=T(ms),o=new A.Observer(la,lo,0),q=A.Equator(name,t,o,true,true),h=A.Horizon(t,o,q.ra,q.dec,'normal');return{alt:h.altitude,az:h.azimuth}}
// the local frame as ecliptic vectors: up, north, east
export function frame(ms,la,lo){const th=sidereal(ms,lo)*R,e=tilt(ms)*R,cl=Math.cos(la*R),sl=Math.sin(la*R),c=Math.cos(th),s=Math.sin(th);const q=v=>[v[0],v[1]*Math.cos(e)+v[2]*Math.sin(e),-v[1]*Math.sin(e)+v[2]*Math.cos(e)];return{up:q([cl*c,cl*s,sl]),north:q([-sl*c,-sl*s,cl]),east:q([-s,c,0])}}
export const phase=ms=>A.MoonPhase(new Date(ms));
export function nextDark(ms,la,lo){let t=ms,b=ms,m=99;for(let i=0;i<150;i++,t+=6e5){const a=horizon('Sun',t,la,lo).alt;if(a<-13)return t;if(a<m){m=a;b=t}}return b}
export const nextPhase=(a,ms)=>+A.SearchMoonPhase(a,new Date(ms),40).date;
export function offset(ms,tz){const f=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}),o={};f.formatToParts(ms).forEach(x=>o[x.type]=+x.value);return Date.UTC(o.year,o.month-1,o.day,o.hour,o.minute,o.second)-Math.floor(ms/1000)*1000}
export function returns(name,birth,from,to){const L=[],q=name==='Node'?node(birth):lon(name,birth),f=t=>wrap((name==='Node'?node(t):lon(name,t))-q),step=name==='Saturn'?10*DAY:5*DAY;for(let t=from,a=f(t);t<to;t+=step){const b=f(t+step);if((a<0)!==(b<0)&&Math.abs(a-b)<60){let x=t,y=t+step;for(let i=0;i<24;i++){const m=(x+y)/2;(f(m)<0)===(a<0)?x=m:y=m}L.push(x)}a=b}return L}
