// The turning year: the last thirteen full moons looked back on, and the thirteen new moons ahead.
// One review for each round of thirteen. It is kept under the new moon the next round begins with, so it can be opened again all through that round.
import * as K from './sky.js';
import * as Rd from './readings.js';
import * as Pr from './practice.js';
import * as Hd from './hard.js';
import * as Pn from './plan.js';
import * as Kp from './keep.js';
const DAY=864e5,{esc}=Rd,N=13,$=i=>document.getElementById(i);
const D=(t,o)=>new Date(t).toLocaleDateString('en-GB',o||{day:'numeric',month:'long'}),sm=t=>D(t,{day:'numeric',month:'short'}),full=t=>D(t,{day:'numeric',month:'long',year:'numeric'}),iso=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const said=(id,f)=>String(Pr.val(id,f)??'').trim(),sign=t=>K.SIGNS[Math.floor((K.lon('Moon',t)%360+360)%360/30)];
// one small question for each moon, from the oldest to the newest
const ASK=['The first of these moons. What were you hoping for?','Who were you spending your days with?','What was taking up your time?','Was something beginning?','Where were you living, and how did it feel?','What made you laugh?','Halfway round. What had changed since the first?','What were you worried about? Did it happen?','What were you learning?','Who helped you?','What did you make, mend or finish?','What did you let go of?','The latest full Moon. How are you, really?'];
const LEFT=[['glad','What are you glad you did?',''],['learnt','What did these moons teach you?','One line is enough.'],['carry','What do you want to carry with you?',''],['down','What are you ready to put down?',''],['thank','Who would you like to thank?','You could tell them.']];
const WISH=[['word','One word for the cycle ahead','A direction, more than a target.'],['feel','How do you want to feel, thirteen moons from now?',''],['less','What will you do less of, to make room?','']];
const STEPS=[['moons','The moons'],['gather','Gather'],['ahead','Ahead'],['keep','Keep it']];

/* ---------- which thirteen ---------- */
const rounds={};
// t is the new moon the round ahead begins with
function round(t){const m0=Pr.moonAt(t+DAY),k=m0.id.slice(5);if(rounds[k])return rounds[k];const back=[],on=[m0];let m=m0;for(let i=0;i<N;i++){m=Pr.moonAt(m.q[0]-DAY);back.unshift(m.q[2])}m=m0;for(let i=1;i<N;i++){m=Pr.moonAt(m.q[4]+DAY);on.push(m)}return rounds[k]={k,turn:'turn-'+k,ahead:'ahead-'+k,back,on:on.map(x=>x.q[0]),end:on.at(-1).q[4]}}
const written=()=>[...new Set(Pr.all().filter(([i,d])=>/^(turn|ahead)-\d{4}-\d\d-\d\d$/.test(i)&&Object.values(d).some(v=>typeof v==='string'&&v.trim())).map(([i])=>i.slice(i.indexOf('-')+1)))].sort();
const fresh=()=>{const n=Date.now(),m=Pr.moonAt(n);return round(n<m.q[2]?m.q[0]:m.q[4])};
// the round being lived stays open for twelve moons. In the thirteenth the next review is ready, so that it falls at the same time of year
function current(){const F=fresh(),L=written().at(-1);if(!L)return F;const R=round(Date.parse(L));return F.on[0]-R.on[0]>11.5*29.53*DAY?F:R}
let old='',at=null,pick=null,draft={},wide=false;const cur=()=>old?round(Date.parse(old)):current();
const seeds=R=>Pn.aims().filter(a=>a.turn===R.k);

/* ---------- the ring ---------- */
function ring(R,ahead){const C=173,r=126,T=ahead?R.on:R.back,n=Date.now(),S=ahead?seeds(R):[],sel=ahead?pick:at,here=ahead?T.findLastIndex(t=>t<=n):-1;
  const dots=T.map((t,i)=>{const a=(i/N*360-90)*Math.PI/180,x=(C+r*Math.cos(a)).toFixed(1),y=(150+r*Math.sin(a)).toFixed(1),w=ahead?S.some(s=>s.from===iso(t)):!!said(R.turn,'m'+i),on=i===sel;
    return`<g class="obq${on?' on':''}" data-tu="${ahead?'new':'full'}|${i}" role="button" tabindex="0" aria-pressed="${on}" aria-label="${ahead?'New':'Full'} Moon, ${full(t)}${w?ahead?', something begins here':', written':''}"><circle cx="${x}" cy="${y}" r="26" fill="transparent"/>${on?`<circle cx="${x}" cy="${y}" r="19" fill="none" stroke="var(--ink)" stroke-width="1.3"/>`:''}<circle cx="${x}" cy="${y}" r="13" class="${ahead?'tun':'tuf'}${w?' w':''}"/>${ahead&&w?`<circle cx="${x}" cy="${y}" r="4.5" fill="var(--hot)"/>`:''}${i===here&&n<R.end?`<circle cx="${x}" cy="${y}" r="16" fill="none" stroke="var(--hot)" stroke-width="1.6"/>`:''}</g>`}).join('');
  const word=said(R.ahead,'word'),mid=ahead?[word||String(new Date(T[6]).getFullYear()),sel===null?(here>=0&&n<R.end?`moon ${here+1} of 13`:'thirteen moons'):`New Moon, ${sm(T[sel])}`]:[sm(T[sel]),`Full Moon in ${sign(T[sel])}`],big=mid[0].length>14?22:mid[0].length>9?28:38;
  return`<div class="orb tur"><svg viewBox="0 0 346 300" role="group" aria-label="${ahead?'The thirteen new moons ahead':'The last thirteen full moons'}"><circle cx="${C}" cy="150" r="${r}" fill="none" stroke="var(--line)" stroke-width="1.2"/>${dots}<text x="${C}" y="152" text-anchor="middle" class="obn" style="font-size:${big}px">${esc(mid[0].length>22?mid[0].slice(0,21)+'…':mid[0])}</text><text x="${C}" y="178" text-anchor="middle" font-size="14" class="obs">${esc(mid[1])}</text></svg></div>`}
