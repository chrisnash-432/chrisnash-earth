// What is hard, and what is an ending: decided here and nowhere else, for every room.
// A memory marked as a hard time is folded wherever it appears: one row with its date and a neutral line, opened only by the person's own tap,
// and then only for this sitting. A hard time and an ending get no meaning from the sky and never come back as an anniversary.
// An ending is shown as written. Nothing here is stored, and this file imports nothing, so any room can use it.
let LIFE=()=>[],redraw=()=>{};const open=new Set;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),MON='January February March April May June July August September October November December'.split(' ');
export const isHard=e=>e?.tone==='hard',isEnding=e=>e?.tone==='end';
// no meaning from the sky, no anniversary, and never beside a count of sky events
export const quiet=e=>isHard(e)||isEnding(e);
// every memory, as the rooms of the story see it (with its times), hard ones included. Given by main.js
export const life=()=>LIFE(),find=id=>id?LIFE().find(e=>e.id===id):undefined;
export const folded=e=>isHard(e)&&!open.has(e.id),foldedId=id=>folded(find(id));
// what belongs to a memory is folded with it: an inner note that came from talking about it, a photo placed on it, its lesson
export const lifeOf=x=>x?.life||(/^talk-one-(.+)$/.exec(String(x?.src||''))||[])[1]||'',under=x=>foldedId(lifeOf(x)),quietLink=x=>quiet(x)||quiet(find(lifeOf(x)));
// what a room that speaks from the sky may be given: the life without hard times and endings
export const calm=c=>({...c,LIFE:(c?.LIFE||[]).filter(e=>!quiet(e))});
export const LINE='A hard time, folded';
// the date as it was written: a day, a month or a year
export const when=e=>{const m=/^(\d{4})(?:-(\d\d))?(?:-(\d\d))?$/.exec(String(e?.start||''));return!m?'':(e.about?'About ':'')+(m[3]?+m[3]+' ':'')+(m[2]?MON[m[2]-1]+' ':'')+m[1]};
// the name a room may show without being asked
export const name=e=>folded(e)?LINE:e.title;
// the one folded row. t: the date as the room writes its dates. tag '' gives the button alone, for rooms that are not lists
export const row=(e,t,cls='')=>{const b=`<button class="fold${cls?' '+cls:''}" data-fold="${esc(e.id)}" aria-expanded="false"><time>${esc(t??when(e))}</time><span>${LINE}<small>Open</small></span></button>`;return cls?b:`<li class="fold">${b}</li>`};
// a page that was reached some other way than by its row
export const gate=id=>{const e=find(id);return`<h2>${LINE}</h2><p class="ld">${esc(when(e))}</p><p>You marked this as a hard time, so it stays folded until you ask for it. Nothing about it is shown before that.</p><button class="big" data-fold="${esc(id)}">Open it</button><div class="wnav"><button data-k="li">My story</button></div>`};
export const again=(id,cls)=>`<button${cls?` class="${cls}"`:''} data-refold="${esc(id)}">Fold it away again</button>`;
export const anyHard=()=>LIFE().some(isHard),shown=id=>open.has(id);
export function init(o){LIFE=o.life;redraw=o.redraw;
  document.addEventListener('click',e=>{const b=e.target.closest?.('[data-fold],[data-refold]');if(!b)return;e.preventDefault();e.stopPropagation();const id=b.dataset.fold??b.dataset.refold;if(b.dataset.fold!==undefined)open.add(id);else open.delete(id);redraw(id)},true)}
