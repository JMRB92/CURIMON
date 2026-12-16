import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../js/engine.js';
import * as R from '../js/evolution.js';
import {species} from '../js/species.js';
import {games,items} from '../js/catalog.js';

function hatchOne(){
  const s=E.fresh();
  s.settings.configured=true;
  const firstSpecies=species.find(x=>x.family==='nature'&&x.shape===0);
  assert.ok(firstSpecies);
  const p=E.addEgg(s,'nature',firstSpecies.id);
  for(let n=0;n<5;n++){
    const q=E.pickIncubation(p);
    assert.ok(q);
    E.reward(s,p,q,{kind:'egg'});
  }
  assert.equal(p.egg,false);
  assert.equal(s.stats.hatched,1);
  return {s,p};
}

test('R163: libro de monedas real concilia aprendizaje, misión, compra y cuidado',()=>{
  const {s,p}=hatchOne();
  const q=E.pick(s,{type:'choice',actor:p});
  assert.ok(q);
  const beforeQuestion=s.coins;
  E.reward(s,p,q,{kind:'learn'});
  const questionIncome=s.coins-beforeQuestion;
  assert.equal(questionIncome,R.rewardFor(q).coins);
  assert.ok(questionIncome>0);

  assert.ok(s.stats.discoveries>=1);
  const mission=E.missionRows(s).find(row=>row.id==='first');
  assert.ok(mission&&mission.coins>0);
  const missionCoins=mission.coins;
  const beforeMission=s.coins;
  assert.equal(E.claim(s,'first'),true);
  assert.equal(s.coins-beforeMission,missionCoins);
  assert.equal(E.claim(s,'first'),false);
  assert.equal(s.coins,beforeMission+missionCoins);

  p.needs.food=40;
  const beforeBuy=s.coins;
  assert.equal(E.buy(s,'apple'),true);
  const applePrice=items.find(item=>item.id==='apple').price;
  assert.equal(beforeBuy-s.coins,applePrice);
  assert.equal(s.inventory.apple,1);
  assert.equal(E.useItem(s,p,'apple'),true);
  assert.equal(p.needs.food,40+items.find(item=>item.id==='apple').value);
  assert.equal(s.inventory.apple,0);
  assert.equal(s.stats.cares,1);
  assert.equal(E.useItem(s,p,'apple'),false);

  const expected=questionIncome+missionCoins-applePrice;
  assert.equal(s.coins,expected);
  assert.equal(s.coins,beforeBuy-applePrice);
});

test('R163: hitos de colección se abonan una sola vez y no alteran XP ni umbrales',()=>{
  const {s,p}=hatchOne();
  const original=[...R.thresholds];
  const target=R.thresholds[10];
  p.xp=target;
  const xpBefore=p.xp;
  const coinsBefore=s.coins;
  const first=E.claimAll(s);
  const milestone=first.find(x=>x.id==='collection-level-10');
  assert.ok(milestone);
  assert.equal(milestone.coins,15000);
  const firstPayout=first.reduce((sum,reward)=>sum+reward.coins,0);
  assert.equal(s.coins-coinsBefore,firstPayout);
  assert.ok(firstPayout>=15000);
  assert.equal(p.xp,xpBefore);
  const second=E.claimAll(s);
  assert.ok(!second.some(x=>x.id==='collection-level-10'));
  assert.equal(s.coins-coinsBefore,firstPayout);
  assert.deepEqual(R.thresholds,original);
});

test('R163: el límite diario de minijuegos impide ingresos repetidos y conserva el saldo',()=>{
  const {s,p}=hatchOne();
  const eligible=games.filter(g=>(g.minLevel||1)<=E.level(p));
  assert.ok(eligible.length>=4);
  const before=s.coins;
  for(const game of eligible.slice(0,3))assert.equal(E.miniReward(s,p,game.id,game.subject),true);
  assert.equal(s.coins-before,9);
  assert.equal(E.miniReward(s,p,eligible[0].id,eligible[0].subject),false);
  assert.equal(E.miniReward(s,p,eligible[3].id,eligible[3].subject),false);
  assert.equal(s.coins-before,9);
  assert.equal(s.stats.games,3);
});

test('R163: repetir una pregunta recompensada no vuelve a generar XP ni monedas',()=>{
  const {s,p}=hatchOne();
  const q=E.pick(s,{type:'choice',actor:p});
  assert.ok(q);
  const before={coins:s.coins,xp:p.xp};
  E.reward(s,p,q,{kind:'learn'});
  const afterFirst={coins:s.coins,xp:p.xp};
  assert.ok(afterFirst.coins>before.coins);
  E.reward(s,p,q,{kind:'learn'});
  assert.deepEqual({coins:s.coins,xp:p.xp},afterFirst);
});

test('R163: comprar un segundo huevo descuenta el precio exacto y la incubación no genera monedas',()=>{
  const {s,p}=hatchOne();
  p.xp=R.thresholds[10];
  s.coins=R.prices.Común;
  const sp=species.find(x=>x.family==='nature'&&x.shape===0);
  const before=s.coins;
  const egg=E.addEgg(s,'nature',sp.id);
  assert.ok(egg?.egg);
  assert.equal(s.coins,before-R.prices.Común);
  const afterPurchase=s.coins;
  const used=new Set();
  for(let n=0;n<5;n++){
    const q=E.pickIncubation(egg);
    assert.ok(q&&!used.has(q.id));
    used.add(q.id);
    E.reward(s,egg,q,{kind:'egg'});
  }
  assert.equal(egg.egg,false);
  assert.equal(s.stats.hatched,2);
  assert.equal(s.coins,afterPurchase);
});

test('R163: los cuidados ganados consumen el reto, aplican la necesidad y no imprimen monedas',()=>{
  const {s,p}=hatchOne();
  p.needs.food=50;
  const q=E.pick(s,{type:'choice',actor:p,item:'apple'});
  assert.ok(q);
  const before={coins:s.coins,food:p.needs.food};
  const result=E.answerCare(s,p,q,q.answer,'apple');
  assert.ok(result?.correct&&result.earned);
  assert.equal(p.needs.food,50+items.find(item=>item.id==='apple').value);
  assert.equal(s.inventory.apple||0,0);
  assert.equal(s.stats.cares,1);
  assert.equal(s.coins,before.coins);
  assert.equal(E.answerCare(s,p,q,q.answer,'apple'),null);
});
