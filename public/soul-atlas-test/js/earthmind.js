// The doorway to Earthmind, the sister app, at the foot of Learn's first page. Its public address is written here, in this one place.
// Without an address the doorway says "Coming soon" and goes nowhere. Never put a private link here.
const ADDRESS='https://earthmind.chrisnash.earth/';
const at=/^https:\/\//.test(ADDRESS)?ADDRESS:'';
// One picture for each part of Earthmind: file, what it shows, name, what you can do there. Only parts and peoples that will be open to everyone.
const PICS=[['earth','The whole Earth in space, turned to Africa','The Earth map','Turn the whole Earth in your hands, and go to any place or time.'],
['ages','The Earth 92 million years ago, with a narrow young ocean between Africa and South America','Deep history','Slide back four and a half billion years and watch the lands drift apart.'],
['myths','The Earth turned to Asia, with peoples’ names where their stories come from','The map of stories','Find the myths and cosmologies of peoples across the world, each in its own place.'],
['myths-river','Coloured streams branching from one source into Vedic, Zoroastrian, Greek, Celtic, Norse and Slavic stories','The river of stories','Follow a story back to its source, and see where it branched.'],
['thought','The Earth with golden lines running between thinkers, from Aristotle to the Buddha','The map of thought','See ideas travel from one thinker to the next, across lands and seas.'],
['thought-river','Bands of colour, one for each part of the world, with thinkers and texts marked along the years','The river of thought','Stop at any year and see who was thinking what, all over the world.'],
['world','The Sun’s golden boat with its crew on dark water under rows of stars, in the style of ancient Egypt','Worlds','Step inside a story. Here, the night boat of the Egyptian Sun.'],
['journeys','A path running through a Greek temple front to an arch in the evening light','Journeys','Take one question and walk it, stop by stop, through many lands.']],N=PICS.length;
export const door=()=>`<section class="emd"><div><h3>Earthmind</h3><p>One Earth, many skies. How peoples across the world have told the story of the sky, the land and where we come from.</p>${at?`<a class="big" href="${at}" target="_blank" rel="noopener">Open Earthmind</a>`:'<p class="soon">Coming soon</p>'}</div>
<div class="emc" role="group" aria-label="Pictures of Earthmind"><div class="emp" tabindex="0" role="group" aria-label="${N} pictures. Swipe, or use the arrow keys.">${PICS.map(([s,a,t,x],i)=>`<figure><img src="img/earthmind-${s}.webp" alt="${a}" width="1200" height="900"${i>1?' loading="lazy"':''}><figcaption><b>${t}</b>${x}</figcaption></figure>`).join('')}</div>
<div class="emn"><button data-em="-1" aria-label="Picture before" aria-disabled="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><span aria-live="polite">1 of ${N}</span><button data-em="1" aria-label="Next picture"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div></div></section>`;
const step=r=>r.children[1].offsetLeft-r.children[0].offsetLeft,now=r=>r.scrollLeft+r.clientWidth>=r.scrollWidth-4?N-1:Math.min(N-1,Math.round(r.scrollLeft/step(r)));
const go=(r,d)=>{const i=Math.max(0,Math.min(N-1,(r.aim??now(r))+d));r.aim=i;clearTimeout(r.rest);r.rest=setTimeout(()=>r.aim=null,700);r.scrollTo({left:i*step(r),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-em]');if(b)go(b.closest('.emc').querySelector('.emp'),+b.dataset.em)});
document.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d&&e.target.classList?.contains('emp')){e.preventDefault();go(e.target,d)}});
document.addEventListener('scroll',e=>{const r=e.target;if(!r.classList?.contains('emp'))return;const i=now(r),n=r.nextElementSibling,t=`${i+1} of ${N}`,s=n.querySelector('span');if(s.textContent===t)return;s.textContent=t;n.firstElementChild.setAttribute('aria-disabled',!i);n.lastElementChild.setAttribute('aria-disabled',i===N-1)},true);
