// Ten lessons in a new form, on trial: guess, do, say why, read, use it once, take it inward.
// Nothing here is scored and nothing counts days. The lesson's own words, doors, sources and inward question stay in learn.js and data/learn.
// It saves beside the lesson's old marks, in the same record of the path (learn-<path>), each name followed by the lesson's own key:
//   g the guess, t told back in their own words, s the idea is open, u the answer to "use it once", o what they told back before they walked it again
// A lesson is a plain object in TEN: ask, opts, right (place in opts), ans; try (on paper) or a bench in BENCH; why; sure [word, line]; use {ask, opts, right, ans}; hand (a practice of the same path).
import * as Pr from './practice.js';
import * as Li from './library.js';
import * as Rd from './readings.js';
const {esc}=Rd,R=Math.PI/180,calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,$=i=>document.getElementById(i);
const YAO=l=>`<svg class="yao" viewBox="-34 -26 68 52" role="img" aria-label="Three lines: ${l.map(x=>x?'solid':'broken').join(', ')}, from the ground up" stroke="currentColor" stroke-width="7">${l.map((q,j)=>`<path d="${q?`M-30 ${18-j*18}H30`:`M-30 ${18-j*18}H-6M6 ${18-j*18}H30`}"/>`).join('')}</svg>`;

