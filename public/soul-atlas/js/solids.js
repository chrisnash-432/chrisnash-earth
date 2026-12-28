// The five solids as real points in space, for Learn, Sacred geometry. Two figures: a solid that turns, and the golden seed with a solid drawn on it.
// All five share one frame. The icosahedron and the dodecahedron here are an exact pair: their edges cross at their middles, at right angles.
const F=(1+Math.sqrt(5))/2,S=[1,-1],cyc=(f)=>S.flatMap(a=>S.flatMap(b=>{const v=f(a,b);return[v,[v[1],v[2],v[0]],[v[2],v[0],v[1]]]}));
const cube=S.flatMap(x=>S.flatMap(y=>S.map(z=>[x,y,z]))),tet=cube.filter(v=>v[0]*v[1]*v[2]>0),anti=cube.filter(v=>v[0]*v[1]*v[2]<0),oct=S.flatMap(a=>[[a,0,0],[0,a,0],[0,0,a]]);
const ico=cyc((a,b)=>[0,a,b*F]),dod=[...cube,...cyc((a,b)=>[0,a*F,b/F])],inner=cyc((a,b)=>[0,a/F/F,b/F]);
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const far=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),edges=V=>{const m=Math.min(...V.slice(1).map(v=>far(V[0],v))),E=[];V.forEach((a,i)=>V.forEach((b,j)=>{if(j>i&&far(a,b)<m*1.01)E.push([a,b])}));return E};
const E={tetra:edges(tet),anti:edges(anti),cube:edges(cube),octa:edges(oct),icosa:edges(ico),dodeca:edges(dod),inner:edges(inner)};
const GOLD='#f2c14e',COPPER='#d98d4c',TEAL='#8ecbc4',PALE='#f3ece0';
// what each turning figure is made of: edges, colour, width; size brings the corners to the rim
const FIG={tetra:[[['tetra',GOLD,2.6]],Math.sqrt(3)],star:[[['tetra',GOLD,2.4],['anti',TEAL,2.4]],Math.sqrt(3)],cube:[[['cube',GOLD,2.6]],Math.sqrt(3)],octa:[[['octa',GOLD,2.6]],1],icosa:[[['icosa',GOLD,2.4]],Math.hypot(1,F)],dodeca:[[['dodeca',GOLD,2.4]],Math.sqrt(3)],
 pair:[[['icosa',TEAL,2.2],['dodeca',GOLD,2.2]],Math.hypot(1,F)],cubein:[[['dodeca',GOLD,1.4],['cube',COPPER,2.8]],Math.sqrt(3)],nest:[[['dodeca',GOLD,1.3],['cube',COPPER,1.9],['tetra',PALE,1.9],['octa',TEAL,1.9],['inner',GOLD,2.2]],Math.sqrt(3)]};
const NAME={tetra:'A tetrahedron',star:'Two tetrahedra, crossed',cube:'A cube',octa:'An octahedron',icosa:'An icosahedron',dodeca:'A dodecahedron',pair:'An icosahedron and a dodecahedron, their edges crossing at right angles',cubein:'A cube sitting inside a dodecahedron',nest:'All five solids, one inside another'};
const n1=x=>x.toFixed(1);
function paint(k,y,x){const [parts,size]=FIG[k],q=92/size,cy=Math.cos(y),sy=Math.sin(y),cx=Math.cos(x),sx=Math.sin(x),R=([a,b,c])=>{const u=a*cy+c*sy,w=c*cy-a*sy;return[u*q,(b*cx-w*sx)*q,b*sx+w*cx]};
 return parts.map(([e,c,w])=>{let back='',front='';for(const [a,b] of E[e]){const A=R(a),B=R(b),d=`M${n1(A[0])} ${n1(-A[1])}L${n1(B[0])} ${n1(-B[1])}`;if(A[2]+B[2]<-.02)back+=d;else front+=d}return`<path d="${back}" stroke="${c}" stroke-width="${w*.6}" stroke-opacity=".38"/><path d="${front}" stroke="${c}" stroke-width="${w}"/>`}).join('')}
const POSE=[.62,.42];
export const turning=(k,cap)=>`<figure class="dr"><svg class="geo sol" data-sol="${k}" tabindex="0" viewBox="-104 -104 208 208" role="img" aria-label="${NAME[k]}. Drag, or use the arrow keys, to turn it." fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round">${paint(k,...POSE)}</svg><figcaption>${cap||'Drag to turn it'}</figcaption></figure>`;

