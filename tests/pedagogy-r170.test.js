import test from 'node:test';
import assert from 'node:assert/strict';
import {individualReviews,summary} from '../scripts/pedagogy-r170.mjs';
import {content} from '../js/content.js';

test('R170 revisa individualmente por ID los 440 ejercicios activos de Matemáticas de Primaria',()=>{
  assert.equal(summary.total,440);
  assert.deepEqual(summary.byCourse,{'1.º Primaria':64,'2.º Primaria':64,'3.º Primaria':104,'4.º Primaria':104,'5.º Primaria':104});
  assert.equal(new Set(summary.ids).size,440);
  assert.equal(individualReviews.length,440);
  for(const r of individualReviews){
    const q=content.find(x=>x.id===r.id);
    assert.ok(q,'ID no localizado '+r.id);
    assert.equal(q.subject,'Matemáticas');
    assert.ok(!q.retiredForProgression);
    assert.equal(r.decision,'Sin defecto aritmético o de claridad demostrado; no modificar pregunta, respuesta ni explicación.');
    assert.ok(r.clarity&&r.context&&r.difficulty&&r.diversity&&r.curriculum&&r.arithmetic);
  }
});

test('R170 identifica el alcance curricular y la cobertura real de cada curso',()=>{
  assert.deepEqual(summary.byFamily,{'suma directa':24,'resta contextualizada con fichas':200,'multiplicación directa':48,'perímetro de rectángulo':120,'división exacta':24});
  assert.ok(individualReviews.filter(x=>x.family==='perímetro de rectángulo').every(x=>x.course.startsWith('3.º')||x.course.startsWith('4.º')||x.course.startsWith('5.º')));
  assert.ok(individualReviews.filter(x=>x.family==='suma directa').every(x=>x.course.startsWith('1.º')||x.course.startsWith('2.º')));
  assert.ok(individualReviews.filter(x=>x.family==='división exacta').every(x=>x.course.startsWith('5.º')));
});
