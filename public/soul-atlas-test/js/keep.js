import {shelf as kept_} from './session.js';
// Keeping what someone wrote: a copy as one file, and the way back from it. Nothing is sent anywhere.
import {check,unpack} from './local.js';
import * as Lo from './local.js';
import * as Pr from './practice.js';
import {now} from './session.js';
import {offer} from './gate.js';import {unsaved} from './safe.js';
// just after an update a browser may still hold the earlier local.js, which has only pack
const copy=()=>(Lo.packed||Lo.pack)();
const $=i=>document.getElementById(i),KEY='sat-copy',day=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),n_=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
let got=null;
const last=()=>{const t=+kept_.getItem(KEY);return t?`Your last copy was saved on ${day(t)}.`:'You have not saved a copy yet.'};
export const where=()=>now()?'<li><b>What you write is saved to your account</b>, so it follows you to your other devices. Nobody else using Soul Atlas can see it. The person who runs Soul Atlas holds the key, so they could technically open it. Photos stay on this device.</li>':'<li><b>What you add stays in this browser</b>, on this device, unless you choose to save it to an account. The person who sent it cannot read it. A browser can clear what it keeps, so save a copy in Settings now and then.</li>';
export const clear=()=>now()?'':'<h3>Clear it all</h3><p>This removes your birth details and everything you have written here from this browser. It cannot be undone.</p><button data-gift="wipe">Delete everything I added</button>';
export const view=()=>now()?'<p class="note">Your words are kept in your account. To download a copy, open Settings, Your account.</p>':`<section class="kp"><h3>Coming back to it</h3><p>What you add is kept in this browser, on this device, and is not sent anywhere. Open the same address in the same browser, and it is waiting for you.</p><p>A browser can clear what it keeps. Safari may do so after seven days of use without a visit here. A copy keeps your words safe, and takes them to another device.</p><div class="acts"><button class="big" data-kp="save">Save a copy</button><button class="lk" data-kp="open">Bring a copy back</button></div><input type="file" data-kpf accept=".json,application/json" hidden><div class="note kps" role="status">${last()}</div><p class="note">The copy is one file with your birth details, words and pictures. Anyone who opens it can read it, so keep it somewhere private.</p>${offer()}</section>`;
const say=(e,h)=>{const s=e.closest('.kp').querySelector('.kps');s.innerHTML=h;return s};
async function save(b){Pr.flush();await new Promise(y=>setTimeout(y,400));navigator.storage?.persist?.().catch(()=>{});
  const d=new Date,name=`soul-atlas-copy-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`,f=new File([JSON.stringify(await copy())],name,{type:'application/json'});let how='';
  // on a phone the share sheet lets you choose where it goes. Elsewhere it is an ordinary download
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]}))try{await navigator.share({files:[f]});how='shared'}catch(e){if(e.name==='AbortError')return say(b,'Not saved. Nothing has changed.')}
  if(!how){const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
  try{kept_.setItem(KEY,String(Date.now()))}catch{}say(b,how?'Handed over. Check that the file is where you put it.':`Look in your downloads for ${name}. If it is not there, open this page in Safari or Chrome itself and try again.`)}
async function open(i){const f=i.files[0];i.value='';if(!f)return;got=null;try{got=check(JSON.parse(await f.text()))}catch{}
  if(!got||!got.W.length)return say(i,'That file is not a Soul Atlas copy. Nothing has changed.');
  const t=Date.parse(got.saved),w=got.W.filter(q=>q[0].startsWith('soul-atlas-tryout/')).length,here=Object.keys((await copy()).words).some(k=>k.startsWith('soul-atlas-tryout/'));
  say(i,`<p>${t?`A copy from ${day(t)}`:'A copy'}, with ${n_(w,'page')} and ${n_(got.I.length,'picture')}.</p>${here?`<p>There are already words in this browser.</p><div class="acts"><button class="big" data-kp="add">Add only what is missing here</button><button class="lk" data-kp="all">Replace everything here</button></div>`:'<div class="acts"><button class="big" data-kp="all1">Bring it back</button></div>'}`).querySelector('button')?.focus()}
async function back(b,all){if(b.dataset.kp==='all'&&!b.dataset.s){b.dataset.s=1;b.textContent='Tap again to replace what is here';return}const c=got;b.disabled=true;Pr.flush(true);await new Promise(y=>setTimeout(y,500));
  try{const lost=await unpack(c,all);say(b,lost?`Your words are back. ${n_(lost,'picture')} did not fit.`:'It is back.');setTimeout(()=>location.reload(),lost?4000:900)}catch{say(b,'This browser had no room for it. Nothing has changed.')}}
// said wherever the person is, for as long as this browser cannot hold their words
const bar=Object.assign(document.createElement('div'),{className:'kp full',innerHTML:'<p><b>This browser has no room left.</b> Your latest words are only on this open page. Save a copy before you close it.</p><button class="big">Save a copy</button><div class="kps"></div>'});bar.setAttribute('role','alert');bar.querySelector('button').onclick=e=>save(e.target);
const room=()=>{if(!unsaved.size)return bar.remove();const o=[...document.querySelectorAll('dialog[open]')].at(-1)||document.body;if(bar.parentNode!==o)o.append(bar)};
export function init(){addEventListener('sa-room',room);document.addEventListener('close',room,true);document.addEventListener('input',room);const lib=$('lib');lib.addEventListener('click',e=>{const b=e.target.closest('[data-kp]');if(!b)return;const k=b.dataset.kp;if(k==='save')save(b);if(k==='open')b.closest('.kp').querySelector('[data-kpf]').click();if(k==='add')back(b,false);if(k==='all'||k==='all1')back(b,true)});
  lib.addEventListener('change',e=>{if(e.target.matches('[data-kpf]'))open(e.target)})}