export const TEN={
'xg:du':{ask:'Take one flat shape, all its sides and corners equal, and build a solid from copies of it, alike at every corner. Only five can be made. What stops a sixth?',opts:['Nobody has found it yet','The shapes round a corner run out of room','It would need curved sides'],right:1,
 bench:'fold',why:'What has to be true at a corner before it can fold?',ans:'Five, and the corner decides it. Too many shapes round one point, and they run out of room.',
 sure:['Proved.','Who found the five first is less sure.'],
 use:{ask:'Take a flat shape with seven equal sides. Each corner is about 128.6 degrees. Can three of them meet and fold?',opts:['Yes, just','No, they are too wide'],right:1,ans:'Three times 128.6 is about 386 degrees, more than a full turn. They cannot even lie flat round a point.'}},
'xg:ph':{ask:'A sunflower turns each new seed about 137.5 degrees from the last. It has nothing to measure with. How does it get there?',opts:['It follows the Sun round','Each new seed goes where there is most room','The angle is stored in the seed, like a number'],right:1,
 bench:'head',why:'How could a plant land so close to one angle, with nothing to measure by?',ans:'It goes where there is most room. The angle comes out of that, and nobody put it in.',
 sure:['Well supported.','A dish of oil and living plants both show it. Not every plant follows it.'],
 use:{ask:'A shoot makes its leaves so slowly that each new one feels only the last. Where does the next leaf go?',opts:['Straight across from the last','137.5 degrees round','Close beside the last'],right:0,ans:'With only one neighbour, the most room is on the far side. So the leaves go left, right, left, right, as on an iris.'}},
'xa:zod':{ask:'Two astrologers work out the Sun sign for the same birthday. One says Capricorn, the other Sagittarius. Neither has made a mistake. How can that be?',opts:['One of them used the Moon','They start counting from different places','The stars have changed places with each other'],right:1,
 bench:'rings',why:'What is each ring holding on to, that they drift apart?',ans:'They start counting from different places, and the two places move apart.',
 sure:['Measured, for the drift.','Which zodiac describes a person better has not been shown for any of them.'],
 use:{ask:'Someone born now has the Sun at 3 degrees of Aries by the seasons. Where is it in the star zodiac?',opts:['Aries','Taurus','Pisces'],right:2,ans:'Go back 24 degrees from 3 degrees of Aries, and you are at about 9 degrees of Pisces.'}},
'xa:back':{ask:'For some weeks Mars seems to slide backwards against the stars. What is really happening?',opts:['Mars slows down and turns round','The Sun pulls it back','The Earth is overtaking it'],right:2,
 why:'Tell it to a friend in a sentence or two, without the word “retrograde”.',ans:'We are overtaking it. Mars never turns round.',
 sure:['Certain, for the movement.','What it means is tradition, and the tradition disagrees with itself.'],
 use:{ask:'Mars is nearly as quick as we are, so we pass it only every 26 months. Jupiter is far slower. How often do we pass Jupiter?',opts:['About once every 13 months','About once every 12 years','Only once in a long life'],right:0,ans:'Jupiter hardly moves on while we go round once, so we catch it again after about 13 months. The slower the planet, the more often it seems to go backwards.'},hand:'pr3'},
'xn:nin':{ask:'Add up the digits of a number until one digit is left. Now add 9 to the number, and do it again. What happens to that last digit?',opts:['It goes up by one','It stays the same','It depends on the number'],right:1,
 try:'Try it on paper, with two numbers of your own.',why:'Why might adding nine change nothing? A half idea is enough.',ans:'It stays the same, whatever number you began with.',
 sure:['Proved.','It holds because we count in tens, not because of anything in the number nine alone.'],
 use:{ask:'A bill says that 34 times 27 is 919. The last digit of 34 is 7, and of 27 it is 9. Could the bill be right?',opts:['It could be','It cannot be'],right:1,ans:'Anything multiplied by a nine must come down to 9. But 919 comes down to 1. The true answer is 918.'},hand:'wheel'},
'xn:los':{ask:'Put the numbers 1 to 9 in a square, three by three, so that every row, column and long slant adds up to the same. Which number has to stand in the middle?',opts:['1','5','9','Any of them will do'],right:1,
 try:'Try it with nine scraps of paper for a few minutes.',why:'Why that number, and no other?',ans:'It has to be 5.',
 sure:['Proved, for the square.','The oldest clear texts are of the 1st century. The turtle is legend.'],
 use:{ask:'Five is in the middle and 4 stands in one corner. What must stand in the corner across from it?',opts:['2','6','8'],right:1,ans:'Every line comes to 15, and 5 is already there. So any two that face each other make 10.'},hand:'making'},
'xk:tr':{ask:'One solid line at the bottom, and two broken ones above it. Something strong, with nothing on top to hold it down. Which image would you give it?',fig:YAO([1,0,0]),opts:['Mountain','Thunder','Lake'],right:1,
 why:'How does the place of the one odd line make the picture?',ans:'Thunder. The strong line bursts upward.',
 sure:['Tradition.','The images were written down more than two thousand years ago. Whether these eight came before the 64 is still argued over.'],
 use:{ask:'Now set earth above thunder: one strong line at the very bottom, and five soft ones over it. Which moment of the year would you give it?',opts:['The height of summer','The harvest','Just after the longest night'],right:2,ans:'The first strong line has come back at the bottom, with everything still quiet above it. The old book calls it Return, and it was given to midwinter.'},hand:'shut'},
'xp:lab':{ask:'In the 1980s a chemist followed an old alchemist’s recipe for golden glass. He got grey lumps, over and over. What was wrong?',opts:['The recipe was nonsense','His ore was not the ore the old workers used','He did not wait long enough'],right:1,
 why:'The old author saw something real, and explained it wrongly. How can both be true?',ans:'It was the ore. With the right one, the recipe worked.',
 sure:['Well supported.','The experiments are published. No old process turns another metal into gold.'],hand:'p1'},
'xb:up':{ask:'A garden calendar printed in Europe says that the Moon is climbing this week. You are standing in South Africa. What is she doing in your sky?',opts:['Climbing','Sinking','It depends on whether she is full'],right:1,
 why:'How can the same Moon climb for one person and sink for another?',ans:'Sinking. What climbs in the north sinks in the south.',
 sure:['Measured, for the Moon’s path.','That sap follows her is tradition.'],
 use:{ask:'Tonight the Moon is a little fuller than last night. Is she climbing or sinking?',opts:['Climbing','Sinking','Her light cannot tell you'],right:2,ans:'Waxing is about light, and climbing is about height. She can wax while she sinks.'},hand:'pr7'},
'xb:tr':{ask:'One field in Switzerland has been farmed in different ways, side by side, since 1978. Next to ordinary farming, how much did the organic and biodynamic plots harvest in the first 21 years?',opts:['About half as much','About a fifth less','A little more'],right:1,
 why:'A fifth less crop, with about half the fertiliser. Would you call that better farming? Say why.',ans:'About a fifth less.',
 sure:['Well supported,','for organic and biodynamic farming together. Not shown for the preparations or the calendar by themselves.'],
 use:{ask:'You want to know if the horn preparation itself does anything. Which trial could tell you?',opts:['Biodynamic plots beside ordinary ones','The same compost on every plot, with the preparation on half of them','Asking farmers who have used it for years'],right:1,ans:'Only one thing may differ between the plots. Otherwise you cannot say which part did the work.'},hand:'pr4'}};

