import test from 'node:test';
import assert from 'node:assert/strict';
import {thresholds,careRules,gateCount,gates} from '../js/evolution.js';
import {optionalAudit,runScenario,compareR161,compareR161Activities} from '../scripts/economy-simulation-r161.mjs';

test('R161: la auditoría económica usa las reglas reales de cuidado, minijuegos, jefes y expediciones',()=>{
 const a=optionalAudit();
 assert.equal(a.dailyNeedDecay.food,20);
 assert.equal(a.dailyNeedDecay.water,25);
 assert.equal(a.dailyNeedDecay.joy,15);
 assert.equal(a.minigamesPerDay,3);
 assert.equal(a.minigameCoins,3);
 assert.equal(a.minigameXP,15);
 assert.equal(a.minigameJoy,30);
 assert.equal(a.minigameDailyCoins,9);
 assert.equal(a.minigameDailyXP,45);
 assert.equal(a.dailyCarePurchaseCost,27);
 assert.ok(a.bosses>0&&a.bossCoins>0&&a.bossXP>0);
 assert.ok(a.expeditions>0&&a.expeditionQuestions>0&&a.expeditionCoins>0&&a.expeditionXP>0);
 assert.ok(a.missionCount>0&&a.missionRewardCeiling>0);
 assert.equal(a.bosses,50);
 assert.equal(a.expeditions,500);
 assert.equal(a.bossAttackQuestionsMin,160);
 assert.equal(a.expeditionQuestions,5080);
 assert.equal(gates.reduce((n,l)=>n+gateCount(l),0),80);
 assert.equal(a.collectionRewards,120000);
 assert.ok(a.gateRequirements.every(g=>g.feasible),JSON.stringify(a.gateRequirements));
});

test('R161: la política de compra mantiene necesidades y aplica los gastos reales',()=>{
 const result=runScenario({questionsPerDay:10,difficulty:2,curveFactor:1,carePolicy:'buy',horizon:365});
 assert.deepEqual(Object.keys(result.horizonSnapshot),['30','90','180','365']);
 assert.deepEqual([30,90,180,365].map(d=>result.horizonSnapshot[d].activeDays),[22,65,130,261]);
 for(const snapshot of Object.values(result.horizonSnapshot)){
  assert.equal(snapshot.needs.food,100);
  assert.equal(snapshot.needs.water,100);
  assert.equal(snapshot.needs.joy,100);
  assert.equal(snapshot.carePurchaseCost,snapshot.activeDays*27);
  assert.equal(snapshot.gameCoins,snapshot.activeDays*9);
  assert.equal(snapshot.incubationQuestionsRequired,snapshot.eggsUnlocked*5);
  assert.equal(snapshot.netAfterCareAndEggs,snapshot.coinsGross-snapshot.carePurchaseCost-snapshot.eggPurchaseCostAllUnlocked);
 }
});

test('R161: el cuidado mediante preguntas reduce compras pero consume parte del cupo diario',()=>{
 const low=runScenario({questionsPerDay:5,difficulty:1,carePolicy:'hybrid',horizon:30});
 const medium=runScenario({questionsPerDay:10,difficulty:2,carePolicy:'hybrid',horizon:30});
 const high=runScenario({questionsPerDay:20,difficulty:3,carePolicy:'hybrid',horizon:30});
 assert.ok(low.careQuestions>0&&medium.careQuestions>low.careQuestions&&high.careQuestions>=medium.careQuestions);
 assert.ok(low.carePurchaseCost>medium.carePurchaseCost);
 assert.ok(medium.carePurchaseCost<=low.carePurchaseCost);
 assert.ok(high.carePurchaseCost<=medium.carePurchaseCost);
 assert.ok(medium.coins.questions<runScenario({questionsPerDay:10,difficulty:2,carePolicy:'buy',horizon:30}).coins.questions);
});

