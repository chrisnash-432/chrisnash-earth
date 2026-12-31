// The two wheels as one. While the wheel at the side is turned, the circle of the year follows it: in years it goes round once for each year, and in months and days its hand sweeps round.
// The planets on its edge move with the date all the while. Asked for on 30 December 2026.
// The circle is turned as one finished picture, so a phone has nothing to draw again until the wheel comes to rest. Whole turns look alike, so on a long run some are left out and it never whirls.
import * as Lit from './lit.js';
const DAY=864e5,MAX=300,calm=matchMedia('(prefers-reduced-motion:reduce)'),noon=k=>+new Date(k+'T12:00');
let lane=0,rot=0,want=0,raf=0,last=0,held=false;
const box=()=>document.querySelector('#ltext .dv-y .yw-w'),ring=()=>box()?.querySelector('svg[data-n]'),top=()=>box()?.querySelector('.yw-top');
const rest=()=>{cancelAnimationFrame(raf);raf=0;rot=want=0;const b=box(),s=ring();if(b)b.classList.remove('spin');if(s)s.style.transform=''};
const tick=t=>{raf=0;const s=ring();if(!s)return rest();const dt=Math.min(.05,(t-last)/1000);last=t;let d=want-rot;if(Math.abs(d)>360)rot+=360*Math.trunc(d/360),d=want-rot;
  const v=Math.min(MAX,60+Math.abs(d)*5)*dt;rot+=Math.abs(d)<=v?d:Math.sign(d)*v;if(!held&&Math.abs(want-rot)<.05)return rest();s.style.transform=`rotate(${rot.toFixed(2)}deg)`;box().classList.add('spin');raf=requestAnimationFrame(tick)};
const run=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
// at: how many lines the wheel has been turned, with the part of a line. day(n) gives the day n lines on
export function flow(at,{gear,time,mid,slow,r}){const s=ring(),q=top();if(!s||!q)return;const i=Math.floor(at),x=time(i),t=x+(time(i+1)-x)*(at-i),S={a:s.dataset.a,n:+s.dataset.n,top:+s.dataset.top};
  if(gear==='y'){if(!calm.matches){held=true;want=-360*at;run()}}else{const n=(t-noon(S.a))/DAY,h=q.querySelector('.yw-hand');h?.setAttribute('transform',`rotate(${((n-(+q.dataset.i))/S.n*360).toFixed(2)})`);h?.classList.add('mv');box().classList.toggle('out',n<0||n>=S.n)}
  // on a phone the small coins need no more than about twenty steps a second
  const now=performance.now();if(r<30||now-lane>45){lane=now;Lit.moveLane(q,t,S,{slow,r})}const w=mid(Math.round(at)),c=q.querySelector('.c1'),l=q.querySelector('.c2'),m=q.querySelector('.c3');if(m&&m.textContent!==(w[3]||''))m.textContent=w[3]||'';if(c&&c.textContent!==w[0])c.textContent=w[0];if(l&&l.textContent!==w[1])l.textContent=w[1];q.classList.toggle('lit',!!w[2])}
// the wheel has come to rest and the circle is drawn for its day. What is left of a turn runs out
export const settle=()=>{held=false;want=360*Math.round(want/360);if(Math.abs(want-rot)<.05)rest();else{const s=ring();if(s){s.style.transform=`rotate(${rot.toFixed(2)}deg)`;box().classList.add('spin')}run()}};
export const drop=()=>{held=false;rest()};
// a step taken with a button: one turn, forwards or back
export const nudge=d=>{if(calm.matches||!d||!ring())return;held=false;rot=360*Math.sign(d);want=0;ring().style.transform='rotate(0deg)';box().classList.add('spin');run()};
