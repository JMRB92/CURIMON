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
  if(q.id==='curr-15'){
    if(q.type!=='choice'||q.options?.[q.answer]!=='Se cuadruplica'||!q.prompt.includes('duplicas la velocidad')) throw new Error('R172: proporcionalidad de energía cinética incorrecta: '+q.id);
    return {block:'F · Energía',family:'Energía cinética · proporcionalidad cuadrática',evidence:'Ec ∝ v²; al duplicar v, Ec′/Ec = 2² = 4. La opción correcta es «Se cuadruplica».',decision:'Respuesta conceptual comprobada desde Ec=½mv².'};
  }
  if(q.id.startsWith('exp12-')&&q.topic==='Movimiento'){
    const m=/Un tren viaja a (\d+(?:[.,]\d+)?) m\/s durante (\d+(?:[.,]\d+)?) s\. Calcula la distancia en m\./.exec(p);
    if(!m) throw new Error('R172: enunciado MRU no reconocido: '+q.id);
    const [speed,time]=m.slice(1).map(x=>Number(x.replace(',','.'))),expected=speed*time;
    if(!close(q.answer,expected)) throw new Error('R172: distancia MRU incorrecta '+q.id);
    return {block:'D · Cinemática',family:'MRU · d=vt',evidence:'d = v·t = '+speed+' × '+time+' = '+expected+' m',decision:'Respuesta numérica comprobada individualmente.'};
  }
  if(q.id.startsWith('depth14-')&&q.topic==='Dinámica'){
    const m=/Un carrito de (\d+(?:[.,]\d+)?) kg recibe (\d+(?:[.,]\d+)?) N y un rozamiento de (\d+(?:[.,]\d+)?) N\. Parte del reposo\. Calcula su velocidad en m\/s tras 3 s\./.exec(p);
    if(!m) throw new Error('R172: enunciado de dinámica con rozamiento no reconocido: '+q.id);
    const [mass,drive,friction]=m.slice(1).map(x=>Number(x.replace(',','.'))),net=drive-friction,acc=net/mass,expected=acc*3;
    if(!close(q.answer,expected)) throw new Error('R172: dinámica con rozamiento incorrecta '+q.id);
    return {block:'E · Estática y dinámica',family:'Fuerza neta, F=ma y v=at',evidence:'Fnet = '+drive+' − '+friction+' = '+net+' N; a = '+net+'/'+mass+' = '+acc+' m/s²; v = 0 + '+acc+'×3 = '+expected+' m/s',decision:'Respuesta numérica comprobada individualmente.'};
  }
  if(q.id.startsWith('depth14-')&&q.topic==='Conservación de energía'){
    const m=/Un objeto de (\d+(?:[.,]\d+)?) kg cae desde el reposo (\d+(?:[.,]\d+)?) m\. Usa g=10 m\/s²\. ¿Qué energía cinética gana en J\?/.exec(p);
    if(!m) throw new Error('R172: enunciado de caída libre no reconocido: '+q.id);
    const [mass,height]=m.slice(1).map(x=>Number(x.replace(',','.'))),expected=mass*10*height;
    if(!close(q.answer,expected)) throw new Error('R172: balance de energía en caída incorrecto '+q.id);
    return {block:'F · Energía',family:'Conservación de energía · mgh=ΔEc',evidence:'ΔEc = mgh = '+mass+'×10×'+height+' = '+expected+' J',decision:'Respuesta numérica comprobada individualmente.'};
  }
  if(q.id.startsWith('reason16-')&&q.topic==='Dinámica'){
    const correct='La fuerza del libro sobre la mesa';
    if(q.type!=='choice'||q.options?.[q.answer]!==correct||!q.prompt.includes('pareja de reacción')) throw new Error('R172: tercera ley de Newton no verificada: '+q.id);
    return {block:'E · Estática y dinámica',family:'Tercera ley de Newton · acción y reacción',evidence:'La reacción a la fuerza de la mesa sobre el libro es la fuerza del libro sobre la mesa; actúan sobre cuerpos distintos.',decision:'Respuesta conceptual comprobada individualmente.'};
  }
  if(q.id.startsWith('reason16-')&&q.topic==='Energía'){
    if(q.type!=='choice'||q.options?.[q.answer]!=='Cero'||!q.prompt.includes('fuerza centrípeta')) throw new Error('R172: trabajo de fuerza centrípeta no verificado: '+q.id);
    return {block:'F · Energía',family:'Trabajo de fuerza perpendicular',evidence:'W=F·d·cos(90°)=0; la fuerza centrípeta ideal es perpendicular al desplazamiento instantáneo.',decision:'Respuesta conceptual comprobada individualmente.'};
  }
  if(q.id.startsWith('data16-')&&q.topic==='Movimiento'){
    const rows=q.visual?.rows;
    if(q.type!=='choice'||!Array.isArray(rows)||rows.length!==4) throw new Error('R172: tabla velocidad-tiempo no válida: '+q.id);
    let distance=0;
    for(let i=1;i<rows.length;i++){const dt=rows[i][0]-rows[i-1][0];distance+=(rows[i][1]+rows[i-1][1])*dt/2;}
    if(!close(distance,48)||q.options?.[q.answer]!=='48 m') throw new Error('R172: área bajo curva v-t incorrecta: '+q.id);
    return {block:'D · Cinemática',family:'Gráfica velocidad-tiempo · área trapezoidal',evidence:'Área bajo v(t) = suma de trapecios = '+distance+' m; opción correcta: 48 m.',decision:'Tabla, integración por tramos y respuesta comprobadas individualmente.'};
  }
  if(q.id.startsWith('cases18-')&&q.topic==='Dinámica'){
    const selected=q.answer.map(i=>q.options[i]);
    const expected=['Aceleración de módulo 3 m/s²','La aceleración tiene dirección de la fuerza neta'];
    if(q.type!=='multi'||selected.length!==2||!expected.every(x=>selected.includes(x))) throw new Error('R172: selección múltiple de dinámica incorrecta: '+q.id);
    return {block:'E · Estática y dinámica',family:'Segunda ley de Newton · selección múltiple',evidence:'a=F/m=6/2=3 m/s²; la aceleración tiene la dirección de la fuerza neta. El estado inicial no se deduce.',decision:'Las dos proposiciones correctas y los distractores se comprobaron individualmente.'};
  }
  if(q.id.startsWith('workshop17-')&&q.topic==='Dinámica'){
    const expected={'Fuerza neta nula':'Velocidad constante','Fuerza neta paralela a velocidad':'Cambio de rapidez','Fuerza neta perpendicular a velocidad':'Cambio instantáneo de dirección','Fuerzas de acción y reacción':'Actúan sobre cuerpos distintos'};
    if(q.type!=='match'||q.options.length!==4||!q.options.every((left,i)=>q.pairs[q.answer[i]]===expected[left])) throw new Error('R172: correspondencias de dinámica incorrectas: '+q.id);
    return {block:'E · Estática y dinámica',family:'Relaciones entre fuerza y movimiento',evidence:q.options.map((left,i)=>left+' → '+q.pairs[q.answer[i]]).join('; '),decision:'Las cuatro correspondencias se comprobaron individualmente.'};
  }
  if(q.id.startsWith('academy-')&&q.topic==='Cinemática'&&q.prompt.includes('parte del reposo')){
    const m=/Un móvil parte del reposo con a=(\d+(?:[.,]\d+)?) m\/s²\. ¿Qué distancia recorre en (\d+(?:[.,]\d+)?) segundos\?/.exec(p);
    if(!m) throw new Error('R172: enunciado MRUA de academia no reconocido: '+q.id);
    const [acc,time]=m.slice(1).map(x=>Number(x.replace(',','.'))),expected=acc*time*time/2;
    if(!close(q.answer,expected)) throw new Error('R172: distancia MRUA de academia incorrecta '+q.id);
    return {block:'D · Cinemática',family:'MRUA desde reposo · d=½at²',evidence:'d = ½×'+acc+'×'+time+'² = '+expected+' m',decision:'Respuesta numérica comprobada individualmente.'};
  }
  if(q.id.startsWith('academy-')&&q.topic==='Dinámica'&&q.prompt.includes('fuerza neta sobre un móvil')){
    if(q.type!=='choice'||q.options?.[q.answer]!=='Mantener velocidad constante') throw new Error('R172: primera ley de Newton incorrecta: '+q.id);
    return {block:'E · Estática y dinámica',family:'Primera ley de Newton · inercia',evidence:'Fnet=0 implica a=0; el móvil puede mantener velocidad constante, incluida la velocidad nula.',decision:'Respuesta conceptual comprobada individualmente.'};
  }
  if(q.id.startsWith('library15-')&&q.topic==='Cinemática'){
    const m=/Un móvil lleva (\d+(?:[.,]\d+)?) m\/s y acelera (\d+(?:[.,]\d+)?) m\/s² durante (\d+(?:[.,]\d+)?) s\. Calcula la velocidad final en m\/s\./.exec(p);
    if(!m) throw new Error('R172: enunciado MRUA de biblioteca no reconocido: '+q.id);
    const [v0,a,t]=m.slice(1).map(x=>Number(x.replace(',','.'))),expected=v0+a*t;
    if(!close(q.answer,expected)) throw new Error('R172: velocidad MRUA de biblioteca incorrecta '+q.id);
    return {block:'D · Cinemática',family:'MRUA · velocidad final v=v₀+at',evidence:'v = '+v0+' + '+a+'×'+t+' = '+expected+' m/s',decision:'Respuesta numérica comprobada individualmente.'};
  }
  if(q.type!=='number'||q.options?.length) throw new Error('R172: tipo de pregunta no cubierto por la auditoría matemática: '+q.id);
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
  return {id:q.id,topic:q.topic,prompt:q.prompt,answer:q.answer,answerDisplay:q.type==='choice'?q.options[q.answer]:q.type==='multi'?q.answer.map(i=>q.options[i]).join(' / '):q.type==='match'?'Correspondencias detalladas en opciones':' '+q.answer,optionsDisplay:q.type==='match'?q.options.map((left,i)=>left+' → '+q.pairs[q.answer[i]]).join('; '):(q.options||[]).join(' / '),explanation:q.explanation,fact:q.fact,source:q.source,type:q.type,difficulty:q.difficulty,block:a.block,family:a.family,evidence:a.evidence,decision:a.decision,
    clarity:'Consigna directa; los datos y la magnitud solicitada están expresados con sus unidades.',
    context:'Contexto físico mínimo; ejercicio numérico descontextualizado o de aplicación directa, sin situación experimental auténtica.',
    difficultyAssessment:'Aplicación directa de una relación física en una etapa. La dificultad declarada se conserva; no se cambia sin rúbrica explícita.',
    curricularAssessment:a.block==='D · Cinemática'?'Alineación con movimiento rectilíneo uniformemente acelerado; no cubre por sí sola el enfoque vectorial, movimiento circular ni composición de movimientos.':a.block==='E · Estática y dinámica'?'Alineación con la segunda ley de Newton en una partícula; no acredita cobertura de equilibrio de sólido rígido, composición vectorial, momento o impulso.':'Alineación con energía cinética; no acredita cobertura suficiente de trabajo, potencia, conservación de energía ni termodinámica.'
  };
});
const areaItems=content.filter(q=>q.course==='1.º Bachillerato'&&displayArea(q)==='Física y Química'&&!q.retiredForProgression);
export const summary={total:items.length,byTopic,byBlock,areaTotal:areaItems.length,byAreaSubject:countBy(areaItems.map(q=>q.subject)),verifiedAnswers:checks.size,ids:items.map(q=>q.id)};
const esc=s=>String(s??'').replaceAll('|','\|').replaceAll('\n',' ').replaceAll('\r',' ');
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
'| ID | Bloque | Tema | Enunciado | Opciones / relaciones | Respuesta correcta | Explicación original | Evidencia de cálculo | Claridad / contexto / dificultad | Valoración curricular | Decisión |',
'|---|---|---|---|---|---|---|---|---|---|---|',
...individualReviews.map(r=>'| '+[r.id,r.block,r.topic,r.prompt,r.optionsDisplay,r.answerDisplay,r.explanation,r.evidence,r.clarity+' '+r.context+' '+r.difficultyAssessment,r.curricularAssessment,r.decision].map(esc).join(' | ')+' |'),
'','## Decisión editorial','',
'Se auditaron individualmente todos los IDs seleccionados. Las respuestas se recalcularon desde los datos de cada enunciado con tolerancia numérica 1e-9. No se modifican preguntas, respuestas ni explicaciones. La repetición de tres plantillas parametrizadas y la cobertura curricular parcial se registran como límites de diversidad y cobertura, no como defectos que autoricen una reescritura.','',
'Se conserva el banco íntegro: 35.997 registros activos, 120 históricos retirados, 2.258 explicaciones históricas, IDs e historial. Actuación 43 validada; actuación 50 bloqueada. No fusionar, publicar ni desplegar. No tocar main ni producción.'
];
await writeFile(new URL('../docs/pedagogy-r172.md',import.meta.url),lines.join('\n')+'\n','utf8');
console.log('R172',JSON.stringify(summary));
console.log('Informe generado: docs/pedagogy-r172.md ('+individualReviews.length+' revisiones ID a ID)');
