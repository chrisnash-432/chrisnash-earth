// Type a town and pick it: the latitude, the longitude and the clock of that day fill in by themselves.
// The list comes with the page, so what someone types here is not sent anywhere. Towns: GeoNames (geonames.org), CC BY 4.0, made smaller.
import * as Rd from './readings.js';
const $=i=>document.getElementById(i),two=n=>String(n).padStart(2,'0'),clean=s=>String(s??'').replace(/[<>&"]/g,'').trim().slice(0,90);
const norm=s=>String(s).toLowerCase().replace(/ß/g,'ss').replace(/ø/g,'o').replace(/ł/g,'l').replace(/æ/g,'ae').replace(/đ/g,'d').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f'’‘]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
let LAND=null;try{LAND=new Intl.DisplayNames(['en'],{type:'region'})}catch{}
const land=c=>{try{return LAND?.of(c)||c}catch{return c}};
// two files: larger towns and southern Africa first, the smaller places behind them
const parts=[null,null];let asked=null,failed=false;
const part=async i=>{const r=await fetch(`data/towns-${i+1}.txt`);if(!r.ok)throw 0;const L=(await r.text()).split('\n'),Z=L[0].split(';'),A=L[1].split(';').map(a=>[a.slice(0,2),a.slice(2)]);
  parts[i]=L.slice(2).map(l=>{const c=l.split('|');return{n:c[0],a:A[c[1]],la:+c[2],lo:+c[3],tz:Z[c[4]],k:' '+norm(c[0]),o:c[5]?'/'+c[5]:''}})};
export function load(){return asked||=Promise.allSettled([part(0),part(1)].map((q,i)=>q.then(()=>subs.forEach(f=>f())))).then(r=>{failed=r[0].status==='rejected';if(r.some(q=>q.status==='rejected'))asked=null;subs.forEach(f=>f())})}
const subs=new Set();
export const label=t=>[t.n,t.a[1]&&norm(t.a[1])!==norm(t.n)?t.a[1]:'',land(t.a[0])].filter(Boolean).join(', ');
// a town by its name, then by an earlier or other name, then by a word inside the name. "paris, texas" narrows by region or country
export function find(q){const [h,...r]=String(q).split(','),k=norm(h),rest=norm(r.join(' '));if(k.length<2)return[];const A=[],B=[],C=[];
  for(const P of parts)for(const t of P||[]){const i=t.k.indexOf(' '+k),j=i===0?-1:t.o?t.o.indexOf('/'+k):-1;if(i<0&&j<0)continue;if(rest&&!norm(t.a[1]+' '+land(t.a[0])).split(' ').some((w,x,W)=>W.slice(x).join(' ').startsWith(rest)))continue;
    if(i===0)(t.k.length===k.length+1?A:B).push(t);else if(j>=0){const e=t.o.indexOf('/',j+1),w=t.o.slice(j+1,e<0?undefined:e);(w===k?A:C).push({...t,was:w})}else C.push(t)}
  return[...A,...B,...C].slice(0,8)}
// hours from UTC on that day and time in that town, from the time zone records every browser carries
export function hours(tz,y,m,d,t){try{const w=Date.parse(`${y}-${two(m)}-${two(d)}T${t||'12:00'}:00Z`);if(isNaN(w))return null;let ms=w;for(let i=0;i<2;i++)ms=w-Rd.offset(ms,tz);return+((w-ms)/36e5).toFixed(4)}catch{return null}}
const css=`.town{position:relative;display:block}.town input{width:100%}.townl{list-style:none;margin:4px 0 0;padding:4px;border:1px solid #54656a;border-radius:3px;background:#0b1417;color:#f3ece0;max-height:290px;overflow:auto;text-align:left}.townl[hidden]{display:none}.townl li{padding:10px 12px;border-radius:3px;cursor:pointer;font-size:16px;line-height:1.35;min-height:44px;box-sizing:border-box}.townl li small{display:block;color:#b9c2c0;font-size:14px}.townl li[aria-selected=true],.townl li:hover{background:#24383d}.townn{margin:8px 0 0}#btz{margin:12px 0 0}#wel .town{grid-column:1/-1}#wel .d2 .wg{grid-column:auto}#wel .townl{position:absolute;left:0;right:0;z-index:5;max-height:216px}`;
let n=0;
// a box to type in with its list. on(t) is told of a pick, and of null when the words no longer name one
export function box(at,{name,id,on,none}){if(!$('towncss')){const s=document.createElement('style');s.id='towncss';s.textContent=css;document.head.append(s)}
  const w=document.createElement('div'),l=`tl${++n}`;w.className='town';w.innerHTML=`<label>${name}<input id="${id}" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="${l}" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" placeholder="Type a town"></label><ul class="townl" id="${l}" role="listbox" aria-label="Towns" hidden></ul><p class="note townn" role="status" hidden></p>`;at(w);
  const I=w.querySelector('input'),U=w.querySelector('ul'),N=w.querySelector('.townn');let H=[],at_=0,chosen=null;
  const tell=s=>{N.textContent=s;N.hidden=!s},shut=()=>{U.hidden=true;I.setAttribute('aria-expanded','false');I.removeAttribute('aria-activedescendant')};
  const mark=()=>{[...U.children].forEach((e,i)=>e.setAttribute('aria-selected',i===at_));const e=U.children[at_];if(e){I.setAttribute('aria-activedescendant',e.id);if(U.scrollHeight>U.clientHeight)U.scrollTop=Math.max(0,Math.min(U.scrollTop,e.offsetTop-U.offsetTop),e.offsetTop-U.offsetTop+e.offsetHeight-U.clientHeight)}};
  const draw=()=>{if(chosen)return;const q=I.value;if(norm(q).length<2){shut();tell('');return}H=find(q);U.textContent='';H.forEach((t,i)=>{const e=document.createElement('li'),s=document.createElement('small');e.id=l+'-'+i;e.setAttribute('role','option');e.append(t.n);s.textContent=[t.a[1]&&norm(t.a[1])!==norm(t.n)?t.a[1]:'',land(t.a[0])].filter(Boolean).join(', ')+(t.was?` · also ${t.was.replace(/(^| )[a-z]/g,c=>c.toUpperCase())}`:'');e.append(s);U.append(e)});
    if(document.activeElement!==I&&U.hidden)return;if(H.length){at_=0;U.hidden=false;I.setAttribute('aria-expanded','true');mark();tell('')}else{shut();tell(failed?'The list of towns did not load. '+none:!parts[0]||!parts[1]?'Looking for it.':'No town by that name. Try another spelling, or the nearest larger town.')}};
  const pick=t=>{chosen={n:label(t),la:t.la,lo:t.lo,tz:t.tz};I.value=chosen.n;shut();tell('');on(chosen);I.dispatchEvent(new Event('change',{bubbles:true}))};
  subs.add(draw);I.addEventListener('focus',()=>{load();I.select()});
  I.addEventListener('input',()=>{if(chosen){chosen=null;on(null)}load();draw()});
  I.addEventListener('keydown',e=>{const open=!U.hidden;if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!open)return draw();e.preventDefault();at_=(at_+(e.key==='ArrowDown'?1:-1)+H.length)%H.length;mark()}else if(e.key==='Enter'&&open){e.preventDefault();pick(H[at_])}else if(e.key==='Escape'&&open){e.preventDefault();e.stopPropagation();shut()}});
  // the finger or mouse picks before the box loses its place
  U.addEventListener('mousedown',e=>e.preventDefault());U.addEventListener('click',e=>{const x=e.target.closest('li');if(x)pick(H[[...U.children].indexOf(x)])});
  I.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==I)shut()},150));
  return{el:w,input:I,get:()=>chosen,loose:()=>!chosen&&!!I.value.trim(),set(t){chosen=t&&t.n?{...t,n:clean(t.n)}:null;I.value=chosen?chosen.n:'';shut();tell('')},open(){I.focus();draw()},tell}}

