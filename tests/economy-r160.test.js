import test from 'node:test';
import assert from 'node:assert/strict';
import {thresholds,prices,collectionRewards} from '../js/evolution.js';
import {economyStaticAudit,simulateR160,compareR160Curves} from '../scripts/economy-simulation-r160.mjs';

test('R160: la auditoría de colección, cuidados y misiones usa catálogos reales',()=>{
  const audit=economyStaticAudit();
  assert.equal(audit.species,60);
  assert.equal(audit.speciesCost,114500);
  assert.equal(audit.collectionMilestones,120000);
  assert.equal(audit.collectionSurplus,5500);
  assert.equal(audit.dailyCareCost,36);
  assert.ok(audit.missionRewardCeiling>0);
  assert.equal(collectionRewards.reduce((n,r)=>n+r.coins,0),120000);
  assert.equal(prices.Común,500);
});

test('R160: escenarios de 30, 90, 180 y 365 días incluyen descansos y gastos',()=>{
  const result=simulateR160({questionsPerDay:10,difficulty:2,uniqueConceptRate:.5,restMode:'school',curveFactor:.4,horizon:365});
  assert.deepEqual(Object.keys(result.horizonSnapshot),['30','90','180','365']);
  assert.equal(result.horizonSnapshot[30].activeDays,22);
  assert.equal(result.horizonSnapshot[90].activeDays,65);
  assert.equal(result.horizonSnapshot[180].activeDays,130);
  assert.equal(result.horizonSnapshot[365].activeDays,261);
  for(const snapshot of Object.values(result.horizonSnapshot)){
    assert.equal(snapshot.careCost,snapshot.activeDays*36);
    assert.ok(snapshot.coinsGross>=0);
    assert.equal(snapshot.netAfterPurchasedCare,snapshot.coinsGross-snapshot.careCost);
    assert.equal(snapshot.netWithEarnedCare,snapshot.coinsGross);
  }
});

test('R160: las puertas consumen días activos sin conceder XP y la curva acelerada reduce duración',()=>{
  const normal=simulateR160({questionsPerDay:10,difficulty:2,uniqueConceptRate:.5,curveFactor:1});
  const accelerated=simulateR160({questionsPerDay:10,difficulty:2,uniqueConceptRate:.5,curveFactor:.4});
  assert.ok(normal.gateDays>0);
  assert.ok(accelerated.gateDays>0);
  assert.ok(accelerated.activeDays<normal.activeDays);
  assert.equal(normal.reachedLevel,100);
  assert.equal(accelerated.reachedLevel,100);
  assert.ok(normal.milestones[100].activeDays>accelerated.milestones[100].activeDays);
});

test('R160: comparación reproduce nueve escenarios y no modifica los umbrales guardados',()=>{
  const before=[...thresholds];
  const rows=compareR160Curves();
  assert.equal(rows.length,12);
  assert.deepEqual(thresholds,before);
  assert.deepEqual([...new Set(rows.map(x=>x.curveFactor))],[1,.65,.4,.25]);
  const target=rows.filter(x=>x.curveFactor===.25);
  assert.deepEqual(target.map(x=>x.questionsPerDay),[5,10,20]);
  for(const row of rows){
    assert.equal(row.horizonSnapshot[365].activeDays,261);
    assert.ok(row.coins.gross>=0);
  }
});
