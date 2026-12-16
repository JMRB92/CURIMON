import test from 'node:test';
import assert from 'node:assert/strict';
import {schoolContent} from '../js/school-content.js';
import {expanded} from '../js/expanded-content.js';
import {data16} from '../js/data16.js';
import {simulateProgression, collectionEconomy} from '../scripts/economy-simulation.mjs';
import {thirdEsoFrG} from '../js/final-eso3-fr-g.js';
import {fourthEsoFrK} from '../js/final-eso4-fr-k.js';
import {fourthEsoMathB} from '../js/final-eso4-mathb-b.js';
import {regional} from '../js/regional-content.js';
import {firstBachBioG} from '../js/final-bach1-bio-g.js';
import {firstBachAnalysisM} from '../js/final-bach1-analysis-m.js';
import {fresh, answerCare, miniReward, claimAll, buy, answerCorrect, validQuestion} from '../js/engine.js';
import {content} from '../js/content.js';
import {incubationQuestions} from '../js/incubation.js';
import {thresholds} from '../js/evolution.js';
import {subjects,affinityMap} from '../js/catalog.js';
import {routes} from '../js/evolution.js';

test('Infantil: enunciados visuales con artículo correcto y respuestas/IDs intactos', () => {
  const expected = [
    ['ev-school-1','¿Dónde está la manzana?',0],
    ['ev-school-2','¿Dónde está el gato?',1],
    ['ev-school-3','¿Dónde está el sol?',2],
    ['ev-school-4','¿Dónde está el círculo?',1],
    ['ev-school-5','¿Dónde está el pez?',0],
    ['ev-school-6','¿Dónde está la bicicleta?',1]
  ];
  for (const [id,prompt,answer] of expected) {
    const q = schoolContent.find(item => item.id === id);
    assert.ok(q, 'falta ' + id);
    assert.equal(q.prompt, prompt);
    assert.equal(q.answer, answer);
  }
  const singular = schoolContent.find(item => item.id === 'ev-school-7');
  const plural = schoolContent.find(item => item.id === 'ev-school-8');
  assert.equal(singular.explanation, 'Hay 1 punto.');
  assert.equal(plural.explanation, 'Hay 2 puntos.');
  for (let count = 1; count <= 10; count++) {
    const q = schoolContent.find(item => item.id === 'ev-school-' + (count + 6));
    assert.equal(q.explanation, 'Hay ' + count + (count === 1 ? ' punto.' : ' puntos.'));
  }
});

test('Inglés: el ejercicio de tercera persona tiene contexto y una única respuesta', () => {
  const q = expanded.find(item => item.id === 'b12-concept-3');
  assert.ok(q);
  assert.equal(q.answer, 1);
  assert.deepEqual(q.options, ['play','plays','playing']);
  assert.match(q.fact, /third person singular/i);
  assert.equal(q.options.filter(option => option === 'plays').length, 1);
});

test('Interpretación de datos: data16-11 contiene la tabla necesaria y respuesta verificable', () => {
  const q = data16.find(item => item.id === 'data16-11');
  assert.ok(q);
  assert.ok(q.visual?.headers?.length);
  assert.ok(q.visual?.rows?.length);
  assert.equal(q.options[q.answer], '6 €');
  assert.ok(q.visual.rows.some(row => row.includes(6) && row.includes(60)));
});

test('La economía de colección cubre las especies desbloqueables hasta nivel 80', () => {
  const result = collectionEconomy();
  assert.equal(result.speciesCount, 60);
  assert.equal(result.allSpeciesCost, 114500);
  assert.equal(result.byLevel80, 115000);
  assert.equal(result.surplusAt80, 500);
  assert.equal(result.allMilestones, 120000);
});

