import test from 'node:test';
import assert from 'node:assert/strict';
import {result,rows} from '../scripts/pedagogy-audit-r161.mjs';
import {content as bank} from '../js/content.js';
import {incubationQuestions} from '../js/incubation.js';
import {displayArea,assignArea,catalog} from '../js/academy.js';

test('R161: la auditoría individual recorre todos los registros activos sin alterar el banco',()=>{
  assert.equal(result.active,bank.filter(q=>!q.retiredForProgression).length+incubationQuestions.length);
  assert.equal(result.active,35997);
  assert.equal(result.screenedRecords,35997);
  assert.equal(result.humanReviewedRecords,0);
  assert.equal(result.activeContent,35897);
  assert.equal(result.incubation,100);
  assert.ok(result.screenedWithoutFlags+result.flaggedRecords===result.active);
  assert.ok(rows.every(row=>typeof row.id==='string'&&row.id.length>0&&row.kind));
  assert.equal(new Set([...bank.map(q=>q.id),...incubationQuestions.map(q=>q.id)]).size,bank.length+incubationQuestions.length);
});

test('R161: los hallazgos quedan clasificados por tipo y no provocan reescrituras',()=>{
  const routeFindings=rows.filter(row=>row.kind==='curriculum-route');
  assert.equal(result.flags['curriculum-route']||0,120);
  assert.equal(result.flaggedRecords,120);
  assert.ok(routeFindings.every(row=>row.course==='4.º ESO'&&row.subject==='Matemáticas'),
    'Las 120 preguntas A/B no clasificadas se conservan pendientes, sin asignación arbitraria.');
  assert.ok(result.diversityWarnings>0);
  assert.ok(result.diversity.some(row=>row.course==='4.º ESO'&&row.subject==='Lengua'));
  assert.ok(result.flaggedRecords<=result.active);
  assert.ok(result.diversityWarnings>=0);
  assert.ok(rows.every(row=>typeof row.prompt==='string'&&Array.isArray(row.options)));
  assert.ok(!rows.some(row=>row.id==='ev-school-8'&&row.kind==='prompt-duplicate'));
  assert.ok(!rows.some(row=>row.id==='sixth-162'&&row.kind==='item-duplicate'));
  assert.ok(!rows.some(row=>row.id==='sixth-202'&&row.kind==='item-duplicate'));
  assert.ok(!rows.some(row=>row.id==='ev-school-465'&&row.kind==='curriculum-route'));
  assert.ok(!rows.some(row=>row.id==='bach12-8'&&row.kind==='unit-review'));
  assert.ok(!rows.some(row=>row.id==='intensive-eso4-matha-a-010'&&row.kind==='unit-review'));
  assert.ok(!rows.some(row=>row.id==='intensive-bach1-av-p-191'&&row.kind==='unit-review'));
  const caseSensitiveDistractors=['coverage15-34','cases18-18','final-ingles-date-punctuation','final-lengua1-ort-07','final-lengua1-ort-09','final-lengua2-mayus-titulo','intensive-eso3-lengua-d-168','intensive-eso3-lengua-d-169','intensive-eso4-lengua-f-119','intensive-bach1-bio-g-143'];
  assert.ok(rows.every(row=>!caseSensitiveDistractors.includes(row.id)||!['duplicate-distractor','answer-ambiguous'].includes(row.kind)));
  assert.ok(!rows.some(row=>row.id==='ev-school-7'&&row.kind==='prompt-clarity'));
  assert.ok(!rows.some(row=>row.id==='ev-school-1'&&row.kind==='duplicate-distractor'));
  const curriculumFixes=['ai01','phy01','phy02','chem01','tech01','tech02','tech03','eco01','fil01','gen01'];
  assert.ok(rows.every(row=>!curriculumFixes.includes(row.id)||row.kind!=='curriculum-route'));
});

test('R161: las rutas de Matemáticas A/B y las optativas de Bachillerato son explícitas',()=>{
  const mathA=bank.filter(q=>q.id.startsWith('intensive-eso4-matha-a-'));
  const mathB=bank.filter(q=>q.id.startsWith('intensive-eso4-mathb-b-'));
  assert.ok(mathA.length>0);
  assert.ok(mathB.length>0);
  assert.ok(mathA.every(q=>displayArea(q)==='Matemáticas A'));
  assert.ok(mathB.every(q=>displayArea(q)==='Matemáticas B'));
  assert.equal(assignArea({id:'intensive-eso4-mathb-b-001',course:'4.º ESO',subject:'Matemáticas'}),'Matemáticas B');
  assert.ok(catalog.some(row=>row.course==='1.º Bachillerato'&&row.name==='Inteligencia Artificial'&&row.route==='Optativas de centro'));
  assert.ok(catalog.some(row=>row.course==='1.º Bachillerato'&&row.name==='Competencia digital'&&row.route.includes('transversal')));
  assert.equal(result.flags['curriculum-route']||0,120);
});
