// The wider map: one picture from the planets out to the neighbouring galaxies, at true scale throughout.
// Units are AU. Sources: distance to the centre and the arms, Reid et al. 2019. Motions, Planck 2018. Star distances, HYG.
import {THREE,K,V,years,mix,smooth,YR} from './stage.js';
import {ribbon,segs,U} from './world.js';
const {R,DAY,clamp}=K,LY=63241.077,KPC=206264806.2,v3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
export const R0=8.15,V0=236,OWN=[11.1,11,7.8],AUY=31557600/149597870.7; // km/s to AU a year
export const SPEED=Math.hypot(OWN[0],V0+OWN[1],OWN[2]),ROUND=2*Math.PI*R0/(V0*.00102271);
// the way the Sun moves round the galaxy, as a direction in our sky
export function heading(ecl){const x=ecl(266.405,-28.936),z=ecl(192.859,27.128);x.addScaledVector(z,-x.dot(z)).normalize();const y=z.clone().cross(x).normalize();return x.multiplyScalar(OWN[0]).addScaledVector(y,V0+OWN[1]).addScaledVector(z,OWN[2]).normalize()}
const ZS=[.66,1.86,3.36,6.62,8.38,9.88,11.4];
export const zoomAt=u=>{const i=Math.min(5,Math.floor(u));return mix(ZS[i],ZS[i+1],u-i)};
const ARMS=[['3 kpc',15,3.52,-4.2,-4.2,.18,.5],['Norma',18,4.46,-1,19.5,.14,.7],['Scutum-Centaurus arm',23,4.91,14.1,12.1,.23,1.25],['Sagittarius arm',24,6.04,17.1,1,.27,.8],['Our spur',9,8.26,11.4,11.4,.31,.42],['Perseus arm',40,8.87,10.3,8.7,.35,1.2],['Outer arm',18,12.24,3,9.4,.65,.55]];
const armR=(a,b)=>a[2]*Math.exp(-(b-a[1])*R*Math.tan((b<a[1]?a[3]:a[4])*R));
export function makeCosmos(S,dist){
  const {st,w}=S,data=S.data,scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.01,9000),add=o=>(scene.add(o),o),ecl=st.ecl;
  // the galaxy's own axes: x to the centre, y the way the disc turns, z to its north pole
  const gx=ecl(266.405,-28.936),gz=ecl(192.859,27.128);gx.addScaledVector(gz,-gx.dot(gz)).normalize();const gy=gz.clone().cross(gx).normalize();
  const gal=(x,y,z)=>v3().addScaledVector(gx,x).addScaledVector(gy,y).addScaledVector(gz,z),lb=(l,b,r=1)=>gal(Math.cos(l*R)*Math.cos(b*R)*r,Math.sin(l*R)*Math.cos(b*R)*r,Math.sin(b*R)*r);
  const vel=gal(OWN[0],V0+OWN[1],OWN[2]).multiplyScalar(AUY),go=vel.clone().normalize(),north=v3(0,1,0);
  const X={scene,cam,gx,gy,gz,lb,go,vel,lean:90-Math.acos(clamp(go.dot(north),-1,1))/R};
  const k={value:1},off={value:v3()},ve={value:v3()},now={value:0},black=add(new THREE.Mesh(st.dome.geometry,st.dome.material.clone()));black.renderOrder=-10;black.frustumCulled=false;black.material.uniforms.ground.value=0;black.material.depthTest=false;
  // paths of the planets, from the same positions as the tunnel, carried along by the Sun
  const V1=ribbon([v3(),v3(0,1,0)],[0,1]).material.vertexShader.replace(/vec3 pl\(vec3 a,float tt\)\{.*?return q;\}/s,'uniform vec3 vel,off;uniform float k;vec3 pl(vec3 a,float tt){return (a+vel*(tt-now))*k+off;}');
  const line=(g,o)=>{const m=ribbon([v3(),v3(0,1,0)],[0,1],o);m.geometry=g;m.material.vertexShader=V1;Object.assign(m.material.uniforms,{k,off,vel:ve,now});m.material.depthTest=false;return add(m)};
  const NM=Object.keys(S.tr),paths={};for(const n of NM)paths[n]=line(S.tr[n].geometry,{color:n==='Earth'?'#7fb8e6':S.B[n].col,alpha:.8,win:9,tail:1,ahead:.35,w:n==='Earth'?2:1.2});
  // the Sun's own line through a life, coloured by chapter
  let own=[];X.rebuild=()=>{for(const n of NM)paths[n].geometry=S.tr[n].geometry;own.forEach(m=>{scene.remove(m);m.geometry.dispose()});own=[];const y1=years(Date.now()),b=years(S.opt.birth),P=(a,z,c,wd,al)=>{const Q=[],T=[];for(let i=0;i<=24;i++){Q.push(v3());T.push(mix(a,z,i/24))}const m=line(ribbon(Q,T).geometry,{color:c,alpha:al,w:wd});m.userData.al=al;own.push(m)};P(b,y1,'#f6c98a',2.2,.95);for(const c of S.chapters)if(c.a<y1)P(Math.max(b,c.a),Math.min(y1,c.b),'#'+c.c.getHexString(),4,1);P(y1,y1+60,'#f3ece0',1.2,.4)};X.rebuild();
  const dots=(n,sz)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('col',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('sz',new THREE.BufferAttribute(new Float32Array(sz||n),1));return g};
  const PT=(g,vs,o={})=>{const m=add(new THREE.Points(g,new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{k,off,dpr:U.dpr,a:{value:1},ex:{value:0},...o},vertexShader:vs,fragmentShader:`varying vec3 vc;varying float va;void main(){float r=length(gl_PointCoord-.5)*2.;float q=exp(-r*r*5.)*(1.-smoothstep(.7,1.,r));gl_FragColor=vec4(vc,va*q);}`})));m.frustumCulled=false;return m};
  const bodies=['Sun',...NM],pg=dots(bodies.length),planets=PT(pg,`attribute vec3 col;attribute float sz;uniform float k,dpr,a;uniform vec3 off;varying vec3 vc;varying float va;void main(){vc=col;va=a;gl_Position=projectionMatrix*viewMatrix*vec4(position*k+off,1.);gl_PointSize=sz*dpr;}`);planets.material.blending=THREE.NormalBlending;planets.renderOrder=6;
  bodies.forEach((n,i)=>{const c=new THREE.Color(n==='Sun'?'#ffd9a0':n==='Earth'?'#8fc6f2':S.B[n].col);pg.attributes.col.setXYZ(i,c.r,c.g,c.b);pg.attributes.sz.setX(i,n==='Sun'?26:n==='Earth'?17:['Jupiter','Saturn'].includes(n)?16:13)});
  // the real stars at their measured distances. A star's brightness follows the viewer.
  const ns=data.stars.length,sg=new THREE.BufferGeometry(),d3=new Float32Array(ns),ab=new Float32Array(ns);for(let i=0;i<ns;i++){const ly=dist[i];d3[i]=ly*LY;ab[i]=ly?data.stars[i][2]-5*Math.log10(ly/32.6156):data.stars[i][2]}
  for(const q of['position','col'])sg.setAttribute(q,st.pts.geometry.attributes[q]);sg.setAttribute('d3',new THREE.BufferAttribute(d3,1));sg.setAttribute('ab',new THREE.BufferAttribute(ab,1));
  const stars=PT(sg,`attribute vec3 col;attribute float d3,ab;uniform float k,dpr,a,ex;uniform vec3 off;varying vec3 vc;varying float va;void main(){float m=ab;vec4 q;if(d3>0.){vec4 p=viewMatrix*vec4(position*(d3*k)+off,1.);m=ab+2.1714724*log(max(length(p.xyz)/k/206264.8,.001)/10.)-ex;q=projectionMatrix*p;}else{q=projectionMatrix*vec4(mat3(viewMatrix)*position*4000.,1.);m+=ex;}q.z=0.;gl_Position=q;float f=pow(10.,-.4*(m-1.2));gl_PointSize=min(11.,1.9+3.1*pow(f,.34))*dpr;vc=col;va=a*clamp(pow(f,.36)*1.9,.13,1.);}`);
  // two star pictures, drawn between stars where they really stand
  const near=q=>{let b=0,e=9;data.stars.forEach((s,i)=>{const d=Math.hypot((((s[0]-q[0])%360+540)%360-180)*Math.cos(q[1]*R),s[1]-q[1]);if(d<e){e=d;b=i}});return b},at=i=>ecl(data.stars[i][0],data.stars[i][1]).multiplyScalar(dist[i]||400);
  const pics=[['Cru','Southern Cross','#ffcf9a'],['Ori','Orion','#a9cbe6']].map(([c,n,col])=>{const L=[],I=new Set;for(const l of data.lines[c])for(let i=0;i<l.length-1;i++){const a=near(l[i]),b=near(l[i+1]);I.add(a).add(b);L.push([at(a),at(b)])}const m=add(segs(L,{w:1.5,color:col,alpha:0}));m.material.depthTest=false;const mid=v3();I.forEach(i=>mid.add(at(i)));mid.divideScalar(I.size);return{m,n,mid}});
  // our galaxy: arms where they have been measured, carried on by the same curve where they have not
  let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},gs=()=>Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(2*Math.PI*rnd()),N=innerWidth<900?34000:60000,G=dots(N),pt=(r,b,z=0)=>gal(R0-r*Math.cos(b),r*Math.sin(b),z);
  const wsum=ARMS.reduce((s,a)=>s+a[6],0);for(let i=0;i<N;i++){let p,c,q=1;const u=rnd();if(u<.13){p=v3();const x=gs()*2.1,y=gs()*.62,t=27*R;const bx=x*Math.cos(t)-0*y,c1=Math.cos(t),s1=Math.sin(t);if(Math.abs(x)>5){i--;continue}p=gal(R0-(x*c1-y*s1),x*s1+y*c1,gs()*.22);c=[1,.80,.55]}
    else if(u<.21){p=gal(R0+gs()*.75,gs()*.75,gs()*.5);c=[1,.84,.62];q=1.1}
    else if(u<.50){let r=-2.7*Math.log((rnd()+1e-6)*(rnd()+1e-6));if(r>17){i--;continue}p=pt(r,rnd()*2*Math.PI,gs()*.18);c=[.86,.82,.80];q=.55}
    else{let s=rnd()*wsum,a=ARMS[0];for(const h of ARMS){if((s-=h[6])<=0){a=h;break}}const sp=a[0]==='Our spur'?[-22,48]:a[0]==='Norma'?[-10,300]:[-130,330];const b=mix(sp[0],sp[1],rnd()),r=armR(a,b);if(r>16.5||r<2.9||rnd()>Math.exp(-(r-4)/9)){i--;continue}const o=rnd()<.7?1:2.1;p=pt(r+gs()*a[5]*.8*o,b*R+gs()*.012,gs()*.07);const hot=rnd();c=hot<.07?[1,.5,.55]:hot<.55?[.62,.78,1]:[.92,.92,.95];q=hot<.07?1.5:1}
    G.attributes.position.setXYZ(i,p.x,p.y,p.z);G.attributes.col.setXYZ(i,...c);G.attributes.sz.setX(i,q*(.6+.8*rnd()))}
  const VG=`attribute vec3 col;attribute float sz;uniform float k,dpr,a,ex;uniform vec3 off;varying vec3 vc;varying float va;void main(){vc=col;va=a*sz;gl_Position=projectionMatrix*viewMatrix*vec4(position*(k*206264806.2)+off,1.);gl_PointSize=(1.+1.5*sz)*ex*dpr;}`;
  const disc=PT(G,VG);
  // near galaxies, about the right size, turned as we see them
  const LG=[['Andromeda',121.17,-21.57,765,23,77,37.7,2600,[.82,.86,1]],['Triangulum',133.61,-31.33,840,9,54,23,700,[.75,.84,1]],['Large Magellanic Cloud',280.47,-32.89,49.97,4.3,35,140,420,[.8,.88,1]],['Small Magellanic Cloud',302.8,-44.3,62.4,2.4,65,50,220,[.8,.88,1]]].map(g=>({n:g[0],p:lb(g[1],g[2],g[3]),d:g[3],g}));
  {const n=LG.reduce((s,q)=>s+q.g[7],0),g=dots(n);let j=0;for(const q of LG){const e=q.p.clone().normalize(),ce=ecl(0,90),E=ce.clone().cross(e).normalize(),Nn=e.clone().cross(E),pa=q.g[6]*R,m=Nn.clone().multiplyScalar(Math.cos(pa)).addScaledVector(E,Math.sin(pa)),s=Nn.clone().multiplyScalar(-Math.sin(pa)).addScaledVector(E,Math.cos(pa)),f=s.clone().multiplyScalar(Math.cos(q.g[5]*R)).addScaledVector(e,Math.sin(q.g[5]*R));
    for(let i=0;i<q.g[7];i++,j++){const big=q.g[4]>8,r=big?Math.min(1,-.26*Math.log(rnd()+1e-6))*q.g[4]:Math.abs(gs())*q.g[4]*.45,t=big?r/q.g[4]*7+(rnd()<.5?0:Math.PI)+gs()*.55:rnd()*6.283,o=q.p.clone().addScaledVector(m,Math.cos(t)*r).addScaledVector(f,Math.sin(t)*r),core=big&&r<q.g[4]*.16;g.attributes.position.setXYZ(j,o.x,o.y,o.z);g.attributes.col.setXYZ(j,...(core?[1,.86,.66]:q.g[8]));g.attributes.sz.setX(j,.6+.8*rnd())}}X.lg=PT(g,VG)}
  // one round of the Sun, the last 210 million years, bright where we have just been
  const rg=[],rt=[];for(let i=0;i<=200;i++){const f=i/200-1;rg.push(pt(R0,f*2*Math.PI));rt.push(f)}const round=add(ribbon(rg,rt,{geo:1,w:2,color:'#ffb765',alpha:0,win:1.4,tail:1}));round.material.uniforms.now={value:0};round.material.depthTest=false;
  const flow=lb(271.9,29.6),drift=add(segs([[v3(),flow.clone().multiplyScalar(300)]],{w:1.6,color:'#d9c9ee',alpha:0}));drift.material.depthTest=false;
  const look=(c,u)=>{const m=new THREE.Matrix4().lookAt(c,v3(),u);return new THREE.Quaternion().setFromRotationMatrix(m)};
  const side=go.clone().cross(north).normalize(),m31=LG[0].p.clone().normalize(),dc=pics[0].mid.clone().normalize(),dO=pics[1].mid.clone().normalize();
  const KEY=[[.66,v3(.25,.92,.75),north],[1.7,side.clone().multiplyScalar(.80).addScaledVector(go,.42).addScaledVector(north,.12),go],[3.5,side.clone().multiplyScalar(.80).addScaledVector(go,.42).addScaledVector(north,.12),go],[6.0,dc.clone().cross(dO),dc.clone().add(dO)],[8.5,dc.clone().cross(dO),dc.clone().add(dO)],[9.8,gz.clone().multiplyScalar(.86).addScaledVector(gx,-.6),gz],[11.45,m31.clone().cross(gz).normalize().multiplyScalar(-1).addScaledVector(m31,.25).addScaledVector(gz,.35),m31]].map(([z,c,u])=>[z,c.normalize(),u.clone().normalize()]);
  // thin spokes from the Sun to its named neighbours, so distance can be seen
  const qq=new THREE.Quaternion(),tg=v3(),gc=gx.clone().multiplyScalar(R0*KPC),half=LG[0].p.clone().multiplyScalar(KPC*.5),win=(z,a,b,c,d)=>smooth(a,b,z)*(1-smooth(c,d,z));
  X.draw=(u,yaw,ms,Wd,Hd)=>{const z=X.z=zoomAt(u),width=X.width=10**z,asp=Wd/Hd,phone=Wd<900;k.value=10/width;const D=10/(2*Math.tan(20*R)*Math.min(asp,1.05));X.D=D;
    let i=0;while(i<KEY.length-2&&z>KEY[i+1][0])i++;const t=smooth(KEY[i][0],KEY[i+1][0],z),turned=(c,up)=>c.clone().applyAxisAngle(up,-yaw*R);qq.copy(look(turned(KEY[i][1],KEY[i][2]),KEY[i][2])).slerp(look(turned(KEY[i+1][1],KEY[i+1][2]),KEY[i+1][2]),t);
    tg.copy(gc).multiplyScalar(smooth(8.75,9.85,z)).lerp(half,smooth(10.3,11.4,z));off.value.copy(tg).multiplyScalar(-k.value);
    cam.quaternion.copy(qq);cam.position.set(0,0,1).applyQuaternion(qq).multiplyScalar(D);cam.aspect=asp;if(phone)cam.setViewOffset(Wd,Hd,0,Hd*.19,Wd,Hd);else cam.setViewOffset(Wd,Hd,-Wd*.16,0,Wd,Hd);cam.updateProjectionMatrix();cam.updateMatrixWorld();
    now.value=years(ms);const mv=X.mv=smooth(.12,.85,u);ve.value.copy(vel).multiplyScalar(mv);
    const pa=1-smooth(3.3,4.6,z);for(const n of NM){const m=paths[n].material.uniforms,inner=['Mercury','Venus','Earth','Mars'].includes(n);m.alpha.value=(inner?.85:.6)*pa*(inner&&n!=='Earth'?1-smooth(1.9,2.8,z)*.7:1);const per=S.tr[n].userData.per;m.win.value=mix(Math.min(per*.5,60),Math.max(12,width/50),mv);m.ahead.value=mix(1,.3,mv);m.tail.value=mv;paths[n].visible=pa>0}
    const la=win(z,1.7,2.7,4.6,6);own.forEach(m=>{m.visible=la>0;m.material.uniforms.alpha.value=m.userData.al*la});
    bodies.forEach((n,i)=>{const h=n==='Sun'?[0,0,0]:K.helio(n,ms),v=V(h);pg.attributes.position.setXYZ(i,v.x,v.y,v.z);(X.pos??={})[n]=v});pg.attributes.position.needsUpdate=true;pg.setDrawRange(0,z<3.2?bodies.length:1);planets.material.uniforms.a.value=1;
    const Dpc=D/k.value/206264.8;stars.material.uniforms.ex.value=5*Math.log10(1+Dpc/75);stars.material.uniforms.a.value=(1-smooth(8.9,9.6,z))*mix(.8,1,smooth(4,6,z));stars.visible=z<9.6;
    pics.forEach(p=>{const a=win(z,6.7,7.6,8.5,9.2)*.9;p.m.visible=a>0;p.m.material.uniforms.alpha.value=a;p.m.scale.setScalar(LY*k.value);p.m.position.copy(off.value)});
    {const a=win(z,5.9,6.5,7,7.8);spokes.visible=a>0;spokes.material.uniforms.alpha.value=a*.45;spokes.scale.setScalar(LY*k.value);spokes.position.copy(off.value);nps.visible=a>0;nps.material.uniforms.a.value=a}
    black.material.uniforms.mw.value=.8*(1-smooth(7.4,8.7,z));
    const da=smooth(8.3,9.5,z);disc.visible=X.lg.visible=da>0;disc.material.uniforms.a.value=da*mix(.24,.30,smooth(10,11.4,z));disc.material.uniforms.ex.value=mix(phone?.95:1.25,.62,smooth(10,11.2,z));X.lg.material.uniforms.a.value=smooth(9.6,10.4,z)*.55;X.lg.material.uniforms.ex.value=mix(.9,1.25,smooth(10.6,11.3,z));
    const ra=win(z,9.2,9.8,10.3,10.9);round.visible=ra>0;round.material.uniforms.alpha.value=ra;round.scale.setScalar(KPC*k.value);round.position.copy(off.value);
    const fa=smooth(10.8,11.4,z);drift.visible=fa>0;drift.material.uniforms.alpha.value=fa*.8;drift.scale.setScalar(KPC*k.value);drift.position.copy(off.value);
    w.gl.render(scene,cam)};
  const P=(v,s)=>{const q=v.clone().multiplyScalar(s*k.value).add(off.value).project(cam);return{x:(q.x*.5+.5)*S.W,y:(-q.y*.5+.5)*S.H,ok:Math.abs(q.x)<1.1&&Math.abs(q.y)<1.1&&q.z<1}};X.at=P;
  const nd=data.names.map(n=>({n:n[0],i:near([n[1],n[2]])})).map(q=>({...q,ly:dist[q.i],p:ecl(data.stars[q.i][0],data.stars[q.i][1]).multiplyScalar(dist[q.i])}));X.named=nd;const nb=nd.filter(s=>s.ly&&s.ly<42&&s.n!=='Toliman'),spokes=add(segs(nb.map(s=>[v3(),s.p]),{w:1,color:'#9fb6c8',alpha:0}));spokes.material.depthTest=false;const ng=dots(nb.length);nb.forEach((s,i)=>{ng.attributes.position.setXYZ(i,s.p.x*LY,s.p.y*LY,s.p.z*LY);ng.attributes.col.setXYZ(i,...[0,1,2].map(q=>st.pts.geometry.attributes.col.array[s.i*3+q]));ng.attributes.sz.setX(i,17)});const nps=PT(ng,planets.material.vertexShader);
  X.labels=(u,ms)=>{if(!X.pos)return[];const z=X.z,L=[],put=(t,v,s,pr,o={})=>{const q=P(v,s);if(q.ok)L.push({t,x:q.x+(o.dx||0),y:q.y+(o.edge?0:16)+(o.dy||0),pr,...o,dx:0,dy:0})},i=Math.round(u);if(Math.abs(u-i)>.16)return L;
    if(i===0)for(const n of['Sun','Earth','Venus','Mars','Mercury'])put(n,X.pos[n],1,n==='Sun'||n==='Earth'?0:1);
    if(i===1){for(const n of['Sun','Earth','Jupiter','Saturn','Uranus','Neptune','Pluto'])put(n,X.pos[n],1,n==='Sun'?0:n==='Earth'?4:2);put('one year on',vel,1,3,{c:'st',al:1,dx:14,dy:-16});put('a year ago',vel,-1,3,{c:'st',al:1,dx:14,dy:-16})}
    if(i===2){const y=years(Date.now()),b=years(S.opt.birth);put('Now',v3(),1,0,{al:1,dx:16,dy:-16});put('Born',vel,b-y,0,{al:1,dx:16,dy:-16});put('In thirty years',vel,30,2,{al:1,dx:16,dy:-16,c:'st'});for(const c of S.chapters)if(c.a<y)put(c.title,vel,(Math.max(b,c.a)+Math.min(y,c.b))/2-y,3,{al:1,dx:16,dy:-16,c:'st'})}
    if(i===3){put('The Sun',v3(),1,0);for(const s of nd)if(s.ly&&s.ly<42)put(s.n==='Rigil Kentaurus'?'Alpha Centauri':s.n,s.p,LY,s.n==='Toliman'?99:s.ly<30?1:2,{sub:s.ly+' light-years',...(['Sirius','Rigil Kentaurus','Arcturus'].includes(s.n)?{edge:1}:{})});return L.filter(l=>l.pr<90)}
    if(i===4){put('The Sun',v3(),1,0,{edge:1,k:'#ffb765',c:'home'});for(const p of pics)put(p.n,p.mid,LY,1,{c:'gate',edge:p.n==='Orion'?-1:1});for(const s of nd)if(['Betelgeuse','Rigel','Deneb','Antares','Canopus'].includes(s.n))put(s.n,s.p,LY,2,{edge:['Betelgeuse','Rigel'].includes(s.n)?-1:1,sub:Math.round(s.ly/10)*10+' light-years'})}
    if(i===5){put('You are here',v3(),1,0,{k:'#ffb765',c:'home'});put('The centre',gx,R0*KPC,1,{edge:-1});const a=pt(R0,16*R);put('we go this way',a,KPC,2,{c:'gate',edge:-1});put('66 million years ago',pt(R0,-66/ROUND*2*Math.PI),KPC,2,{c:'gate',edge:1,sub:'the end of the dinosaurs'});for(const [n,b,e] of[['Perseus arm',-26,1]]){const h=ARMS.find(q=>q[0]===n);put(n,pt(armR(h,b),b*R),KPC,4,{c:'st',edge:e})}}
    if(i===6){put('Our Milky Way',gx,R0*KPC,0,{k:'#ffb765',c:'home'});for(const g of LG)if(g.d>500)put(g.n,g.p,KPC,1,{edge:g.n==='Andromeda'?1:-1,sub:(g.d*3.26156/1000).toFixed(1)+' million light-years'});put('Magellanic Clouds',LG[2].p,KPC,2,{edge:-1});put('we all drift this way',flow,300*KPC,2,{c:'gate',al:1,dx:12,dy:-24})}
    return L};
  return X}