/* the golden seed, seen flat, with one solid at a time found in its crossings */
const r=46,at=(R,d)=>[Math.sin(d*Math.PI/180)*R,-Math.cos(d*Math.PI/180)*R],C=([x,y],R)=>`<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${R.toFixed(2)}"/>`;
const cen=[[0,0],...[0,1,2,3,4,5].map(i=>at(r,i*60))];
// look straight down the line through (1, 1, 1), then turn the page so that the icosahedron's outer corners fall on the six centres
const u=1/Math.sqrt(3),e1=[Math.SQRT1_2,-Math.SQRT1_2,0],e2=[u*e1[2]-u*e1[1],u*e1[0]-u*e1[2],u*e1[1]-u*e1[0]],_=0;
const o0=ico.map(v=>[dot(v,e1),dot(v,e2)]).sort((a,b)=>Math.hypot(...b)-Math.hypot(...a))[0],k0=r/Math.hypot(...o0),t0=-Math.PI/2-Math.atan2(o0[1],o0[0]),c0=Math.cos(t0)*k0,s0=Math.sin(t0)*k0;
export const flat=v=>{const a=dot(v,e1),b=dot(v,e2);return[a*c0-b*s0,a*s0+b*c0]};
export const points={ico,dod,cube,tet,anti,oct},seedCentres=cen,seedR=r;
const lines=(e,c,w)=>{let hi='',lo='';for(const [a,b] of E[e]){const A=flat(a),B=flat(b),d=`M${A.map(n1)}L${B.map(n1)}`,z=dot(a,[u,u,u])+dot(b,[u,u,u]);if(z<-.02)lo+=d;else hi+=d}return`<path d="${lo}" stroke="${c}" stroke-width="${w*.7}" stroke-opacity=".6"/><path d="${hi}" stroke="${c}" stroke-width="${w}"/>`};
const dots=(V,c)=>{const seen=new Set;return V.map(flat).filter(q=>{const s=q.map(x=>Math.round(x*10));return!seen.has(s+'')&&seen.add(s+'')}).map(q=>`<circle cx="${n1(q[0])}" cy="${n1(q[1])}" r="2.4" fill="${c}" stroke="none"/>`).join('')};
const STEP=[['The golden seed','Seven centres. At each, three circles: copper, gold and teal, each smaller by the golden ratio.',''],
['Icosahedron','Join the six outer centres. Then take the six points where the middle’s gold circle touches a teal one. Twelve corners, all found.',()=>lines('icosa',PALE,1.7)+dots(ico,PALE)],
['Dodecahedron','Keep those six inner points. Add the twelve places near the rim where one petal’s gold circle touches the next one’s teal. The last two corners sit one behind the other on the centre.',()=>lines('dodeca',PALE,1.7)+dots(dod,PALE)],
['Cube','Six of those twelve outer points, and the centre twice. Eight of the twenty corners, joined another way. There are five such cubes in the solid, and one is drawn.',()=>lines('dodeca',PALE,.6)+lines('cube',PALE,2)+dots(cube,PALE)],
['Star tetrahedron','Take every other corner of the cube, and then the ones you left out. Two tetrahedra, crossed.',()=>lines('cube',PALE,.6)+lines('tetra',PALE,2)+lines('anti',PALE,2)+dots(cube,PALE)],
['Octahedron','Look where the lines of the two tetrahedra cross. Six points, and the fifth solid is there at the heart.',()=>lines('tetra',PALE,.7)+lines('anti',PALE,.7)+lines('octa',PALE,2.2)+dots(oct,PALE)]];
let step=0;const G=()=>`<svg class="geo" viewBox="-104 -104 208 208" role="img" aria-label="${step?STEP[step][0]+' drawn on the golden seed of life':'The golden seed of life'}" fill="none"><g stroke-width="${step?.9:1.5}" ${step?'stroke-opacity=".5"':''}>${[[COPPER,1],[GOLD,1/F],[TEAL,1/F/F]].map(([c,k])=>`<g stroke="${c}">${cen.map(p=>C(p,r*k)).join('')}</g>`).join('')}</g>${step?STEP[step][2]():''}</svg><figcaption aria-live="polite"><b>${step?step+'. ':''}${STEP[step][0]}.</b> ${STEP[step][1]}</figcaption><div class="gsb" role="group" aria-label="Which construction">${STEP.map((s,i)=>`<button data-gs="${i}" aria-pressed="${i===step}" aria-label="${s[0]}">${i||'Seed'}</button>`).join('')}</div>`;
export const golden=()=>{step=0;return`<figure class="dr gold">${G()}</figure>`};
export const plainGold=(sc=1)=>[[COPPER,1],[GOLD,1/F],[TEAL,1/F/F]].map(([c,k])=>`<g stroke="${c}">${cen.map(p=>C(p.map(x=>x*sc),r*k*sc)).join('')}</g>`).join('');
document.addEventListener('click',e=>{const b=e.target.closest?.('.gold [data-gs]');if(!b)return;step=+b.dataset.gs;const f=b.closest('.gold');f.innerHTML=G();f.querySelector(`[data-gs="${step}"]`).focus({preventScroll:true})});

/* turning by hand, and very slowly by itself */
const pose=new WeakMap,P=s=>{if(!pose.has(s))pose.set(s,[...POSE,0]);return pose.get(s)},draw=s=>{const p=P(s);s.innerHTML=paint(s.dataset.sol,p[0],p[1])},still=matchMedia('(prefers-reduced-motion:reduce)');
let hand=null,last=0,run=0;
document.addEventListener('pointerdown',e=>{const s=e.target.closest?.('[data-sol]');if(!s)return;hand={s,x:e.clientX,y:e.clientY};P(s)[2]=1;s.setPointerCapture?.(e.pointerId)});
document.addEventListener('pointermove',e=>{if(!hand)return;const p=P(hand.s);p[0]+=(e.clientX-hand.x)*.011;p[1]=Math.max(-1.5,Math.min(1.5,p[1]+(e.clientY-hand.y)*.011));hand.x=e.clientX;hand.y=e.clientY;draw(hand.s)});
for(const v of['pointerup','pointercancel'])document.addEventListener(v,()=>hand=null);
document.addEventListener('keydown',e=>{const s=e.target.closest?.('[data-sol]'),d={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,-.15],ArrowDown:[0,.15]}[e.key];if(!s||!d)return;e.preventDefault();const p=P(s);p[2]=1;p[0]+=d[0];p[1]+=d[1];draw(s)});
function tick(t){const a=[...document.querySelectorAll('[data-sol]')];if(!a.length||still.matches||document.hidden){run=0;return}const dt=Math.min(.05,(t-last)/1e3);last=t;for(const s of a){const p=P(s);if(p[2]||!s.getClientRects().length)continue;const b=s.getBoundingClientRect();if(b.bottom<0||b.top>innerHeight)continue;p[0]+=dt*.22;draw(s)}requestAnimationFrame(tick)}
export const wake=()=>{if(!run&&!still.matches){run=1;last=performance.now();requestAnimationFrame(tick)}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()});
