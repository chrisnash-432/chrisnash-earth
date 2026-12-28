// Three ways to say where a planet stands. They share twelve names and must never share one ring.
//   tropical  counted from the March equinox. The main frame here.
//   sidereal  tied to the stars, by the Lahiri setting: 23 degrees 15 minutes on 21 March 1956, as India's Calendar Reform Committee fixed it.
//   stars     the real constellation behind the planet, by the borders astronomers agreed on. Uneven, and Ophiuchus counts.
// Angles between planets are the same in the first two, to within a minute of arc for one moment.
import * as A from 'astronomy-engine';
export const FRAME={tropical:'Seasonal zodiac',sidereal:'Star zodiac, Lahiri',stars:'Real constellations'};
export const SIGNS=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
export const NAKS=['Ashvini','Bharani','Krittika','Rohini','Mrigashira','Ardra','Punarvasu','Pushya','Ashlesha','Magha','Purva Phalguni','Uttara Phalguni','Hasta','Chitra','Svati','Vishakha','Anuradha','Jyeshtha','Mula','Purva Ashadha','Uttara Ashadha','Shravana','Dhanishtha','Shatabhisha','Purva Bhadrapada','Uttara Bhadrapada','Revati'];
const m=(a,n=360)=>((a%n)+n)%n,cent=d=>(+d-Date.UTC(2000,0,1,12))/86400000/36525,drift=T=>(5028.796195*T+1.1054348*T*T)/3600;
// degrees from the seasonal to the star zodiac at a date, good to about a hundredth of a degree
export const ayanamsa=d=>23.857092+drift(cent(d));
export const sidereal=(lon,d)=>m(lon-ayanamsa(d));
export const sign=lon=>{const x=m(lon),i=Math.floor(x/30);return{i,name:SIGNS[i],deg:x-i*30}};
// the Moon's house, 1 to 27, and its quarter, from a sidereal longitude
export const nakshatra=s=>{const x=m(s)/(360/27),i=Math.floor(x);return{i:i+1,name:NAKS[i],quarter:Math.floor((x-i)*4)+1}};
// where the Sun's path crosses from one constellation to the next: [name, first degree] for a date, for drawing the uneven ring
const J=[['Pisces',351.66],['Aries',28.69],['Taurus',53.42],['Gemini',90.15],['Cancer',117.99],['Leo',138.04],['Virgo',173.86],['Libra',217.82],['Scorpius',241.05],['Ophiuchus',247.64],['Sagittarius',266.24],['Capricornus',299.66],['Aquarius',327.49]];
export const spans=d=>{const k=drift(cent(d));return J.map(([n,a],i)=>{const b=J[(i+1)%J.length][1];return{name:n,from:m(a+k),size:m(b-a)}})};
// the constellation really behind a body. The Moon and planets wander off the Sun's path, so now and then this is Cetus, Orion or another
export const behind=(body,d)=>{const e=A.EquatorFromVector(A.GeoVector(body,d,true));return A.Constellation(e.ra,e.dec).name};
// everything at once. lon is the seasonal longitude the caller already has; body is an astronomy-engine name, or null for the rising degree
export const frames=(lon,d,body)=>{const s=sidereal(lon,d);return{tropical:sign(lon),sidereal:{...sign(s),nakshatra:nakshatra(s)},stars:body?behind(body,d):null}};
