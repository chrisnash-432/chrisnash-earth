// The birthday, and the counts that hang on it. Day, month and year are read from the stored birth date as it was written ('YYYY-MM-DD'),
// never from the clock of the device, so the birthday is the same day wherever the page is opened.
// The nine is counted by the personal year, as most books of number tradition do: the digits of the birthday with those of the calendar year. It turns on 1 January.
let Y=2000,M=1,D=1;
export const set=bd=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(String(bd||''));if(m)[Y,M,D]=[+m[1],+m[2],+m[3]]};
export const date=()=>[Y,M,D];
export const text=()=>new Date(Date.UTC(Y,M-1,D)).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
// the birthday at a given age, as it falls on this device's calendar, and the age at a moment: a whole number on every birthday
export const bday=a=>+new Date(Y+Math.trunc(a),M-1,D);
export const ag=t=>{let n=new Date(t).getFullYear()-Y;if(bday(n)>t)n--;const a=bday(n);return n+(t-a)/(bday(n+1)-a)};
const red=n=>{while(n>9)n=String(n).split('').reduce((a,b)=>a+ +b,0);return n},jan=y=>+new Date(y,0,1),yr=t=>new Date(t).getFullYear();
// the numbers of a date: the year, the month and the day, each with the birthday in it
export const mine=t=>{const d=new Date(t),y=red(red(D)+red(M)+red(d.getFullYear())),m=red(y+d.getMonth()+1);return{y,m,d:red(m+d.getDate())}};
// the round of nine that holds a moment: which year of it, when it opened, when the next one opens
export const nine=t=>{const y=yr(t),n=red(red(D)+red(M)+red(y));return{n,y:y-n+1,from:jan(y-n+1),to:jan(y-n+10)}};
// where its four parts open: years 1, 3, 6 and 8, and the close
export const nineParts=t=>{const {y}=nine(t);return[0,2,5,7,9].map(k=>jan(y+k))};
// every round of nine from the one that holds the birth up to an age
export const nines=(to=100)=>{const o=[];for(let y=nine(bday(0)).y;y<Y+to;y+=9)o.push(jan(y));return o};
export const NINE=[0,45,90,120,150,180,225,270,315,360];
export const nineA=t=>{const {n}=nine(t),y=yr(t),f=(t-jan(y))/(jan(y+1)-jan(y));return NINE[n-1]+f*(NINE[n]-NINE[n-1])};
// which years of a nine a stretch from one birthday to the next runs through
export const nineSay=(a,b)=>{const x=nine(a).n,z=nine(b-864e5).n;return x===z?`Year ${x} of a nine`:`Year ${x} of a nine, and year ${z} from January`};
