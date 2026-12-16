import {thresholds,gates,gateCount,rewardFor,collectionRewards,prices} from '../js/evolution.js';
import {families,items,missions} from '../js/catalog.js';
import {species} from '../js/species.js';
import {content} from '../js/content.js';
import {createGoals} from '../js/goals.js';

const targets=[10,20,40,60,80,100];
const rawLevel=(xp,factor=1)=>{let level=1;while(level<100&&xp>=Math.round(thresholds[level+1]*factor))level++;return level;};
const bonusAt=level=>level>=81?80:level>=61?60:level>=41?30:level>=16?20:10;
const activeOn=(day,mode)=>mode==='daily'||(mode==='school'&&day%7<5);
const round2=n=>Math.round(n*100)/100;

function careUnitCost(need){
  const options=items.filter(item=>item.type==='care'&&item.need===need&&item.value>0&&item.price>=0);
  return options.length?Math.min(...options.map(item=>item.price/item.value)):0;
}
export function economyStaticAudit(){
  const familyById=new Map(families.map(f=>[f.id,f]));
  const speciesCost=species.reduce((sum,s)=>sum+prices[familyById.get(s.family)?.rarity||'Común'],0)-prices.Común;
  const careDaily=20*careUnitCost('food')+25*careUnitCost('water')+15*careUnitCost('joy');
  const milestoneCoins=collectionRewards.reduce((sum,x)=>sum+x.coins,0);
  const allMissions=[...missions,...createGoals(content)];
  return {
    species:species.length,speciesCost,collectionMilestones:milestoneCoins,
    collectionSurplus:milestoneCoins-speciesCost,
    dailyCareCost:round2(careDaily),
    missionCount:allMissions.length,
    missionRewardCeiling:allMissions.reduce((sum,m)=>sum+m.coins,0),
    careItems:Object.fromEntries(['food','water','joy'].map(n=>[n,round2(careUnitCost(n))]))
  };
}
export function simulateR160({questionsPerDay,difficulty,uniqueConceptRate=.5,restMode='school',curveFactor=1,horizon=365}){
  if(!Number.isInteger(questionsPerDay)||questionsPerDay<1)throw new RangeError('questionsPerDay debe ser positivo');
  if(![0,.25,.5,.75,1].includes(uniqueConceptRate))throw new RangeError('uniqueConceptRate no admitido');
  if(!['school','daily'].includes(restMode))throw new RangeError('restMode no admitido');
  if(!Number.isFinite(curveFactor)||curveFactor<=0)throw new RangeError('curveFactor debe ser positivo');
  const reward=rewardFor({difficulty}),xpThresholds=thresholds.map(v=>Math.round(v*curveFactor));
  const milestones=Object.fromEntries(targets.map(t=>[t,null]));
  let xp=0,activeDays=0,calendarDays=0,gateProgress=0,gateIndex=0,uniqueConcepts=0,coins=0,questionCoins=0,gameCoins=0;
  let gateDays=0,guard=0;
  while((xp<xpThresholds[100]||gateIndex<gates.length)&&calendarDays<10000&&guard++<10000){
    const active=activeOn(calendarDays,restMode);calendarDays++;
    if(!active)continue;
    activeDays++;
    gameCoins+=9; coins+=9;
    if(gateIndex<gates.length&&rawLevel(xp,curveFactor)>gates[gateIndex]){
      const needed=gateCount(gates[gateIndex])-gateProgress;
      const answered=Math.min(questionsPerDay,needed);
      gateProgress+=answered;gateDays++;
      if(gateProgress>=gateCount(gates[gateIndex])){gateIndex++;gateProgress=0;}
      for(const t of targets)if(milestones[t]===null&&rawLevel(xp,curveFactor)>=t&&(t!==100||gateIndex>=gates.length))milestones[t]={activeDays,calendarDays};
      continue;
    }
    const level=rawLevel(xp,curveFactor);
    const newConcepts=Math.round(questionsPerDay*uniqueConceptRate);
    const availableBonus=Math.min(newConcepts,Math.max(0,Math.round(questionsPerDay*uniqueConceptRate*activeDays)-uniqueConcepts));
    const base=questionsPerDay*reward.xp+45; // tres minijuegos académicos, 15 XP cada uno
    const bonus=availableBonus*bonusAt(level);
    uniqueConcepts+=availableBonus;
    const nextGate=gates[gateIndex];
    const xpLimit=nextGate===undefined?xpThresholds[100]:xpThresholds[nextGate+1];
    xp=Math.min(xpLimit,xp+base+bonus);
    questionCoins+=questionsPerDay*reward.coins;
    coins+=questionsPerDay*reward.coins;
    for(const t of targets)if(milestones[t]===null&&rawLevel(xp,curveFactor)>=t&&(t!==100||gateIndex>=gates.length))milestones[t]={activeDays,calendarDays};
  }
  const staticAudit=economyStaticAudit();
  const careCost=activeDays*staticAudit.dailyCareCost;
  return {questionsPerDay,difficulty,uniqueConceptRate,restMode,curveFactor,activeDays,calendarDays,gateDays,
    reachedLevel:rawLevel(xp,curveFactor),xp,coins:{questions:questionCoins,minigames:gameCoins,gross:coins,
      careCost:round2(careCost),netAfterPurchasedCare:round2(coins-careCost),netWithEarnedCare:round2(coins)},
    milestones:Object.fromEntries(Object.entries(milestones).map(([k,v])=>[k,v||null])),
    horizonSnapshot:simulateHorizon({questionsPerDay,difficulty,uniqueConceptRate,restMode,curveFactor,horizon,staticAudit})};
}
function simulateHorizon({questionsPerDay,difficulty,uniqueConceptRate,restMode,curveFactor,horizon,staticAudit}){
  const reward=rewardFor({difficulty}),snapshots={};
  let xp=0,activeDays=0,coins=0,gateIndex=0,gateProgress=0,unique=0;
  for(let day=0;day<horizon;day++){
    if(activeOn(day,restMode)){
      activeDays++;
      coins+=9; // hasta tres minijuegos diarios
      if(gateIndex<gates.length&&rawLevel(xp,curveFactor)>gates[gateIndex]){
        gateProgress+=Math.min(questionsPerDay,gateCount(gates[gateIndex])-gateProgress);
        if(gateProgress>=gateCount(gates[gateIndex])){gateIndex++;gateProgress=0;}
      }else{
        const count=Math.round(questionsPerDay*uniqueConceptRate);
        const fresh=Math.min(count,Math.max(0,Math.round(questionsPerDay*uniqueConceptRate*activeDays)-unique));
        unique+=fresh;
        const next=gates[gateIndex],limit=next===undefined?Math.round(thresholds[100]*curveFactor):Math.round(thresholds[next+1]*curveFactor);
        xp=Math.min(limit,xp+questionsPerDay*reward.xp+45+fresh*bonusAt(rawLevel(xp,curveFactor)));
        coins+=questionsPerDay*reward.coins;
      }
    }
    if([30,90,180,365].includes(day+1)){
      const gross=coins,care=activeDays*staticAudit.dailyCareCost;
      const visibleLevel=gateIndex<gates.length?Math.min(rawLevel(xp,curveFactor),gates[gateIndex]):rawLevel(xp,curveFactor);
      snapshots[day+1]={activeDays,level:visibleLevel,xp,coinsGross:gross,careCost:round2(care),netAfterPurchasedCare:round2(gross-care),netWithEarnedCare:round2(gross)};
    }
  }
  return snapshots;
}
export function compareR160Curves(){
  const profiles=[[5,1],[10,2],[20,3]];
  return profiles.flatMap(([questionsPerDay,difficulty])=>[1,.65,.4,.25].map(curveFactor=>
    simulateR160({questionsPerDay,difficulty,uniqueConceptRate:.5,curveFactor,horizon:365})));
}
if(process.argv[1]&&import.meta.url===new URL(process.argv[1],'file:').href){
  console.log(JSON.stringify({static:economyStaticAudit(),curves:compareR160Curves()},null,2));
}
