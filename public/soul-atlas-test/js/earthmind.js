// The doorway to Earthmind, the sister app, at the foot of Learn's first page. Earthmind has no public address yet.
// When it has one, write it here, in this one place. Until then the doorway says "Coming soon" and goes nowhere. Never put a private link here.
const ADDRESS='';
const at=/^https:\/\//.test(ADDRESS)?ADDRESS:'';
const PICS=[['img/earthmind-earth.webp','The young Earth turning, a wide green sea with a few first lands','The Earth, through its ages'],['img/earthmind-babylon.webp','A wall of blue glazed bricks with dragons and lions, lit by a lamp','A story told on a wall in Babylon']];
export const door=()=>`<section class="emd"><div><h3>Earthmind</h3><p>One Earth, many skies. How peoples across the world have told the story of the sky, the land and where we come from.</p>${at?`<a class="big" href="${at}" target="_blank" rel="noopener">Open Earthmind</a>`:'<p class="soon">Coming soon</p>'}</div><div class="emp">${PICS.map(([s,a,t])=>`<figure><img src="${s}" alt="${a}" width="800" height="600" loading="lazy"><figcaption>${t}</figcaption></figure>`).join('')}</div></section>`;
