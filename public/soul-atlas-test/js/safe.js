import {shelf as kept_} from './session.js';
// Half written words, and the moment this browser cannot hold them. A new file on purpose: for ten minutes after an update
// a browser may mix old files and new ones, and nothing old asks for anything here.
export const unsaved=new Map;let shut=false;
const news=()=>dispatchEvent(new Event('sa-room'));
// true once the words are stored. If not, they are held on the open page, and a saved copy takes them along
export function put(k,v){if(shut)return true;try{kept_.setItem(k,v);if(unsaved.delete(k))news();return true}catch{const first=!unsaved.size;unsaved.set(k,v);if(first)news();return false}}
// everything was cleared or replaced: from now until the page is opened again, nothing is written
export const closed=()=>shut,close=()=>{shut=true;unsaved.clear();news()};
// a set of drafts that two open tabs may share. Each tab adds and takes away its own, and leaves the other's where they are.
// deep: the drafts are kept as {page:{field:words}}. Otherwise as {form:draft}. The same box typed in both tabs: the last one typed is held
const flat=(o,deep)=>{const m=new Map;for(const a in o)if(!deep)m.set(a,JSON.stringify(o[a]));else for(const b in o[a])m.set(a+'\n'+b,JSON.stringify(o[a][b]));return m};
const read=k=>{try{return JSON.parse(kept_.getItem(k))||{}}catch{return{}}};
export function keeper(k,deep){let mine=flat(read(k),deep);return o=>{const now=flat(o,deep),all=flat(read(k),deep);
  for(const[i,v]of mine)if(!now.has(i)&&all.get(i)===v)all.delete(i);for(const[i,v]of now)if(v!==undefined)all.set(i,v);mine=now;
  const out={};for(const[i,v]of all)if(!deep)out[i]=JSON.parse(v);else{const[a,b]=i.split('\n');(out[a]??={})[b]=JSON.parse(v)}return put(k,JSON.stringify(out))}}
addEventListener('beforeunload',e=>{if(unsaved.size){e.preventDefault();e.returnValue=''}});
