import test from 'node:test';
import assert from 'node:assert/strict';
import {individualReviews,summary} from '../scripts/pedagogy-r172.mjs';
import {content} from '../js/content.js';
import {displayArea} from '../js/academy.js';

test('R172 identifica todos los IDs activos de Física de 1.º Bachillerato sin inferirlos por resta',()=>{
  const selected=content.filter(q=>q.course==='1.º Bachillerato'&&q.subject==='Física'&&displayArea(q)==='Física y Química'&&!q.retiredForProgression);
  assert.equal(summary.total,selected.length);\n  assert.equal(summary.total,502);\n  assert.equal(summary.areaTotal,821);\n  assert.deepEqual(summary.byAreaSubject,{Física:502,Química:319});
  assert.equal(new Set(summary.ids).size,summary.total);
  assert.equal(summary.verifiedAnswers,summary.total);
  assert.ok(summary.total>0);
  assert.equal(summary.byTopic.Cinemática,175);
  assert.equal(summary.byTopic.Movimiento,81);
  assert.equal(summary.byTopic.Dinámica,124);
  assert.equal(summary.byTopic.Energía,41);
  assert.equal(summary.byTopic['Conservación de energía'],80);
  assert.equal(summary.byTopic['Mecánica clásica'],1);
  for(const r of individualReviews){
    const q=selected.find(x=>x.id===r.id);
    assert.ok(q,'ID no localizado: '+r.id);
    assert.equal(q.prompt,r.prompt);
    assert.equal(q.answer,r.answer);
    assert.equal(q.explanation,r.explanation);
    assert.ok(r.block&&r.evidence&&r.curricularAssessment&&r.decision);
  }
});

test('R172 mantiene intactas las preguntas: auditoría documental, sin reescritura',()=>{
  for(const r of individualReviews){
    const q=content.find(x=>x.id===r.id);
    assert.equal(q.subject,'Física');
    assert.equal(q.course,'1.º Bachillerato');
    assert.ok(!q.retiredForProgression);
    assert.ok(['number','choice','multi','match'].includes(q.type));
  }
});
