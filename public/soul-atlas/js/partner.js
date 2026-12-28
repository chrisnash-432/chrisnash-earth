/* After a tap on Venus or Earth, on the life spiral: the five places where the two meet. It moves no planet and is hidden until a tap. */
import * as K from './sky.js';
import {segs,reseg,V} from './world.js';
import * as THREE from 'three';
const INK='#ffdcb0',SYN=583.92*K.DAY,T0=Date.UTC(2012,5,6),memo=new Map;
const lon=(n,t)=>{const v=K.helio(n,t);return Math.atan2(v[1],v[0])},gap=t=>{const d=lon('Venus',t)-lon('Earth',t);return Math.atan2(Math.sin(d),Math.cos(d))};
// Venus passes between Earth and the Sun: the moment both stand in the same direction from the Sun
export function meet(n){if(memo.has(n))return memo.get(n);let a=T0+n*SYN-14*K.DAY,b=a+28*K.DAY;for(let i=0;i<34;i++){const m=(a+b)/2;gap(m)<0?a=m:b=m}const t=(a+b)/2,v=V(K.helio('Earth',t)),r=v.length();memo.set(n,{t,lon:lon('Earth',t)*180/Math.PI,p:v.multiplyScalar(10/Math.sqrt(r))});return memo.get(n)}
// the five meetings nearest to a moment
export const five=t=>{const c=Math.round((t-T0)/SYN);return[-2,-1,0,1,2].map(i=>meet(c+i))};
let who=null,a=0,G=null,made='',star='';
const venus=n=>n==='Venus'||n==='Earth';
export const pick=n=>{who=venus(n)?n:null},clear=()=>{who=null},now=()=>({who,a,G});
export const words=n=>who!==n?'':`<p>Close this page to see a thin pentagon on the spiral. It joins five places where Venus passes between Earth and the Sun. They take almost exactly eight years, then nearly repeat. Tap the empty sky to clear it.</p>`;
const drop=()=>{G?.forEach(m=>{m.parent?.remove(m);m.geometry.dispose();m.material.dispose()});G=null;made=star=''};
// on a phone the words stand at the foot, so the lines fade out above them, as the thread does
const low=m=>{m.material.uniforms.low={value:0};m.material.fragmentShader=m.material.fragmentShader.replace('uniform vec3 color;','uniform vec3 color;uniform float low;').replace('if(a<.004)discard;','if(low>0.)a*=smoothstep(.34,.46,gl_FragCoord.y/low);if(a<.004)discard;');return m};
function build(S,n){drop();made=n+S.opt.birth;const o=new THREE.Vector3,z=low(S.w.add(segs(Array.from({length:5},()=>[o,o]),{w:.8,color:INK,alpha:0,order:1})));z.userData.w=.55;G=[z]}
function pentagon(ms){const c=Math.round((ms-T0)/SYN);if(star===c)return;star=c;const L=five(ms).sort((x,y)=>x.lon-y.lon).map(q=>q.p);reseg(G[0],L.map((p,i)=>[p,L[(i+1)%5]]))}
export function step(S,ms,dt,here,calm){if(!here)who=null;const to=who?1:0;if(!to&&!G)return;
  if(who&&made!==who+S.opt.birth){build(S,who);a=0}if(G)pentagon(ms);
  a=calm?to:a+(to-a)*Math.min(1,dt*(to?1.6:5));if(!to&&a<.01){a=0;return drop()}
  for(const m of G){m.material.uniforms.alpha.value=a*m.userData.w;m.material.uniforms.low.value=S.thread.material.uniforms.low.value}}
