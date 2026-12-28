import {shelf as kept_} from './session.js';
// The colours of the rooms. The sky itself is always the night sky; a look only leans its haze a little.
// The values live in css/looks.css and css/light.css. Here is the choice, and the same colours for what is drawn on a canvas.
export const LOOKS=[
 {k:'night',n:'Night',s:'Dark, with an amber light',deep:'#07090c',panel:'#0e191d',ink:'#f3ece0',hot:'#ffb765',trad:'#d9c9ee',haze:'#16242c'},
 {k:'lapis',n:'Lapis',s:'Deep blue and gold',deep:'#080c1f',panel:'#0e1531',ink:'#f2ecdd',hot:'#f0c462',trad:'#d5caf5',haze:'#182350'},
 {k:'fynbos',n:'Fynbos',s:'Dark green and protea',deep:'#0a120d',panel:'#101c15',ink:'#f3eedf',hot:'#f4a48c',trad:'#dccdea',haze:'#17301f'},
 {k:'day',n:'Day',s:'Light paper and copper',light:1,deep:'#f4eddf',panel:'#f8f3e8',ink:'#22292b',hot:'#9c4a17',trad:'#67499a',haze:'#1c3140'},
 {k:'dawn',n:'Dawn',s:'Light rose and plum',light:1,deep:'#f8eae6',panel:'#fbf1ee',ink:'#33202e',hot:'#a5365a',trad:'#6b4797',haze:'#33223a'}];
const KEY='sat-look',by=k=>LOOKS.find(l=>l.k===k),sun=matchMedia('(prefers-color-scheme:light)');
let pick='night',sky=()=>{};try{pick=kept_.getItem(KEY)||'night'}catch{}
if(pick!=='auto'&&!by(pick))pick='night';
export const picked=()=>pick,now=()=>by(pick==='auto'?(sun.matches?'day':'night'):pick);

// A pale colour made for the dark, turned into the same colour as ink on paper: the hue stays, the lightness drops until it can be read.
const lin=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4,gam=v=>v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055,rgb=h=>[1,3,5].map(i=>lin(parseInt(h.slice(i,i+2),16)/255)),lum=c=>.2126*c[0]+.7152*c[1]+.0722*c[2];
const lab=([r,g,b])=>{const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);return[.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s]};
const unlab=([L,a,b])=>{const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;return[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.7076147010*s]};
const PAPER=.83,NEED=4.7,made={};
export function tone(h){h=h.toLowerCase();if(h.length===4)h='#'+[...h.slice(1)].map(q=>q+q).join('');if(made[h])return made[h];const [,a,b]=lab(rgb(h)),c=Math.hypot(a,b),t=Math.atan2(b,a),C=c<.03?c:Math.min(.17,c*1.35+.02);
 for(let L=.7;L>.1;L-=.005)for(let k=C;;k*=.9){const q=unlab([L,k*Math.cos(t),k*Math.sin(t)]);if(k>.004&&q.some(v=>v<-.002||v>1.002))continue;const o=q.map(v=>Math.max(0,Math.min(1,v)));if((PAPER+.05)/(lum(o)+.05)>=NEED)return made[h]='#'+o.map(v=>Math.round(gam(v)*255).toString(16).padStart(2,'0')).join('');break}
 return made[h]=h}
// for a canvas: the colour written for the night in, the colour of the chosen look out. Two last figures for how clear it is may follow
const SAME={'#ffb765':'hot','#f3ece0':'ink','#d9c9ee':'trad','#07090c':'deep','#0e191d':'panel'},LIT={'#0a0f12':'#46525a','#c9ced0':'#46525a','#46525a':'#46525a','#fffdf6':'#fffdf6'};
export const c=h=>{const l=now(),b=h.slice(0,7),s=SAME[b];return(s?l[s]:l.light?LIT[b]||tone(b):b)+h.slice(7)};
// a canvas that takes the colours of the look as it is drawn on. For the night it is the plain canvas
export function wash(g){if(now().k==='night')return g;return new Proxy(g,{set(t,k,v){t[k]=typeof v==='string'&&v[0]==='#'?c(v):v;return true},get(t,k){const v=t[k];if(typeof v!=='function')return v;if(k!=='createRadialGradient'&&k!=='createLinearGradient')return v.bind(t);return(...a)=>{const r=v.apply(t,a),add=r.addColorStop.bind(r);r.addColorStop=(o,q)=>add(o,c(q));return r}}})}
// the Moon is never turned round: her lit side stays the pale one
export const moon=()=>now().light?{lit:'#fffdf6',unlit:'#46525a',rim:'#46525a'}:{lit:'#e9e6dc',unlit:'#0a0f12',rim:'#c9ced0'};

function wear(){const l=now(),r=document.documentElement;r.dataset.look=l.k;r.dataset.tone=l.light?'light':'dark';const s=document.getElementById('lightcss');if(s)s.media=l.light?'all':'not all';sky(l.haze);dispatchEvent(new Event('look'))}
export function set(k){if(k!=='auto'&&!by(k))return;pick=k;try{kept_.setItem(KEY,k)}catch{}wear()}
sun.addEventListener('change',()=>pick==='auto'&&wear());wear();
// the sky says how its haze is set, once it stands
export const onSky=f=>{sky=f;f(now().haze)};

const dots=l=>`<i class="lkd" style="background:${l.panel};border-color:${l.hot}"><i style="background:${l.hot}"></i><i style="background:${l.ink}"></i></i>`;
export const setting=()=>`<h3>Colours</h3><div class="hues" role="group" aria-label="Colours of the rooms">${LOOKS.map(l=>`<button data-lk="${l.k}" aria-pressed="${pick===l.k}">${dots(l)}<span><b>${l.n}</b><small>${l.s}</small></span></button>`).join('')}<button class="all" data-lk="auto" aria-pressed="${pick==='auto'}"><i class="lkd two"><i style="background:${LOOKS[0].panel}"></i><i style="background:${LOOKS[3].panel}"></i></i><span><b>As my device</b><small>Day when it is set to light, Night when dark</small></span></button></div><p class="note">The sky stays night in all of them. This is kept on this device.</p>`;
document.addEventListener('click',e=>{const b=e.target.closest?.('button[data-lk]');if(!b)return;set(b.dataset.lk);b.parentElement.querySelectorAll('[data-lk]').forEach(q=>q.setAttribute('aria-pressed',q===b))});