const doc=k=>'learn-'+k,val=(k,f,q)=>String(Pr.val(doc(k),f+q)??''),key=(s,q)=>s.k+':'+q.key;
export const is=(k,q)=>!!TEN[k+':'+q.key];
// has this lesson been told back? An older lesson has no such step, so for those reading is all there is to mark
export const told=(k,q)=>!is(k,q)||!!(val(k,'t',q.key)+val(k,'o',q.key)).trim();
let again=()=>{};export const init=f=>again=f;
const did=new Set,edit=new Set;
const opts=(id,l,a,on)=>`<div class="tlo" role="group" aria-label="Choose one">${l.map((t,i)=>`<button data-tl="${a}|${id}|${i}" aria-pressed="${String(i)===on}">${t}</button>`).join('')}</div>`;
const words=(k,q,ask,rows=3)=>`<form class="pf">${Pr.field(doc(k),['t'+q,esc(ask),''],rows)}</form>`;

/* what a lesson shows. For every other lesson, the parts as they always were */
export function form(s,q,idea,doors,write,rest){const id=key(s,q),T=TEN[id];if(!T)return idea+doors+write+rest;const k=s.k,g=val(k,'g',q.key),open=val(k,'s',q.key),t=val(k,'t',q.key).trim(),o=val(k,'o',q.key).trim(),B=T.bench&&BENCH[T.bench],hit=+g===T.right;
  const wrap=x=>`<div class="tl" style="--c:${s.c}">${x}</div>`;
  if(!open&&g==='')return wrap(`<h3 id="tl1" tabindex="-1">Guess first</h3>${T.fig||''}<p class="tlq">${T.ask}</p>${opts(id,T.opts,'g','')}<p class="note">A wrong guess helps as much as a right one. <button class="lk" data-tl="s|${id}">Just let me read</button></p>`);
  if(!open){const why=!B||did.has(id);if(B)setTimeout(()=>B.wake(()=>{did.add(id);const w=$('tlw');if(w?.hidden){w.hidden=false;$('tla').hidden=true}}),0);
    return wrap(`<p class="tlg" id="tl1" tabindex="-1"><small>You guessed</small>${T.opts[+g]}</p>${B?`<h3>${B.t}</h3>${B.html()}<p id="tla"${why?' hidden':''}><button class="lk" data-tl="auto|${id}">Do it for me</button></p>`:''}<div id="tlw"${why?'':' hidden'}><p class="tla">${hit?'<b>Yes.</b> ':'<b>Not quite.</b> '}${T.ans}</p>${T.try?`<p>${T.try}</p>`:''}<h3>Say why, in your own words</h3>${words(k,q.key,T.why)}<p class="note">Rough is fine.</p><button class="big" data-tl="s|${id}">Read the idea</button></div>${Pr.status()}`)}
  const u=val(k,'u',q.key),U=T.use,P=T.hand&&Li.got(k)?.P[T.hand],ed=edit.has(id);
  const back=`<div class="tlr" id="tl1" tabindex="-1">${g!==''?`<p class="tlg"><small>You guessed</small>${T.opts[+g]}</p>`:''}${t&&!ed?`<p class="tlg"><small>You said</small><span class="tlx">${esc(t)}</span></p>`:''}${o?`<p class="tlg"><small>Before that you said</small><span class="tlx">${esc(o)}</span></p>`:''}</div>`;
  return wrap(`${back}${idea}<p class="tls"><small>How sure is this?</small><b>${T.sure[0]}</b> ${T.sure[1]}</p>`)+doors+wrap(`${U?`<h3>Use it once</h3><p class="tlq">${U.ask}</p>${opts(id,U.opts,'u',u)}<p class="tla" id="tlu" role="status">${u===''?'':(+u===U.right?'<b>Yes.</b> ':'<b>Not quite.</b> ')+U.ans}</p>`:''}
  ${!t||ed?`<h3>Tell it back</h3>${words(k,q.key,T.why)}<p class="note">Without looking up, if you can.</p>`:''}`)+`<div class="tli">${write.replace('<h3>To write on</h3>','<h3>Take it inward</h3>')}</div>`+wrap(`${P?`<h3>Do it for real</h3><ul class="bes"><li><button data-k="${k}:p.${T.hand}"><span><b>${esc(P.t)}</b><small>${esc(P.span)}</small></span></button></li></ul>`:''}<p class="gos">${t&&!ed?`<button class="lk" data-tl="e|${id}">Change what I said</button>`:''}<button class="lk" data-tl="a|${id}">Walk it again from the guess</button></p>`)+rest}

