import test from 'node:test';
import assert from 'node:assert/strict';
import {schoolContent} from '../js/school-content.js';
import {expanded} from '../js/expanded-content.js';
import {data16} from '../js/data16.js';
import {simulateProgression, collectionEconomy} from '../scripts/economy-simulation.mjs';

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
