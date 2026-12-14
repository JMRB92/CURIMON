import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../js/engine.js';
import * as R from '../js/evolution.js';

function setup() {
  const s=E.fresh();
  E.setSchedule(s,'daily');
  const p=E.addEgg(s,'nature');
  return {s,p};
}

test('Cada nivel nuevo da cinco monedas junto al premio normal, sin duplicarlas al cargar',()=>{
  let {s,p}=setup();
  p.egg=false;
  assert.equal(E.gain(s,p,R.thresholds[3],2),'¡Nivel 3!');
  assert.equal(s.coins,12);
  assert.equal(p.levelRewardThrough,3);
  assert.equal(p.levelRewardsEarned,2);
  s=E.normalize(JSON.parse(JSON.stringify(s)));
  p=s.pets[0];
  assert.equal(E.gain(s,p,1,0),'');
  assert.equal(s.coins,12);
  p.xp=R.thresholds[2];
  E.gain(s,p,R.thresholds[3]-R.thresholds[2],0);
  assert.equal(s.coins,12);
  E.gain(s,p,R.thresholds[4]-R.thresholds[3],0);
  assert.equal(s.coins,17);
});

test('Incubación no paga premio de nivel; una copia anterior tampoco cobra por sus niveles previos',()=>{
  let {s,p}=setup();
  for(let i=0;i<5;i++){
    const q=E.pickIncubation(p);
    E.reward(s,p,q,{kind:'egg'});
  }
  assert.equal(E.level(p),1);
  assert.equal(s.coins,0);
  p.xp=R.thresholds[7];
  s.coins=37;
  s=E.normalize(JSON.parse(JSON.stringify(s)));
  p=s.pets[0];
  assert.equal(p.levelRewardThrough,7);
  assert.equal(s.coins,37);
  E.gain(s,p,R.thresholds[8]-p.xp,0);
  assert.equal(s.coins,42);
});

test('El nivel recuperado de la nube no vuelve a pagar monedas',()=>{
  const {s,p}=setup();
  p.egg=false;
  E.gain(s,p,R.thresholds[2],0);
  assert.equal(s.coins,5);
  p.xp=R.thresholds[10]; // Recuperación sincroniza XP sin pasar por gain.
  E.gain(s,p,0,0);
  assert.equal(s.coins,5);
  E.gain(s,p,R.thresholds[11]-p.xp,0);
  assert.equal(s.coins,10);
});

test('Una puerta evolutiva paga el nuevo nivel cuando se desbloquea, no al acumular la XP',()=>{
  const {s,p}=setup();
  p.egg=false;
  p.xp=R.thresholds[20];
  E.gain(s,p,R.thresholds[21]-p.xp,0);
  assert.equal(E.level(p),20);
  assert.equal(s.coins,0);
  let finish;
  for(let i=0;i<80&&E.level(p)===20;i++){
    const q=E.pick(s,{exclude:p.gateAnswers[20]||[],gate:true});
    assert.ok(q);
    finish=E.reward(s,p,q,{kind:'gate'});
  }
  assert.equal(E.level(p),21);
  assert.equal(s.coins,5);
  assert.match(finish,/5 CURICOINS/);
  assert.equal(E.normalize(s).coins,5);
});