document.addEventListener('click',e=>{const b=e.target.closest?.('[data-tl]');if(!b)return;const [a,id,i]=b.dataset.tl.split('|'),[k,q]=id.split(':'),T=TEN[id],set=(f,v)=>Pr.set(doc(k),f+q,v),go=()=>{again(id);const h=$('tl1');h?.focus({preventScroll:true});h?.scrollIntoView({block:'start'})};
  if(a==='g'){set('g',i);go()}
  if(a==='s'){set('s','1');go()}
  if(a==='u'){set('u',i);for(const x of b.parentNode.children)x.setAttribute('aria-pressed',x===b);$('tlu').innerHTML=(+i===T.use.right?'<b>Yes.</b> ':'<b>Not quite.</b> ')+T.use.ans}
  if(a==='e'){edit.add(id);again(id);document.querySelector(`[data-pf="${doc(k)}|t${q}"]`)?.focus()}
  if(a==='a'){const t=val(k,'t',q).trim(),o=val(k,'o',q).trim();if(t)set('o',(t+(o&&o!==t?'\n\n'+o:'')).slice(0,4000));for(const f of['g','s','u','t'])set(f,'');did.delete(id);edit.delete(id);BENCH[T.bench]?.reset();go()}
  if(a==='auto')BENCH[T.bench].auto()});

/* ---------- three things to move ---------- */
const add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,k)=>a.map(x=>x*k),len=a=>Math.hypot(...a),put=(i,t)=>{const e=$(i);if(e&&e.innerHTML!==t)e.innerHTML=t};
const spin=(p,a,t)=>{const x=p[0]*Math.cos(a)-p[1]*Math.sin(a),y=p[0]*Math.sin(a)+p[1]*Math.cos(a);return[x,y*Math.cos(t)-p[2]*Math.sin(t),y*Math.sin(t)+p[2]*Math.cos(t)]};
const wait=ms=>new Promise(r=>setTimeout(r,calm()?200:ms));

