import test from 'node:test';
import assert from 'node:assert/strict';
import {individualReviews,summary} from '../scripts/pedagogy-r171.mjs';
import {content} from '../js/content.js';

test('R171 revisa individualmente por ID los 319 registros activos de Química de 1.º Bachillerato',()=>{
  assert.equal(summary.total,319);
  assert.equal(new Set(summary.ids).size,319);
  assert.equal(individualReviews.length,319);
  assert.equal(summary.verifiedAnswers,319);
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

test('R171 identifica la cobertura real, las plantillas repetidas y la ausencia del bloque orgánico',()=>{
  assert.deepEqual(summary.byTopic,{'Cinética':1,'Disoluciones':40,'Enlace':3,'Estequiometría':195,'Gases':80});
  assert.deepEqual(summary.byType,{choice:4,match:1,multi:1,number:313});
  assert.deepEqual(summary.byDeclaredDifficulty,{'3':319});
  assert.deepEqual(summary.byCurriculum,{'A · Enlace químico y estructura de la materia':3,'B · Reacciones químicas':315,'Contenido complementario: no identificado expresamente en los saberes básicos A–C de 1.º Bachillerato':1});
  assert.deepEqual(summary.byFamily,{
    'Cantidad de sustancia: n=m/M':133,
    'Cinética: orden de reacción':1,
    'Enlace iónico':1,
    'Estequiometría de reacción: 2H₂+O₂→2H₂O':60,
    'Ley de Boyle: P₁V₁=P₂V₂':80,
    'Molaridad: c=n/V':40,
    'Polaridad molecular':1,
    'Rendimiento porcentual':1,
    'Tipos de enlace e interacción':1,
    'Conservación de átomos y proporción molar':1
  });
  assert.equal(content.filter(q=>q.course==='1.º Bachillerato'&&q.subject==='Química'&&!q.retiredForProgression).length,319);
});
