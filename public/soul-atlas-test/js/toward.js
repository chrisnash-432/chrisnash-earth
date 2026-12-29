// Which of a person's own goals, projects or intentions a birth planet speaks of, so that an event can be said in their words.
// Asked for on 29 December 2026. It is worked out on this page, by theme, and nothing the person wrote goes anywhere for it.
// Only what is still open, never anything tied to a hard time or an ending, and each one belongs to two planets at most, so that a list does not repeat itself.
import * as Pr from './practice.js';
import * as Pn from './plan.js';
import * as Hd from './hard.js';
import * as Op from './opening.js';
import * as Sm from './symbols.js';
import {AREA} from './map.js';
// the part of life a person placed it in, and the birth planets the tradition reads for that part, the closest first
const FOR={love:[3,1],home:[1,3],work:[6,0],money:[5,3],body:[4,0],make:[0,3],learn:[2,5],friends:[7,2],spirit:[8,9]},KIND={goal:'goal',project:'project'};
const noon=k=>+new Date(k+'T12:00'),cut=s=>{s=String(s).trim().replace(/[.\s]+$/,'');return s.length>60?s.slice(0,58).replace(/\s+\S*$/,'')+'...':s};
let key='',M={};
function map(){const A=Pn.aims().filter(a=>(a.state||'open')==='open'&&a.title&&FOR[a.area]&&!Hd.quietLink(a)),w=Op.work(),k=JSON.stringify([w,A.map(a=>[a.id,a.title,a.area,a.type,a.to])]);if(k===key)return M;key=k;M={};
  const at=a=>(a.type==='project'||a.type==='goal'?0:1)*1e15+(a.to?noon(a.to):9e14);A.sort((p,q)=>at(p)-at(q));
  for(const n of[0,1])for(const a of A){const j=FOR[a.area][n];if(!M[j])M[j]={t:cut(a.title),kind:KIND[a.type]||'intention',area:AREA[a.area][0],to:a.to?noon(a.to):0}}
  if(w&&!M[6])M[6]={t:cut(w),kind:'work',area:AREA.work[0],to:0};return M}
// j: the birth planet, t: the moment of the event. What has run out by then, or an event long past, gets the general words
export const of=(j,t=Date.now())=>{const x=Pr.ctx()?.own&&map()[j];return x&&t>Date.now()-30*864e5&&(!x.to||t<x.to+864e5)?x:null};
export const init=()=>Sm.useOwn(of);