const tabs=s=>`<div class="rh vw" role="group" aria-label="The parts of the turning year">${STEPS.map(([k,n])=>`<button data-k="tu:${k}" aria-pressed="${k===s}">${n}</button>`).join('')}</div>`;

/* ---------- the four pages ---------- */
// what your own story says was happening in that moon. Entries known only by their year are left out, and hard times stay folded
const then=(R,i)=>{if(!Pr.ctx().own)return[];const a=R.back[i]-15*DAY,b=R.back[i]+15*DAY;return Pr.ctx().LIFE.filter(e=>!e.planned&&!Hd.folded(e)&&String(e.start).length>=7&&e.ta>=a&&e.ta<b).slice(0,3)};
function moons(R){if(at===null){const i=R.back.findIndex((_,j)=>!said(R.turn,'m'+j));at=i<0?0:i}const E=then(R,at),n=R.back.filter((_,i)=>said(R.turn,'m'+i)).length;
  return`<h2>The turning year</h2>${ring(R)}
  <form class="pf ask1"><label class="aq"><b>${ASK[at]}</b><textarea data-pf="${R.turn}|m${at}" rows="3" maxlength="2000" placeholder="Write here, or leave it blank">${esc(Pr.val(R.turn,'m'+at))}</textarea></label></form>
  ${E.length?`<div class="keep"><p><small>From your story, around then</small>${E.map(e=>`<button class="lk" data-k="le:${esc(e.id)}">${esc(e.title)}</button>`).join('<br>')}</p></div>`:''}
  <div class="askn">${at?`<button data-tu="full|${at-1}">Back</button>`:'<span></span>'}${at<N-1?`<button class="nx" data-tu="full|${at+1}">Next moon</button>`:'<button class="nx" data-k="tu:gather">Gather it up</button>'}</div>${Pr.status()}<p class="note">Thirteen full moons, from ${new Date(R.back[0]).getFullYear()===new Date(R.back[N-1]).getFullYear()?D(R.back[0]):full(R.back[0])} to ${full(R.back[N-1])}. ${n?`${n} written. `:''}One line for each is plenty. Skip any you like, and stop if it is heavy.</p>`}
const gather=R=>`<h2>Gather it up</h2><p class="ld">What did this round of moons leave in your hands?</p>${Pr.ask(R.turn,LEFT)}${Pr.status()}<div class="wnav"><button data-k="tu:moons">The moons</button><button class="big" data-k="tu:ahead">Look ahead</button></div>`;
const beginAt=(R)=>{const n=Date.now();return R.on.map((t,i)=>[t,i]).filter(([t,i])=>(R.on[i+1]??R.end)>n)};
function ahead(R){const S=seeds(R),O=beginAt(R),c=said(R.turn,'carry'),l=said(R.turn,'learnt');if(pick!==null&&!O.some(q=>q[1]===pick))pick=null;const sel=pick??O[0]?.[1],go=O.length;
  return`${ring(R,1)}<h2>The cycle ahead</h2><p class="ld">Thirteen new moons, from ${full(R.on[0])}.</p>${c||l?`<div class="keep">${c?`<p><small>You carry with you</small>${esc(c)}</p>`:`<p><small>You learned</small>${esc(l)}</p>`}</div>`:''}
  ${Pr.ask(R.ahead,WISH)}${Pr.status()}
  <section class="tug"><h3>What will you grow?</h3><p class="note">One to three is plenty. Each begins at a new Moon.</p>${S.map(Pn.row).join('')}
  ${go?`<details${S.length&&!wide?'':' open'}><summary>${S.length?'Add another':'An intention, and a goal to know it by'}</summary><form class="pf" id="tuf"><label>An intention<small>What do you want more of in your life?</small><input id="tu1" maxlength="120" value="${esc(draft.tu1||'')}"></label><label>A goal<small>What would you see or hold by the end, if it had grown?</small><input id="tu2" maxlength="200" value="${esc(draft.tu2||'')}"></label><label>The first small step<small>Small enough to do in a day.</small><input id="tu3" maxlength="200" value="${esc(draft.tu3||'')}"></label><label>Begin at<select id="tu4">${O.map(([t,i])=>`<option value="${i}"${i===sel?' selected':''}>${t<=Date.now()?'This moon, from':'New Moon,'} ${full(t)}</option>`).join('')}</select></label><button class="big" type="submit">Plant it</button><p class="note" id="tus" role="status"></p></form></details>`:''}
  <p class="note">They wait for you in Plan ahead, and your word comes back at each new Moon. The sky marks when to sit down. It never decides for you.</p></section>
  <div class="wnav"><button data-k="pn">Plan ahead</button><button class="big" data-k="tu:keep">Read it through</button></div>`}
