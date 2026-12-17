import test from 'node:test';
import assert from 'node:assert/strict';
import {result} from '../scripts/pedagogy-audit-r161.mjs';
import {schoolContent} from '../js/school-content.js';
import {incubationQuestions} from '../js/incubation.js';

test('R169 conserva y clasifica los 28 avisos de diversidad sin convertir heurísticas en defectos',()=>{
  assert.equal(result.active,35997);
  assert.equal(result.diversityWarnings,28);
  const rows=new Map(result.diversity.map(x=>[x.course+'|'+x.subject,x]));
  const expected=[
    ['Cultura general','Cultura general',14,4,1,1],
    ['4.º ESO','Lengua',250,25,1,2],
    ['3.º ESO','Inglés',259,32,1,3],
    ['1.º Bachillerato','Inteligencia artificial',14,5,1,3],
    ['Infantil','Matemáticas',10,1,1,1],
    ['1.º Primaria','Matemáticas',64,1,1,1],
    ['2.º Primaria','Matemáticas',64,1,1,1],
    ['3.º Primaria','Matemáticas',104,2,1,1],
    ['4.º Primaria','Matemáticas',104,2,1,1],
    ['5.º Primaria','Matemáticas',104,2,1,2],
    ['1.º Bachillerato','Química',319,5,4,1],
    ['4.º ESO','Inglés',259,28,1,2],
    ['3.º ESO','Francés',241,21,1,2],
    ['4.º ESO','Francés',241,19,1,2],
    ['3.º ESO','Latín',250,19,1,3],
    ['3.º ESO','Historia',259,18,1,3],
    ['4.º ESO','Latín',250,14,1,2],
    ['2.º ESO','Filosofía',205,15,1,2],
    ['3.º ESO','Cultura general',250,18,1,3],
    ['6.º Primaria','Geología',10,1,3,3],
    ['6.º Primaria','Química',10,1,3,3],
    ['1.º ESO','Física',19,1,2,3],
    ['2.º ESO','Geografía',10,1,1,1],
    ['3.º ESO','Geología',16,1,1,2],
    ['Primaria','Matemáticas',20,0,1,1],
    ['Primaria','Lengua',14,0,1,1],
    ['Primaria','Inglés',12,0,1,1],
    ['Primaria','Biología',12,0,1,1]
  ];
  assert.equal(expected.length,28);
  for(const [course,subject,total,topics,types,difficulties] of expected){
    const row=rows.get(course+'|'+subject);
    assert.ok(row,'Falta grupo '+course+' / '+subject);
    assert.deepEqual([row.total,row.topics,row.types,row.difficulties],[total,topics,types,difficulties],course+' / '+subject);
  }
});

test('R169 demuestra la concentración real del generador de Matemáticas de Primaria',()=>{
  for(let year=1;year<=6;year++){
    const course=year+'.º Primaria';
    const rows=schoolContent.filter(q=>q.course===course&&q.subject==='Matemáticas');
    assert.equal(rows.length,24,course);
    assert.ok(rows.every(q=>q.topic==='Sentido numérico'&&q.type==='number'),course);
    const operators=new Set(rows.map(q=>q.prompt.match(/\d+\s*([+×÷])\s*\d+/)?.[1]));
    assert.equal(operators.size,1,course);
    assert.equal([...operators][0],year<=2?'+':year<=4?'×':'÷',course);
    assert.ok(rows.every(q=>q.difficulty===(year<=2?1:year<=4?2:3)),course);
  }
});

test('R169 confirma los cuatro grupos genéricos de Primaria sin tema declarado, sin alterar sus preguntas',()=>{
  const subjects=['Matemáticas','Lengua','Inglés','Biología'];
  const expected={Matemáticas:20,Lengua:14,Inglés:12,Biología:12};
  for(const subject of subjects){
    const rows=incubationQuestions.filter(q=>q.course==='Primaria'&&q.subject===subject);
    assert.equal(rows.length,expected[subject],subject);
    assert.ok(rows.every(q=>!q.topic),subject+' debe seguir identificado como metadato ausente');
    assert.equal(new Set(rows.map(q=>q.id)).size,rows.length,subject+' conserva IDs únicos');
  }
});
