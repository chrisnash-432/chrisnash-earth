// The first page: a visitor without birth details meets tonight's sky, and is asked when they were born.
// The date is enough. Time and place are asked for next and can be left empty, and the page then says what is left out.
import * as Rd from './readings.js';import * as Town from './town.js';
const $=i=>document.getElementById(i),MON='January February March April May June July August September October November December'.split(' '),DAY=864e5,signOf=l=>Rd.SIGNS[Math.floor((((l%360)+360)%360)/30)];
let X=null,hid=false,F=null,W=null;
// where to stand before anyone has said: a place on the list that keeps the same clock as this device. Nothing is asked and nothing is stored
export function guessPlace(){let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone}catch{}const q=Rd.PLACES.find(p=>p[3]===z);return q?{name:q[0],la:q[1],lo:q[2],tz:q[3]}:null}
// hours from UTC on this device, on a day long ago. It stands in when no birthplace is given
export const zoneThen=(y,m,d)=>-new Date(y,m-1,d,12).getTimezoneOffset()/60;
const read=()=>{const v=i=>$(i).value;return{y:+v('wy'),m:+v('wm'),d:+v('wd'),t:v('wtm'),bp:'',g:v('wg'),...place(+v('wy'),+v('wm'),+v('wd'),v('wtm'))}};
const place=(y,m,d,t)=>{const p=W.get();if(!p)return{loose:W.loose()};const h=y&&m&&d?Town.hours(p.tz,y,m,d,t):null;return{bp:'x',la:p.la,lo:p.lo,bz:h??'',pn:p.n,tz:p.tz}};
const whole=o=>{const x=new Date(Date.UTC(o.y,o.m-1,o.d));return o.y>=1900&&o.y<=2100&&x.getUTCMonth()===o.m-1&&x.getUTCDate()===o.d&&+x<=Date.now()};
// what is already known while the form is being filled in. A sign that changed during the hours that fit is given as either
export function early(o){if(!whole(o))return'';const p=o.bp==='x'&&o.bz!=='',wall=Date.parse(`${o.y}-${String(o.m).padStart(2,'0')}-${String(o.d).padStart(2,'0')}T${o.t||'12:00'}:00Z`),ms=wall-(p?o.bz:zoneThen(o.y,o.m,o.d))*36e5,w=((p?0:14)+(o.t?0:12))*36e5;
  const say=b=>{const s=[...new Set([ms-w,ms,ms+w].map(t=>signOf(Rd.lon(b,t))))];return s.join(' or ')};
  return`Sun in ${say('Sun')}. Moon in ${say('Moon')}.${o.t&&p?` ${signOf(Rd.angles(ms,o.la,o.lo)[0])} rising.`:''}`}
export function init(x){X=x;F=document.createElement('form');F.id='wel';F.noValidate=true;F.hidden=true;F.setAttribute('aria-labelledby','welh');
  F.innerHTML=`<p id="welh">When were you born?</p><div class="d3"><label>Day<input id="wd" type="number" inputmode="numeric" min="1" max="31"></label><label>Month<select id="wm"><option value="">Choose</option>${MON.map((m,i)=>`<option value="${i+1}">${m}</option>`).join('')}</select></label><label>Year<input id="wy" type="number" inputmode="numeric" min="1900" max="2100"></label></div>
  <div id="wmore" hidden><div class="d2"><label>Time, if known<input id="wtm" type="time"></label><label class="wg">Gender, if you like<select id="wg"><option value="">Rather not say</option><option value="f">Female</option><option value="m">Male</option><option value="x">Another</option></select></label><i id="wpat" hidden></i></div><p class="note" id="wgn" role="status"></p></div>
  <p id="wsay" role="status"></p><div class="go1"><button class="big" type="submit">Show my chart</button><button type="button" id="wlook">Just look around</button></div><p class="note">It stays in this browser, or in your account if you have one. <button type="button" class="lk" id="wabout">What this is</button></p>`;
  $('acts').after(F);W=Town.box(w=>$('wpat').replaceWith(w),{name:'Birthplace, if known',id:'wp',none:'',on(){}});{const b=document.createElement('button');b.type='button';b.className='lk';b.id='whand';b.textContent='Type the coordinates by hand';b.onclick=()=>X.form(read());W.el.append(b)}
  // the account asks its own question at the first box someone writes in. A birth form is not that moment
  for(const f of[F,$('bdlg')])f.addEventListener('focusin',e=>e.stopPropagation());
  const live=()=>{const o=read(),ok=whole(o);if(ok&&$('wmore').hidden){$('wmore').hidden=false;document.documentElement.classList.add('welmore')}const s=early(o);if($('wsay').textContent!==s)$('wsay').textContent=s};
  F.addEventListener('input',live);F.addEventListener('change',e=>{live();if(e.target.id==='wg')$('wgn').textContent=e.target.value==='f'?'Your calendar will include a body cycle. You can hide it there.':'';});
  $('wlook').onclick=()=>{hid=true;X.say()};$('wabout').onclick=()=>X.open('gift');
  F.onsubmit=e=>{e.preventDefault();const o=read(),bad=X.begin(o);if(bad){$('wsay').textContent=bad;(!o.d?$('wd'):!o.m?$('wm'):!o.y?$('wy'):$('wd')).focus()}}}
// shown only on tonight's sky, to someone who has not given their birth
export function show(on){on=on&&!hid;if(!F||F.hidden!==on)return;F.hidden=!on;document.documentElement.classList.toggle('wel',on)}
