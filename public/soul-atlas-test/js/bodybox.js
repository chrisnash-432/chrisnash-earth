// The small drawer in this browser that holds a body cycle. One piece for whoever uses the browser signed out, called me, and one for each account, called u/ and its id.
// It is opened and closed for each use, so it can always be cleared. Kept apart so that clearing the browser and deleting an account can each remove their own piece, and no one else's.
const NAME='soul-atlas-tryout-body';
const box=async(mode,f)=>{const q=indexedDB.open(NAME,1);q.onupgradeneeded=()=>q.result.createObjectStore('me');const db=await new Promise((y,n)=>{q.onsuccess=()=>y(q.result);q.onerror=()=>n(q.error)});try{const t=db.transaction('me',mode),r=f(t.objectStore('me'));await new Promise((y,n)=>{t.oncomplete=y;t.onerror=t.onabort=()=>n(t.error)});return r.result}finally{db.close()}};
export const get=k=>box('readonly',s=>s.get(k)),put=(k,v)=>box('readwrite',s=>s.put(v,k));
// the last piece out takes the drawer with it. Another open tab may hold it for a moment, and then the empty drawer stays
export async function drop(k){await box('readwrite',s=>s.delete(k));if(!await box('readonly',s=>s.count()))await new Promise(y=>{const q=indexedDB.deleteDatabase(NAME);q.onsuccess=q.onerror=q.onblocked=()=>y()})}