test('La reclamación real de hitos de colección abona exactamente 120.000 CURICOINS una sola vez', () => {
  const s = fresh();
  const p = {id:'collection-test',egg:false,reserve:false,hibernating:false,
    xp:thresholds[100],evolutions:[20,40,60,80,99],
    needs:{health:100,food:100,water:100,joy:100,energy:100},knowledge:{}};
  s.pets=[p]; s.active=p.id;
  const rewards = claimAll(s).filter(item => item.id.startsWith('collection-level-'));
  assert.deepEqual(rewards.map(item => item.id),
    ['collection-level-10','collection-level-20','collection-level-40','collection-level-80','collection-level-100']);
  assert.equal(rewards.reduce((sum,item)=>sum+item.coins,0),120000);
  assert.equal(s.coins,120000);
  const repeated = claimAll(s).filter(item => item.id.startsWith('collection-level-'));
  assert.deepEqual(repeated,[]);
  assert.equal(s.coins,120000);
});

test('La simulación de progresión es reproducible y refleja el coste de los hitos y puertas', () => {
  const conservative = simulateProgression(5, 1);
  const typical = simulateProgression(10, 2);
  const intensive = simulateProgression(20, 3);
  assert.equal(conservative.dailyCoins, 14);
  assert.equal(typical.dailyCoins, 29);
  assert.equal(intensive.dailyCoins, 89);
  assert.equal(conservative.dailyXpAtStart, 55);
  assert.equal(typical.dailyXpAtStart, 150);
  assert.equal(intensive.dailyXpAtStart, 500);
  assert.ok(conservative.milestones[5].activeDays > typical.milestones[5].activeDays);
  assert.ok(typical.milestones[5].activeDays > intensive.milestones[5].activeDays);
  assert.ok(simulateProgression(10, 2, 0).milestones[5].activeDays >
    simulateProgression(10, 2, 0.5).milestones[5].activeDays);
  assert.ok(simulateProgression(10, 2, 0.5).milestones[5].activeDays >
    simulateProgression(10, 2, 1).milestones[5].activeDays);
  assert.ok(typical.milestones[5].activeDays > 0);
});


test('Segunda Lengua Extranjera: francés correctamente identificado en 3.º y 4.º ESO', () => {
  for (const [course, bank] of [['3.º ESO', thirdEsoFrG], ['4.º ESO', fourthEsoFrK]]) {
    assert.equal(bank.length, 240);
    for (const q of bank) {
      assert.equal(q.course, course, q.id);
      assert.equal(q.subject, 'Francés', q.id);
      assert.equal(q.area, 'Segunda Lengua Extranjera', q.id);
      assert.ok(q.prompt && q.fact && q.explanation && q.source, q.id);
      assert.equal(new Set(q.options).size, q.options.length, q.id);
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, q.id);
    }
  }
  assert.ok(subjects.includes('Francés'));
  assert.equal(affinityMap.Francés, 'Humanidades');
  assert.equal(routes.Francés, 'Humanidades');
  const short = thirdEsoFrG.find(q => q.id === 'intensive-eso3-fr-g-108');
  assert.equal(short.prompt, 'Cette robe est ___.');
  assert.equal(short.options[short.answer], 'verte');
});

test('Matemáticas B: 186 preguntas con respuestas tipadas y ocho bloques temáticos', () => {
  assert.equal(fourthEsoMathB.length, 186);
  assert.equal(new Set(fourthEsoMathB.map(q => q.id)).size, 186);
  assert.equal(new Set(fourthEsoMathB.map(q => q.topic)).size, 8);
  assert.equal(fourthEsoMathB.filter(q => q.difficulty === 2).length, 42);
  assert.equal(fourthEsoMathB.filter(q => q.difficulty === 3).length, 144);
  const ladder = fourthEsoMathB.find(q => q.id === 'intensive-eso4-mathb-b-105');
  assert.match(ladder.prompt,/3 m de altura/);
  assert.match(ladder.prompt,/en metros/);
  assert.equal(ladder.answer,5);
  for (const q of fourthEsoMathB) {
    assert.equal(q.course, '4.º ESO', q.id);
    assert.equal(q.area, 'Matemáticas B', q.id);
    assert.ok(q.prompt && q.fact && q.explanation && q.source, q.id);
    if (q.type === 'choice') {
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, q.id);
      assert.equal(new Set(q.options).size, q.options.length, q.id);
    } else {
      assert.equal(q.type, 'number', q.id);
      assert.ok(Number.isFinite(q.answer), q.id);
    }
  }
});

