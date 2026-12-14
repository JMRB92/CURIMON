import test from 'node:test';
import assert from 'node:assert/strict';
import {makeElectricityQuestion,advancedGames} from '../js/advanced-games.js';
import {choose,correct,newGame} from '../js/minigames.js';

test('Doce plantillas de electricidad: 960 variantes con soluciones, unidades y distractores comprobados',()=>{

const models={
 serie:[({a,b,c})=>a+b+c,({a,b,v})=>v/(a+b)],
 paralelo:[({a,b})=>1/(1/a+1/b),({a,b,v})=>v/a+v/b],
 mixto:[({a,b,c})=>a+1/(1/b+1/c),({a,b,c,v})=>v/(a+1/(1/b+1/c))],
 ohm:[({r,i})=>r*i,({v,i})=>v/i],
 potencia:[({v,i})=>v*i,({r,i})=>i**2*r],
 energia:[({w,h})=>w*h,({w,h})=>w*h/1000]
};
for(const [family,formulas] of Object.entries(models))for(const [template,expected] of formulas.entries()){
 const prompts=new Set(),answers=new Set();
 let seed=309;
 const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
 for(let i=0;i<80;i++){
  const q=makeElectricityQuestion({family,template,random});
  const solved=expected(q.electricity.data);
  assert.ok(Math.abs(q.electricity.solution-solved)<1e-8,q.prompt);
  const number=Number(q.options[q.answer[0]].split(' ')[0].replace(',','.'));
  assert.ok(Math.abs(number-solved)<1e-8,q.prompt);
  assert.equal(q.options.length,4);
  assert.equal(new Set(q.options).size,4);
  assert.ok(q.explanation.includes(q.electricity.unit));
  prompts.add(q.prompt);answers.add(number);
 }
 assert.ok(prompts.size>=5,family+' '+template);
 assert.ok(answers.size>=5,family+' '+template);
}

});

test('El laboratorio conserva el ID y presenta las seis familias desde el minijuego existente',()=>{
 const game=advancedGames.find(g=>g.id==='adv-circuitseries');
 assert.equal(game.minLevel,23);
 assert.equal(advancedGames.filter(g=>g.id==='adv-circuitseries').length,1);
 const seen=new Set();
 const nativeRandom=Math.random;
 let seed=309;
 Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
 try{
 for(let i=0;i<120;i++){
  const exercise=newGame(game.id,23,i);
  seen.add(exercise.electricity.family);
  choose(exercise,exercise.answer[0]);
  assert.ok(correct(exercise));
 }
 }finally{Math.random=nativeRandom;}
 assert.deepEqual([...seen].sort(),['energia','mixto','ohm','paralelo','potencia','serie']);
});
