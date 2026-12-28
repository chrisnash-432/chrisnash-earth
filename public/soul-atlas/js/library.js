// The library: everything written for Learn, as data. One file for each path in data/learn/.
// It draws nothing, so the readings and a guide can ask it for words and for where they came from.
//   await load('xk')                 one path
//   await passage('xa:e.sat')        plain text of a lesson or an entry, with its sources
//   await find('saturn return', 5)   the best matches across all six paths
// ref: '<path>:<lesson id>' or '<path>:e.<entry id>'. The lessons with plain numbers (xa:5) live in learn.js, and only their extra doors are here.
export const PATHS=['xa','xk','xp','xb','xg','xn'],NAME={xa:'Astrology',xk:'I Ching',xp:'Alchemy',xb:'Biodynamics',xg:'Sacred geometry',xn:'Numerology'};
const D={},W={};
export const got=k=>D[k];
export const load=k=>W[k]??=fetch(`data/learn/${k}.json`).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(o=>{o.L=Object.fromEntries(o.lessons.map(l=>[l.id,l]));o.E={};for(const c of o.atlas)for(const e of c.entries){e.cat=c;o.E[e.id]=e}o.P=Object.fromEntries(o.practice.map(p=>[p.id,p]));return D[k]=o}).catch(e=>{delete W[k];throw e});
export const all=()=>Promise.all(PATHS.map(load));
// a list of blocks as plain text
export const plain=b=>(b||[]).map(x=>typeof x==='string'?bare(x):x.h?bare(x.h):x.ul?x.ul.map(bare).join('\n'):x.quote?`“${bare(x.quote)}” (${bare(x.by||'')})`:x.table?[x.table.head,...x.table.rows].map(r=>r.map(c=>bare(String(c))).join(' | ')).join('\n'):x.alt?`[Drawing: ${x.alt}]`:'').filter(Boolean).join('\n\n');
export const bare=s=>s.replace(/\[\[[^\]|]+\|([^\]]*)\]\]/g,'$1').replace(/\*+/g,'');
const get=(k,v)=>v?.startsWith('e.')?D[k].E[v.slice(2)]:D[k].L[v];
export async function passage(ref,deep=true){const [k,v]=ref.split(':');await load(k);const o=get(k,v);if(!o)return null;return{ref,path:NAME[k],title:o.t,sub:o.sub||'',text:plain(o.body)+(deep&&o.deep?o.deep.map(d=>`\n\n${d.t}\n${plain(d.body)}`).join(''):''),facts:o.facts||[],known:o.known?bare(o.known):'',question:o.q?bare(o.q):'',sources:o.src||[]}}
const low=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'").toLowerCase();let IX=null;
const index=()=>IX??=PATHS.filter(k=>D[k]).flatMap(k=>[...D[k].lessons.map(l=>({ref:`${k}:${l.id}`,k,t:l.t,sub:'Lesson',a:low(l.t),b:low(plain(l.body)+' '+(l.deep||[]).map(d=>d.t+' '+plain(d.body)).join(' '))})),...D[k].atlas.flatMap(c=>c.entries.map(e=>({ref:`${k}:e.${e.id}`,k,t:e.t,sub:e.sub||c.t,a:low(e.t+' '+(e.sub||'')),b:low(plain(e.body))})))]);
export async function find(q,n=8){await all();const w=low(q).split(/[^a-z0-9']+/).filter(x=>x.length>1);if(!w.length)return[];
  return index().map(x=>{let s=0;for(const t of w){const r=new RegExp('\\b'+t.replace(/'/g,"'?"));const a=r.test(x.a),m=x.b.split(r).length-1;if(!a&&!m)return null;s+=(a?12:0)+(low(x.t)===low(q).trim()?20:0)+Math.min(m,6)}return{...x,s}}).filter(Boolean).sort((a,b)=>b.s-a.s).slice(0,n).map(({ref,k,t,sub,s})=>({ref,k,t,sub,s}))}