/* the birth form. The list that was there stays in the page unseen, because the readings look at it */
let B=null,hand=false;const HELP='Type the coordinates by hand below, or try again in a moment.';
const day=()=>({y:+$('d3').value,m:+$('d2').value,d:+$('d1').value,t:$('bt').value}),utc=h=>{const a=Math.round(Math.abs(h)*60),m=a%60;return`UTC${h<0?'-':'+'}${Math.floor(a/60)}${m?':'+two(m):''}`};
function show(){const t=B.get(),old=$('bp').value!==''&&$('bp').value!=='x',x=$('bclk');$('bx').hidden=!hand;if(x)x.hidden=!old&&!hand;$('bhand').textContent=hand?'Go back to the town':'Type the coordinates by hand';$('bhand').hidden=old||hand&&!t;
  let s='';if(t&&!old&&!hand){const o=day();if(t.tz&&o.y>=1900&&o.m&&o.d){const h=hours(t.tz,o.y,o.m,o.d,o.t);if(h===null){hand=true;$('bz').value='';return show()}$('bz').value=h;s=`The clock there that day is read as ${utc(h)}.${o.y<1970?' Records from before 1970 have gaps, so change it by hand if you know better.':''}`}else if(!t.tz)s=`The time is read as ${utc(+$('bz').value||0)}.`}$('btz').textContent=s;$('btz').hidden=!s}
