// The one circle, lent to every section. The calendar draws it (days.js); a section says which days it covers and what lies on it, and is told which day was tapped.
// Each section has a name of its own, so a tap comes back to the section that drew the circle and to no other.
import * as Hd from './hard.js';
let F={},C=()=>({LIFE:[]});const on={};
const p2=n=>String(n).padStart(2,'0');
export const iso=t=>{const d=new Date(t);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())},noon=k=>+new Date(k+'T12:00');
// which drawings the calendar can lend
export const can=k=>!!F[k];
export const tapped=(name,f)=>{on[name]=f};
// small: beside a question, where the words matter more than the picture
export const draw=(name,o)=>F.circle?`<div class="cir${o.small?' cir-s':''}">${F.circle({lit:null,seeds:[],marks:[],...o,sky:!o.small&&o.sky!==false,tap:name})}</div>`:'';
export const moon=(name,o)=>`<div class="cir">${F.moon({...o,tap:name})}</div>`;
export const life=(name,o)=>`<div class="cir${o.small?' cir-s':''}">${F.life({...o,tap:name})}</div>`;
export const closeup=o=>F.closeup(o);
// moments of the person's own story between two days, hard times left folded. Those known only by their year have no place on the circle
export const moments=(a,b)=>C().LIFE.filter(e=>!e.planned&&!Hd.folded(e)&&String(e.start).length>=7).map(e=>({e,day:String(e.start).length>7?String(e.start).slice(0,10):e.start+'-15'})).filter(q=>q.day>=a&&q.day<b);
// one calendar year
export const year=(name,y,o)=>draw(name,{a:y+'-01-01',b:y+1+'-01-01',mid:[String(y),''],label:`${y} as a circle`,...o});
export function init(f,ctx){F=f;C=ctx;document.getElementById('lib').addEventListener('circle',e=>{const {name,day}=e.detail||{};if(day)on[name]?.(day)})}