test('Cuidados: cinco preguntas distintas entregan una sola recompensa y bloquean repetición diaria', () => {
  const s = fresh();
  const p = {id:'care-test',egg:false,reserve:false,hibernating:false,xp:thresholds[17],evolutions:[],needs:{health:100,food:40,water:100,joy:100,energy:100},knowledge:{},careProgress:{}};
  s.pets=[p]; s.active=p.id;
  const q = content.find(item => item.course === '1.º ESO' && item.type === 'choice');
  assert.ok(q);
  p.needs.food=100; // recurso completo: el objeto se guarda en inventario
  assert.ok(answerCare(s,p,q,q.answer,'apple'));
  assert.equal(s.inventory.apple,1);
  assert.equal(s.stats.cares,0);
  assert.equal(answerCare(s,p,q,q.answer,'apple'),null);
});

test('Minijuegos y misiones: máximo tres recompensas diarias y reclamación idempotente', () => {
  const s = fresh();
  const p = {id:'game-test',egg:false,reserve:false,hibernating:false,xp:thresholds[17],evolutions:[],needs:{health:100,food:100,water:100,joy:50,energy:100},knowledge:{}};
  s.pets=[p]; s.active=p.id;
  assert.equal(miniReward(s,p,'calc','Matemáticas'),true);
  assert.equal(miniReward(s,p,'circuit','Tecnología'),true);
  assert.equal(miniReward(s,p,'chemical','Química'),true);
  assert.equal(miniReward(s,p,'geo','Geografía'),false);
  assert.equal(s.stats.games,3);
  assert.equal(s.coins,9);
  const claimed = claimAll(s);
  assert.ok(claimed.some(x => x.id === 'game'));
  assert.ok(claimed.some(x => x.id === 'collection-level-10'));
  const coins = s.coins;
  assert.deepEqual(claimAll(s),[]);
  assert.equal(s.coins,coins);
});

test('Compras de cuidados repetibles y artículos de decoración no duplicables', () => {
  const s=fresh(); s.coins=100;
  assert.equal(buy(s,'apple'),true);
  assert.equal(buy(s,'apple'),true);
  assert.equal(s.inventory.apple,2);
  assert.equal(buy(s,'hat'),true);
  assert.equal(buy(s,'hat'),false);
});


test('Banco completo: estructura válida, respuesta aceptada y opciones no duplicadas', () => {
  assert.equal(content.filter(q => !q.retiredForProgression).length, 35897);
  assert.equal(incubationQuestions.length, 100);
  assert.equal(content.filter(q => !q.retiredForProgression).length + incubationQuestions.length, 35997);
  const ids = new Set();
  for (const q of content) {
    assert.ok(!ids.has(q.id), 'ID duplicado: ' + q.id);
    ids.add(q.id);
    assert.ok(validQuestion(q), 'Estructura incompatible: ' + q.id);
    assert.equal(answerCorrect(q, q.answer), true, 'El motor rechaza la respuesta almacenada: ' + q.id);
    if (q.type === 'choice' || q.type === 'boolean') {
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, q.id);
      assert.equal(new Set(q.options).size, q.options.length, q.id);
    }
    if (q.type === 'number') assert.ok(Number.isFinite(q.answer), q.id);
    if (q.type === 'text') assert.equal(typeof q.answer, 'string', q.id);
  }
});


test('Optativa de francés: materia correcta en los cuatro cursos de ESO', () => {
  const french = regional.filter(q => q.area === 'Segunda Lengua Extranjera');
  assert.equal(french.length,4);
  assert.deepEqual(french.map(q => q.course),['1.º ESO','2.º ESO','3.º ESO','4.º ESO']);
  for (const q of french) assert.equal(q.subject,'Francés',q.id);
});

test('Biología y Música: explicaciones científicas y acústicas suficientes', () => {
  const viroid = firstBachBioG.find(q => q.id === 'intensive-bach1-bio-g-178');
  assert.match(viroid.explanation,/ARN infecciosos sin cápside/i);
  assert.match(viroid.explanation,/planta hospedadora/i);
  const timbre = firstBachAnalysisM.find(q => q.id === 'intensive-bach1-analysis-m-271');
  assert.match(timbre.explanation,/misma altura e intensidad/i);
  assert.match(timbre.explanation,/espectro/i);
});
