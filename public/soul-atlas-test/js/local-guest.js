import {now} from './session.js';
import * as Box from './bodybox.js';
// The gift edition keeps everything in this browser. This file stands in for the store the app was first written for.
import {unsaved,close,closed} from './safe.js';
const P='soul-atlas-tryout/',subs=[];let works=false;
try{localStorage.setItem(P+'try','1');localStorage.removeItem(P+'try');works=true}catch(e){
  // a full browser can still be read, so what was written before stays in view
  works=e?.name==='QuotaExceededError'||e?.code===22||e?.name==='NS_ERROR_DOM_QUOTA_REACHED'}
const read=k=>{try{return JSON.parse(localStorage.getItem(P+k))??undefined}catch{return undefined}},keys=c=>{const o=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(P+c+'/'))o.push(k.slice(P.length))}return o.sort()};
const snap=k=>{const d=read(k);return{id:k.split('/').pop(),exists:d!==undefined,data:()=>d}};
const tell=k=>setTimeout(()=>subs.forEach(s=>{if(s.k===k||k.startsWith(s.k+'/'))s.f()})),write=(k,v)=>{if(closed())throw Error('closed');localStorage.setItem(P+k,JSON.stringify(v));tell(k)},sub=(k,f)=>{const s={k,f};subs.push(s);setTimeout(f);return()=>subs.splice(subs.indexOf(s),1)};
const doc=k=>({get:async()=>snap(k),set:async v=>write(k,v),update:async v=>write(k,{...read(k),...v}),delete:async()=>{localStorage.removeItem(P+k);tell(k)},onSnapshot:f=>sub(k,()=>f(snap(k)))});
const db={doc,collection:c=>({onSnapshot:f=>sub(c,()=>f({docs:keys(c).map(snap)}))})};
addEventListener('storage',e=>{if(e.key?.startsWith(P))tell(e.key.slice(P.length))});
// pictures are too large for that store, so they have one of their own in this browser
const pics=new Map;let box=null;
const wait=q=>new Promise((y,n)=>{q.onsuccess=()=>y(q.result);q.onerror=()=>n(q.error)}),shelf=()=>box.transaction('pics','readwrite').objectStore('pics');
const ready=(async()=>{try{const q=indexedDB.open('soul-atlas-tryout',1);q.onupgradeneeded=()=>q.result.createObjectStore('pics');box=await wait(q);const s=box.transaction('pics').objectStore('pics'),[K,V]=await Promise.all([wait(s.getAllKeys()),wait(s.getAll())]);K.forEach((k,i)=>pics.set(k,V[i]))}catch{box=null}})();
const text=b=>new Promise((y,n)=>{const f=new FileReader;f.onload=()=>y(f.result);f.onerror=()=>n(f.error);f.readAsDataURL(b)});
const assets={upload:async b=>{const id='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),v=await text(b);await wait(shelf().put(v,id));pics.set(id,v);return{id}},delete:async id=>{pics.delete(id);await wait(shelf().delete(id))}};
export const pic=id=>pics.get(id)||'';
export const use=async n=>{if(n==='assets'||n==='db')await Promise.race([ready,new Promise(y=>setTimeout(y,3000))]);return n==='db'&&works?db:n==='assets'&&box?assets:null};
// a copy to keep: everything this app has written, words and pictures, as one plain object. Only our own names are read back in
const OURS=/^(soul-atlas-tryout$|(soul-atlas-tryout\/|sat-)[\w\-:.|\/]*$)/,PIC=/^data:image\/(jpeg|png|webp|gif|avif);base64,[A-Za-z0-9+\/=]+$/;
// the pictures are read afresh, because another tab may have added some
const shots=async()=>{if(!box)return new Map(pics);const s=box.transaction('pics').objectStore('pics'),[K,V]=await Promise.all([wait(s.getAllKeys()),wait(s.getAll())]);return new Map(K.map((k,i)=>[k,V[i]]))};
export async function packed(){const words={};for(const k of Object.keys(localStorage))if(OURS.test(k))words[k]=localStorage.getItem(k);for(const[k,v]of unsaved)if(OURS.test(k))words[k]=v;return{app:'Soul Atlas',kind:'copy',version:1,saved:new Date().toISOString(),words,pictures:Object.fromEntries(await shots())}}
// the earlier way, only for a browser that still holds the earlier keep.js
export function pack(){const words={};for(const k of Object.keys(localStorage))if(OURS.test(k))words[k]=localStorage.getItem(k);return{app:'Soul Atlas',kind:'copy',version:1,saved:new Date().toISOString(),words,pictures:Object.fromEntries(pics)}}
// birth details go into the page as they are, so only a date, a time, a place number and coordinates are let in
const num=v=>v===undefined||v===''||isFinite(v)&&/^-?[\d.]{1,12}$/.test(v),born=d=>/^\d{4}-\d\d-\d\d$/.test(d.bd)&&(!d.bt||/^\d\d:\d\d$/.test(d.bt))&&/^(\d{1,3}|x|)$/.test(d.bp??'')&&[d.la,d.lo,d.bz].every(num);
export function check(o){if(!o||o.app!=='Soul Atlas'||o.kind!=='copy'||typeof o.words!=='object'||!o.words)return null;const W=Object.entries(o.words).filter(([k,v])=>{if(!OURS.test(k)||typeof v!=='string')return false;if(k.startsWith('sat-'))return true;try{const d=JSON.parse(v);return!!d&&typeof d==='object'&&(k!=='soul-atlas-tryout'&&k!==P+'me/birth'||born(d))}catch{return false}}),I=Object.entries(o.pictures||{}).filter(([k,v])=>/^p[a-z0-9]+$/.test(k)&&PIC.test(v));return{saved:o.saved,W,I}}
// all: what is here now goes first. Otherwise only what is missing here is added, and nothing here is changed.
// On a page that is here already, an empty box is missing too. That goes for pages of writing, not for a plan, an event or birth details, which belong together as they are
const none=v=>v==null||typeof v==='string'&&!v.trim()||Array.isArray(v)&&!v.length,obj=v=>!!v&&typeof v==='object'&&!Array.isArray(v),json=v=>{try{return JSON.parse(v)}catch{}};
const fill=(a,b)=>{const o={...a};for(const k in b)if(Object.hasOwn(o,k)&&obj(o[k])&&obj(b[k]))o[k]=fill(o[k],b[k]);else if(none(o[k])&&!none(b[k])&&typeof b[k]!=='boolean')o[k]=b[k];return o},WRIT=/^(practice|journal|paths)\//;
// half written words in the copy join their page first, so they come back as words and not as a change waiting to be made
const DRAFT='sat-practice';function joined(W){const m=new Map(W),d=json(m.get(DRAFT)||'');m.delete(DRAFT);m.delete(DRAFT+'-base');if(obj(d))for(const id in d){const k=P+'practice/'+id;if(OURS.test(k)&&obj(d[id])&&Object.keys(d[id]).length)m.set(k,JSON.stringify({...json(m.get(k)||''),...d[id]}))}return m}
function add(W){for(const[k,v]of joined(W)){const h=localStorage.getItem(k);if(h===null){localStorage.setItem(k,v);continue}
    const a=json(h),b=json(v);if(!obj(a)||!obj(b)||!(k==='sat-story'||k==='sat-forms'||k.startsWith(P)&&WRIT.test(k.slice(P.length))&&!a.kind&&!b.kind))continue;
    const n=JSON.stringify(k==='sat-forms'?{...b,...a}:fill(a,b));if(n!==h)localStorage.setItem(k,n)}}
export async function unpack(c,all){const was=await packed(),pics=new Map(Object.entries(was.pictures));try{if(all){for(const k in was.words)localStorage.removeItem(k);for(const[k,v]of c.W)localStorage.setItem(k,v)}else add(c.W)}catch(e){for(const k of Object.keys(localStorage))if(OURS.test(k))localStorage.removeItem(k);for(const k in was.words)localStorage.setItem(k,was.words[k]);throw e}
  let lost=0;if(all&&box)for(const k of pics.keys())if(!c.I.some(q=>q[0]===k))try{await wait(shelf().delete(k))}catch{}for(const[k,v]of c.I)if(all||!pics.has(k))try{await wait(shelf().put(v,k))}catch{lost++}close();if(all)hail('replaced');return lost}
// everything this app has written, and nothing else
const sweep=()=>{for(const k of Object.keys(localStorage))if(/^(soul-atlas-tryout|sat-)/.test(k))localStorage.removeItem(k)};
// other open tabs still hold the old words, and would write them back. They stop writing and open again
let line=null;try{line=new BroadcastChannel('soul-atlas-tryout');line.onmessage=()=>{if(now())return;close();location.reload()}}catch{}
const hail=t=>{try{line?.postMessage(t)}catch{}};
export async function wipe(){close();sweep();const bx=Box.drop('me').catch(()=>{});hail('cleared');addEventListener('pagehide',sweep);try{await wait(shelf().clear())}catch{}await bx}
// the words are in an account now. The page goes on, so nothing is closed here, unlike after a clearing
export async function moved(){sweep();hail('cleared');if(box)try{await wait(shelf().clear())}catch{}}
