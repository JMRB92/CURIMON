import {recommendedBuild,validBuild} from './duel-rules.js';

const keys=['attack','defense','life'];
function seed(id){
 let s=2166136261;
 for(const c of String(id))s=Math.imul(s^c.charCodeAt(0),16777619);
 return (s>>>0)||1;
}
function step(n){
 n^=n<<13;n^=n>>>17;n^=n<<5;return n>>>0;
}
const allowed=[];
for(let attack=5;attack<=9;attack++)for(let defense=2;defense<=6;defense++){
 const b={attack,defense,life:20-attack-defense};
 if(validBuild(b))allowed.push(b);
}

export function duelProfile(id,level=1){
 const n=Math.max(1,Math.min(100,Math.floor(Number(level)||1)));
 let rng=step(seed(id));
 const base=recommendedBuild(rng%5);
 const trained={...base};
 for(let i=0;i<Math.floor(n/5);i++){rng=step(rng);trained[keys[rng%3]]++;}
 const total=keys.reduce((sum,k)=>sum+trained[k],0);
 const score=b=>keys.reduce((sum,k)=>sum+(b[k]-20*trained[k]/total)**2,0);
 const build=total===20?base:allowed.reduce((best,b)=>score(b)<score(best)?b:best,base);
 return {base:{...base},trained,build:{...build},level:n,next:n===100?null:5*(Math.floor(n/5)+1)};
}