/* 1. shapes round a corner, folded up */
const F=(1+Math.sqrt(5))/2,pm=[-1,1],cyc=(a,b)=>pm.flatMap(i=>pm.flatMap(j=>[[0,i*a,j*b],[i*a,j*b,0],[j*b,0,i*a]])),cube=pm.flatMap(x=>pm.flatMap(y=>pm.map(z=>[x,y,z])));
const SOL=[['Tetrahedron','3,3',cube.filter(v=>v[0]*v[1]*v[2]>0)],['Octahedron','3,4',[0,1,2].flatMap(i=>pm.map(s=>[0,1,2].map(j=>j===i?s:0)))],['Icosahedron','3,5',cyc(1,F)],['Cube','4,3',cube],['Dodecahedron','5,3',cube.concat(cyc(1/F,F))]].map(([n,k,v])=>{v=v.map(p=>mul(p,1/len(p)));let m=9;const d=(a,b)=>len(add(a,mul(b,-1)));for(const a of v)for(const b of v)if(a!==b)m=Math.min(m,d(a,b));const e=[];v.forEach((a,i)=>v.forEach((b,j)=>{if(i<j&&d(a,b)<m*1.01)e.push([i,j])}));return{n,k,v,e}});
const wire=s=>{const p=s.v.map(q=>spin(q,.35,1.2));return s.e.map(([i,j])=>`<path d="M${p[i][0].toFixed(2)} ${p[i][1].toFixed(2)}L${p[j][0].toFixed(2)} ${p[j][1].toFixed(2)}" stroke-width=".05" stroke-opacity="${p[i][2]+p[j][2]<-.1?.4:1}"/>`).join('')};
const KIND={3:['Triangle','triangles'],4:['Square','squares'],5:['Pentagon','pentagons'],6:['Hexagon','hexagons']},NUM=['no','one','two','three','four','five','six'];
const fold=(()=>{let m=3,n=2,f=0,run=0,busy=0,got=new Set,done=()=>{},msg='';const ang=()=>180-360/m,say=t=>put('fmsg',msg=t);
  function draw(){const el=$('fbn');if(!el)return 360-n*ang();const a=ang()*R,full=2*Math.PI/n,flat=n*a>=2*Math.PI-1e-9,s=flat||!f?a:a+(full-a)*f,sp=flat||!f?1:Math.sqrt((1-Math.cos(a))/(1-Math.cos(s))),cp=Math.sqrt(Math.max(0,1-sp*sp)),out=[],scale=.92/(m<5?1.2:m===5?1.45:1.75)*(1+f*(m===3?.75:.3));
    for(let i=0;i<n;i++){const E=k=>{const t=(k-n/2)*s-Math.PI/2;return[sp*Math.cos(t),sp*Math.sin(t),-cp]},u=E(i),v=E(i+1),w=mul(add(v,mul(u,-Math.cos(a))),1/Math.sin(a));let p=[0,0,0],pts=[p],h=0;for(let j=1;j<m;j++){p=add(p,add(mul(u,Math.cos(h)),mul(w,Math.sin(h))));pts.push(p);h+=2*Math.PI/m}const q=pts.map(z=>spin([z[0],z[1],z[2]+f*.45],-f*.5,f));out.push([q.reduce((c,z)=>c+z[2],0)/m,q])}
    out.sort((x,y)=>x[0]-y[0]);let gap='';if(!flat&&!f&&n>1){const t0=n*a/2-Math.PI/2,t1=1.5*Math.PI-n*a/2,r=.34;gap=`<path d="M${r*Math.cos(t0)} ${r*Math.sin(t0)}A${r} ${r} 0 ${t1-t0>Math.PI?1:0} 1 ${r*Math.cos(t1)} ${r*Math.sin(t1)}" stroke="var(--hot)" stroke-width=".02" stroke-dasharray=".05 .04"/>`}
    el.innerHTML=`<g transform="scale(${scale})">`+out.map(([,q])=>`<path d="M${q.map(z=>z[0].toFixed(3)+' '+z[1].toFixed(3)).join('L')}Z" fill="currentColor" fill-opacity=".2" stroke-width=".024" stroke-linejoin="round"/>`).join('')+gap+'</g>';
    el.setAttribute('aria-label',`${NUM[n]} ${KIND[m][1]} round a point, ${n*ang()} degrees`);$('fless').disabled=n<2||!!busy;$('fmore').disabled=(n+1)*ang()>360||!!busy;$('ffold').disabled=!!busy;for(const b of document.querySelectorAll('[data-fk]')){b.setAttribute('aria-pressed',+b.dataset.fk===m);b.disabled=!!busy}return 360-n*ang()}
  const state=()=>{f=0;run++;const l=draw();say(n<3?`${l} degrees open. A corner needs at least three.`:l?`${l} degrees open. Will it fold?`:'No gap at all. Will it fold?')};
  const shelf=()=>put('fgot',SOL.map(s=>`<div class="${got.has(s.k)?'on':''}"><svg viewBox="-1.1 -1.1 2.2 2.2" aria-hidden="true" fill="none" stroke="currentColor">${got.has(s.k)?wire(s):'<circle r=".7" stroke-width=".05" stroke-dasharray=".16 .14"/>'}</svg>${got.has(s.k)?s.n.replace('hedron','\u00adhedron'):'Not yet'}</div>`).join(''));
  function up(){if(n<3){say('Two shapes only make a hinge. Add one more.');return Promise.resolve()}if(!draw()){say(`${up1(NUM[n])} ${KIND[m][1]} lie flat for ever. That is a floor, not a corner.`);return Promise.resolve()}
    const me=++run,end=()=>{const s=SOL.find(x=>x.k===m+','+n);got.add(s.k);shelf();say(`It folds. Go on the same way at every corner and it closes: the ${s.n.toLowerCase()}.${got.size===5?' That is all five.':` ${up1(NUM[got.size])} of five.`}`);if(got.size===5)done()};
    return new Promise(ok=>{if(calm()){f=1;draw();end();return ok()}const t0=performance.now(),go=t=>{if(me!==run)return ok();const x=Math.min(1,Math.max(0,(t-t0)/900));f=x*x*(3-2*x);draw();if(x<1)requestAnimationFrame(go);else{end();ok()}};requestAnimationFrame(go)})}
  const up1=t=>t[0].toUpperCase()+t.slice(1);
  return{t:'Build the corners',html:()=>`<p>Choose a shape and set copies of it round one point. Then try to fold it up. Find all five.</p><div class="tlo row" role="group" aria-label="Shape">${[3,4,5,6].map(q=>`<button data-fk="${q}" aria-pressed="${q===m}">${KIND[q][0]}</button>`).join('')}</div><svg id="fbn" class="tlb" viewBox="-1.05 -1.05 2.1 2.1" role="img" fill="none" stroke="currentColor"></svg><p id="fmsg" class="tlm" role="status">${msg}</p><div class="acts tlc"><button id="fless" data-fa="less">Take one away</button><button id="fmore" data-fa="more">Add one</button><button id="ffold" data-fa="fold">Fold it</button></div><div id="fgot" class="fgot"></div>`,
    wake(d){done=d;shelf();if(!busy)f===1?draw():state()},reset(){m=3;n=2;f=0;run++;got=new Set;busy=0},
    async auto(){if(busy)return;busy=1;for(const s of SOL){if(got.has(s.k))continue;[m,n]=s.k.split(',').map(Number);state();await wait(600);if(!$('fbn')||!busy)break;await up();await wait(700)}busy=0;draw()},
    act(b){if(busy)return;if(b.dataset.fk){m=+b.dataset.fk;n=Math.min(n,Math.floor(360/ang()+1e-9));state()}else if(b.dataset.fa==='fold')up();else{n+=b.dataset.fa==='more'?1:-1;state()}}}})();
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-fk],[data-fa]');if(b&&!b.disabled)fold.act(b)});

