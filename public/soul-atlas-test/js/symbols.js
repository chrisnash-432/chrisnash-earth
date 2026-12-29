// Every event of the sky, as a symbol first: in a list a couple of small symbols, and where there is room one sentence. When it is opened, one picture, its influence and its themes. The longer reading follows.
// Asked for on 29 December 2026. Rose, oak, spear, sea and snake are old emblems. The pictures that join two of them were made for Soul Atlas.
// It suggests: an influence is what the tradition reads, never what will happen.
import * as Vo from './voice.js';
const N=['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'],up=s=>s[0].toUpperCase()+s.slice(1);
const SG=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
// one emblem for each planet, drawn in a box of 24
const EM=[
 ['the lamp','M12 3.2c2.6 3 3.6 4.7 3.6 6.6a3.6 3.6 0 0 1-7.2 0c0-1.9 1-3.6 3.6-6.6zM5 15h14c0 2.8-3 4.6-7 4.6S5 17.800 5 15zM8 21.400h8'],
 ['the bowl','M3.500 11h17c0 5-3.600 8.500-8.500 8.500S3.500 16 3.500 11zM9 21.500h6M7 7.400c1.700-1.400 3.300-1.400 5 0s3.300 1.400 5 0'],
 ['the feather','M19.500 3.500C11 4 6.500 8.500 6.500 16c6.500 0 12-4 13-12.500zM4 21l9-10.500M9.500 14.500h4.500'],
 ['the rose','M12 9.800a2 2 0 1 1-2-2M12 4.200c3.600 0 5.600 2 5.600 4.900S15.200 14 12 14s-5.600-2-5.600-4.900S8.400 4.200 12 4.200zM12 14v7.500M12 18.500c2.300 0 3.900-1 4.600-2.900M12 20c-2.300 0-3.900-1-4.600-2.900'],
 ['the spear','M4 20.500L15.500 9M20.500 3.500l-1.700 6.300-4.600-4.600zM6.500 14.500l3 3'],
 ['the oak','M12 21.500V11M12 15.500l-3.200-2.700M12 13.600l3-2.500M7.500 15.800C4.900 15.800 3.500 14.300 3.500 12.400c0-1.700 1.100-2.900 2.600-3.200C6.200 5.700 8.700 3 12 3s5.800 2.700 5.900 6.200c1.500.3 2.600 1.500 2.600 3.200 0 1.900-1.400 3.400-4 3.400M8 21.500h8'],
 ['the wall','M3.500 5.500h17v14h-17zM3.500 10.200h17M3.500 14.800h17M9 5.500v4.700M15.500 5.500v4.700M12 10.200v4.600M6.500 10.200v4.600M17.500 10.200v4.600M9 14.800v4.700M15.500 14.800v4.700'],
 ['the lightning','M13.500 2.500L5.500 13.500h5.500L9.500 21.500l9-11.500h-6z'],
 ['the sea','M2.500 9c2.400-2.600 4.700-2.600 6.300 0s3.900 2.600 6.300 0 4.300-2.600 6.400 0M2.500 14c2.400-2.600 4.700-2.600 6.300 0s3.900 2.600 6.300 0 4.300-2.600 6.400 0M2.500 19c2.400-2.600 4.700-2.600 6.300 0s3.900 2.600 6.300 0 4.300-2.600 6.400 0'],
 ['the snake','M6.500 21h8.500a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.500a3 3 0 0 0 0-6H13M13 3l-2.500 1.600M13 3l-2.500-1.400']];
