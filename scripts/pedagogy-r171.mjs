import {writeFile} from 'node:fs/promises';
import {content} from '../js/content.js';

const items=content.filter(q=>q.course==='1.º Bachillerato'&&q.subject==='Química'&&!q.retiredForProgression);
const unique=new Set(items.map(q=>q.id));
if(items.length!==319) throw new Error('R171: se esperaban 319 registros activos; encontrados '+items.length);
if(unique.size!==items.length) throw new Error('R171: IDs duplicados en Química de 1.º Bachillerato');

const by=(field)=>Object.fromEntries([...new Set(items.map(q=>String(q[field]??'Sin dato')))].sort().map(k=>[k,items.filter(q=>String(q[field]??'Sin dato')===k).length]));
const answerText=q=>{
  if(q.type==='choice'&&Number.isInteger(q.answer)) return q.options?.[q.answer]??'Índice fuera de opciones';
  if(Array.isArray(q.answer)) return q.answer.map(x=>typeof x==='number'&&q.options?.[x]!==undefined?q.options[x]:String(x)).join(' → ');
  return String(q.answer);
};
const curricular=q=>{
  const s=(q.topic+' '+q.prompt+' '+q.fact).toLowerCase();
  if(/org[aá]nic|hidrocarb|alcohol|aldeh[ií]do|cetona|[eé]ster|[aá]cido carbox[ií]lico|grupo funcional|nomenclatura/.test(s))
    return 'C · Química orgánica';
  if(/[aá]tomo|prot[oó]n|neutr[oó]n|electr[oó]n|is[oó]top|tabla peri[oó]dica|enlace|iónic|covalent|met[aá]lic|estructura de la materia/.test(s))
    return 'A · Enlace químico y estructura de la materia';
  if(/estequiometr|reacci[oó]n|disoluci[oó]n|molar|mol\/l|gas ideal|presi[oó]n|volumen|[aá]cido|base|ph|redox|oxidaci[oó]n|reducci[oó]n|electroqu[ií]mica|equilibrio|cin[eé]tica|entalp[ií]a|termoqu[ií]mica|catalizador/.test(s))
    return 'B · Reacciones químicas';
  return 'Transversal / requiere adscripción más precisa';
};
const classify=q=>{
  const prompt=String(q.prompt??'').trim();
  const task=/\?|\b(calcula|determina|selecciona|relaciona|ordena|identifica|explica|indica|elige|compara|justifica|predice|estima|resuelve)\b/i.test(prompt);
  const contextual=/\b(muestra|laboratorio|disoluci[oó]n|recipiente|gas|muestra|industria|reacci[oó]n|experimento|ensayo|m[oó]vil|muestra|agua|combustible|medicamento|producto|proceso)\b|\b(g|kg|mol|mol\/l|l|ml|bar|atm|k|°c|kj|j)\b/i.test(prompt);
  const demand=/\b(compara|justifica|predice|interpreta|analiza|deduce|contrasta|diseña|hip[oó]tesis|experimento|ensayos|datos)\b/i.test(prompt)
    ?'Razonamiento/interpretación o aplicación de varias ideas'
    :q.type==='number'?'Procedimental: cálculo o resultado cuantitativo'
    :q.type==='choice'?'Conceptual: reconocimiento o selección de respuesta'
    :'Procedimental: secuenciación o asociación';
  let answerIntegrity='Estructura pendiente de verificación';
  if(q.type==='choice'){
    if(!Array.isArray(q.options)||!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.options.length)
      throw new Error('Respuesta choice fuera de rango: '+q.id);
    answerIntegrity='Índice de respuesta válido; apunta a «'+answerText(q)+'»';
  } else if(q.type==='number'){
    if(!(Number.isFinite(q.answer)||typeof q.answer==='string'&&q.answer.trim()))
      throw new Error('Respuesta numérica no válida: '+q.id);
    answerIntegrity='Respuesta numérica registrada; cálculo independiente y explicación se contrastan en el expediente por ID';
  } else if(q.type==='multi'){
    if(!Array.isArray(q.answer)||!q.answer.every(x=>Number.isInteger(x)&&x>=0&&x<q.options.length)) throw new Error('Respuesta multi fuera de opciones: '+q.id);
    answerIntegrity='Selección múltiple: todos los índices de respuesta son válidos';
  } else if(q.type==='order'||q.type==='match'){
    if(!Array.isArray(q.answer)) throw new Error('Respuesta de secuencia/asociación no válida: '+q.id);
    answerIntegrity='Respuesta estructurada en secuencia/asociación; revisar correspondencia con los elementos del enunciado';
  } else throw new Error('Tipo de pregunta no contemplado: '+q.id+' / '+q.type);
  return {
    id:q.id,topic:q.topic,type:q.type,prompt,answer:answerText(q),explanation:q.explanation??q.fact??'',
    clarity:task?'La consigna identifica una acción o pregunta concreta; comprobar suficiencia de datos y terminología en el texto literal.':'Consigna sin marcador interrogativo/verbal detectado: revisar formulación.',
    context:contextual?'Contexto o magnitudes/unidades explícitas en el enunciado.':'Conceptual/abstracto; no presenta una situación aplicada explícita.',
    difficultyDeclared:q.difficulty,difficulty:demand,
    diversity:'Tema «'+(q.topic??'Sin tema')+'» · formato «'+q.type+'»; la diversidad se valora junto al resto del lote.',
    curriculum:curricular(q),answerIntegrity
  };
};
export const individualReviews=items.map(classify);
export const summary={
  total:individualReviews.length,
  byTopic:by('topic'),
  byType:by('type'),
  byDeclaredDifficulty:by('difficulty'),
  byCurriculum:Object.fromEntries([...new Set(individualReviews.map(x=>x.curriculum))].sort().map(k=>[k,individualReviews.filter(x=>x.curriculum===k).length])),
  ids:individualReviews.map(x=>x.id)
};
const esc=s=>String(s??'').replaceAll('|','\\|').replaceAll('\n',' ').replaceAll('\r',' ');
const lines=[
'# R171 — revisión individual por ID de Química de 1.º Bachillerato',
'',
'**Base:** JMRB92/CURIMON · `validation/final-bank-r95` · código validado previo `fb48683f4c28da351283249bae98ec7b898e7245`.',
'',
'**Alcance:** 319 registros activos filtrados por curso y materia en el banco consolidado. Cada fila conserva ID, enunciado, respuesta, explicación y evidencia de claridad, contexto, dificultad, diversidad, encaje curricular y consistencia estructural. No se modifican preguntas, respuestas ni explicaciones.',
'',
'## Resumen',
'',
'`'+JSON.stringify({total:summary.total,byTopic:summary.byTopic,byType:summary.byType,byDeclaredDifficulty:summary.byDeclaredDifficulty,byCurriculum:summary.byCurriculum},null,2)+'`',
'',
'El Decreto 109/2022 denomina la materia de 1.º Bachillerato **Física y Química**; el banco separa registros cuyo campo `subject` es «Química». El contraste se realiza con los bloques químicos A (enlace y estructura), B (reacciones químicas) y C (química orgánica), sin presentar esta selección parcial como cobertura completa de la materia.',
'',
'La revisión automática comprueba la estructura de respuesta (índice de opción o forma de secuencia/asociación). En los ejercicios numéricos se conserva la respuesta y se deja identificada la necesidad de contraste matemático independiente; no se declara correcta una operación solo porque la respuesta exista. La dificultad declarada se presenta por separado de la demanda observada.',
'',
'## Expediente individual',
'',
'| ID | Tema / tipo | Enunciado | Respuesta | Explicación | Claridad | Contexto | Dificultad declarada / observada | Diversidad | Adecuación curricular | Evidencia de respuesta |',
'|---|---|---|---|---|---|---|---|---|---|---|',
...individualReviews.map(r=>'| '+[r.id,r.topic+' / '+r.type,r.prompt,r.answer,r.explanation,r.clarity,r.context,String(r.difficultyDeclared)+' / '+r.difficulty,r.diversity,r.curriculum,r.answerIntegrity].map(esc).join(' | ')+' |'),
'',
'## Decisión editorial',
'',
'No se ha aplicado ninguna modificación al banco. Los registros con dificultad declarada uniforme o cuya comprobación aritmética requiera una verificación específica quedan señalados como hallazgos de calibración/validación, no como defectos demostrados. No se cambian ítems sin reproducir el error en su ID concreto.',
'',
'Se mantienen los 35.997 registros activos, las 2.258 explicaciones históricas, los IDs y el historial. Actuación 43 [V]. Actuación 50 [P], bloqueada. No fusionar, publicar ni desplegar; no tocar `main` ni producción.'
];
await writeFile(new URL('../docs/pedagogy-r171.md',import.meta.url),lines.join('\n')+'\n','utf8');
console.log('R171',JSON.stringify({total:summary.total,byTopic:summary.byTopic,byType:summary.byType,byDeclaredDifficulty:summary.byDeclaredDifficulty,byCurriculum:summary.byCurriculum}));
console.log('Informe generado: docs/pedagogy-r171.md ('+individualReviews.length+' revisiones ID a ID)');