/* 2. a seed head, turned one angle at a time. From 100 to 180 degrees, tried in tenths with 220 seeds, no angle left the closest two seeds further apart than 137.5 */
const slide=(id,l,a,b,st,v)=>`<label class="tlv">${l}<input type="range" id="${id}" min="${a}" max="${b}" step="${st}" value="${v}"></label>`;
const glide=async(id,to,ms=1500)=>{const e=$(id);if(!e)return;const a=+e.value,n=calm()?1:30;for(let i=1;i<=n;i++){if(!e.isConnected)return;e.value=a+(to-a)*i/n;e.dispatchEvent(new Event('input',{bubbles:true}));await new Promise(r=>setTimeout(r,ms/30))}};
const head=(()=>{let a=135,done=()=>{};
  const draw=()=>{let s='';for(let i=1;i<=220;i++){const r=6.3*Math.sqrt(i),t=i*a*R;s+=`<circle cx="${(r*Math.cos(t)).toFixed(1)}" cy="${(r*Math.sin(t)).toFixed(1)}" r="${(1.5+r*.012).toFixed(2)}"/>`}put('hbn',s);const d=Math.abs(a-137.5);put('hmsg',`<b>${a.toFixed(1)} degrees.</b> ${d<.05?'Every seed has room, and no arm stands apart.':d<.35?'Very close. Look at the rim.':d<1.2?'Nearly. Bare arms open towards the rim.':'The seeds crowd into arms, with bare ground between.'}`);if(d<.05)done()};
  return{t:'Turn the head yourself',html:()=>`<p>Each seed is turned by the same angle from the one before. Slide until no bare arms are left.</p><svg id="hbn" class="tlb" viewBox="-102 -102 204 204" role="img" aria-label="A seed head of 220 seeds" fill="currentColor"></svg><p id="hmsg" class="tlm" role="status"></p>${slide('hin','Angle from one seed to the next',134,141,.1,a)}`,wake(d){done=d;draw()},reset(){a=135},auto:()=>glide('hin',137.5),at(v){a=v;draw()}}})();