const ECL=['M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z','M15.500 5a8 8 0 1 0 0 14 8.500 8.500 0 0 1 0-14z'],BACK='M20 6.500c-9.500 0-14 2-14 5.500s4 5.500 12 5.500M9.500 15.500L6 12l4-3',ON='M4 12h15M14 7l5 5-5 5';
// the four elements, as the tradition gives them to the planets through the signs they look after, and one word of life for each planet
const EL={fire:'M12 2.800c.6 3.700 5.200 5.700 5.200 11a5.200 5.200 0 0 1-10.400 0c0-2.400 1.300-3.800 2.200-5.300.6 1.200 1.300 1.800 2 2 .6-2.300.2-5 1-7.700z',water:'M12 3.200c3.500 4.500 5.400 7.300 5.400 10.300a5.400 5.400 0 0 1-10.800 0c0-3 1.900-5.800 5.400-10.300z',air:'M3 9.500h11.500a2.700 2.700 0 1 0-2.600-3.400M3 13.500h15.500a2.700 2.700 0 1 1-2.600 3.400M3 17.500h8',earth:'M2.500 19.500L9 7.500l4 7 2.500-4 6 9z'},ELP=['fire','water','air','earth','fire','fire','earth','air','water','water'],ELS=['fire','earth','air','water'];
const LIFE=['self','home','words','love and money','drive','expansion','structure','freedom','dreams','renewal'];
// what two of them make together
const PIC={'0-1':'A lamp in the window of home','0-2':'A letter, signed with your own name','0-3':'A rose in full sun','0-4':'A torch, carried at a run','0-5':'An oak in the morning light','0-6':'A lighthouse: one light, on stone','0-7':'Lightning out of a clear sky','0-8':'The Sun, seen through sea mist','0-9':'A snake in the sun, in its new skin',
'1-2':'A letter written by moonlight','1-3':'Two cups on one table','1-4':'A pot coming to the boil','1-5':'A table with room for everyone','1-6':'A deep well, lined with stone','1-7':'A window thrown open at night','1-8':'The Moon, pulling the tide','1-9':'Water running under the ground',
'2-3':'The right words for a song','2-4':'An arrow leaving the bow','2-5':'A map larger than the table','2-6':'Words cut into stone','2-7':'A spark, jumping a gap','2-8':'A dream, written down before it fades','2-9':'A lamp carried into a cave',
'3-4':'A rose, with its thorns','3-5':'A garden with the gate open','3-6':'An old vine on a stone wall','3-7':'A wild flower in a crack of the road','3-8':'A song heard across water','3-9':'A pearl, made slowly in the dark',
'4-5':'A horse on open ground','4-6':'A blade on the whetstone','4-7':'A match struck in the dark','4-8':'A small boat, rowing into fog','4-9':'A fire under the mountain',
'5-6':'An oak, one ring at a time','5-7':'A gate, blown open by the wind','5-8':'A ship under full sail, in mist','5-9':'A great tree, with roots as deep as it is high',
'6-7':'A wall, struck by lightning','6-8':'A harbour wall, and the sea','6-9':'Rock under great weight, turning to crystal','7-8':'Lightning over the sea','7-9':'A volcano, making new land','8-9':'The floor of the sea, where no light reaches'};
const SELF=['A new candle, lit from the last','The tide, coming home','A question you have asked before','A rose in its second bloom','A fire, fed again','An oak, adding a ring','A wall, looked over stone by stone','A storm that clears the air','The tide, far out, and turning','A snake, leaving its old skin'];
// what it touches, and what the visitor does there: together, against, or along with
const PART=['sense of self','feelings','thinking','love and worth','drive','hope and trust','sense of duty','need for freedom','dreams','power to change'];
const DO=[['A light may fall on {p}, and make it easier to see.','A light from the side may show what does not sit well with {p}.','A warm light may reach {p}, and make it easier to show.'],
 ['Moods may gather round {p} for a few hours.','A mood may rub against {p}, and it soon moves on.','A soft mood may carry {p} for a few hours.'],
 ['Talk and messages may gather round {p}.','Words may tangle with {p}. Reading twice can help.','It may be easier to find words for {p}.'],
 ['Warmth and pleasure may gather round {p}.','What is pleasant and {p} may want different things.','Some sweetness may reach {p}.'],
 ['Heat and energy may gather round {p}.','Impatience may push at {p}.','Fresh energy may be there for {p}.'],
 ['Much may grow larger around {p}, the good and the too much.','{P} may stretch further than there is time for.','A door may open for {p}, for those who walk through it.'],
 ['Weight and time may settle on {p}. What is real tends to stay.','{P} may meet a limit. The question is what will hold.','Patience may give {p} a form that lasts.'],
 ['{P} may wake up suddenly, and want a new way.','Something may jolt {p} out of an old habit.','A fresh wind may move through {p}, without breaking much.'],
 ['{P} may turn dreamy and tender, and hard to pin down.','Mist may gather over {p}: large dreams, and details that slip.','Imagination and kindness may flow into {p}.'],
 ['{P} may go down to the root, and come up changed.','Something deep may press on {p}, and ask what has to be let go.','A quiet strength may rise under {p}.']];
