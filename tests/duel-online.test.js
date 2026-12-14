import test from 'node:test';
import assert from 'node:assert/strict';
import {advance,finish,validBuild,damage,abandonmentCoins,recommendedBuild} from '../js/duel-rules.js';

const a={attack:8,defense:4,life:8}, b={attack:5,defense:6,life:9};
const room=()=>({status:'playing',players:[{uid:'a',build:a},{uid:'b',build:b}],
  hp:[8,9],answers:[null,null],round:0,hits:0,roundEndsAt:6000,endsAt:60000});

test('El reparto exige exactamente 20 puntos, incluidos al menos 5 de vida',()=>{
  assert.equal(validBuild(a),true);
  assert.equal(validBuild(b),true);
  assert.equal(validBuild({attack:9,defense:7,life:4}),false);
  assert.equal(validBuild({attack:8,defense:4,life:9}),false);
  assert.equal(damage(a,b),2);
  assert.equal(damage(b,a),1);
});

test('Hay daño solo si acierta uno y el KO abona diez monedas',()=>{
  const game=room();
  game.answers=[true,true];
  advance(game,800);
  assert.deepEqual(game.hp,[8,9]);
  game.hp[1]=2;
  game.answers=[true,false];
  advance(game,1250);
  assert.equal(game.status,'finished');
  assert.equal(game.winner,'a');
  assert.deepEqual(game.coins,[10,0]);
});

test('El minuto o las diez preguntas cierran con empate y un punto de daño',()=>{
  const clock=room();
  advance(clock,5999);
  assert.equal(clock.round,0);
  advance(clock,60000);
  assert.deepEqual(clock.hp,[7,8]);
  assert.deepEqual(clock.coins,[2,2]);
  const questions=room();
  questions.round=9;
  questions.answers=[false,false];
  advance(questions,2000);
  assert.equal(questions.status,'finished');
  assert.equal(questions.outcome,'draw');
  assert.deepEqual(questions.hp,[7,8]);
});

test('Abandono: vida intacta da cero y se redondea hacia abajo',()=>{
  const full=room();
  finish(full,'abandon','a',1);
  assert.deepEqual(full.coins,[0,0]);
  assert.equal(abandonmentCoins(45,100),5);
  const damaged=room();
  damaged.hp[1]=4;
  finish(damaged,'abandon','a',1);
  assert.deepEqual(damaged.coins,[5,0]);
});

test('Los cinco repartos iniciales son distintos y válidos',()=>{
  const builds=[0,1,2,3,4].map(recommendedBuild);
  assert.ok(builds.every(validBuild));
  assert.equal(new Set(builds.map(build=>JSON.stringify(build))).size,5);
});
