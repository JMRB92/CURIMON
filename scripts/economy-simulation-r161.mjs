import {thresholds,gates,gateCount,rewardFor,collectionRewards,careRules,prices,rarityLevels,xpNeedMinimum,allowed} from '../js/evolution.js';
import {items,games,worlds,families,missions,subjects} from '../js/catalog.js';
import {species} from '../js/species.js';
import {content} from '../js/content.js';
import {conceptKey} from '../js/mastery.js';
import {allMissions} from '../js/engine.js';
import {gateTopicMinimum,requiredSubjects} from '../js/mastery.js';
import {bosses} from '../js/battle.js';
import {expeditions} from '../js/exploration.js';
import {INCUBATION_TARGET} from '../js/incubation.js';

const CURVES=[1,.65,.4,.25],HORIZONS=[30,90,180,365];
const bonusAt=l=>l>=81?80:l>=61?60:l>=41?30:l>=16?20:10;
const round=n=>Math.round(n*100)/100;
const rawLevel=(xp,factor)=>{let l=1;while(l<100&&xp>=Math.round(thresholds[l+1]*factor))l++;return l;};
const schoolDay=day=>day%7<5;
const careItemOptions=need=>items.filter(i=>i.type==='care'&&i.need===need&&Number.isFinite(i.value)&&i.value>0&&Number.isFinite(i.price)&&i.price>=0);
function minPurchase(need,points){
 const options=careItemOptions(need),dp=Array(points+1).fill(Infinity);dp[0]=0;
 for(let p=1;p<=points;p++)for(const item of options)if(p>=item.value)dp[p]=Math.min(dp[p],dp[p-item.value]+item.price);
 for(let p=points;p<dp.length;p++)if(Number.isFinite(dp[p]))return {cost:dp[p],points:p};
 return {cost:0,points:0};
}
const careCostForDailyNeeds=()=>['food','water'].reduce((sum,need)=>sum+minPurchase(need,need==='food'?20:25).cost,0);
const allMissionCoins=allMissions.reduce((n,m)=>n+m.coins,0);
const speciesCostUnlocked=level=>Math.max(0,species.filter(sp=>sp.level<=level&&rarityLevels[families.find(f=>f.id===sp.family)?.rarity||'Común']<=level).reduce((n,sp)=>n+(prices[families.find(f=>f.id===sp.family)?.rarity||'Común']||0),0)-prices.Común);
const speciesUnlocked=level=>species.filter(sp=>sp.level<=level&&rarityLevels[families.find(f=>f.id===sp.family)?.rarity||'Común']<=level).length;
const optionalActivityCeiling=level=>{const availableBosses=bosses.filter(b=>b.level<=level),availableExpeditions=expeditions.filter(e=>(worlds.find(w=>w.id===e.world)?.level||Infinity)<=level);return {bosses:availableBosses.length,bossCoins:availableBosses.reduce((n,b)=>n+b.coins,0),bossXP:availableBosses.reduce((n,b)=>n+b.xp,0),bossQuestionsMin:availableBosses.reduce((n,b)=>n+Math.ceil(b.hp/2),0),expeditions:availableExpeditions.length,expeditionCoins:availableExpeditions.reduce((n,e)=>n+e.coins,0),expeditionXP:availableExpeditions.reduce((n,e)=>n+e.xp,0),expeditionQuestions:availableExpeditions.reduce((n,e)=>n+e.target,0)};};
const masteredMissionCoins=allMissions.filter(m=>m.kind==='mastered').reduce((n,m)=>n+m.coins,0);
const conceptGroupCache=new Map();
function conceptGroups(level){if(conceptGroupCache.has(level))return conceptGroupCache.get(level);const groups=new Map();for(const q of content)if(allowed(q,level)){const key=q.course+'|'+q.subject;let set=groups.get(key);if(!set)groups.set(key,set=new Map());set.set(conceptKey(q),q);}const result=[...groups].map(([key,questions])=>({key,questions:[...questions.keys()]}));conceptGroupCache.set(level,result);return result;}
const optionalAudit=()=>{
 const speciesByFamily=new Map(families.map(f=>[f.id,f]));
 const speciesCosts=species.reduce((n,s)=>n+(prices[speciesByFamily.get(s.family)?.rarity||'Común']||0),0)-prices.Común;
 return {
  activeSpecies:species.length,eggPurchaseCostAllSpecies:speciesCosts,collectionRewards:collectionRewards.reduce((n,x)=>n+x.coins,0),
  collectionNetIfAllSpeciesBought:collectionRewards.reduce((n,x)=>n+x.coins,0)-speciesCosts,
  incubationCorrectAnswers:INCUBATION_TARGET,
  careItems:careItemOptions('food').concat(careItemOptions('water')).map(i=>({id:i.id,need:i.need,value:i.value,price:i.price,tasks:i.tasks??careRules[i.id]?.[2]})),
  dailyNeedDecay:{food:20,water:25,joy:15},minigamesPerDay:3,minigameCoins:3,minigameXP:15,minigameJoy:30,
  dailyCarePurchaseCost:careCostForDailyNeeds(),minigameDailyCoins:9,minigameDailyXP:45,
  totalGames:games.length,worlds:worlds.length,bosses:bosses.length,expeditions:expeditions.length,
  expeditionQuestions:expeditions.reduce((n,e)=>n+e.target,0),expeditionCoins:expeditions.reduce((n,e)=>n+e.coins,0),
  expeditionXP:expeditions.reduce((n,e)=>n+e.xp,0),bossCoins:bosses.reduce((n,b)=>n+b.coins,0),
  bossXP:bosses.reduce((n,b)=>n+b.xp,0),bossAttackQuestionsMin:bosses.reduce((n,b)=>n+Math.ceil(b.hp/2),0),
  incubationQuestionsAllSpecies:species.length*INCUBATION_TARGET,missionCount:allMissions.length,missionRewardCeiling:allMissionCoins,masteredMissionCoinsExcluded:masteredMissionCoins,
  gateRequirements:gates.map(l=>{const pool=content.filter(q=>allowed(q,l));const topics=new Set(pool.map(conceptKey));const subjectSet=new Set(pool.map(q=>q.subject));return {level:l,answers:gateCount(l),minimumConcepts:gateTopicMinimum(l),minimumSubjects:requiredSubjects(l),availableConcepts:topics.size,availableSubjects:subjectSet.size,feasible:topics.size>=gateTopicMinimum(l)&&subjectSet.size>=requiredSubjects(l)};})
 };
};
function createMissionTracker(){
 const groups=new Map();
 for(const m of allMissions){
  const key=m.kind==='academic'?m.kind+'|'+m.key:m.kind;
  let list=groups.get(key);if(!list)groups.set(key,list=[]);list.push(m);
 }
 for(const list of groups.values())list.sort((a,b)=>a.target-b.target);
 return {groups,cursors:new Map()};
}
function missionRewards(counters,claimed,tracker){
 let coins=0,count=0;
 for(const [key,list] of tracker.groups){
  const first=list[0],kind=first.kind;
  const progress=kind==='academic'?(counters.academic?.get(first.key)?.size||0):kind==='mastered'?0:(counters[kind]||0);
  let index=tracker.cursors.get(key)||0;
  while(index<list.length&&progress>=list[index].target){
   const mission=list[index++];
   if(!claimed.has(mission.id)){claimed.add(mission.id);coins+=mission.coins;count++;}
  }
  tracker.cursors.set(key,index);
 }
 return {coins,count};
}
function careQuestionValue(){return Math.min(...careItemOptions('food').map(x=>x.value).filter(Number.isFinite));}
function runScenario({questionsPerDay,difficulty,uniqueConceptRate=.5,curveFactor=1,carePolicy='buy',sideActivityShare=0,horizon=365}){
 if(!Number.isFinite(sideActivityShare)||sideActivityShare<0||sideActivityShare>1)throw new RangeError('sideActivityShare debe estar entre 0 y 1');
 const reward=rewardFor({difficulty}),staticAudit=optionalAudit(),careValue=careQuestionValue();
 let xp=0,coins=0,activeDays=0,calendarDays=0,gateIndex=0,gateProgress=0,gateDays=0,gateAnswers=0;
 let food=100,water=100,joy=100,health=100,uniqueConcepts=0,careQuestions=0,carePurchases=0,careCoins=0;
 let questionCoins=0,gameCoins=0,missionCoins=0,collectionCoins=0,careItemsEarned=0,careItemsBought=0;
 let sideQuestions=0,bossQuestions=0,bossWins=0,bossCoins=0,bossXP=0,expeditionQuestionsUsed=0,expeditionsCompleted=0,expeditionCoins=0,expeditionXP=0;
 let currentBossId=null,currentBossProgress=0;
 const claimedBosses=new Set(),claimedExpeditions=new Set(),expeditionProgress=new Map();
 let discoveries=0,correct=0,concepts=0,gamesPlayed=0,cares=0,worldVisits=0,groupCursor=0;
 const learnedByGroup=new Map();
 const markConcept=(l,preferNew=true)=>{const groups=conceptGroups(l);if(!groups.length)return null;for(let offset=0;offset<groups.length;offset++){const group=groups[(groupCursor+offset)%groups.length];let learned=learnedByGroup.get(group.key);if(!learned)learnedByGroup.set(group.key,learned=new Set());const candidate=preferNew?group.questions.find(key=>!learned.has(key)):group.questions.find(key=>learned.has(key));if(candidate){if(!learned.has(candidate)){learned.add(candidate);concepts++;}groupCursor=(groupCursor+offset+1)%groups.length;return {group:group.key,key:candidate};}}return null;};
 const claimed=new Set(),missionTracker=createMissionTracker(),collectionClaimed=new Set(),seenConcepts=new Set(),visitedWorlds=new Set(),bossClaimed=new Set(),expeditionClaimed=new Set();
 const snapshots={},milestones={10:null,20:null,40:null,60:null,80:null,100:null};
 const xpLimit=()=>gateIndex<gates.length?Math.round(thresholds[gates[gateIndex]+1]*curveFactor):Math.round(thresholds[100]*curveFactor);
 const level=()=>Math.min(rawLevel(xp,curveFactor),gateIndex<gates.length?gates[gateIndex]:100);
 const addXP=amount=>{if(food<xpNeedMinimum(level())||water<xpNeedMinimum(level())||joy<xpNeedMinimum(level())||health<=0)return 0;const before=xp;xp=Math.min(xpLimit(),xp+amount);return xp-before;};
 const snapshotsAt=day=>{
  const l=level(),gross=coins,careSpend=careCoins;
  const eggsUnlocked=speciesUnlocked(l),eggCost=speciesCostUnlocked(l),optional=optionalActivityCeiling(l);
  snapshots[day]={calendarDays:day,activeDays,level:l,xp:Math.round(xp),coinsGross:Math.round(gross),questionCoins,gameCoins,missionCoins,collectionCoins,careQuestions,careItemsEarned,careItemsBought,carePurchaseCost:Math.round(careSpend),sideQuestions,bossQuestions,bossWins,bossCoins,bossXP,expeditionQuestionsUsed,expeditionsCompleted,expeditionCoins,expeditionXP,netAfterCarePurchases:Math.round(gross-careSpend),eggsUnlocked,incubationQuestionsRequired:eggsUnlocked*INCUBATION_TARGET,eggPurchaseCostAllUnlocked:eggCost,netAfterCareAndEggs:Math.round(gross-careSpend-eggCost),optionalActivity:optional,optionalCoinsIfAllClaimed:optional.bossCoins+optional.expeditionCoins,optionalXPIfAllClaimed:optional.bossXP+optional.expeditionXP,netIfAllOptionalClaimed:Math.round(gross-careSpend-eggCost+optional.bossCoins+optional.expeditionCoins),needs:{food,water,joy,health},gateDays};
 };
 while(calendarDays<horizon){
  const day=calendarDays;calendarDays++;
  if(!schoolDay(day)){if(HORIZONS.includes(calendarDays))snapshotsAt(calendarDays);continue;}
  activeDays++;
  food=Math.max(0,food-20);water=Math.max(0,water-25);joy=Math.max(0,joy-15);
  if(food>50&&water>50&&joy>50)health=Math.min(100,health+5);
  else if(food===0||water===0||joy===0)health=Math.max(0,health-(food===0?10:0)-(water===0?15:0)-(joy===0?5:0));
  // Three actual daily minigame rewards: +3 coins and +30 joy each.
  for(let i=0;i<3;i++){gamesPlayed++;gameCoins+=3;coins+=3;joy=Math.min(100,joy+30);addXP(15);}
  let budget=questionsPerDay,earnedCareToday=0,energy=100;
  // Gate answers consume questions but grant no XP or coins; diversity gates are met by assumption.
  while(budget>0&&gateIndex<gates.length&&rawLevel(xp,curveFactor)>gates[gateIndex]){
   const l=gates[gateIndex],need=gateCount(l)-gateProgress,take=Math.min(budget,need);
   budget-=take;gateProgress+=take;gateAnswers+=take;gateDays++;correct+=take;discoveries+=take;for(let i=0;i<take;i++)markConcept(level(),true);
   if(gateProgress>=gateCount(l)){
    gateIndex++;gateProgress=0;
   }
  }
  // Side activities consume a configurable share of the same daily question quota.
  // Boss encounters and expedition steps persist as progress in this deterministic model.
  const sideInterval=sideActivityShare>0?Math.max(1,Math.round(1/sideActivityShare)):Infinity;
  const sideDay=sideActivityShare>0&&activeDays%sideInterval===0;
  let sideLeft=sideDay?budget:0;
  while(sideLeft>0){
   const l=level();
   const boss=bosses.find(b=>!claimedBosses.has(b.id)&&b.level<=l);
   if(boss){
    if(currentBossId!==boss.id){
     if(energy<15)break;
     energy-=15;currentBossId=boss.id;currentBossProgress=0;
    }
    const required=Math.ceil(boss.hp/2),take=Math.min(sideLeft,required-currentBossProgress);
    currentBossProgress+=take;sideLeft-=take;budget-=take;sideQuestions+=take;bossQuestions+=take;
    if(currentBossProgress>=required){
     claimedBosses.add(boss.id);bossWins++;bossCoins+=boss.coins;bossXP+=boss.xp;
     coins+=boss.coins;addXP(boss.xp);currentBossId=null;currentBossProgress=0;
    }
    continue;
   }
   const expedition=expeditions.find(e=>!claimedExpeditions.has(e.id)
    &&(worlds.find(w=>w.id===e.world)?.level||Infinity)<=l
    &&(!e.previous||claimedExpeditions.has(e.previous)));
   if(!expedition)break;
   const progress=expeditionProgress.get(expedition.id)||0;
   const take=Math.min(sideLeft,expedition.target-progress);
   expeditionProgress.set(expedition.id,progress+take);
   sideLeft-=take;budget-=take;sideQuestions+=take;expeditionQuestionsUsed+=take;
   if(progress+take>=expedition.target){
    claimedExpeditions.add(expedition.id);expeditionsCompleted++;
    expeditionCoins+=expedition.coins;expeditionXP+=expedition.xp;
    coins+=expedition.coins;addXP(expedition.xp);
   }
  }
  // Food and water decay totals 45 points per active day. Care questions earn one
  // basic 5-point item each; any remaining deficit is bought at catalog prices.
  const needPoints=Math.max(0,100-food)+Math.max(0,100-water);
  if(carePolicy==='hybrid'&&budget>0){
   const needed=Math.ceil(needPoints/careValue),take=Math.min(budget,needed);
   for(let i=0;i<take;i++){
    const target=food<100?'food':'water';
    if(target==='food')food=Math.min(100,food+careValue);else water=Math.min(100,water+careValue);
    budget--;earnedCareToday++;careQuestions++;careItemsEarned++;cares++;correct++;discoveries++;markConcept(level(),true);
    addXP(reward.xp);
   }
  }
  const remainingFood=100-food,remainingWater=100-water;
  for(const [need,points] of [['food',remainingFood],['water',remainingWater]]){
   if(points<=0)continue;
   const purchase=minPurchase(need,points);careCoins+=purchase.cost;carePurchases+=purchase.cost;careItemsBought+=Math.ceil(purchase.points/Math.max(1,careValue));
   if(need==='food')food=Math.min(100,food+purchase.points);else water=Math.min(100,water+purchase.points);
  }
  // Remaining ordinary questions award the exact difficulty reward and coins.
  const fresh=Math.round(budget*uniqueConceptRate);
  let bonusRemaining=fresh;
  for(let i=0;i<budget;i++){
   const l=level(),bonus=bonusRemaining>0?bonusAt(l):0;
   if(bonusRemaining>0){bonusRemaining--;uniqueConcepts++;markConcept(l,true);discoveries++;correct++;addXP(reward.xp+bonus);}
   else {markConcept(l,false);correct++;discoveries++;addXP(reward.xp);}
   questionCoins+=reward.coins;coins+=reward.coins;
  }
  // Mission and account-collection claims are one-time, exactly as claimAll().
  const highest=level();
  // Visit every newly unlocked world while energy allows, as the real visit() action does.
  for(const w of worlds)if(w.level<=highest&&!visitedWorlds.has(w.id)&&energy>=10){visitedWorlds.add(w.id);energy-=10;worldVisits++;}
  const counters={discoveries,cares,games:gamesPlayed,hatched:0,worldVisits,correct,concepts,academic:learnedByGroup,bossWins,expeditions:expeditionsCompleted,raidWins:0,trials:0,challengeConcepts:uniqueConcepts,captures:0};
  const mr=missionRewards(counters,claimed,missionTracker);missionCoins+=mr.coins;coins+=mr.coins;
  for(const milestone of collectionRewards)if(highest>=milestone.level&&!collectionClaimed.has(milestone.level)){
   collectionClaimed.add(milestone.level);collectionCoins+=milestone.coins;coins+=milestone.coins;
  }
  // Optional battles and expeditions are reported separately: their question budget is additional to the daily learning quota.
  // Record level milestones after gates have been completed.
  for(const t of Object.keys(milestones).map(Number))if(milestones[t]===null&&highest>=t)milestones[t]={activeDays,calendarDays};
  if(HORIZONS.includes(calendarDays))snapshotsAt(calendarDays);
  if(horizon>365&&milestones[100]!==null)break;
 }
 const careSpend=careCoins;
 return {questionsPerDay,difficulty,uniqueConceptRate,curveFactor,carePolicy,sideActivityShare,activeDays,calendarDays,level:level(),xp:Math.round(xp),gateAnswers,gateDays,careQuestions,careItemsEarned,careItemsBought,carePurchaseCost:Math.round(careSpend),sideQuestions,bossQuestions,bossWins,bossCoins,bossXP,expeditionQuestionsUsed,expeditionsCompleted,expeditionCoins,expeditionXP,eggsUnlocked:speciesUnlocked(level()),incubationQuestionsRequired:speciesUnlocked(level())*INCUBATION_TARGET,eggPurchaseCostAllUnlocked:speciesCostUnlocked(level()),netAfterCareAndEggs:Math.round(coins-careSpend-speciesCostUnlocked(level())),optionalActivity:optionalActivityCeiling(level()),coins:{questions:questionCoins,minigames:gameCoins,missions:missionCoins,collection:collectionCoins,gross:Math.round(coins),netAfterCarePurchases:Math.round(coins-careSpend)},milestones,horizonSnapshot:snapshots};
}
export function compareR161(){
 const rows=[];
 for(const [questionsPerDay,difficulty] of [[5,1],[10,2],[20,3]])
  for(const curveFactor of CURVES)
   for(const carePolicy of ['buy','hybrid']){
    const year=runScenario({questionsPerDay,difficulty,curveFactor,carePolicy,uniqueConceptRate:.5,horizon:365});
    const long=runScenario({questionsPerDay,difficulty,curveFactor,carePolicy,uniqueConceptRate:.5,horizon:6000});
    year.daysToLevel100=long.milestones[100]?.activeDays??null;
    year.calendarDaysToLevel100=long.milestones[100]?.calendarDays??null;
    rows.push(year);
   }
 return rows;
}
export function compareR161Activities(){
 const rows=[];
 for(const [questionsPerDay,difficulty] of [[5,1],[10,2],[20,3]])
  for(const curveFactor of CURVES)
   for(const carePolicy of ['buy','hybrid']){
    const year=runScenario({questionsPerDay,difficulty,curveFactor,carePolicy,sideActivityShare:.2,uniqueConceptRate:.5,horizon:365});
    const long=runScenario({questionsPerDay,difficulty,curveFactor,carePolicy,sideActivityShare:.2,uniqueConceptRate:.5,horizon:6000});
    year.daysToLevel100=long.milestones[100]?.activeDays??null;
    year.calendarDaysToLevel100=long.milestones[100]?.calendarDays??null;
    rows.push(year);
   }
 return rows;
}
export {optionalAudit,runScenario};
if(process.argv[1]&&import.meta.url===new URL(process.argv[1],'file:').href){
 const rows=compareR161();
 const compact=rows.map(x=>({questionsPerDay:x.questionsPerDay,difficulty:x.difficulty,curveFactor:x.curveFactor,carePolicy:x.carePolicy,activeDays:x.activeDays,calendarDays:x.calendarDays,level:x.level,xp:x.xp,daysToLevel100:x.daysToLevel100,calendarDaysToLevel100:x.calendarDaysToLevel100,gateAnswers:x.gateAnswers,careQuestions:x.careQuestions,carePurchaseCost:x.carePurchaseCost,eggsUnlocked:x.eggsUnlocked,incubationQuestionsRequired:x.incubationQuestionsRequired,eggPurchaseCostAllUnlocked:x.eggPurchaseCostAllUnlocked,netAfterCareAndEggs:x.netAfterCareAndEggs,optionalActivity:x.optionalActivity,coins:x.coins,horizons:x.horizonSnapshot}));
 const activityRows=compareR161Activities().map(x=>({questionsPerDay:x.questionsPerDay,difficulty:x.difficulty,curveFactor:x.curveFactor,carePolicy:x.carePolicy,sideActivityShare:x.sideActivityShare,level:x.level,daysToLevel100:x.daysToLevel100,calendarDaysToLevel100:x.calendarDaysToLevel100,sideQuestions:x.sideQuestions,bossWins:x.bossWins,bossCoins:x.bossCoins,bossXP:x.bossXP,expeditionsCompleted:x.expeditionsCompleted,expeditionQuestionsUsed:x.expeditionQuestionsUsed,expeditionCoins:x.expeditionCoins,expeditionXP:x.expeditionXP,coins:x.coins,horizons:x.horizonSnapshot}));
 console.log(JSON.stringify({static:optionalAudit(),scenarios:compact,activityScenarios:activityRows,modelBoundary:'Jefes y expediciones se publican como bolsa opcional exacta; no se suman al progreso principal porque su presupuesto de preguntas y frecuencia dependen del jugador.'},null,2));
}
