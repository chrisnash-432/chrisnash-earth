// The small box that opens over the wheel: something that happened or is coming, a reflection, or more about something that is there already. Asked for on 30 December 2026.
// Nothing here has a store of its own. An event is an entry of the story, or a plan when it has an hour or lies ahead on a known day.
// A reflection belongs to a day, a month or a year. A day's is the page of the journal for that day; the others are kept as 'refl-2014' and 'refl-2014-03'.
import * as Rd from './readings.js';
import * as Pr from './practice.js';
import * as Hd from './hard.js';
import * as One from './one.js';
import {AREA} from './map.js';
const {esc}=Rd,$=(s,e=box)=>e.querySelector(s),DAY=864e5;
export const rid=q=>q.length===10?'day-'+q:'refl-'+q,text=q=>String(Pr.val(rid(q),'note')||'');
const said=q=>q.length===4?q:new Date(q.length===7?q+'-01T12:00':q+'T12:00').toLocaleDateString('en-GB',q.length===7?{month:'long',year:'numeric'}:{weekday:'short',day:'numeric',month:'long',year:'numeric'});
let box=null,W='event',O=null,area='',pick='';
const chips=()=>`<div class="pp-a" role="group" aria-label="Part of life">${Object.entries(AREA).map(([k,q])=>`<button type="button" data-pa="${k}" aria-pressed="${k===area}" aria-label="${q[0]}" title="${q[0]}" style="--c:${q[1]}"><i></i></button>`).join('')}</div><p class="pp-n" aria-hidden="true">${area?AREA[area][0]:'Which part of life?'}</p>`;
const tab=(k,t)=>`<button type="button" data-pw="${k}" aria-pressed="${k===W}">${t}</button>`;
const draw=()=>{const L=O.items,x=L.find(e=>e.id===pick)||L[0];
  box.innerHTML=`<form method="dialog"><header><h2 id="pph">${esc(said(O.q))}${O.h==null?'':`<small>${String(O.h).padStart(2,'0')}:00</small>`}</h2><button type="button" data-px aria-label="Close">×</button></header>
  <div class="pp-w" role="group" aria-label="What to add">${tab('event','Event')}${tab('reflect','Reflection')}${L.length?tab('detail','More detail'):''}</div>
  ${W==='event'?`<input id="ppt" maxlength="90" autocomplete="off" aria-label="What happened, or what is coming" placeholder="${O.q>O.today.slice(0,O.q.length)?'What is coming?':'What happened?'}">${chips()}
  <details><summary>More</summary><div class="pp-r"><label>When<input id="ppd" value="${esc(O.q)}" maxlength="10" autocomplete="off" aria-describedby="ppn"></label><label id="pphl">Time<input id="pph1" type="time" value="${O.h==null?'':String(O.h).padStart(2,'0')+':00'}"></label></div><label>It was<select id="ppk">${One.pick('event',['event','turn','person','chapter','work','place'])}</select></label><label>Notes<textarea id="ppo" rows="2" maxlength="1500"></textarea></label><label class="ck"><input type="checkbox" id="pph2">A hard time. It stays folded until I open it</label></details>`
  :W==='reflect'?`<textarea id="ppt" rows="6" maxlength="6000" aria-label="Your reflection" placeholder="What stays with you from ${O.q.length===10?'this day':said(O.q)}?">${esc(text(O.q))}</textarea>`
  :`${L.length>1?`<div class="pp-l" role="group" aria-label="About which">${L.map(e=>`<button type="button" data-pi="${esc(e.id)}" aria-pressed="${e.id===x.id}" style="--c:${One.tint(e)}"><i></i>${esc(e.title)}</button>`).join('')}</div>`:`<p class="pp-t" style="--c:${One.tint(x)}"><i></i>${esc(x.title)}</p>`}<textarea id="ppt" rows="5" maxlength="1500" aria-label="More about ${esc(x.title)}" placeholder="Who, where, how it felt">${esc(x.note||'')}</textarea>`}
  <p id="ppn" role="status"></p><footer>${W==='event'?'<button type="button" class="lk" data-pm>To do, intention or goal</button>':'<span></span>'}<button class="big" type="submit">Save</button></footer></form>`;time()};
const time=()=>{const d=$('#ppd'),l=$('#pphl');if(d&&l)l.hidden=!/^\d{4}-\d\d-\d\d$/.test(d.value.trim())},focus=()=>{const t=$('#ppt');t?.focus({preventScroll:true});if(t&&W!=='event')t.setSelectionRange(t.value.length,t.value.length)};
// over the middle of the wheel, and always whole on the screen, also when it grows
const place=()=>{const r=O.at?.isConnected&&O.at.getBoundingClientRect(),w=box.offsetWidth,h=box.offsetHeight,vw=innerWidth,vh=innerHeight,wide=vw>=760&&r;box.style.left=(wide?Math.max(12,Math.min(vw-w-12,r.left+r.width/2-w/2)):(vw-w)/2)+'px';box.style.top=Math.max(12,Math.min(vh-h-12,wide?Math.max(r.top,80)+30:72))+'px'};
// what is typed is kept when the kind is changed and changed back
let typed={};const hold=()=>{const t=$('#ppt');if(t)typed[W+(W==='detail'?pick:'')]=t.value},give=()=>{const v=typed[W+(W==='detail'?pick:'')];if(v!==undefined)$('#ppt').value=v};
// o: q the day, month or year, h an hour, today, at the wheel to stand on, items the entries on that line, plan and put for the calendar, done({ok, undo, day}), other() for the box with the rarer kinds
export function open(o){O=o;W=o.w||'event';area='';pick=o.pick||o.items[0]?.id||'';typed={};if(!box){box=document.createElement('dialog');box.id='pop';box.setAttribute('aria-labelledby','pph');document.body.append(box);wire()}
  draw();if(!box.open)box.showModal();place();focus()}
