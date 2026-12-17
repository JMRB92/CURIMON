import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {content} from '../js/content.js';
import {displayArea} from '../js/academy.js';

const items=content.filter(q=>q.course==='1.º Bachillerato'&&q.subject==='Física'&&displayArea(q)==='Física y Química'&&!q.retiredForProgression);
if(new Set(items.map(q=>q.id)).size!==items.length) throw new Error('R172: IDs de Física duplicados');
if(items.some(q=>q.subject!=='Física'||q.course!=='1.º Bachillerato')) throw new Error('R172: mezcla de materias o cursos');
const close=(a,b)=>Number.isFinite(a)&&Math.abs(a-b)<1e-9;
const countBy=values=>Object.fromEntries([...new Set(values)].sort().map(k=>[k,values.filter(v=>v===k).length]));
const checks=new Map();
const audit=q=>{
  const p=q.prompt;
  if(q.id==='curr-15'){\n    if(q.type!=='choice'||q.options?.[q.answer]!=='Se cuadruplica'||!q.prompt.includes('duplicas la velocidad')) throw new Error('R172: proporcionalidad de energía cinética incorrecta: '+q.id);\n    return {block:'F · Energía',family:'Energía cinética · proporcionalidad cuadrática',evidence:'Ec ∝ v²; al duplicar v, Ec′/Ec = 2² = 4. La opción correcta es «Se cuadruplica».',decision:'Respuesta conceptual comprobada desde Ec=½mv².'};\n  }\n  if(q.type!=='number'||q.options?.length) throw new Error('R172: tipo de pregunta no cubierto por la auditoría matemática: '+q.id);
  if(q.topic==='Cinemática'){
    const m=/Un móvil parte a (\d+(?:[.,]\d+)?) m\/s y acelera (\d+(?:[.,]\d+)?) m\/s² durante (\d+(?:[.,]\d+)?) s\. Calcula v final \(m\/s\)\./.exec(p);
    if(!m) throw new Error('R172: enunciado de cinemática no reconocido: '+q.id);
    const [v0,a,t]=m.slice(1).map(x=>Number(x.replace(',','.'))),expected=v0+a*t;
    if(!close(q.answer,expected)) throw new Error('R172: resultado cinemático incorrecto '+q.id+'; esperado '+expected+', recibido '+q.answer);
    return {block:'D · Cinemática',family:'MRUA · velocidad final',evidence:'v = v₀ + at = '+v0+' + '+a+' × '+t+' = '+expected+' m/s',decision:'Respuesta numérica comprobada individualmente.'};
  }
  if(q.topic==='Dinámica'){
    const m=/Una fuerza neta de (\d+(?:[.,]\d+)?) N actúa sobre (\d+(?:[.,]\d+)?) kg\. Calcula la aceleración \(m\/s²\)\./.exec(p);
    if(!m) throw new Error('R172: enunciado de dinámica no reconocido: '+q.id);
    const [force,mass]=m.slice(1).map(x=>Number(x.replace(',','.'))),expected=force/mass;
    if(!close(q.answer,expected)) throw new Error('R172: resultado dinámico incorrecto '+q.id+'; esperado '+expected+', recibido '+q.answer);
    return {block:'E · Estática y dinámica',family:'Segunda ley de Newton · F=ma',evidence:'a = F/m = '+force+' / '+mass+' = '+expected+' m/s²',decision:'Respuesta numérica comprobada individualmente.'};
  }
  if(q.topic==='Energía'){
    const m=/Calcula la energía cinética en J de una masa de (\d+(?:[.,]\d+)?) kg a (\d+(?:[.,]\d+)?) m\/s\./.exec(p);
    if(!m) throw new Error('R172: enunciado de energía no reconocido: '+q.id);
    const [mass,speed]=m.slice(1).map(x=>Number(x.replace(',','.'))),expected=mass*speed*speed/2;
    if(!close(q.answer,expected)) throw new Error('R172: energía cinética incorrecta '+q.id+'; esperado '+expected+', recibido '+q.answer);
    return {block:'F · Energía',family:'Energía cinética · Ec=½mv²',evidence:'Ec = ½ × '+mass+' × '+speed+'² = '+expected+' J',decision:'Respuesta numérica comprobada individualmente.'};
  }
  throw new Error('R172: tema sin regla de verificación individual: '+q.id+' ('+q.topic+')');
};
for(const q of items) checks.set(q.id,audit(q));
if(checks.size!==items.length) throw new Error('R172: hay preguntas sin verificación individual');
const byTopic=countBy(items.map(q=>q.topic));
const byBlock=countBy([...checks.values()].map(x=>x.block));
export const individualReviews=items.map(q=>{
  const a=checks.get(q.id);
  return {id:q.id,topic:q.topic,prompt:q.prompt,answer:q.answer,explanation:q.explanation,fact:q.fact,source:q.source,type:q.type,difficulty:q.difficulty,block:a.block,family:a.family,evidence:a.evidence,decision:a.decision,
    clarity:'Consigna directa; los datos y la magnitud solicitada están expresados con sus unidades.',
    context:'Contexto físico mínimo; ejercicio numérico descontextualizado o de aplicación directa, sin situación experimental auténtica.',
    difficultyAssessment:'Aplicación directa de una relación física en una etapa. La dificultad declarada se conserva; no se cambia sin rúbrica explícita.',
    curricularAssessment:a.block==='D · Cinemática'?'Alineación con movimiento rectilíneo uniformemente acelerado; no cubre por sí sola el enfoque vectorial, movimiento circular ni composición de movimientos.':a.block==='E · Estática y dinámica'?'Alineación con la segunda ley de Newton en una partícula; no acredita cobertura de equilibrio de sólido rígido, composición vectorial, momento o impulso.':'Alineación con energía cinética; no acredita cobertura suficiente de trabajo, potencia, conservación de energía ni termodinámica.'
  };
});
export const summary={total:items.length,byTopic,byBlock,verifiedAnswers:checks.size,ids:items.map(q=>q.id)};
const esc=s=>String(s??'').replaceAll('|','\\|').replaceAll('\n',' ').replaceAll('\r',' ');
const lines=[
'# R172 — auditoría individual por ID de Física de 1.º Bachillerato','',
'**Base:** JMRB92/CURIMON · validation/final-bank-r95 · HEAD de partida 971780e0b3cf6aa60887bfa27f2a7c21aedbd2fb. Código funcional de referencia: fb48683f4c28da351283249bae98ec7b898e7245.','',
'**Selección reproducible:** content.filter(q => q.course === \'1.º Bachillerato\' && q.subject === \'Física\' && displayArea(q) === \'Física y Química\' && !q.retiredForProgression). No se deduce Física restando Química al total curricular.','',
'## Resumen','',
'\u0060'+JSON.stringify(summary,null,2)+'\u0060','',
'## Marco curricular','',
'Contraste con RD 243/2022, anexo II, materia Física y Química de 1.º Bachillerato, bloques D (Cinemática), E (Estática y dinámica) y F (Energía), y Decreto 109/2022 de Extremadura, anexo III. Referencias oficiales: https://www.boe.es/eli/es/rd/2022/04/05/243 y https://doe.juntaex.es/eli/es-ex/d/2022/08/22/109.','',
'La revisión diferencia la adscripción temática de la cobertura real: un ejercicio directo de MRUA no demuestra cobertura vectorial, circular o compuesta; F=ma no cubre por sí sola estática de sólidos rígidos, momento e impulso; Ec no acredita trabajo, potencia, conservación ni termodinámica.','',
'## Expediente individual','',
'| ID | Bloque | Tema | Enunciado | Respuesta | Explicación original | Evidencia de cálculo | Claridad / contexto / dificultad | Valoración curricular | Decisión |',
'|---|---|---|---|---:|---|---|---|---|---|',
...individualReviews.map(r=>'| '+[r.id,r.block,r.topic,r.prompt,String(r.answer),r.explanation,r.evidence,r.clarity+' '+r.context+' '+r.difficultyAssessment,r.curricularAssessment,r.decision].map(esc).join(' | ')+' |'),
'','## Decisión editorial','',
'Se auditaron individualmente todos los IDs seleccionados. Las respuestas se recalcularon desde los datos de cada enunciado con tolerancia numérica 1e-9. No se modifican preguntas, respuestas ni explicaciones. La repetición de tres plantillas parametrizadas y la cobertura curricular parcial se registran como límites de diversidad y cobertura, no como defectos que autoricen una reescritura.','',
'Se conserva el banco íntegro: 35.997 registros activos, 120 históricos retirados, 2.258 explicaciones históricas, IDs e historial. Actuación 43 validada; actuación 50 bloqueada. No fusionar, publicar ni desplegar. No tocar main ni producción.'
];
await writeFile(new URL('../docs/pedagogy-r172.md',import.meta.url),lines.join('\n')+'\n','utf8');
console.log('R172',JSON.stringify(summary));
console.log('Informe generado: docs/pedagogy-r172.md ('+individualReviews.length+' revisiones ID a ID)');
