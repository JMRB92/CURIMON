import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../js/engine.js';
import * as B from '../js/battle.js';
import * as X from '../js/exploration.js';
import * as R from '../js/evolution.js';
import {worlds,games} from '../js/catalog.js';
import {species} from '../js/species.js';
import {selectValidated} from '../js/storage.js';

test('R162: partida integrada conserva cuidados, incubación, jefe, expedición y recuperación offline',()=>{
  const s=E.fresh();
  s.settings.configured=true;
  s.settings.mode='daily';
  const firstSpecies=species.find(x=>x.family==='nature'&&x.shape===0);
  assert.ok(firstSpecies);
  const egg=E.addEgg(s,'nature',firstSpecies.id);
  assert.ok(egg&&!egg.reserve&&egg.egg);
  const incubated=new Set();
  for(let i=0;i<5;i++){
    const q=E.pickIncubation(egg);
    assert.ok(q&&!incubated.has(q.id));
    incubated.add(q.id);
    const message=E.reward(s,egg,q,{kind:'egg'});
    assert.ok(message);
    if(i<4)assert.equal(egg.egg,true);
  }
  assert.equal(egg.egg,false);
  assert.equal(egg.cracks,5);
  assert.equal(s.stats.hatched,1);
  assert.equal(egg.incubated.length,5);

  egg.needs.food=40;
  const care=E.bank(s).filter(q=>q.course==='6.º Primaria'&&q.type==='choice'&&!q.retiredForProgression&&R.allowed(q,E.level(egg)));
  assert.ok(care.length>=2);
  const careOne=E.answerCare(s,egg,care[0],care[0].answer,'sandwich');
  assert.ok(careOne?.correct&&!careOne.earned);
  const careTwo=E.answerCare(s,egg,care.find(q=>q.id!==care[0].id),care.find(q=>q.id!==care[0].id).answer,'sandwich');
  assert.ok(careTwo?.correct&&careTwo.earned);
  assert.ok(egg.needs.food>40,'El recurso se aplica a la criatura');
  assert.equal(s.inventory.sandwich||0,0,'El recurso aplicado no queda duplicado en inventario');

  E.gain(s,egg,R.thresholds[4],0);
  assert.ok(E.level(egg)>=3);
  const boss=B.bosses.find(x=>x.id==='sprout');
  assert.ok(B.canFight(s,egg,boss));
  const coinsBeforeBoss=s.coins;
  const battle=B.begin(s,egg,boss.id);
  assert.ok(battle);
  for(let i=0;i<5&&!battle.done;i++){
    const q=B.question(s,battle,'guard');
    assert.ok(q,'El combate obtiene una pregunta válida del banco real');
    assert.equal(B.answer(s,battle,q,true),true);
  }
  assert.equal(battle.done,true);
  assert.equal(battle.win,true);
  assert.ok(s.bossWins?.sprout);
  assert.equal(s.stats.bossWins,1);
  assert.ok(s.coins>coinsBeforeBoss,'La recompensa del jefe se abona al saldo');

  const world=worlds.find(w=>w.level<=E.level(egg));
  assert.ok(world);
  const expedition=X.expeditions.find(x=>x.world===world.id&&x.id.endsWith('-1'));
  assert.ok(expedition);
  const coinsBeforeExpedition=s.coins;
  for(let i=0;i<expedition.target;i++){
    const q=X.nextQuestion(s,expedition);
    assert.ok(q,'La expedición selecciona una pregunta disponible');
    X.completeStep(s,expedition,q);
  }
  assert.equal(X.expeditionState(s,expedition.id).answers.length,expedition.target);
  assert.equal(X.collect(s,egg,expedition),true);
  assert.equal(X.collect(s,egg,expedition),false,'La expedición no vuelve a pagar al reclamarla dos veces');
  assert.ok(s.coins>coinsBeforeExpedition);
  assert.equal(s.stats.expeditions,1);

  const second=E.earnEgg(s,'nature-1','mission');
  assert.ok(second?.egg&&second.reserve);
  assert.equal(E.activate(s,second.id),true);
  assert.equal(second.reserve,false);
  for(let i=0;i<5;i++){
    const q=E.pickIncubation(second);
    assert.ok(q);
    E.reward(s,second,q,{kind:'egg'});
  }
  assert.equal(second.egg,false);
  assert.equal(s.stats.hatched,2);

  assert.equal(E.activate(s,egg.id),true);
  const game=games.find(g=>(g.minLevel||1)<=E.level(egg));
  assert.ok(game);
  const coinsBeforeGame=s.coins;
  assert.equal(E.miniReward(s,egg,game.id,egg.specialization||'Matemáticas'),true);
  assert.equal(E.miniReward(s,egg,game.id,egg.specialization||'Matemáticas'),false,'Un minijuego no paga dos veces el mismo día');
  assert.equal(s.stats.games,1);
  assert.ok(s.coins>coinsBeforeGame);

  const restored=selectValidated(s,null,E.normalize);
  assert.ok(restored);
  assert.equal(restored.pets.length,2);
  assert.equal(restored.stats.hatched,2);
  assert.equal(restored.stats.bossWins,1);
  assert.equal(restored.stats.expeditions,1);
  assert.equal(restored.bossWins.sprout.pet,egg.id);
  assert.equal(restored.expeditions[expedition.id].claimed,true);
  assert.deepEqual(restored.pets.map(p=>p.id).sort(),s.pets.map(p=>p.id).sort());
});
