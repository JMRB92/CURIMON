// Modelo de sensibilidad, no pronóstico de duración ni partida real.
// Ejecutar: node scripts/economy-scenarios.mjs
// 15 semillas por perfil; se informan medianas en días activos. El presupuesto usa
// 20 s/pregunta, consumo normal, cuidado básico, un minijuego algunos días,
// aciertos no perfectos, caída de XP por necesidades, límites y puertas evolutivas.
// No contabiliza incubación, regalos, dominio, retos, combates, expediciones ni
// todas las misiones. Cada puerta cumple el mínimo de aciertos; la diversidad
// de conceptos y materias puede alargarla. No se toca ninguna partida.
import * as R from '../js/evolution.js';
import {families} from '../js/catalog.js';
import {species} from '../js/species.js';
function sim(minutes, accuracy, seed){
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const p={egg:false,xp:0,evolutions:[],needs:{food:100,water:100,joy:100,energy:100,health:100}};
 let coins=0, gates=0, gateHits=0, care=0, questions=0;
 const marks={},placed=new Set();const milestone=[10,20,40,60,80,100];
 for(let day=1;day<=12000;day++){
  let t=minutes*60,level=R.cappedLevel(p);
  R.consumeDay(p);
  if(p.hibernating)break;
  // 20 seconds per question, 2 minutes for an academic minigame with imperfect wins.
  const roll=()=>rand()<accuracy;
  const needs=()=>['food','water','joy'].filter(k=>p.needs[k]<Math.min(100,R.xpNeedMinimum(level)+({food:20,water:25,joy:15}[k])));
  // 75% of days include a minigame with 80% success; enjoyment of the minigame also offsets daily joy loss.
  const game=rand()<.75&&t>=120; if(game){t-=120;if(rand()<.8){if(!R.needsBelowXpMinimum(p).length)p.xp=Math.min(R.thresholds[(R.gates.find(g=>!p.evolutions.includes(g))??99)+1],p.xp+15);coins+=3;p.needs.joy=R.clampStat(p.needs.joy+30);}}
  while(t>=20&&needs().length){const k=needs()[0];t-=20;care++;if(roll())p.needs[k]=R.clampStat(p.needs[k]+5);}
  while(t>=20){
   t-=20;questions++;
   if(!roll())continue;
   if(R.gateReady(p)){gates++;gateHits++;if(gateHits>=R.gateCount(level)&&p.needs.health>=60){p.evolutions.push(level);gateHits=0;}continue;}
   const q=R.rewardFor({id:'sim',difficulty:rand()<.15?1:rand()<.5?2:3});coins+=q.coins;
   if(!R.needsBelowXpMinimum(p).length)p.xp=Math.min(R.thresholds[(R.gates.find(g=>!p.evolutions.includes(g))??99)+1],p.xp+q.xp);
   level=R.cappedLevel(p);
  }
  const done=R.cappedLevel(p);
  for(const l of milestone)if(done>=l&&!marks[l])marks[l]=day;
  for(const m of R.collectionRewards)if(done>=m.level&&!placed.has(m.level)){placed.add(m.level);coins+=m.coins;}
  if(done===100)break;
 }
 return {marks,coins,care,questions,gates};
}
const cost=species.reduce((sum,s)=>sum+R.prices[families.find(f=>f.id===s.family).rarity],0)-R.prices.Común;
console.log({cost,grants:R.collectionRewards.reduce((a,b)=>a+b.coins,0)});
for(const cfg of [[10,.7],[15,.8],[20,.9]]){
 const outcomes=Array.from({length:15},(_,i)=>sim(...cfg,2301+i*7137));
 const med=k=>outcomes.map(x=>x.marks[k]??Infinity).sort((a,b)=>a-b)[7];
 const medianCoins = outcomes.map(x=>x.coins).sort((a,b)=>a-b)[7];
 console.log(cfg,Object.fromEntries([10,20,40,60,80,100].map(k=>[k,med(k)])),{medianCoins,coinsOverCollection:medianCoins-cost});
}
