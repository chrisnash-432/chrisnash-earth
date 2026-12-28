// The way across to the same moment on the life map, when both pages stand on the front page (story/bridge.js).
import * as Rd from './readings.js';
const Sy=typeof Story==='undefined'?null:Story,{esc}=Rd;let a,near='';
const link=(id,t)=>`<p class="lpath"><button class="lk" data-lm="${esc(id)}">${t}</button></p>`;
export const of=e=>Sy?.framed&&!e.planned?link(e.id,'See it on my life map'):'',all=()=>Sy?.framed&&Rd.get().LIFE.length?link('','See my life map'):'';
export function init(after,open){a=document.createElement('button');a.type='button';a.id='lmap';a.hidden=true;a.dataset.lm='';a.innerHTML='<span>See it on my</span> life map';after.after(a);if(!Sy)return;
  document.addEventListener('click',e=>{const b=e.target.closest('[data-lm]');if(b)Sy.go('life-map',b.dataset.lm||near)});
  Sy.onShow(at=>{if(at)setTimeout(()=>open((/^walk-/.test(at)||Rd.get().LIFE.some(e=>e.id===at)?'le:':'in:')+at),400)})}
export function at(ms,on){const y=2000+(ms-Date.UTC(2000,0,1))/(365.25*864e5),L=Rd.get().LIFE.filter(e=>!e.planned);near=L.sort((p,q)=>Math.abs(p.a-y)-Math.abs(q.a-y))[0]?.id||'';a.hidden=!on||!Sy?.framed||!near}