const parts=R=>[['Looking back',R.back.map((t,i)=>['Full Moon, '+D(t),said(R.turn,'m'+i)])],['Gathered',LEFT.map(q=>[q[1],said(R.turn,q[0])])],['The cycle ahead',[...WISH.map(q=>[q[1],said(R.ahead,q[0])]),...seeds(R).map(a=>['Begins '+(a.from?full(a.from+'T12:00'):'when you are ready'),[a.title,a.sign&&'Goal: '+a.sign,a.first&&'First step: '+a.first].filter(Boolean).join('\n')])]]].map(([h,L])=>[h,L.filter(q=>q[1])]).filter(q=>q[1].length);
function keep(R){const P=parts(R),W=written().filter(k=>k!==current().k);
  return`<h2>Your turning year</h2><p class="ld">${full(R.back[0])} to ${full(R.end)}.</p>${P.map(([h,L])=>`<h3 class="ctr">${h}</h3><div class="tur-r">${L.map(q=>`<p><small>${esc(q[0])}</small>${esc(q[1])}</p>`).join('')}</div>`).join('')||'<p class="ctr">Nothing written yet, and that is fine.</p>'}
  ${P.length?'<div class="askn"><span></span><button class="nx" data-tu="copy">Copy it as text</button><span></span></div><p class="note" id="tuc" role="status"></p>':''}
  ${Kp.view()}${W.length||old?`<h3>Other rounds</h3><div class="lks">${old?'<button data-tu="old|"><b>This round</b></button>':''}${W.filter(k=>k!==old).map(k=>`<button data-tu="old|${k}"><b>From ${full(Date.parse(k+'T12:00'))}</b></button>`).join('')}</div>`:''}`}
const view=a=>{const s=STEPS.some(q=>q[0]===a)?a:'moons',R=cur();return`<div class="sitp tu">${tabs(s)}${{moons,gather,ahead,keep}[s](R)}</div>`};
// at the end of My story, where the list reaches now
export const door=()=>'<div class="tud"><p>You have reached now.</p><button class="big" data-k="tu">The turning year</button><small>Thirteen moons behind you, and thirteen ahead.</small></div>';

export function init({V}){V.tu=view;const lib=$('lib'),again=(k,sel)=>{const T=$('ltext'),y=T.scrollTop;Rd.show('tu:'+k,1);T.scrollTop=y;if(sel)lib.querySelector(sel)?.focus({preventScroll:true})};
  lib.addEventListener('click',async e=>{const b=e.target.closest('[data-tu]');if(!b)return;const [a,x]=b.dataset.tu.split('|');
    if(a==='full'){Pr.flush();at=+x;again('moons',b.matches('.obq')?`.obq[data-tu="${b.dataset.tu}"]`:'.aq textarea')}
    if(a==='new'){pick=pick===+x?null:+x;again('ahead',`.obq[data-tu="${b.dataset.tu}"]`)}
    if(a==='old'){old=x;at=null;pick=null;Rd.show('tu:keep',1)}
    if(a==='copy'){const R=cur(),t='The turning year\n\n'+parts(R).map(([h,L])=>h+'\n\n'+L.map(q=>q[0]+'\n'+q[1]).join('\n\n')).join('\n\n\n');try{await navigator.clipboard.writeText(t);$('tuc').textContent='Copied. Paste it wherever you keep such things.'}catch{$('tuc').textContent='This browser did not allow copying. Select the words above instead.'}}});
  lib.addEventListener('submit',e=>{if(e.target.id!=='tuf')return;e.preventDefault();const v=i=>$(i).value.trim();if(!v('tu1')){$('tus').textContent='Give it a few words first.';return $('tu1').focus()}const R=cur(),i=+$('tu4').value;
    Pn.plant({title:v('tu1'),sign:v('tu2'),first:v('tu3'),from:iso(R.on[i]),to:iso(R.end-DAY),turn:R.k});pick=null;draft={};wide=false;again('ahead');lib.querySelector('.tug .sd:last-of-type')?.focus({preventScroll:true})});
  // words in the planting form are held here, so a redraw of the page never loses them
  lib.addEventListener('input',e=>{if(/^tu[1-3]$/.test(e.target.id)){draft[e.target.id]=e.target.value;wide=true}});lib.addEventListener('change',e=>{if(e.target.id==='tu4')pick=+e.target.value});
  lib.addEventListener('close',()=>{old='';at=null;pick=null})}