const OWN=['A round is complete: a time to look back at {p}, and choose what comes along.','What was begun in {p} may be tested now, part of the way round.','What was begun in {p} may move more easily now.'];
const TH=[['purpose','being seen'],['feeling','home'],['thinking','words'],['love','worth'],['drive','courage'],['growth','trust'],['limits','time'],['freedom','surprise'],['dreams','longing'],['depth','renewal']],WAY=['blending','friction','ease'];
const tone=g=>g===0?0:g===90||g===180?1:2,who=(j,own)=>(own?'your ':'our shared ')+PART[j],put=(s,p)=>s.replace('{p}',p).replace('{P}',up(p));
const LOOK=['what you stand for','how you feel, and why','plans, words and messages','what you love, and what it is worth','how you push, and what for','what you hope for','what you have promised','where you want more room','what you dream of','what is ending'];
const RETRO=['','','A feather, drifting back to an earlier page','An old love letter, read again','A spear laid down, to be sharpened','An oak, growing roots instead of branches','A wall, checked stone by stone','The quiet after lightning','The tide going out, and the sea floor showing','A snake, back under its stone'];
const SIGN=[['the ram','first through the gate','boldly and fast'],['the bull','standing in good grass','slowly, and with the senses'],['the twins','trading stories','with questions and talk'],['the crab','carrying its home','with care and memory'],['the lion','warm in the sun','with warmth, and in the open'],['the maiden','sorting the harvest grain','with an eye for detail'],['the scales','coming to rest','with an eye to fairness'],['the scorpion','leaving its old shell','all the way down'],['the archer','aiming past the hill','with a wide view'],['the sea goat','climbing from the deep','with patience and structure'],['the water bearer','pouring for everyone','with others in mind'],['the two fishes','one swimming up, one down','softly, without hard edges']];
const ZG='♈♉♊♋♌♍♎♏♐♑♒♓';

// the person's own goal, project or intention for a birth planet, when they have named one that fits (toward.js). Their words are always escaped
let mine=()=>null;export const useOwn=f=>mine=f;const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const named=x=>`your ${x.kind} \u201C${esc(x.t)}\u201D`,why=(x,j)=>`By theme only: ${N[j]} is read with ${x.area.toLowerCase()}, where ${x.kind==='work'?'your work belongs':'you placed this'}.`;
// {pic, say, th, em:[drawings], g}. i the visitor, j what it meets, g the angle. own: j is a place in the birth chart
export function of({i,j,g,own=true,at}){const same=i===j,x=own?mine(j,at):null,t=tone(g),k=Math.min(i,j)+'-'+Math.max(i,j);
  return{pic:same?SELF[i]:PIC[k],say:put(same?OWN[t]:DO[i][t],x?named(x):who(j,own)),...(x&&{why:why(x,j)}),th:[...new Set([...TH[i],...same?[]:TH[j],same?'taking stock':WAY[t]])],em:same?[EM[i][1],BACK]:[EM[i][1],EM[j][1]],t:same?-1:t,sy:[[EM[i][1],LIFE[i]],same?[BACK,'coming round']:[EM[j][1],LIFE[j]],[EL[ELP[i]],ELP[i]]]}}
