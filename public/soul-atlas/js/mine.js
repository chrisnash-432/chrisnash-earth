// Real deleting of one page, one photo or one memory, with what hangs on it.
import {use as store_} from './local.js';
import * as Pr from './practice.js';
const timed=(p,ms)=>new Promise((y,n)=>{const t=setTimeout(()=>n(new Error('slow')),ms);Promise.resolve(p).then(v=>{clearTimeout(t);y(v)},e=>{clearTimeout(t);n(e)})});

/* ---------- real deleting ---------- */
// one document of the practice store (a photo's page, a letter, a person, a seed, a thread, a pin): gone from the store, and from this device
// its picture file goes too, unless another page still shows the same picture. If the picture store does not answer, the page is still gone and the file stays behind
const shots=o=>{const S=new Set,w=v=>{if(v&&typeof v==='object')for(const k in v)k==='asset'&&typeof v[k]==='string'&&v[k]?S.add(v[k]):w(v[k])};w(o);return S};
async function drop(ids){const L=[...ids];if(!L.length)return 0;let as=null;try{as=await timed(store_('assets'),8000)}catch{}if(typeof as?.delete!=='function')return L.length;let left=0;for(const i of L)try{await timed(as.delete(i),10000)}catch{left++}return left}
export const out=async id=>{const mine=shots(Pr.kept().practice?.docs?.[id]||Object.fromEntries(Pr.all())[id]);await Pr.wipe('practice/'+id);const K=Pr.kept();for(const c in K)for(const i in K[c].docs||{})if(!(c==='practice'&&i===id))shots(K[c].docs[i]).forEach(x=>mine.delete(x));Pr.forget(id);drop(mine)};
// a memory, with what hangs on it: what was written under it, its lesson and the talk about it are deleted. Photos and inner notes stay and stand free, and it leaves every thread and person
export async function outLife(id){const I=Pr.kept().inner?.docs||{};
  for(const k of['refl-','learn-','talk-one-'])await out(k+id);
  for(const [i,d] of Pr.all()){if(d.kind==='photo'&&d.life===id)Pr.set(i,'life','');if(Array.isArray(d.ids)&&d.ids.includes(id))Pr.set(i,'ids',d.ids.filter(x=>x!==id))}
  for(const n in I)if(I[n]?.src==='talk-one-'+id)await Pr.write('inner/'+n,{change:{src:'talk-one'}});
  await Pr.wipe('life/'+id)}

export {view} from './gate.js';
export function init(){}
