// Clockwork for the long rhythms: real tooth counts, one lamp, real shadows.
import {THREE} from './world.js';
const TAU=Math.PI*2;
// name, teeth, direction from the small wheel, depth, metal
export const WHEELS=[['Nine',72,3.5,0,'#b98a50'],['Twelve',96,.95,-9,'#94785a'],['Nodes',149,2.2,-18,'#8a7460'],['Saturn',236,-.95,-27,'#a3834f']];
function shape(n,arms){const s=new THREE.Shape(),q=TAU/n;for(let i=0;i<n;i++)for(const [f,r] of[[0,n-2.1],[.2,n+1.5],[.46,n+1.5],[.66,n-2.1]])s[i||f?'lineTo':'moveTo'](Math.cos((i+f)*q)*r,Math.sin((i+f)*q)*r);s.closePath();
  if(arms){const a=n*.24,b=n*.84,w=n*.052;for(let i=0;i<arms;i++){const t0=i*TAU/arms,t1=(i+1)*TAU/arms,h=new THREE.Path(),A=r=>Math.asin(w/r);h.absarc(0,0,b,t0+A(b),t1-A(b),false);h.absarc(0,0,a,t1-A(a),t0+A(a),true);h.closePath();s.holes.push(h)}}return s}
export function makeGears(gl){
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,10,3000),root=new THREE.Group();scene.add(root);
  // a dim room for the metal to reflect: one warm window, one cold sky
  const room=new THREE.Scene(),bx=(c,k,x,y,z,sx,sy,sz)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k),side:THREE.DoubleSide}));m.position.set(x,y,z);room.add(m)};
  bx('#0c1518',1,0,0,0,60,60,60);bx('#ffd9a2',9,-14,16,12,12,8,1);bx('#9aa6a4',2.0,18,-6,14,6,22,1);bx('#ffe9c8',3,4,24,0,24,1,6);const pm=new THREE.PMREMGenerator(gl);scene.environment=pm.fromScene(room,.03).texture;pm.dispose();
  const fix=m=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <dithering_fragment>','gl_FragColor.rgb=pow(max(gl_FragColor.rgb,0.),vec3(.52));')};return m};
  const metal=(c,r=.27)=>fix(new THREE.MeshStandardMaterial({color:new THREE.Color(c).multiply(new THREE.Color(c)),metalness:.62,roughness:r}));
  const sun=new THREE.DirectionalLight('#ffdfb0',3.2);sun.position.set(-260,330,430);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-380,right:480,top:420,bottom:-480,near:10,far:1400});sun.shadow.bias=-.0008;sun.shadow.normalBias=.6;sun.shadow.radius=5;scene.add(sun,sun.target);
  const add=(p,g,m)=>{const o=new THREE.Mesh(g,m);o.castShadow=o.receiveShadow=true;p.add(o);return o};
  const ex=(s,d,b=.45)=>new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:1,curveSegments:40});
  const L=WHEELS.map(([name,n,dir,z,c])=>{const g=new THREE.Group(),D=n+8;g.position.set(Math.cos(dir)*D,Math.sin(dir)*D,z);root.add(g);const m=metal(c);add(g,ex(shape(n,n>200?9:n>120?7:5),4),m);
    const gold=metal('#f0c878',.2),parts=name==='Nine'?24:1;for(let q=0;q<parts;q++){const rim=add(g,new THREE.TorusGeometry(n*.915,.75,8,parts>1?6:160,parts>1?TAU/parts*.58:TAU),gold);rim.rotation.z=q*TAU/parts;rim.position.z=4.6}const hub=add(g,new THREE.CylinderGeometry(n*.075,n*.09,5,40).rotateX(Math.PI/2),metal('#d8b26a',.28));hub.position.z=6;
    const j=add(g,new THREE.SphereGeometry(n>120?9:7,24,16),fix(new THREE.MeshStandardMaterial({color:'#7a1408',emissive:'#ff7a35',emissiveIntensity:.35,roughness:.15,metalness:.1})));j.position.set(n*.84,0,6);return{g,j,n,dir,name}});
  const pin=add(root,ex(shape(8,0),36,.3),metal('#e2a24c',.25));pin.position.z=-29;const cap=add(root,new THREE.CylinderGeometry(3.4,3.4,4,30).rotateX(Math.PI/2),metal('#fff0d0',.2));cap.position.z=9;const dot=add(root,new THREE.SphereGeometry(1.5,16,12),L[0].j.material);
  return{scene,cam,L,
    draw(W,H,a,T,flash,v,room,off=0){const wide=W>=900,k=wide?1:room;cam.aspect=W/H;const span=wide?620:560,dist=span/2/Math.tan(15*Math.PI/180)/Math.min(cam.aspect,wide?1:9),tilt=.40*(1+.8*(1-v)),yaw=-.16;cam.position.set(Math.sin(yaw)*dist,-Math.sin(tilt)*dist,Math.cos(tilt)*dist);cam.up.set(0,1,0);cam.position.x+=wide?20:42;cam.position.y+=wide?-10:-46;cam.lookAt(wide?20:42,wide?-10:-46,-10);cam.setViewOffset(W,H,wide?-.13*W:0,wide?-.02*H:(.5-k*.5)*H*1.02,W,H);cam.updateProjectionMatrix();cam.updateMatrixWorld();
      L.forEach((w,i)=>{const t=-(a+(i?0:off))/T[i]*TAU;w.g.rotation.z=w.dir+Math.PI+t;w.j.material=w.j.material;w.j.scale.setScalar(1+flash[i]*.9)});pin.rotation.z=a*TAU;dot.position.set(Math.cos(a*TAU)*6,Math.sin(a*TAU)*6,9.4);sun.intensity=3.6*v;scene.environmentIntensity=1.15*v;
      const ac=gl.autoClear;gl.autoClear=false;gl.shadowMap.enabled=true;gl.shadowMap.type=THREE.PCFSoftShadowMap;gl.clearDepth();gl.render(scene,cam);gl.autoClear=ac},
    // where a name can sit: a point on each wheel, on the screen
    at(i,f,W,H){const w=L[i],v=new THREE.Vector3(w.g.position.x+f[0]*w.n,w.g.position.y+f[1]*w.n,w.g.position.z+5).project(cam);return[(v.x*.5+.5)*W,(-v.y*.5+.5)*H]}}}