// a birth connection does not visit: the picture and the themes stand, without an influence
export const born=(i,j,g)=>({...of({i,j,g,own:false}),say:''});
export const eclipse=w=>w==='Sun'?{pic:'A lamp, covered for a moment, then lit again',say:'A beginning may carry more weight than most.',th:['beginnings','a pause','a clean page'],em:[ECL[0]],full:1,t:-1,sy:[[ECL[0],'beginnings',1],[EM[0][1],LIFE[0]]]}:{pic:'A full bowl, darkened and then clear',say:'Something may come to light, or to its end.',th:['endings','what comes to light','letting go'],em:[ECL[1]],t:-1,sy:[[ECL[1],'endings'],[EM[1][1],'feelings']]};
export const enter=(i,z,back)=>({pic:i===0?`${up(SIGN[z][0])}, ${SIGN[z][1]}`:`${up(EM[i][0])} ${back?'goes back to':'comes to'} ${SIGN[z][0]}`,say:`${up(TH[i].join(' and '))} may be lived ${SIGN[z][2]}${i>4?', by everyone, for a long while':i===0?', for about a month':''}.`,th:[...TH[i],...i===0?[]:[SG[z]]],em:[EM[i][1]],z,t:-1,sy:[[EM[i][1],LIFE[i]],[z,SIGN[z][0]],[EL[ELS[z%4]],ELS[z%4]]]});
export const turns=(i,on,at)=>{const x=!on&&mine(i,at);return on?{pic:`${up(EM[i][0])}, and an open road`,say:`What was gone over may begin to move again: ${LOOK[i]}.`,th:[...TH[i],'moving on'],em:[EM[i][1],ON],t:-1,sy:[[EM[i][1],LIFE[i]],[ON,'moving on']]}:{pic:RETRO[i],say:`A time to look again at ${LOOK[i]}${x?`, perhaps in ${named(x)}`:''}.`,...(x&&{why:why(x,i)}),th:[...TH[i],'going back over'],em:[EM[i][1],BACK],t:-1,sy:[[EM[i][1],LIFE[i]],[BACK,'looking back']]}};
const BDAY={pic:'A new candle, lit from the last',say:'Your own year begins again.',th:['renewal','a look back'],em:[EM[0][1]],t:-1,sy:[[EM[0][1],LIFE[0]],[BACK,'coming round']]};
// the same from the words an event goes by everywhere in Soul Atlas. Nothing is guessed: a title it does not know gives null
const VB=[0,60,90,120,180].flatMap(a=>[0,1,2,3].map(k=>[Vo.verb(a,k),a])).sort((p,q)=>q[0].length-p[0].length);
export function read(s,at){const t=String(s);if(/^Your birthday/.test(t))return BDAY;const e=/clipse of the (Sun|Moon)/.exec(t);if(e)return eclipse(e[1]);
  const L=N.map((n,i)=>[t.search(new RegExp('\\b'+n+'\\b')),i]).filter(x=>x[0]>=0).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),i=L[0];if(i===undefined)return null;
  const z=SG.findIndex(n=>t.includes(n));if(z>=0&&/ enters |goes back into|moves into/.test(t))return enter(i,z,/goes back into/.test(t));
  if(/turns (backward|back|retrograde)|moves backwards?/.test(t)&&i>1)return turns(i,0,at);if(/forward|moves on again/.test(t)&&i>1)return turns(i,1);
  if(/comes back to its birth place|is back at your birth/.test(t))return of({i,j:i,g:0,at});if(/passes your birth/.test(t)&&L.length>1)return of({i,j:L[1],g:0,at});
  const v=VB.find(([w])=>t.includes(' '+w+' '));if(!v)return null;if(/its own birth place/.test(t))return of({i,j:i,g:v[1],at});if(L.length<2){const one=t.match(new RegExp('\\b'+N[i]+'\\b','g')).length;return one>1?of({i,j:i,g:v[1],at}):null}return of({i,j:L[1],g:v[1],own:/your birth/.test(t),at})}
const V='\uFE0E',svg=(d,fill)=>`<svg viewBox="0 0 24 24"><path d="${d}"${fill?' fill="currentColor" fill-opacity=".85"':''}/></svg>`;
const mark=q=>`<span class="sy-m" aria-hidden="true">${q.em.map((d,k)=>(k&&q.t>=0?`<i class="t${q.t}"></i>`:'')+svg(d,q.full)).join('')}${q.z===undefined?'':`<b>${ZG[q.z]}${V}</b>`}</span>`;
// the first sentence. A goal may hold a full stop of its own, so the quoted words are stepped over
const one=s=>/^(?:\u201C[^\u201D]*\u201D|[^.\u201C])*\./.exec(s)?.[0]||s;
const get=x=>typeof x==='string'?read(x):x;
// for a line in a list, also inside a button: a couple of symbols. With say, one sentence after them, never more
export const line=(x,say)=>{const q=get(x);return q?`<span class="sy-l">${q.sy.map(([d,w,f])=>`<span class="sy-w"><span class="sy-i" aria-hidden="true">${typeof d==='number'?`<b>${ZG[d]}${V}</b>`:svg(d,f)}</span>${up(w)}</span>`).join('')}</span>${say&&q.say?`<span class="sy-e">${one(q.say)}</span>`:''}`:''};
// for the head of an opened event
export const card=(x,themes=true)=>{const q=get(x);return q?`<div class="sy">${mark(q)}<div><p class="sy-p">${q.pic}</p>${q.say?`<p class="sy-s">${q.say}</p>`:''}${themes?`<p class="sy-t">${up(q.th.join(', '))}</p>`:''}${q.why?`<p class="sy-t">${q.why}</p>`:''}</div></div>`:''};
export const themes=x=>get(x)?.th||[];
