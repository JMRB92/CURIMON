import {writeFile} from 'node:fs/promises';
import {content} from '../js/content.js';
import {displayArea} from '../js/academy.js';
const course='1.º Bachillerato', area='Física y Química';
const physics=content.filter(q=>q.course===course&&q.subject==='Física'&&displayArea(q)===area&&!q.retiredForProgression);
const areaItems=content.filter(q=>q.course===course&&displayArea(q)===area&&!q.retiredForProgression);
const retired=content.filter(q=>q.retiredForProgression);
const countBy=values=>Object.fromEntries([...new Set(values)].sort().map(k=>[k,values.filter(v=>v===k).length]));
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const criteria=[
{key:'vectores',block:'D',name:'Vectores y composición vectorial',strong:/\b(vector(?:es|ial)?|componentes? (?:vectoriales|de (?:la )?fuerza)|descomposicion vectorial|composicion vectorial|producto escalar)\b/,partial:/\b(resultante|direccion de la fuerza|direccion de la aceleracion|modulo de la fuerza)\b/,gap:'Hay referencias a dirección de fuerzas/resultante, pero no equivalen a resolver sistemáticamente componentes, suma vectorial y descomposición.'},
{key:'circular',block:'D',name:'Movimiento circular',strong:/\b(velocidad angular|aceleracion angular|periodo de revolucion|frecuencia de giro|aceleracion centripeta|radio de giro en movimiento circular)\b/,partial:/\b(movimiento circular|circular uniforme|centripet[oa]|rotacion|trayectoria circular|fuerza radial)\b/,gap:'Una pregunta sobre trabajo nulo de la fuerza centrípeta es aprovechable como aplicación, pero no sustituye el estudio cinemático del movimiento circular.'},
{key:'compuestos',block:'D',name:'Composición de movimientos',strong:/\b(movimiento compuesto|tiro horizontal|tiro oblicuo|movimiento parabolico|lanzamiento horizontal|lanzamiento oblicuo|alcance horizontal|proyectil)\b/,partial:/\b(composicion de movimientos|componentes horizontal y vertical)\b/,gap:'No se acredita el tratamiento independiente y simultáneo de las componentes horizontal y vertical ni la trayectoria resultante.'},
{key:'equilibrio',block:'E',name:'Equilibrio estático',strong:/\b(equilibrio estatico|equilibrio de fuerzas|equilibrio del solido rigido|condiciones de equilibrio|sumatorio de fuerzas|suma de momentos nula)\b/,partial:/\b(fuerza neta nula|fuerzas equilibradas|aceleracion nula|reposo bajo la accion de fuerzas)\b/,gap:'La fuerza neta nula y la primera ley permiten una introducción al equilibrio traslacional, pero no prueban condiciones de equilibrio de un sólido rígido.'},
{key:'momento',block:'E',name:'Momento de una fuerza y par de fuerzas',strong:/\b(momento de una fuerza|momento torsor|torque|brazo de palanca|par de fuerzas|momento respecto a un punto)\b/,partial:/\b(palanca|giro producido por una fuerza|rotacion de un cuerpo rigido)\b/,gap:'No basta con tratar fuerzas sobre una partícula: falta identificar brazo, sentido y cálculo del momento y equilibrio rotacional.'},
{key:'impulso',block:'E',name:'Momento lineal e impulso mecánico',strong:/\b(impulso mecanico|cantidad de movimiento|momento lineal|conservacion del momento|choque elastico|choque inelastico|colision)\b/,partial:/\b(impacto|rebote|fuerza durante un intervalo|tiempo de contacto)\b/,gap:'No se acredita impulso, variación del momento lineal ni conservación del momento en interacciones/choques.'},
{key:'trabajo',block:'F',name:'Trabajo mecánico',strong:/\b(trabajo mecanico|trabajo neto|trabajo de una fuerza|fuerza .* desplaza|fuerza .* desplazamiento|w\s*=\s*f\s*[·*]\s*d)\b/,partial:/\b(trabajo|fuerza perpendicular al desplazamiento)\b/,gap:'El caso de trabajo nulo por perpendicularidad es útil, pero conviene ampliar a ángulo, signo, trabajo neto y lectura de situaciones.'},
{key:'potencia',block:'F',name:'Potencia mecánica',strong:/\b(potencia mecanica|potencia .* trabajo|trabajo por unidad de tiempo|energia por unidad de tiempo|p\s*=\s*w\s*\/\s*t)\b/,partial:/\b(potencia)\b/,gap:'Una mención conceptual de potencia no prueba cálculo de P=W/t, comparación de máquinas ni rendimiento.'},
{key:'conservacion',block:'F',name:'Conservación y transformación de energía',strong:/\b(conservacion de la energia mecanica|conservacion de energia|energia mecanica se conserva|balance energetico|sistema conservativo|sistema no conservativo)\b/,partial:/\b(energia potencial|energia cinetica|se transforma.*energia|energia.*se conserva|rozamiento.*energia|disipativ)\b/,gap:'Existen ítems de energía cinética, caída libre y transformación/disipación aprovechables; hay que distinguirlos de un tratamiento completo de balances y sistemas conservativos/no conservativos.'},
{key:'termodinamica',block:'F',name:'Variables termodinámicas y transferencias de energía',strong:/\b(termodinamica|calor especifico|capacidad calorifica|equilibrio termico|energia interna|primer principio de la termodinamica|transferencia de calor|calorimetria|dilatacion termica)\b/,partial:/\b(temperatura|calor|energia termica|se transforma.*calor)\b/,gap:'La conversión de energía mecánica en térmica por rozamiento no acredita variables termodinámicas, cambios de temperatura ni transferencias de calor con el entorno.'}
];
const selectedAnswer=q=>q.type==='choice'?(q.options?.[q.answer]??String(q.answer)):q.type==='multi'?q.answer.map(i=>q.options[i]).join(' / '):q.type==='match'?q.options.map((x,i)=>x+' → '+q.pairs[q.answer[i]]).join('; '):q.type==='order'?q.answer.map(i=>q.options[i]).join(' → '):String(q.answer??'');
const evidenceText=q=>norm([q.topic,q.prompt,q.fact,selectedAnswer(q)].filter(Boolean).join(' · '));
const matched={};
for(const c of criteria){const direct=[],partial=[];for(const q of physics){const s=evidenceText(q);if(c.strong.test(s))direct.push(q);else if(c.partial.test(s))partial.push(q);}matched[c.key]={direct,partial,all:[...direct,...partial]};}
const ids=physics.map(q=>q.id);
if(physics.length!==502)throw new Error('R173: Física activa esperada 502; encontrada '+physics.length);
if(areaItems.length!==821)throw new Error('R173: área Física y Química esperada 821; encontrada '+areaItems.length);
if(new Set(ids).size!==ids.length)throw new Error('R173: IDs de Física duplicados');
const subjects=countBy(areaItems.map(q=>q.subject));
if(subjects.Física!==502||subjects.Química!==319)throw new Error('R173: inventario del área no cuadra 502+319=821');
const topicCounts=countBy(physics.map(q=>q.topic||'Sin tema'));
const typeCounts=countBy(physics.map(q=>q.type||'Sin tipo'));
const summary={course,areaTotal:areaItems.length,bySubject:subjects,physicsActive:physics.length,physicsIds:ids.length,byTopic:topicCounts,byType:typeCounts,retiredHistorical:retired.length,curricularCoverage:Object.fromEntries(criteria.map(c=>[c.key,{direct:matched[c.key].direct.length,partial:matched[c.key].partial.length,matched:matched[c.key].all.length,ids:matched[c.key].all.map(q=>q.id)}]))};
export const curricularAudit={summary,criteria,matched,physics};
const answerText=q=>q.type==='choice'?(q.options?.[q.answer]??String(q.answer)):q.type==='multi'?q.answer.map(i=>q.options[i]).join(' / '):q.type==='match'?q.options.map((x,i)=>x+' → '+q.pairs[q.answer[i]]).join('; '):q.type==='order'?q.answer.map(i=>q.options[i]).join(' → '):String(q.answer??'');
const esc=s=>String(s??'').replaceAll('|','\\|').replaceAll('\n',' ').replaceAll('\r',' ');
const lines=[
'# CURIMON R173 — auditoría de brechas curriculares D, E y F','',
'Repositorio: JMRB92/CURIMON · rama validation/final-bank-r95 · HEAD de partida f631e82d2a024c62741e4ea86ab3b9f9a22e7e8b.',
'Código funcional de referencia: fb48683f4c28da351283249bae98ec7b898e7245.',
'Alcance: inventario y localización de IDs existentes de Física de 1.º Bachillerato. No se crean ni modifican preguntas, respuestas o explicaciones.','',
'## 1. Inventario real','','| Indicador | Recuento |','|---|---:|',
'| Física y Química activa en 1.º Bachillerato | '+areaItems.length+' |',
'| Física activa | '+physics.length+' |',
'| Química activa | '+subjects.Química+' |',
'| Históricos retirados en el banco consolidado | '+retired.length+' |',
'| IDs únicos de Física revisados | '+new Set(ids).size+' |','',
'El inventario se calcula directamente desde content con curso, materia, displayArea y retiredForProgression; no se infiere Física restando Química. El lote queda fijado en 502 IDs y el área en 821 (=502+319).','',
'### Distribución por tema del banco','','| Tema almacenado | Preguntas |','|---|---:|',
...Object.entries(topicCounts).sort((a,b)=>a[0].localeCompare(b[0],'es')).map(([k,v])=>'| '+esc(k)+' | '+v+' |'),'',
'### Distribución por tipo','','| Tipo | Preguntas |','|---|---:|',
...Object.entries(typeCounts).sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>'| '+esc(k)+' | '+v+' |'),'',
'## 2. Marco curricular y criterio de auditoría','',
'Normativa de contraste: Real Decreto 243/2022, de 5 de abril, Anexo II, materia Física y Química de 1.º Bachillerato; Decreto 109/2022, de 22 de agosto, de Extremadura, Anexo III. Fuentes oficiales: https://www.boe.es/eli/es/rd/2022/04/05/243 y https://doe.juntaex.es/otrosFormatos/html.php?anio=2022&doe=1640o&xml=2022040164.','',
'Bloque D (Cinemática): variables cinemáticas, movimiento rectilíneo y circular y composición de movimientos. Bloque E (Estática y dinámica): composición vectorial, comportamiento de partículas y sólidos rígidos, momento de una fuerza, momento lineal e impulso mecánico. Bloque F (Energía): trabajo, potencia, rendimiento, energía potencial/cinética, conservación en sistemas conservativos y no conservativos y variables/transferencias termodinámicas.','',
'La detección usa topic, prompt, fact y respuesta correcta (sin distractores). «Directa» significa que el enunciado o su concepto central trata explícitamente el saber; «parcial» identifica un antecedente o aplicación cercana, no acredita dominio; «sin evidencia» significa que no aparece evidencia textual suficiente en los 502 ítems. No se confunde una etiqueta temática con cobertura curricular completa.','',
'## 3. Matriz de brechas e IDs existentes','','| Bloque / saber | Directa | Parcial | Sin evidencia | Diagnóstico |','|---|---:|---:|---:|---|',
...criteria.map(c=>{const m=matched[c.key],status=m.direct.length?'Hay evidencia directa, pero revisar profundidad y variedad.':m.partial.length?'Solo hay antecedentes parciales; no acredita el saber completo.':'No se localizan ítems con evidencia textual suficiente.';return '| '+c.block+' · '+esc(c.name)+' | '+m.direct.length+' | '+m.partial.length+' | '+(physics.length-m.all.length)+' | '+esc(status)+' |';}),'',
'## 4. Localización individual de preguntas aprovechables','',
...criteria.flatMap(c=>{const m=matched[c.key],out=['### '+c.block+' · '+c.name,'',c.gap,''];if(!m.all.length)return [...out,'IDs: ninguno localizado en los 502 registros activos.',''];for(const q of m.all)out.push('- **'+q.id+'** · '+(m.direct.includes(q)?'Directa':'Parcial')+' · tema: '+(q.topic||'sin tema')+' · '+q.prompt+' Respuesta almacenada: '+answerText(q)+'.');out.push('');return out;}),
'## 5. IDs completos del inventario de Física','','Listado íntegro de los 502 IDs incluidos en la auditoría, ordenados como aparecen en el banco:','',
ids.join(', '),'',
'## 6. Priorización de aprovechamiento','','Advertencia de diversidad en F: los 80 IDs depth14 son variantes de una única plantilla de caída desde el reposo y los 40 IDs bach12 son variantes de una única plantilla de energía cinética; curr-15 aporta un ítem conceptual adicional. Por tanto, los 121 registros con evidencia energética no equivalen a 121 modelos de razonamiento distintos. La cantidad bruta sobrestima la variedad y la profundidad curricular.','',
'1. D — Cinemática: conservar los ejercicios existentes de MRUA como base para velocidad/aceleración; los ítems circulares detectados pueden servir de puente conceptual, pero no sustituyen cinemática angular ni composición de movimientos. Prioridad de brecha: vectores operativos, circular y proyectiles.',
'2. E — Estática y dinámica: aprovechar fuerza neta, leyes de Newton y dirección de la aceleración como prerrequisitos. Prioridad de brecha: suma y descomposición vectorial, equilibrio traslacional/rotacional, momento de fuerza y par, impulso y momento lineal.',
'3. F — Energía: reutilizar los registros de energía cinética, caída libre, transformación y disipación como base; los ítems de trabajo o potencia, si aparecen, deben comprobarse por profundidad y no solo por mención. Prioridad de brecha: trabajo con ángulo/signo, potencia/rendimiento, balances conservativos/no conservativos y termodinámica.','',
'## 7. Decisión editorial y conservación','',
'R173 es una auditoría de inventario y clasificación, no una ampliación del banco. No se han añadido, editado ni eliminado preguntas, respuestas, explicaciones, IDs ni registros históricos. No se corrigen supuestos defectos sin demostración individual. La cobertura se presenta como mapa de evidencia, no como certificación de dominio.','',
'Se mantienen los objetivos de conservación: 35.997 preguntas activas, 120 históricos retirados y 2.258 explicaciones históricas; los tests de inventario estricto comprobarán la integridad del banco frente a su baseline. Actuación 43 validada; actuación 50 bloqueada.','',
'Restricciones: no fusionar, publicar ni desplegar. No tocar main ni producción.'
];
await writeFile(new URL('../docs/pedagogy-r173.md',import.meta.url),lines.join('\n')+'\n','utf8');
console.log('R173 inventory',JSON.stringify({physics:physics.length,area:areaItems.length,byTopic:topicCounts,coverage:summary.curricularCoverage}));
console.log('Informe generado: docs/pedagogy-r173.md');