test('R161: compara 24 escenarios y nunca modifica umbrales ni reglas persistidas',()=>{
 const before=[...thresholds],rules=JSON.stringify(careRules);
 const rows=compareR161();
 assert.equal(rows.length,24);
 assert.deepEqual([...new Set(rows.map(x=>x.curveFactor))],[1,.65,.4,.25]);
 assert.deepEqual([...new Set(rows.map(x=>x.carePolicy))],['buy','hybrid']);
 assert.deepEqual(thresholds,before);
 assert.equal(JSON.stringify(careRules),rules);
 assert.ok(rows.every(x=>x.horizonSnapshot[365].activeDays===261));
 assert.ok(rows.some(x=>x.questionsPerDay===20&&x.curveFactor===.25&&x.daysToLevel100!==null));
 const full=runScenario({questionsPerDay:20,difficulty:3,curveFactor:.25,carePolicy:'buy',horizon:365}).horizonSnapshot[365];
 assert.equal(full.optionalActivity.bosses,50);
 assert.equal(full.optionalActivity.expeditions,500);
 assert.equal(full.optionalActivity.bossCoins+full.optionalActivity.expeditionCoins,45923);
 assert.equal(full.optionalActivity.bossXP+full.optionalActivity.expeditionXP,622046);
 assert.equal(full.optionalActivity.bossQuestionsMin+full.optionalActivity.expeditionQuestions,5240);
 assert.equal(full.netIfAllOptionalClaimed,full.netAfterCareAndEggs+45923);
 assert.ok(rows.every(x=>x.daysToLevel100===null||x.calendarDaysToLevel100>=x.daysToLevel100));
});

test('R161: los escenarios completos reservan preguntas para combates y expediciones reales',()=>{
 const before=[...thresholds];
 const rows=compareR161Activities();
 assert.equal(rows.length,24);
 assert.deepEqual([...new Set(rows.map(x=>x.curveFactor))],[1,.65,.4,.25]);
 assert.deepEqual([...new Set(rows.map(x=>x.questionsPerDay))],[5,10,20]);
 assert.deepEqual([...new Set(rows.map(x=>x.carePolicy))],['buy','hybrid']);
 for(const row of rows){
  assert.equal(row.sideActivityShare,.2);
  assert.ok(row.sideQuestions>0);
  assert.ok(row.bossWins>0&&row.bossQuestions>0&&row.bossCoins>0&&row.bossXP>0);
  assert.ok(row.expeditionsCompleted>0&&row.expeditionQuestionsUsed>0&&row.expeditionCoins>0&&row.expeditionXP>0);
  assert.equal(row.sideQuestions,row.bossQuestions+row.expeditionQuestionsUsed);
  assert.ok(row.sideQuestions<=row.questionsPerDay*row.activeDays);
  if(row.daysToLevel100!==null)assert.ok(row.calendarDaysToLevel100>=row.daysToLevel100);
  else assert.equal(row.carePolicy,'hybrid');
 }
 assert.deepEqual(thresholds,before);
 const baseline=runScenario({questionsPerDay:10,difficulty:2,curveFactor:.25,carePolicy:'buy',horizon:365});
 const side=runScenario({questionsPerDay:10,difficulty:2,curveFactor:.25,carePolicy:'buy',sideActivityShare:.2,horizon:365});
 assert.equal(baseline.sideQuestions,0);
 assert.ok(side.sideQuestions>0);
 assert.ok(side.coins.gross>=baseline.coins.gross);
});

test('R161: los horizontes de 30, 90, 180 y 365 días acumulan combates y expediciones sin duplicar monedas',()=>{
 const s=runScenario({questionsPerDay:10,difficulty:2,curveFactor:.4,carePolicy:'buy',sideActivityShare:.2,horizon:365});
 assert.deepEqual(Object.keys(s.horizonSnapshot),['30','90','180','365']);
 let previousSide=0,previousBosses=0,previousExpeditions=0;
 for(const day of [30,90,180,365]){
  const h=s.horizonSnapshot[day];
  assert.ok(h.sideQuestions>=previousSide);
  assert.ok(h.bossWins>=previousBosses);
  assert.ok(h.expeditionsCompleted>=previousExpeditions);
  assert.equal(h.sideQuestions,h.bossQuestions+h.expeditionQuestionsUsed);
  assert.ok(h.sideQuestions<=10*Math.ceil(h.activeDays/5));
  assert.equal(h.coinsGross,h.questionCoins+h.gameCoins+h.missionCoins+h.collectionCoins+h.bossCoins+h.expeditionCoins);
  assert.equal(h.needs.food,100);
  assert.equal(h.needs.water,100);
  assert.equal(h.needs.joy,100);
  previousSide=h.sideQuestions;previousBosses=h.bossWins;previousExpeditions=h.expeditionsCompleted;
 }
 assert.ok(previousBosses>0&&previousExpeditions>0);
});