/* 3. two zodiacs, one fixed to the March equinox and one to the stars. Level in the year 285 by the starting point India’s calendar uses, 24.2 degrees apart in 2027; even drift between, which is good to about a tenth of a degree */
const SG=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
const rings=(()=>{let y=2027,done=()=>{};const gap=()=>(y-285)*24.23/1742,P=(r,l)=>{const t=(l-180)*R;return`${(r*Math.cos(t)).toFixed(1)} ${(-r*Math.sin(t)).toFixed(1)}`},SUN=280.4;
  const ring=(r0,r1,off)=>SG.map((n,i)=>{const [x,z]=P((r0+r1)/2,i*30+15+off).split(' ');return`<path d="M${P(r0,i*30+off)}L${P(r1,i*30+off)}"/><text x="${x}" y="${+z+2.6}" text-anchor="middle"${Math.floor((((SUN-off)%360)+360)%360/30)===i?' class="on"':''}>${n.slice(0,3)}</text>`}).join('');
  const draw=()=>{const g=gap(),of=o=>SG[Math.floor((((SUN-o)%360)+360)%360/30)];put('rbn',`<g stroke-width=".7"><circle r="100"/><circle r="76"/><circle r="52"/><path d="M${P(20,SUN)}L${P(54,SUN)}M${P(73,SUN)}L${P(79,SUN)}M${P(96,SUN)}L${P(102,SUN)}" stroke="var(--hot)" stroke-width="1.8"/></g><g stroke-width=".7">${ring(76,100,0)}${ring(52,76,g)}</g><circle r="6" cx="${P(20,SUN).split(' ')[0]}" cy="${P(20,SUN).split(' ')[1]}" fill="var(--hot)" stroke="none"/>`);const G=Math.abs(g);
    put('rmsg',`<b>${y}.</b> ${G<.75?'The two rings are level, and both give the same sign.':`${G.toFixed(0)} degree${G.toFixed(0)==='1'?'':'s'} apart. The Sun on 1 January: ${of(0)} outside, ${of(g)} inside.`}`);if(G<.75)done()};
  return{t:'Slide them back together',html:()=>`<p>The outer ring is the zodiac of the seasons, and the inner ring is the zodiac of the stars. Find the year when they were level.</p><svg id="rbn" class="tlb zr" viewBox="-104 -104 208 208" role="img" aria-label="Two rings of twelve signs, one turned against the other" fill="none" stroke="currentColor"></svg><p id="rmsg" class="tlm" role="status"></p>${slide('rin','Year',1,2400,1,y)}<p class="note">Level in the year 285, by the starting point used in India’s official calendar. Other starting points give other years.</p>`,wake(d){done=d;draw()},reset(){y=2027},auto:()=>glide('rin',285),at(v){y=v;draw()}}})();
document.addEventListener('input',e=>{if(e.target.id==='hin')head.at(+e.target.value);if(e.target.id==='rin')rings.at(+e.target.value)});
const BENCH={fold,head,rings};
// their names as the lists show them, so the first page of Learn need not fetch five files to write ten lines
export const NAMES={'xg:du':'Why five, and how they nest','xg:ph':'How a plant finds the angle','xa:zod':'Three skies, one set of names','xa:back':'Planets that walk backwards','xn:nin':'Why everything comes down to nine','xn:los':'The square on the turtle’s back','xk:tr':'Eight images, in pairs','xp:lab':'The code is cracked','xb:up':'Climbing and sinking','xb:tr':'Forty years of plots'};
