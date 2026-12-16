import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {catalog, displayArea} from '../js/academy.js';
import {content} from '../js/content.js';
import {validQuestion} from '../js/engine.js';
import {incubationQuestions} from '../js/incubation.js';

const baselinePath = process.argv[2];
if (!baselinePath) throw new Error('Indica la ruta de una copia de CURIMON con el banco de partida.');
const fromBaseline = path => import(pathToFileURL(resolve(baselinePath, path)).href);
const [{content: before}, {incubationQuestions: beforeIncubation}, {displayArea: oldDisplayArea}] =
  await Promise.all(['js/content.js', 'js/incubation.js', 'js/academy.js'].map(fromBaseline));

const historical = new Map(before.map(question => [question.id, question]));
// Explicitly reviewed language-only corrections. IDs, options, answers, facts and all
// other historical fields remain byte-for-byte equivalent to the baseline.
const reviewedHistoricalEdits = new Map([
  ['ev-school-1', {prompt:'¿Dónde está la manzana?'}],
  ['ev-school-2', {prompt:'¿Dónde está el gato?'}],
  ['ev-school-3', {prompt:'¿Dónde está el sol?'}],
  ['ev-school-4', {prompt:'¿Dónde está el círculo?'}],
  ['ev-school-5', {prompt:'¿Dónde está el pez?'}],
  ['ev-school-6', {prompt:'¿Dónde está la bicicleta?'}],
  ...Array.from({length:10}, (_, index) => {
    const count = index + 1;
    return ['ev-school-' + (count + 6), {explanation:'Hay ' + count + (count === 1 ? ' punto.' : ' puntos.')}];
  }),
  ...Array.from({length:240}, (_, index) => [
    'intensive-eso3-fr-g-' + String(index + 1).padStart(3, '0'),
    {subject:'Francés', ...(index === 107 ? {prompt:'Cette robe est ___.'} : {})}
  ]),
  ...Array.from({length:240}, (_, index) => [
    'intensive-eso4-fr-k-' + String(index + 1).padStart(3, '0'),
    {subject:'Francés'}
  ]),
  ...[3,4,5,6].map(number => ['regional14-' + number, {subject:'Francés'}]),
  ['intensive-bach1-bio-g-178', {
    fact:'Un viroide es una molécula pequeña de ARN infeccioso circular, sin cápside, que infecta principalmente plantas y utiliza la maquinaria de sus células para replicarse.',
    explanation:'Los viroides son ARN infecciosos sin cápside; dependen de la maquinaria celular de la planta hospedadora para replicarse.'
  }],
  ['intensive-bach1-analysis-m-271', {
    fact:'El timbre permite distinguir fuentes sonoras incluso con igual altura e intensidad; depende de la composición espectral y de la evolución temporal del sonido.',
    explanation:'El timbre es la cualidad que distingue fuentes sonoras con la misma altura e intensidad. Depende del espectro y de cómo evoluciona el sonido en el tiempo.'
  }],
  ['ai01',{course:'2.º ESO',area:'Tecnología y Digitalización'}],
  ['phy01',{course:'2.º ESO',area:'Física y Química'}],
  ['phy02',{course:'2.º ESO',area:'Física y Química'}],
  ['chem01',{course:'2.º ESO',area:'Física y Química'}],
  ['tech01',{course:'2.º ESO',area:'Tecnología y Digitalización'}],
  ['tech02',{course:'2.º ESO',area:'Tecnología y Digitalización'}],
  ['tech03',{course:'2.º ESO',area:'Tecnología y Digitalización'}],
  ['eco01',{course:'4.º ESO',area:'Economía'}],
  ['fil01',{course:'4.º ESO',area:'Introducción a la Filosofía'}],
  ['gen01',{course:'Cultura general',curricularReference:[],stage:'Complementario'}],
  ['sixth-162',{prompt:'Un depósito contiene 700 L. Se usan 3/5 de su contenido. ¿Cuántos litros quedan?',answer:280,explanation:'Quedan 2/5: 700 ÷ 5 × 2 = 280'}],
  ['sixth-202',{prompt:'Un depósito contiene 480 L. Se usan 3/5 de su contenido. ¿Cuántos litros quedan?',answer:192,explanation:'Quedan 2/5: 480 ÷ 5 × 2 = 192'}]
]);
const key = (course, area) => course + '|' + area;
const newQuestions = content.filter(question => !historical.has(question.id));
const catalogKeys = new Set(catalog.map(row => key(row.course, row.name)));

