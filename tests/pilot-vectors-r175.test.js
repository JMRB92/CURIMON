import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const markdown = await readFile(new URL('../docs/pilot-vectors-r175.md', import.meta.url), 'utf8');
const match = markdown.match(/```json\s*([\s\S]*?)\s*```/);
assert.ok(match, 'Falta el lote JSON');

const questions = JSON.parse(match[1]);
const expectedAnswers = [
  '12 m hacia el este',
  'Negativo',
  'Tienen igual módulo, pero son vectores distintos',
  '10',
  'F_x = 8,66 N; F_y = 5 N',
  '(7, 0)',
  '5 m',
  '10 N',
  '(0, 6) N',
  '4 N hacia el este',
  '20 m',
  'Un eje paralelo a la rampa y otro perpendicular a ella'
];

test('R175 contiene doce ítems piloto únicos y completos', () => {
  assert.equal(questions.length, 12);
  assert.equal(new Set(questions.map(q => q.id)).size, 12);
  assert.equal(new Set(questions.map(q => q.prompt)).size, 12);
  for (const q of questions) {
    assert.match(q.id, /^pilot-vec-r175-\d{2}$/);
    assert.ok(q.prompt.trim());
    assert.ok(q.topic.trim());
    assert.ok(q.explanation.trim());
    assert.ok(q.verification.trim());
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options).size, 4);
    assert.ok(Number.isInteger(q.answerIndex) && q.answerIndex >= 0 && q.answerIndex < 4);
    assert.equal(q.options[q.answerIndex], q.expected);
  }
});

test('R175 respeta la progresión de cuatro niveles y la variedad de representaciones', () => {
  for (const level of [1, 2, 3, 4]) {
    assert.equal(questions.filter(q => q.level === level).length, 3);
  }
  assert.ok(new Set(questions.map(q => q.representation)).size >= 8);
  assert.ok(questions.some(q => q.topic.includes('Descomposición')));
  assert.ok(questions.some(q => q.topic.includes('Resultante')));
  assert.ok(questions.some(q => q.topic.includes('dinámica')));
  assert.ok(questions.some(q => q.topic.includes('cinemática')));
});

test('R175 verifica respuestas numéricas y de componentes conocidas', () => {
  assert.deepEqual(questions.map(q => q.expected), expectedAnswers);
  const componentSum = [4 + 3, 2 + (-2)];
  assert.deepEqual(componentSum, [7, 0]);
  assert.equal(Math.hypot(6, 8), 10);
  assert.equal(Math.hypot(3, 4), 5);
  assert.equal(Math.hypot(6, 8) * 2, 20);
  assert.equal(10 - 6, 4);
  assert.equal(8 + (-8), 0);
  assert.equal(0 + 6 + 0, 6);
});

test('R175 mantiene explícita su condición de propuesta sin integración', () => {
  assert.match(markdown, /no integrada en el banco/i);
  assert.match(markdown, /no deben importarse/i);
  assert.match(markdown, /no modifica el inventario/i);
});
