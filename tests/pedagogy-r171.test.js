import test from 'node:test';
import assert from 'node:assert/strict';
import {individualReviews,summary} from '../scripts/pedagogy-r171.mjs';
import {content} from '../js/content.js';

test('R171 revisa individualmente por ID los 319 registros activos de Química de 1.º Bachillerato',()=>{
  assert.equal(summary.total,319);
  assert.equal(new Set(summary.ids).size,319);
  assert.equal(individualReviews.length,319);
  for(const r of individualReviews){
    const q=content.find(x=>x.id===r.id);
    assert.ok(q,'ID no localizado '+r.id);
    assert.equal(q.course,'1.º Bachillerato');
    assert.equal(q.subject,'Química');
    assert.ok(!q.retiredForProgression);
    assert.ok(r.prompt&&r.answer!==undefined&&r.explanation);
    assert.ok(r.clarity&&r.context&&r.difficulty&&r.diversity&&r.curriculum&&r.answerIntegrity);
  }
});

test('R171 documenta la cobertura por tema, formato y dificultad sin mutar el banco',()=>{
  assert.equal(Object.values(summary.byTopic).reduce((a,b)=>a+b,0),319);
  assert.equal(Object.values(summary.byType).reduce((a,b)=>a+b,0),319);
  assert.equal(Object.keys(summary.byTopic).length,5);
  assert.equal(Object.keys(summary.byType).length,4);
  assert.deepEqual([...new Set(individualReviews.map(x=>x.difficultyDeclared))],[1]);
  assert.equal(content.filter(q=>q.course==='1.º Bachillerato'&&q.subject==='Química'&&!q.retiredForProgression).length,319);
});
