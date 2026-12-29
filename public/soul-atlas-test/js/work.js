// My work: who am I, what can I do, what do I want. The chart offers one prompt for each, and the person writes the answer.
// The three questions come from Dutch career counselling, by way of astrologers who work with careers. Kept in the practice store as 'mywork' {who, can, want}.
// It never says which work suits a person. Asked for by the first person to try Soul Atlas and agreed on 29 December 2026.
import * as K from './sky.js';
import * as Rd from './readings.js';
import * as Pr from './practice.js';
import * as Pn from './plan.js';
import * as Op from './opening.js';
import {AREA} from './map.js';
const {esc}=Rd,ID='mywork',said=f=>String(Pr.val(ID,f)??'').trim();
// what each sign is linked with at work, Aries to Pisces
const AT=['starting things and going first','building slowly and making things last','words, questions and bringing people together','looking after people and places','warmth, play and being seen','care, craft and putting things right','fairness, beauty and working in pairs','going deep and staying through hard change','meaning, teaching and the wide view','structure, patience and responsibility','new ideas and working as equals','imagination and feeling with others'];
const sg=l=>Math.floor((((l%360)+360)%360)/30),S=i=>K.SIGNS[i],see=(k,t)=>`<button class="lk" data-k="${k}">${t}</button>`;
function prompts(){const g=Rd.get(),N=Rd.DX.SKYN,L=n=>sg(g.natal[N.indexOf(n)]);if(!g.own||!g.natal)return{};
  const timed=!g.MUSE&&g.asc!==null&&g.asc!==undefined,ten=timed?(sg(g.asc)+9)%12:-1,here=timed?N.filter((n,i)=>sg(g.natal[i])===ten):[];
  return{who:[`Your Sun is in ${S(L('Sun'))}, which is linked with ${AT[L('Sun')]}.`,'Where does that show when you work, and where does it not?'],
    can:[`Mercury, for how you think and speak, is in ${S(L('Mercury'))}: ${AT[L('Mercury')]}. Mars, for how you get things done, is in ${S(L('Mars'))}: ${AT[L('Mars')]}.`,'Which of these have people thanked you for?'],
    want:timed?[`The tenth house is the place of work that is seen. Yours is ${S(ten)}, linked with ${AT[ten]}.${here.length?` You were born with ${here.map(n=>n==='Sun'||n==='Moon'?'the '+n:n).join(' and ')} there.`:''}`,'What would you like to be known for?']:[`Jupiter, for what you grow towards, is in ${S(L('Jupiter'))}, linked with ${AT[L('Jupiter')]}.`,'What would you do more of, if it were up to you?']}}
const Q=[['who','Who am I?','What matters to you, and what you are like to work with.'],['can','What can I do?','Skills, knowledge, and what comes easily to you.'],['want','What do I want?','The work, the people and the days you would choose.']];
function view(){const P=prompts(),own=Rd.get().own,job=Op.work(),A=Pn.aims().filter(a=>(a.state||'open')==='open'&&(a.type==='project'||a.area==='work'||a.area==='money')),n=Q.filter(q=>said(q[0])).length;
  return`<h2>My work</h2><p class="ld" style="margin-bottom:2rem">${job?`${esc(job)}. ${see('op:work','Change')}`:`Three questions, in your own words. ${see('op:work','First, say what you do')}`}</p>
  <form class="pf wkq">${Q.map(([k,t,h])=>`<section><h3>${t}</h3>${P[k]?`<p class="wkp"><small>From your chart</small>${P[k][0]} <b>${P[k][1]}</b></p>`:''}<label>${h}<textarea data-pf="${ID}|${k}" rows="4" maxlength="4000">${esc(String(Pr.val(ID,k)??''))}</textarea></label></section>`).join('')}</form>${Pr.status()}
  ${own?'':`<p class="note ctr">Add your birth and each question gets a prompt from your chart. ${see('birth','Add my birth')}</p>`}
  ${n===3?'<div class="keep"><p><small>Read the three together</small>Where do they already meet in what you do? Where they do not, what is one small thing you could change?</p></div>':''}
  <h3 class="mid">What you are working on</h3>${A.length?A.slice(0,8).map(Pn.row).join(''):'<p class="ctr">Nothing named yet.</p>'}<p class="ctr">${see('op:doing',A.length?'Change your projects':'Say what you are working on')}</p>
  <div class="spoke" role="group" aria-label="Find a day for your work">${[['work|begin','Start something'],['work|show','Show your work'],['work|talk','Have a work talk'],['money|ask','Ask for payment']].map(([k,t])=>`<button data-k="fd:any|${k}">${t}</button>`).join('')}</div><p class="note ctr">Each opens days that astrology links with it.</p>
  <details class="mre"><summary>Where this comes from</summary><p>Some astrologers use these three questions with people who are choosing their work. Most of the writing is done by the person, not by the chart.</p><p>The positions are measured. What they are linked with is tradition. In a careful test 152 astrologers could not match people to their charts better than by guessing, so use the prompts as questions, never as a verdict on what you can do.</p></details>
  <div class="wnav"><button data-k="df">Did it fit?</button><button data-k="home">Homebase</button></div>`}
export function init({V}){V.wk=view;Rd.HOME.wk='wk'}
