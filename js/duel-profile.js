import {recommendedBuild} from './duel-rules.js?v=potencia2';

const keys=['attack','defense','life'];
function seed(id){
 let s=2166136261;
 for(const c of String(id))s=Math.imul(s^c.charCodeAt(0),16777619);
 return (s>>>0)||1;
}
function step(n){
 n^=n<<13;n^=n>>>17;n^=n<<5;return n>>>0;
}
export function duelProfile(id,level=1){
 const n=Math.max(1,Math.min(100,Math.floor(Number(level)||1)));
 let rng=step(seed(id));
 const base=recommendedBuild(rng%5);
 const trained={...base};
 for(let i=0;i<Math.floor(n/5);i++){rng=step(rng);trained[keys[rng%3]]++;}
 return {base:{...base},trained,build:{...trained},level:n,next:n===100?null:5*(Math.floor(n/5)+1)};
}
