import * as THREE from './lib/three.module.min.js';
const $=i=>document.getElementById(i),stage=$('stage'),cv=$('c'),load=$('load'),cap=$('cap');
const TEXT={
2022:'5 October 2022, a planting day. Young trees stand in open ground, between lines of logs.',
2024:'31 July 2024. Green has filled much of the open ground.',
2025:'20 August 2025. The regrowth a year later.'};
const NOTE=' The shape of the ground was measured in 2022, and trees lie flat on it. Only the picture changes.';
const still=matchMedia('(prefers-reduced-motion: reduce)');
let year='2022',R,ready=false,flat=false,tex={},from=null,mix=1,raf=0,last=0;
const press=()=>document.querySelectorAll('[data-y]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.y===year));
const say=()=>{cap.textContent=TEXT[year]+NOTE};
press();say();
// view: turn, height angle, distance, now and wanted
const HOME={a:-1.2,e:.8,d:66},now={...HOME},want={...HOME};
const scene=new THREE.Scene();scene.background=new THREE.Color(0xfcfaf5);
const cam=new THREE.PerspectiveCamera(38,1,1,400),uni={A:{value:null},B:{value:null},m:{value:1}};
function clamp(){want.e=Math.min(1.5,Math.max(.3,want.e));want.d=Math.min(120,Math.max(22,want.d))}
function wake(){if(ready&&!raf){last=0;raf=requestAnimationFrame(frame)}}
function frame(t){
  raf=0;const dt=last?Math.min(50,t-last):16;last=t;let busy=false;
  const f=still.matches?1:1-Math.exp(-dt/90);
  for(const k in want){const g=want[k]-now[k];if(Math.abs(g)>.0005){now[k]+=g*f;busy=true}else now[k]=want[k]}
  if(mix<1){mix=still.matches?1:Math.min(1,mix+dt/600);busy=true}
  uni.m.value=mix;draw();
  if(busy)raf=requestAnimationFrame(frame);
}
function draw(){
  const w=stage.clientWidth,h=stage.clientHeight,fit=Math.max(1,1.5*h/w),d=now.d*fit,c=Math.cos(now.e);
  cam.position.set(d*c*Math.sin(now.a),d*Math.sin(now.e)-4,d*c*Math.cos(now.a));cam.lookAt(0,-4,0);R.render(scene,cam);
}
function size(){if(!R)return;const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(ready)draw()}
const file=y=>`land-${y}.webp`;
function getTex(y){return tex[y]||(tex[y]=new THREE.TextureLoader().loadAsync(file(y)).then(t=>{t.colorSpace=THREE.NoColorSpace;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());return t}).catch(e=>{delete tex[y];throw e}))}
async function show(y){
  year=y;press();say();
  if(flat){$('flat').src=file(y);return}
  if(!ready)return;
  try{const t=await getTex(y);if(year!==y)return;load.hidden=true;uni.A.value=mix<.5?uni.A.value:uni.B.value;uni.B.value=t;mix=0;wake()}
  catch(e){if(year===y){load.textContent='This year could not load. Please try again.';load.hidden=false}}
}
function goFlat(){flat=true;ready=false;cancelAnimationFrame(raf);cv.hidden=true;$('flat').hidden=false;$('flat').src=file(year);load.hidden=true;$('move').hidden=true;$('keys').textContent='This device cannot show the 3D view, so here is the land from above.';stage.setAttribute('role','group');stage.setAttribute('aria-label','The planted land from above')}
document.querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>show(b.dataset.y));
const MOVE={left:()=>want.a-=.35,right:()=>want.a+=.35,up:()=>want.e+=.18,down:()=>want.e-=.18,in:()=>want.d*=.82,out:()=>want.d/=.82};
const go=k=>{MOVE[k]();clamp();wake()};
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>go(b.dataset.m));
const KEY={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down','+':'in','=':'in','-':'out',_:'out'};
stage.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const y={1:'2022',2:'2024',3:'2025'}[e.key];
  if(y)show(y);else if(e.key==='Home'){Object.assign(want,HOME);wake()}else if(KEY[e.key])go(KEY[e.key]);else return;
  e.preventDefault()});
const pts=new Map();let gap=0;
const spread=()=>{const[a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
stage.addEventListener('pointerdown',e=>{if(e.button)return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});stage.setPointerCapture(e.pointerId);if(pts.size===2)gap=spread()});
stage.addEventListener('pointermove',e=>{
  const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  if(pts.size===2){const g=spread();if(gap&&g)want.d*=gap/g;gap=g;want.a-=dx*.003;want.e+=dy*.003}
  else if(pts.size===1){want.a-=dx*.006;if(e.pointerType!=='touch')want.e+=dy*.005}
  clamp();wake()});
for(const n of['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(n,e=>{pts.delete(e.pointerId);gap=0});
// the wheel scrolls the page; with Ctrl, or a pinch on a touchpad, it moves closer
stage.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();want.d*=Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.008);clamp();wake()},{passive:false});
new ResizeObserver(size).observe(stage);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();goFlat()});
(async()=>{
  try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){return goFlat()}
  try{
    const[s,t]=await Promise.all([fetch('land-shape.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}),getTex('2022')]);
    const{nx,nz,w,d,h}=s,pos=new Float32Array(nx*nz*3),uv=new Float32Array(nx*nz*2),ix=[];
    for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const n=j*nx+i,u=i/(nx-1),v=j/(nz-1);pos.set([(u-.5)*w,(h[n]||0)/100,(v-.5)*d],n*3);uv.set([u,1-v],n*2);
      if(i<nx-1&&j<nz-1){const q=[n,n+1,n+nx,n+nx+1];if(q.every(k=>h[k]!==null))ix.push(q[0],q[2],q[1],q[1],q[2],q[3])}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(ix);
    uni.A.value=uni.B.value=t;
    scene.add(new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:uni,side:THREE.DoubleSide,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D A,B;uniform float m;varying vec2 v;void main(){gl_FragColor=vec4(mix(texture2D(A,v).rgb,texture2D(B,v).rgb,m),1.);}'})));
    ready=true;load.hidden=true;size();if(year!=='2022')show(year);window.__scene={want,now,draw,get mix(){return mix},get year(){return year}};
  }catch(e){goFlat()}
})();
