import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {content} from '../js/content.js';
import {displayArea} from '../js/academy.js';
import {incubationQuestions} from '../js/incubation.js';

const proposal = await readFile(new URL('../docs/pedagogy-r174.md', import.meta.url), 'utf8');

test('R174 documenta los diez saberes, objetivos, familias, progresión e IDs', () => {
  for (const phrase of [
    'Vectores y composición vectorial','Movimiento circular','Composición de movimientos',
    'Equilibrio traslacional y rotacional','Momento de fuerza y pares',
    'Momento lineal e impulso mecánico','Trabajo mecánico','Potencia y rendimiento',
    'Conservación y balances energéticos','Variables termodinámicas y transferencias de energía',
    'Progresión','Reutilización','Criterios de aceptación'
  ]) assert.ok(proposal.includes(phrase), 'Falta: ' + phrase);
  for (const id of ['cases18-24','academy-38','workshop17-46','reason16-60','depth14-3','bach12-6','curr-15']) {
    assert.ok(proposal.includes(id), 'ID no documentado: ' + id);
  }
  assert.match(proposal,/80 variantes de la misma plantilla/);
  assert.match(proposal,/40 variantes de una plantilla común/);
  assert.match(proposal,/No se crean, editan ni eliminan preguntas/);
});

test('R174 conserva los recuentos del banco y el área auditada', () => {
  const active=content.filter(q=>!q.retiredForProgression);
  const retired=content.filter(q=>q.retiredForProgression);
  const area=active.filter(q=>q.course==='1.º Bachillerato'&&displayArea(q)==='Física y Química');
  assert.equal(active.length,35897);
  assert.equal(retired.length,120);
  assert.equal(incubationQuestions.length,100);
  assert.equal(active.length+incubationQuestions.length,35997);
  assert.equal(area.length,821);
  assert.equal(area.filter(q=>q.subject==='Física').length,502);
  assert.equal(area.filter(q=>q.subject==='Química').length,319);
  assert.equal(new Set(content.map(q=>q.id)).size,content.length);
});
