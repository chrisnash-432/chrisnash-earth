// The gift edition keeps everything in this browser. This file stands in for the store the app was first written for.
const P='soul-atlas-gift/',subs=[];let works=false;
try{localStorage.setItem(P+'try','1');localStorage.removeItem(P+'try');works=true}catch{}
const read=k=>{try{return JSON.parse(localStorage.getItem(P+k))??undefined}catch{return undefined}},keys=c=>{const o=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(P+c+'/'))o.push(k.slice(P.length))}return o.sort()};
const snap=k=>{const d=read(k);return{id:k.split('/').pop(),exists:d!==undefined,data:()=>d}};
const tell=k=>setTimeout(()=>subs.forEach(s=>{if(s.k===k||k.startsWith(s.k+'/'))s.f()})),write=(k,v)=>{localStorage.setItem(P+k,JSON.stringify(v));tell(k)},sub=(k,f)=>{const s={k,f};subs.push(s);setTimeout(f);return()=>subs.splice(subs.indexOf(s),1)};
const doc=k=>({get:async()=>snap(k),set:async v=>write(k,v),update:async v=>write(k,{...read(k),...v}),delete:async()=>{localStorage.removeItem(P+k);tell(k)},onSnapshot:f=>sub(k,()=>f(snap(k)))});
const db={doc,collection:c=>({onSnapshot:f=>sub(c,()=>f({docs:keys(c).map(snap)}))})};
addEventListener('storage',e=>{if(e.key?.startsWith(P))tell(e.key.slice(P.length))});
// pictures are too large for that store, so they have one of their own in this browser
const pics=new Map;let box=null;
const wait=q=>new Promise((y,n)=>{q.onsuccess=()=>y(q.result);q.onerror=()=>n(q.error)}),shelf=()=>box.transaction('pics','readwrite').objectStore('pics');
const ready=(async()=>{try{const q=indexedDB.open('soul-atlas-gift',1);q.onupgradeneeded=()=>q.result.createObjectStore('pics');box=await wait(q);const s=box.transaction('pics').objectStore('pics'),[K,V]=await Promise.all([wait(s.getAllKeys()),wait(s.getAll())]);K.forEach((k,i)=>pics.set(k,V[i]))}catch{box=null}})();
const text=b=>new Promise((y,n)=>{const f=new FileReader;f.onload=()=>y(f.result);f.onerror=()=>n(f.error);f.readAsDataURL(b)});
const assets={upload:async b=>{const id='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),v=await text(b);await wait(shelf().put(v,id));pics.set(id,v);return{id}},delete:async id=>{pics.delete(id);await wait(shelf().delete(id))}};
export const pic=id=>pics.get(id)||'';
export const use=async n=>{if(n==='assets'||n==='db')await Promise.race([ready,new Promise(y=>setTimeout(y,3000))]);return n==='db'&&works?db:n==='assets'&&box?assets:null};
// everything this app has written, and nothing else
export function wipe(){for(const k of Object.keys(localStorage))if(/^(soul-atlas-gift|sag-)/.test(k))localStorage.removeItem(k);try{shelf().clear()}catch{}}