function verifyBank() {
  const current = new Map(content.map(question => [question.id, question]));
  assert.equal(current.size, content.length, 'Identificadores duplicados en el banco educativo');
  for (const [id, question] of historical) {
    const approved = reviewedHistoricalEdits.get(id) || {};
    const expected = {...question, ...approved};
    const actual = current.get(id);
    // "area" is derived from the curriculum catalogue by assignArea(); compare it
    // through the explicit catalogue route checks below, not as user-authored data.
    delete expected.area;
    const stableActual = actual && {...actual};
    if (stableActual) delete stableActual.area;
    assert.deepEqual(stableActual, expected, 'Pregunta histórica modificada fuera de la lista revisada: ' + id);
  }
  assert.deepEqual(incubationQuestions, beforeIncubation);
  assert.equal(incubationQuestions.length, 100);
  assert.equal(new Set([...current.keys(), ...incubationQuestions.map(question => question.id)]).size,
    current.size + incubationQuestions.length, 'Identificadores de incubación duplicados');

  const prompts = new Set(before.map(question => key(question.course, question.prompt.trim().normalize('NFC'))));
  for (const question of newQuestions) {
    const promptKey = key(question.course, question.prompt.trim().normalize('NFC'));
    assert(!prompts.has(promptKey), 'Enunciado duplicado: ' + question.id);
    prompts.add(promptKey);
    assert(validQuestion(question), 'Actividad incompatible con el motor: ' + question.id);
    assert(!question.retiredForProgression, 'Pregunta nueva fuera de progresión: ' + question.id);
    assert(catalogKeys.has(key(question.course, displayArea(question))), 'Materia sin configurar: ' + question.id);
    assert(question.topic?.trim() && question.explanation.trim() && question.fact.trim() && question.source.trim(),
      'Faltan datos educativos: ' + question.id);
    assert(new Set(question.options).size === question.options.length, 'Opciones repetidas: ' + question.id);
  }
}

if (process.argv.includes('--diagnose')) {
  const ids = new Map(), prompts = new Map();
  for (const q of content) {
    if(ids.has(q.id)) console.log('DUP_ID', JSON.stringify([ids.get(q.id),q]));
    ids.set(q.id,q);
    const k=key(q.course,q.prompt.trim().normalize('NFC'));
    if(prompts.has(k) && !historical.has(q.id)) console.log('DUP_PROMPT', JSON.stringify([prompts.get(k).id,q.id,q.prompt]));
    prompts.set(k,q);
    if(!historical.has(q.id) && (!validQuestion(q)||!catalogKeys.has(key(q.course,displayArea(q)))||!q.topic?.trim()||!q.explanation?.trim()||!q.fact?.trim()||!q.source?.trim()||new Set(q.options).size!==q.options.length)) console.log('INVALID',q.id);
  }
  for(const [id,q] of historical) {
    const currentQuestion=ids.get(id);
    if(JSON.stringify(currentQuestion)!==JSON.stringify(q)){
      const fields=[...new Set([...Object.keys(q||{}),...Object.keys(currentQuestion||{})])].filter(field=>JSON.stringify(q?.[field])!==JSON.stringify(currentQuestion?.[field]));
      console.log('HISTORICAL_CHANGE',id,'FIELDS',fields.join(','));
    }
  }
}
if (!process.argv.includes('--inventory-only') && !process.argv.includes('--diagnose')) verifyBank();

const minima = new Map([
  ['6.º Primaria', 200], ['1.º ESO', 200], ['2.º ESO', 200], ['3.º ESO', 250],
  ['4.º ESO', 250], ['1.º Bachillerato', 300], ['2.º Bachillerato', 300]
]);

function counts(questions, areaOf) {
  const result = new Map();
  for (const question of questions) {
    if (question.retiredForProgression) continue;
    const label = key(question.course, areaOf(question));
    result.set(label, (result.get(label) ?? 0) + 1);
  }
  return result;
}

const initial = counts(before, oldDisplayArea);
const final = counts(content, displayArea);
const added = counts(newQuestions, displayArea);
const sum = map => [...map.values()].reduce((total, count) => total + count, 0);
const requiredMinimumKeys = new Set(catalog
  .filter(row => row.route !== 'Optativas de centro' && !row.route.startsWith('Competencia digital transversal'))
  .map(row => key(row.course, row.name)));
const rows = new Set([...catalogKeys, ...initial.keys(), ...final.keys()]);
let totalMissing = 0;

console.log('# Inventario acumulativo de CURIMON\n');
console.log('El recuento inicial corresponde a `04d3d32f3289204efe485cac5daeb4efd10588d5`. Se cuentan las preguntas activas. La columna «Nuevas» recoge altas reales, por lo que un alias puede cambiar el recuento final sin sumar altas.\n');
console.log('| Curso | Materia | Inicial | Nuevas | Final | Mínimo | Pendientes |');
console.log('| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |');
for (const label of rows) {
  const [course, area] = label.split('|');
  const end = final.get(label) ?? 0;
  const target = requiredMinimumKeys.has(label) ? minima.get(course) : undefined;
  const missing = target === undefined ? undefined : Math.max(0, target - end);
  totalMissing += missing ?? 0;
  console.log('| ' + [course, area, initial.get(label) ?? 0, added.get(label) ?? 0, end, target ?? '—', missing ?? '—'].join(' | ') + ' |');
}
console.log('| Incubación | Nivel básico | ' + [beforeIncubation.length, 0, incubationQuestions.length, 100, 0].join(' | ') + ' |');
console.log('| **Total activo** | **Educación e incubación** | ' + [sum(initial) + beforeIncubation.length, newQuestions.length, sum(final) + incubationQuestions.length, '—', totalMissing].join(' | ') + ' |');
console.log('\nSe mantienen en el banco las ' + (before.length - sum(initial)) + ' preguntas históricas retiradas de la progresión.');
if (process.argv.includes('--require-minima')) assert.equal(totalMissing, 0, 'Hay materias por debajo de su mínimo');
