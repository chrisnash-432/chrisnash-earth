// Less work when nothing shows. The sky rests while a page covers all of it or the tab is away, and a small drawing rests while it is scrolled out of sight.
// Nothing is polled: the page says when a panel opens, closes, moves or changes size, and the drawing goes on from there.
let D=null,sky=null,stale=true,over=false,since=0,wait=null,id=0;
const opaque=e=>{const s=getComputedStyle(e),a=s.backgroundColor.match(/^rgba\(.*,\s*([\d.]+)\)$/);return s.backgroundColor!=='transparent'&&(!a||+a[1]===1)&&+s.opacity===1},
  hides=(e,c)=>{const a=e.getBoundingClientRect(),b=c.getBoundingClientRect();return a.left<=b.left+.5&&a.top<=b.top+.5&&a.right>=b.right-.5&&a.bottom>=b.bottom-.5&&opaque(e)};
// Today and the wide rooms count from the moment they open. Any other panel counts once it has stopped sliding in
function look(){const L=D.filter(d=>d.open),was=over;stale=L.some(d=>d.getAnimations().length);const now=L.some(d=>d.id==='day'||d.id==='lib'&&d.classList.contains('dash'));over=now||!stale&&L.some(d=>hides(d,sky));if(over&&!was)since=now?-1e9:performance.now()}
const wake=()=>{stale=true;if(!wait||id)return;look();if(!document.hidden&&!over)id=requestAnimationFrame(wait)};
function watch(c){sky=c;D=[...document.querySelectorAll('dialog')];const m=new MutationObserver(wake),r=new ResizeObserver(wake);for(const d of D){m.observe(d,{attributes:true,attributeFilter:['open','class','style']});r.observe(d)}r.observe(c);addEventListener('resize',wake);document.addEventListener('visibilitychange',wake)}
// true when the drawing loop fn should stop here. It is called again by itself when the sky can be seen. busy: a flight is under way, so let it land first
export function rest(c,fn,busy){if(!D)watch(c);if(stale)look();
  if(document.hidden||over&&(since<0||!busy&&performance.now()-since>2000)){wait=fn;id=0;return true}
  // the first turn after a rest only sets the clock, so that nothing jumps
  if(wait){wait=null;id=0;requestAnimationFrame(fn);return true}return false}
/* a drawing in a page that scrolls: the next frame when it can be seen, or as soon as it can be */
const eyes=new WeakMap;
export function inView(e,fn,must){let q=eyes.get(e);if(!q){q={on:true,fn:null};eyes.set(e,q);new IntersectionObserver(l=>{q.on=l.at(-1).isIntersecting;if(q.on&&q.fn){const f=q.fn;q.fn=null;f()}}).observe(e)}
  if(q.on||must){q.fn=null;return requestAnimationFrame(fn)}q.fn=fn;return 0}
