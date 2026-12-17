import test from 'node:test';
import assert from 'node:assert/strict';
import {curricularAudit} from '../scripts/pedagogy-r173.mjs';
import {content} from '../js/content.js';
import {displayArea} from '../js/academy.js';

test('R173 reconcilia el inventario real de Física y Química de 1.º Bachillerato',()=>{
 const selected=content.filter(q=>q.course==='1.º Bachillerato'&&displayArea(q)==='Física y Química'&&!q.retiredForProgression);
 const physics=selected.filter(q=>q.subject==='Física'),chemistry=selected.filter(q=>q.subject==='Química');
 assert.equal(selected.length,821);assert.equal(physics.length,502);assert.equal(chemistry.length,319);
 assert.equal(curricularAudit.summary.physicsActive,502);assert.equal(new Set(physics.map(q=>q.id)).size,502);
 assert.equal(curricularAudit.physics.length,502);
});
test('R173 localiza evidencia por ID y distingue evidencia directa de parcial',()=>{
 const {criteria,matched,physics}=curricularAudit;assert.equal(criteria.length,10);
 for(const c of criteria){const result=matched[c.key];assert.ok(result);assert.equal(new Set(result.all.map(q=>q.id)).size,result.all.length);for(const q of result.all)assert.ok(physics.some(item=>item.id===q.id),'ID ajeno al lote: '+q.id);for(const q of result.direct)assert.ok(!result.partial.includes(q));}
 assert.ok(matched.vectores.all.some(q=>q.id.startsWith('cases18-')),'Debe localizar la dirección vectorial de la fuerza neta en la respuesta correcta');
 assert.ok(matched.circular.all.some(q=>/fuerza centr[ií]peta/i.test(q.prompt)),'Debe localizar la aplicación existente de fuerza centrípeta');
 assert.ok(matched.conservacion.all.some(q=>q.id.startsWith('depth14-')),'Debe localizar los problemas existentes de caída y energía');
 assert.ok(matched.trabajo.all.some(q=>q.id.startsWith('reason16-')),'Debe localizar el trabajo nulo de fuerza perpendicular');
});
test('R173 no modifica preguntas, respuestas ni explicaciones',()=>{
 for(const q of curricularAudit.physics){const original=content.find(item=>item.id===q.id);assert.equal(original.prompt,q.prompt);assert.deepEqual(original.answer,q.answer);assert.equal(original.explanation,q.explanation);}
 assert.equal(content.filter(q=>q.retiredForProgression).length,curricularAudit.summary.retiredHistorical);
});