export const shut=()=>box?.close();
async function save(){const say=(x,f)=>{$('#ppn').textContent=x;const i=$(f),d=i?.closest('details');if(d)d.open=true;i?.focus()},t=$('#ppt').value.trim();
  if(W==='reflect'){const id=rid(O.q),was=text(O.q);if(t===was.trim())return shut();const keep=v=>{if(O.q.length<10)Pr.also(id,{kind:'refl',at:O.q});Pr.set(id,'note',v,1)};keep(t);shut();return O.done({ok:t?'Your reflection is kept.':'Taken away.',undo:async()=>keep(was)})}
  if(!t)return say(W==='event'?'A few words are enough.':'Write a little first.','#ppt');
  if(W==='detail'){const e=O.items.find(x=>x.id===pick)||O.items[0],was=e.note||'';const w=Object.fromEntries(['kind','title','start','end','planned','areas','rooms','tone','guess','from','is','about'].filter(f=>e[f]!==undefined).map(f=>[f,e[f]])),keep=(note,base)=>Pr.write('life/'+e.id,{change:{note},whole:{...w,note},base:{note:base},prose:['note']});await keep(t,was);shut();return O.done({ok:'Added to '+e.title,undo:()=>keep(was,t)})}
  const d=$('#ppd').value.trim(),hm=$('#pphl').hidden?'':$('#pph1').value,day=/^\d{4}-\d\d-\d\d$/.test(d),w=$('#ppk').value,note=$('#ppo').value.trim(),hard=$('#pph2').checked;
  if(!/^\d{4}(-\d\d){0,2}$/.test(d)||Rd.when(d)===null)return say('Write when like 2014, 2014-09 or 2014-09-21.','#ppd');
  const h=hm?+hm.slice(0,2)+hm.slice(3)/60:null,item=x=>({t,...(h!=null&&{h,n:1}),...(area&&{area}),...x}),addItem=x=>{const s=JSON.stringify(x);O.put(d,[...O.plan(d),x]);return()=>{const L=O.plan(d),i=L.findIndex(q=>JSON.stringify(q)===s);if(i>=0){L.splice(i,1);O.put(d,L)}}};
  // an ordinary thing on a day that has not come is a plan. Everything else is part of the story, and its hour is kept beside it
  if(day&&d>O.today&&w==='event'){const u=addItem(item(note?{t:`${t}. ${note}`.slice(0,120)}:{}));shut();return O.done({ok:'Added: '+t,undo:async()=>u(),day:d,h})}
  const r=await One.put({w,t,start:d,note,...One.split(area),...(hard&&{tone:'hard'})});if(r.say)return say(r.say,'#ppt');const u=h!=null&&w!=='person'&&!hard?addItem(item({life:r.id})):null;shut();O.done({ok:r.ok,id:w==='person'?'':r.id,day:d,h,undo:async()=>{u?.();await r.undo()}})}
function wire(){box.addEventListener('click',e=>{const b=e.target.closest('button');if(e.target===box)return $('#ppt')?.value.trim()&&W==='event'?0:shut();if(!b)return;const d=b.dataset;if('px'in d)return shut();if('pm'in d){shut();return O.other()}
    if(d.pa){area=d.pa===area?'':d.pa;box.querySelectorAll('[data-pa]').forEach(q=>q.setAttribute('aria-pressed',q.dataset.pa===area));box.querySelector('.pp-n').textContent=area?AREA[area][0]:'Which part of life?';return}if(d.pw){hold();W=d.pw;draw();give();place();focus()}if(d.pi){hold();pick=d.pi;draw();give();place();focus()}});
  box.addEventListener('input',e=>{if(e.target.id==='ppd')time()});
  box.addEventListener('toggle',e=>{if(e.target.tagName==='DETAILS')place()},true);addEventListener('resize',()=>{if(box.open)place()});
  let busy=false;box.addEventListener('submit',async e=>{e.preventDefault();if(busy)return;busy=true;try{await save()}catch{const n=$('#ppn');if(n)n.textContent='That did not save. Your words are still here. Try again in a moment.'}busy=false})}
// the page of one reflection, reached from a wheel, a list or the journal
export const page=q=>{q=String(q);if(!/^\d{4}(-\d\d){0,2}$/.test(q))return'<h2>Not found</h2>';return`<h2>${esc(said(q))}</h2><p class="ld">A reflection.</p><form class="pf"><textarea data-pf="${rid(q)}|note" rows="10" maxlength="6000" aria-label="Your reflection">${esc(text(q))}</textarea></form>${Pr.status()}`};
// every reflection on a month or a year
export const all=()=>Pr.all().filter(([i,d])=>/^refl-\d{4}(-\d\d)?$/.test(i)&&String(d.note||'').trim()).map(([i,d])=>({q:i.slice(5),x:String(d.note).trim()}));