export function init(){const P=$('bp').closest('label');P.hidden=true;for(const i of['la','lo','bz'])$(i).step='any';
  B=box(w=>P.after(w),{name:'Place of birth',id:'bw',none:HELP,on(t){hand=false;$('bsay').textContent='';if(t){$('bp').value='x';$('la').value=t.la;$('lo').value=t.lo;$('bz').value=''}else{$('bp').value='';$('la').value=$('lo').value=''}show()}});
  const s=document.createElement('p');s.className='note';s.id='btz';s.setAttribute('role','status');s.hidden=true;const h=document.createElement('p');h.innerHTML='<button type="button" class="lk" id="bhand"></button>';B.el.append(s,h);
  $('bhand').onclick=()=>{if(hand){hand=false;show();return}hand=true;$('bp').value='x';if(B.loose())B.set(null);show();$('la').focus()};
  // a place set by hand is no longer that town
  for(const i of['la','lo'])$(i).addEventListener('input',()=>{if(B.get())B.set(null);$('bp').value='x';show()});$('bz').addEventListener('input',()=>{const t=B.get();if(t)B.set({...t,tz:''})});
  // "Set it by hand" beside a place from the earlier list
  $('bp').addEventListener('change',()=>{if($('bp').value==='x'){hand=true;show()}});
  for(const i of['d1','d2','d3','bt'])$(i).addEventListener('input',show);$('d2').addEventListener('change',show)}
// put what is saved into the form
export function fill(me){if(!B)return;const p=me.own&&Rd.PLACES[me.bp],x=me.own&&me.bp==='x';hand=x&&(!me.pn||!me.tz);B.set(p?{n:p[0],la:p[1],lo:p[2],tz:p[3]}:x&&me.pn?{n:me.pn,la:me.la,lo:me.lo,tz:clean(me.tz)}:null);show()}
// what the form holds beside the coordinates, and what is still in the way
export const extra=()=>{const t=B.get();return $('bp').value==='x'&&t?{pn:t.n,...(t.tz?{tz:t.tz}:{})}:{}};
export function wrong(){if(B.loose()&&!hand){B.open();return'Choose your town from the list, or type the coordinates by hand.'}if($('bp').value==='x'&&!hand){show();if($('bz').value==='')return'Add the hours from UTC.'}return''}
export const take=o=>{B.set(o);if(o){$('bp').value='x';$('la').value=o.la;$('lo').value=o.lo;hand=false}else{hand=true;$('bp').value='x'}show()};
export const nameOf=me=>me.bp==='x'?clean(me.pn):'';
