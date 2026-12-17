import test from 'node:test';
import assert from 'node:assert/strict';
import {content} from '../js/content.js';
import {catalog} from '../js/academy.js';
import {result} from '../scripts/pedagogy-audit-r161.mjs';\nimport {curriculumScopeById} from '../js/curriculum-r164.js';

test('R162: las 120 preguntas complementarias de 4.º ESO tienen adscripción A/B individual y trazable',()=>{
  const rows=content.filter(q=>q.course==='4.º ESO'&&q.subject==='Matemáticas'&&/^academy-/.test(q.id)&&['Proporcionalidad','Ecuaciones'].includes(q.topic));
  assert.equal(rows.length,120);
  const a=rows.filter(q=>q.topic==='Proporcionalidad');
  const b=rows.filter(q=>q.topic==='Ecuaciones');
  assert.equal(a.length,60);
  assert.equal(b.length,60);
  assert.ok(a.every(q=>q.area==='Matemáticas A'));
  assert.ok(b.every(q=>q.area==='Matemáticas B'));\n  assert.ok(a.every(q=>curriculumScopeById[q.id]?.scope==='A'&&curriculumScopeById[q.id]?.basis.includes('A.5.4.1')));\n  assert.ok(b.every(q=>curriculumScopeById[q.id]?.scope==='A/B'&&curriculumScopeById[q.id]?.basis.includes('Matemáticas A y B')));\n  assert.ok(rows.every(q=>!Object.hasOwn(q,'curriculumScope')&&!Object.hasOwn(q,'curriculumBasis')),'La evidencia curricular no altera los registros históricos');
  assert.equal(new Set(rows.map(q=>q.id)).size,120);
  assert.ok(catalog.some(q=>q.course==='4.º ESO'&&q.name==='Matemáticas A'));
  assert.ok(catalog.some(q=>q.course==='4.º ESO'&&q.name==='Matemáticas B'));
  for(let n=1;n<=60;n++){
    const x=n+2,y=n%7+2,z=n%5+2;
    const id=71+22*(n-1);
    const prop=rows.find(q=>q.id==='academy-'+id);
    const equation=rows.find(q=>q.id==='academy-'+(id+1));
    assert.ok(prop&&equation, 'Faltan IDs de la pareja '+n);
    assert.equal(prop.prompt,'Un lote de '+y+' paquetes cuesta '+x*y+' €. ¿Cuánto cuestan '+(y+z)+' paquetes?');
    assert.equal(prop.answer,x*(y+z));
    assert.equal(prop.area,'Matemáticas A');
    assert.equal(equation.prompt,'Resuelve '+y+'(x + '+z+') = '+y*(x+z)+'.');
    assert.equal(equation.answer,x);
    assert.equal(equation.area,'Matemáticas B');\n    assert.equal(equation.curriculumScope,'A/B');
  }
  assert.equal(result.flags['curriculum-route']||0,0);\n
});
