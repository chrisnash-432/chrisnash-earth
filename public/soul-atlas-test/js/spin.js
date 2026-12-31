// Close up as a wheel that turns: take hold of it, scroll over it, let it run on and settle on a day. Asked for on 29 December 2026.
// On Homebase a finger turns it from anywhere on it. In the other rooms only the coloured rim does, and the words beside it scroll the page.
const P=31,FAR=13,still=matchMedia('(prefers-reduced-motion:reduce)');
let lim=[-1e9,1e9],W=null,raf=0,at=0,to=0,base=0,last=0,idle=0,tau=90,held=null,quiet=0,away=0,O=null;
// the finished picture is turned as a whole round its far centre, which costs a phone almost nothing. It is only drawn again when another line comes to the middle
const put=()=>{const s=W.querySelector('svg'),g=s.querySelector('.yw-turn'),r=at-base,i=Math.round(r);if(g.style.animation!=='none')g.style.animation='none';if(W.dataset.px===undefined){const v=s.viewBox.baseVal,q=s.clientWidth/v.width;W.dataset.px=1;s.style.transformOrigin=`${-v.x*q}px ${-v.y*q}px`}s.style.transform=`rotate(${-r*+W.dataset.g}deg)`;const L=g.children,mid=(L.length-1)/2;if(+W.dataset.on!==i){W.dataset.on=i;for(let j=0;j<L.length;j++)L[j].classList.toggle('on',j===mid+i);O.hand(Math.round(at))}O.flow?.(at)};
// more days are drawn before the edge of what is drawn comes into sight
const hold=x=>Math.max(lim[0],Math.min(lim[1],x));
const show=()=>{if(Math.abs(at-base)>FAR){base=Math.round(at);const t=document.createElement('template');t.innerHTML=O.draw(base);const a=W.querySelector('svg'),b=t.content.querySelector('.yw-z svg');a.setAttribute('viewBox',b.getAttribute('viewBox'));a.innerHTML=b.innerHTML;W.dataset.g=t.content.querySelector('.yw-z').dataset.g;W.dataset.on=''}put()};
const end=()=>{cancelAnimationFrame(raf);raf=0;const n=Math.round(at),w=W;W=null;if(w?.isConnected){w.classList.remove('go');O.done(n)}};
const step=t=>{raf=0;if(!W)return;if(!W.isConnected){W=null;O.drop();return}const dt=Math.min(50,t-last);last=t;if(!held){to=hold(to);if(!idle)to=Math.round(to);at+=(to-at)*(1-Math.exp(-dt/tau));if(!idle&&Math.abs(to-at)<.012){at=to;show();return end()}}show();if(!held)raf=requestAnimationFrame(step)};
const run=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(step)}};
const take=z=>{if(W!==z){if(W)end();if(!z.isConnected)return false;O.drop();W=z;at=to=base=0;lim=O.lim?.()||[-1e9,1e9];z.dataset.on=0;z.classList.add('go')}return true};
const unit=z=>{const s=z.querySelector('svg');return s.viewBox.baseVal.width/s.clientWidth/P};
// come to rest at once, on the line that is in the middle now
export const halt=()=>{held=null;idle=0;if(W)end()};
export function init(lib,o){O=o;
  lib.addEventListener('pointerdown',e=>{const z=e.target.closest?.('.yw-z');if(!z||e.button||!e.isPrimary)return;const finger=e.pointerType==='touch';if(finger&&!e.target.closest('.rim')&&!z.closest('.dv-vw'))return;
    if(W===z)to=at;held={z,id:e.pointerId,y:e.clientY,y0:e.clientY,from:W===z?at:0,on:W===z,v:0,t:e.timeStamp,u:unit(z),finger}});
  // on the big wheel a finger turns it from anywhere, so the page must not move with it. It still scrolls from the circle above and from below
  lib.addEventListener('touchmove',e=>{if(held&&e.cancelable)e.preventDefault()},{passive:false});
  addEventListener('pointermove',e=>{const h=held;if(!h||e.pointerId!==h.id)return;if(!h.on){if(Math.abs(e.clientY-h.y0)<6)return;if(!take(h.z)){held=null;return}h.on=true;h.y0=h.y=e.clientY;h.t=e.timeStamp;try{h.z.setPointerCapture(h.id)}catch{}}
    if(W!==h.z){held=null;return}const d=-(e.clientY-h.y)*h.u,dt=Math.max(1,e.timeStamp-h.t);h.v=h.v*.6+d/dt*.4;h.y=e.clientY;h.t=e.timeStamp;at=to=hold(h.from-(e.clientY-h.y0)*h.u);h.moved=true;run()});
  const up=e=>{const h=held;if(!h||e.pointerId!==h.id)return;held=null;if(!h.on||W!==h.z)return;if(h.moved)quiet=performance.now();const v=e.timeStamp-h.t>90||e.type==='pointercancel'?0:h.v;const far=h.finger?460:280;tau=still.matches?1:v?far*.8:90;to=Math.round(at+Math.max(-90,Math.min(90,v*far)));idle=0;run()};
  addEventListener('pointerup',up);addEventListener('pointercancel',up);
  // a turn is not a tap
  lib.addEventListener('click',e=>{if(performance.now()-quiet<350&&e.target.closest?.('.yw-z')){e.stopImmediatePropagation();e.preventDefault();return}
    if(e.target.classList?.contains('rim')){e.stopImmediatePropagation();document.elementsFromPoint(e.clientX,e.clientY).map(q=>q.closest('.yw-z g[data-dv]')).find(Boolean)?.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:e.clientX,clientY:e.clientY}))}},true);
  // a scroll that began on the page runs on over the wheel. One that begins on the wheel turns it
  lib.addEventListener('wheel',e=>{const z=e.target.closest?.('.yw-z'),now=performance.now();if(!z||e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||W!==z&&now-away<300){if(!z||now-away<300)away=now;return}
    e.preventDefault();if(held||!take(z))return;tau=still.matches?1:90;to+=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?400:1)*unit(z)*.8;clearTimeout(idle);idle=setTimeout(()=>{idle=0;run()},130);run()},{passive:false})}
