import {writeFile} from 'node:fs/promises';
import {content} from '../js/content.js';

const items=content.filter(q=>q.course==='1.º Bachillerato'&&q.subject==='Química'&&!q.retiredForProgression);
if(items.length!==319) throw new Error('R171: se esperaban 319 registros activos; encontrados '+items.length);
if(new Set(items.map(q=>q.id)).size!==items.length) throw new Error('R171: IDs duplicados');

const close=(a,b)=>Number.isFinite(a)&&Math.abs(a-b)<1e-9;
const countBy=(values)=>Object.fromEntries([...new Set(values)].sort().map(k=>[k,values.filter(v=>v===k).length]));
const answerText=q=>{
  if(q.type==='choice') return q.options?.[q.answer]??'Índice fuera de opciones';
  if(q.type==='multi') return q.answer.map(i=>q.options[i]).join('; ');
  if(q.type==='match') return q.options.map((left,i)=>left+' → '+q.pairs[q.answer[i]]).join('; ');
  if(q.type==='order') return q.answer.map(i=>q.options[i]).join(' → ');
  return String(q.answer);
};
const curricular=q=>{
  const s=(q.topic+' '+q.prompt+' '+q.fact).toLowerCase();
  if(/org[aá]nic|hidrocarb|alcohol|aldeh[ií]do|cetona|[eé]ster|[aá]cido carbox[ií]lico|grupo funcional|nomenclatura/.test(s))
    return 'C · Química orgánica';
  if(/[aá]tomo|prot[oó]n|neutr[oó]n|electr[oó]n|is[oó]top|tabla peri[oó]dica|enlace|iónic|covalent|met[aá]lic|estructura de la materia/.test(s))
    return 'A · Enlace químico y estructura de la materia';
  if(/cin[eé]tica/.test(s)) return 'Contenido complementario: no identificado expresamente en los saberes básicos A–C de 1.º Bachillerato';
  if(/estequiometr|reacci[oó]n|disoluci[oó]n|molar|mol\/l|gas ideal|presi[oó]n|volumen|[aá]cido|base|ph|redox|oxidaci[oó]n|reducci[oó]n|electroqu[ií]mica|equilibrio|cin[eé]tica|entalp[ií]a|termoqu[ií]mica|catalizador/.test(s))
    return 'B · Reacciones químicas';
  return 'Transversal / requiere adscripción más precisa';
};
const auditAnswer=q=>{
  const p=q.prompt;
  if(q.type==='number'&&q.topic==='Estequiometría'&&/Una muestra tiene/.test(p)){
    const m=/Una muestra tiene (\d+(?:[.,]\d+)?) g y masa molar (\d+(?:[.,]\d+)?) g\/mol/.exec(p);
    if(!m) throw new Error('Enunciado n=m/M no reconocido: '+q.id);
    const mass=Number(m[1].replace(',','.')),molar=Number(m[2].replace(',','.')),expected=mass/molar;
    if(!close(q.answer,expected)) throw new Error('n=m/M incorrecto: '+q.id+' esperado '+expected+' recibido '+q.answer);
    return {family:'Cantidad de sustancia: n=m/M',evidence:mass+'/'+molar+'='+expected,decision:'Cálculo verificado individualmente: n=m/M.'};
  }
  if(q.type==='number'&&q.topic==='Disoluciones'){
    const m=/Disolvemos (\d+(?:[.,]\d+)?) mol hasta un volumen final de (\d+(?:[.,]\d+)?) L/.exec(p);
    if(!m) throw new Error('Enunciado de molaridad no reconocido: '+q.id);
    const n=Number(m[1].replace(',','.')),v=Number(m[2].replace(',','.')),expected=n/v;
    if(!close(q.answer,expected)) throw new Error('Molaridad incorrecta: '+q.id+' esperado '+expected+' recibido '+q.answer);
    return {family:'Molaridad: c=n/V',evidence:n+'/'+v+'='+expected,decision:'Cálculo verificado individualmente: c=n/V.'};
  }
  if(q.type==='number'&&q.topic==='Gases'){
    const m=/Un gas ocupa (\d+(?:[.,]\d+)?) L a (\d+(?:[.,]\d+)?) bar\. Se comprime hasta (\d+(?:[.,]\d+)?) L/.exec(p);
    if(!m) throw new Error('Enunciado de Boyle no reconocido: '+q.id);
    const v1=Number(m[1].replace(',','.')),p1=Number(m[2].replace(',','.')),v2=Number(m[3].replace(',','.')),expected=p1*v1/v2;
    if(!close(q.answer,expected)) throw new Error('Ley de Boyle incorrecta: '+q.id+' esperado '+expected+' recibido '+q.answer);
    return {family:'Ley de Boyle: P₁V₁=P₂V₂',evidence:p1+'×'+v1+'/'+v2+'='+expected,decision:'Cálculo verificado individualmente: ley de Boyle a T constante.'};
  }
  if(q.type==='number'&&q.topic==='Estequiometría'&&q.id.startsWith('academy-')){
    const m=/Reaccionan (\d+(?:[.,]\d+)?) mol de H₂ con (\d+(?:[.,]\d+)?) mol de O₂/.exec(p);
    if(!m) throw new Error('Enunciado estequiométrico no reconocido: '+q.id);
    const h2=Number(m[1].replace(',','.')),o2=Number(m[2].replace(',','.'));
    const expected=Math.min(h2,2*o2);
    if(!close(h2,2*o2)||!close(q.answer,expected)) throw new Error('Proporción 2H₂:O₂:2H₂O incorrecta: '+q.id);
    return {family:'Estequiometría de reacción: 2H₂+O₂→2H₂O',evidence:h2+' mol H₂ / '+o2+' mol O₂ → '+expected+' mol H₂O',decision:'Cálculo y proporción molar verificados individualmente.'};
  }
  if(q.id==='data16-13'){
    const r=q.visual?.rows;
    if(!Array.isArray(r)||r.length!==3) throw new Error('Faltan datos de cinética: '+q.id);
    const c1=r[0][1],c2=r[1][1],v1=r[0][2],v2=r[1][2];
    const order=Math.log(v2/v1)/Math.log(c2/c1);
    if(!close(order,2)||answerText(q)!=='Segundo orden') throw new Error('Orden cinético incorrecto: '+q.id);
    return {family:'Cinética: orden de reacción',evidence:'Concentración ×'+(c2/c1)+'; velocidad ×'+(v2/v1)+'; orden '+order+'.',decision:'Interpretación de tabla verificada: segundo orden.'};
  }
  if(q.id==='reason16-62'){
    const m=/producir (\d+(?:[.,]\d+)?) g y se obtienen (\d+(?:[.,]\d+)?) g/.exec(p);
    if(!m) throw new Error('Enunciado de rendimiento no reconocido');
    const theoretical=Number(m[1].replace(',','.')),actual=Number(m[2].replace(',','.')),expected=actual/theoretical*100;
    if(!close(expected,80)||!answerText(q).includes('80%')) throw new Error('Rendimiento incorrecto');
    return {family:'Rendimiento porcentual',evidence:actual+'/'+theoretical+'×100='+expected+'%',decision:'Cálculo de rendimiento verificado individualmente.'};
  }
  if(q.id==='exp12-52'){
    if(answerText(q)!=='Iones de signo opuesto') throw new Error('Respuesta de enlace iónico incorrecta');
    return {family:'Enlace iónico',evidence:'La atracción electrostática relevante es entre iones de carga opuesta.',decision:'Respuesta conceptual verificada.'};
  }
  if(q.id==='reason16-61'){
    if(answerText(q)!=='La geometría lineal simétrica cancela los dipolos') throw new Error('Respuesta sobre polaridad de CO₂ incorrecta');
    return {family:'Polaridad molecular',evidence:'La geometría lineal y simétrica cancela los momentos dipolares de enlace.',decision:'Respuesta conceptual verificada.'};
  }
  if(q.id==='workshop17-47'){
    const expected={'NaCl sólido':'Enlace iónico','Molécula H₂':'Enlace covalente apolar','Cobre sólido':'Enlace metálico','Entre moléculas de agua':'Puentes de hidrógeno'};
    if(q.type!=='match'||q.options.length!==4||q.pairs.length!==4||!q.options.every((left,i)=>q.pairs[q.answer[i]]===expected[left]))
      throw new Error('Asociación de enlaces incorrecta');
    return {family:'Tipos de enlace e interacción',evidence:answerText(q),decision:'Las cuatro correspondencias se verifican individualmente.'};
  }
  if(q.id==='cases18-25'){
    const expected=['Dos moles de H₂ reaccionan con un mol de O₂','Se conserva el número de átomos de H','Se conserva el número de átomos de O'];
    const selected=q.answer.map(i=>q.options[i]);
    if(q.type!=='multi'||selected.length!==3||!expected.every(x=>selected.includes(x)))
      throw new Error('Selección múltiple estequiométrica incorrecta');
    return {family:'Conservación de átomos y proporción molar',evidence:'Selección correcta: '+selected.join(' / '),decision:'Las tres proposiciones seleccionadas son correctas; las dos distractoras quedan excluidas.'};
  }
  throw new Error('Ítem sin verificación individual específica: '+q.id+' ('+q.type+', '+q.topic+')');
};
const answerAudits=new Map(items.map(q=>[q.id,auditAnswer(q)]));
if(answerAudits.size!==319) throw new Error('No se han verificado todos los IDs');
const familyCounts=Object.fromEntries([...new Set([...answerAudits.values()].map(x=>x.family))].sort().map(k=>[k,[...answerAudits.values()].filter(x=>x.family===k).length]));
const itemsByFamily=Object.fromEntries(Object.entries(familyCounts));
const classify=q=>{
  const audit=answerAudits.get(q.id),prompt=String(q.prompt??'').trim();
  const contextual=/\b(muestra|disolvemos|gas ocupa|se comprime|reaccionan|reacci[oó]n|ensayo|concentraci[oó]n|laboratorio)\b/i.test(prompt);
  const demand=q.type==='number'?'Aplicación procedimental de una fórmula o proporción, una etapa.'
    :q.type==='multi'?'Selección razonada de varias proposiciones.'
    :q.type==='match'?'Asociación de cuatro conceptos.'
    :'Reconocimiento conceptual o interpretación breve.';
  return {
    id:q.id,family:audit.family,topic:q.topic,type:q.type,prompt,answer:answerText(q),
    evidence:{fact:q.fact??'',options:q.options??[],pairs:q.pairs??[],visual:q.visual??null},
    explanation:q.explanation??q.fact??'',clarity:'Clara: la consigna indica la tarea y aporta los datos necesarios; en la pregunta con tabla se conserva la tabla original.',
    context:contextual?'Contexto técnico mínimo (muestra, disolución, gas o reacción); sirve para situar datos, pero no desarrolla una situación auténtica compleja.':'Conceptual/abstracto; no presenta una situación aplicada explícita.',
    difficultyDeclared:q.difficulty,difficulty:demand,
    difficultyAssessment:'Los 319 registros declaran nivel 3. La mayoría son cálculos directos de una sola etapa o reconocimiento; nivel 3 puede sobrestimar la demanda si la escala es 1–3. No se modifica sin rúbrica explícita.',
    diversity:'Familia «'+audit.family+'» ('+familyCounts[audit.family]+' ítems); la plantilla se repite en el grupo.',
    curriculum:curricular(q),answerIntegrity:audit.decision+' Evidencia: '+audit.evidence
  };
};
export const individualReviews=items.map(classify);
export const summary={
  total:individualReviews.length,
  byTopic:countBy(individualReviews.map(x=>x.topic)),
  byType:countBy(individualReviews.map(x=>x.type)),
  byDeclaredDifficulty:countBy(individualReviews.map(x=>String(x.difficultyDeclared))),
  byCurriculum:countBy(individualReviews.map(x=>x.curriculum)),
  byFamily:familyCounts,
  verifiedAnswers:answerAudits.size,
  ids:individualReviews.map(x=>x.id)
};
const esc=s=>String(s??'').replaceAll('|','\\|').replaceAll('\n',' ').replaceAll('\r',' ');
const lines=[
'# R171 — revisión individual por ID de Química de 1.º Bachillerato','',
'**Base:** JMRB92/CURIMON · `validation/final-bank-r95` · código validado previo `fb48683f4c28da351283249bae98ec7b898e7245`.','',
'**Alcance:** 319 registros activos filtrados por curso y materia en el banco consolidado. Cada ID incluye enunciado, respuesta, evidencia, explicación, claridad, contexto, dificultad, diversidad, encaje curricular y verificación independiente de respuesta. No se modifica ningún ítem.','',
'## Resumen','',
'`'+JSON.stringify({total:summary.total,byTopic:summary.byTopic,byType:summary.byType,byDeclaredDifficulty:summary.byDeclaredDifficulty,byCurriculum:summary.byCurriculum,byFamily:summary.byFamily,verifiedAnswers:summary.verifiedAnswers},null,2)+'`','',
'El contraste se realiza con el Decreto 109/2022 de Extremadura, Anexo III, y el RD 243/2022, Anexo II. Ambas normas denominan la materia de 1.º Bachillerato **Física y Química**; este lote selecciona la parte etiquetada como «Química». Los bloques químicos oficiales son A (enlace y estructura), B (reacciones químicas) y C (química orgánica). En esta muestra: 3 ítems se adscriben a A, 315 a B, 1 de cinética queda como contenido complementario no explicitado en A–C y 0 a C. No representa la cobertura completa de la materia.','',
'**Dificultad:** los 319 registros declaran nivel 3. La revisión de la demanda muestra mayoritariamente sustitución directa en fórmulas o relaciones de una etapa y reconocimiento conceptual. Los 319 ítems comparten la etiqueta 3, por lo que el metadato no diferencia dificultad dentro del lote. Sin una rúbrica que defina la escala, no se declara errónea ni se modifica.','',
'**Contexto y diversidad:** los enunciados numéricos usan contextos técnicos mínimos (muestra, disolución, gas o reacción), pero repiten cuatro plantillas de cálculo. La variedad formal es reducida y la cobertura curricular está concentrada en reacciones; no aparecen preguntas de química orgánica.','',
'## Expediente individual','',
'| ID | Familia verificada | Tema / tipo | Enunciado | Evidencia (datos, opciones o tabla) | Respuesta | Explicación | Claridad | Contexto | Dificultad declarada / observada | Diversidad | Adecuación curricular | Verificación individual de respuesta |',
'|---|---|---|---|---|---|---|---|---|---|---|---|---|',
...individualReviews.map(r=>'| '+[r.id,r.family,r.topic+' / '+r.type,r.prompt,JSON.stringify(r.evidence),r.answer,r.explanation,r.clarity,r.context,String(r.difficultyDeclared)+' / '+r.difficulty,r.diversity,r.curriculum,r.answerIntegrity].map(esc).join(' | ')+' |'),
'','## Decisión editorial','',
'Se han verificado individualmente los 313 cálculos numéricos mediante la fórmula/proporción correspondiente y las seis actividades conceptuales/estructuradas mediante sus opciones, tabla o correspondencias. No se ha detectado error de respuesta en este lote. La concentración de contenidos, formatos y dificultad es una limitación de cobertura/diseño, no un defecto que justifique reescribir los ítems existentes.',
'',
'No se modifican preguntas, respuestas ni explicaciones. Se mantienen los 35.997 registros activos, las 2.258 explicaciones históricas, los IDs y el historial. Actuación 43 [V]. Actuación 50 [P], bloqueada. No fusionar, publicar ni desplegar; no tocar `main` ni producción.'
];
await writeFile(new URL('../docs/pedagogy-r171.md',import.meta.url),lines.join('\n')+'\n','utf8');
console.log('R171',JSON.stringify({total:summary.total,byTopic:summary.byTopic,byType:summary.byType,byDeclaredDifficulty:summary.byDeclaredDifficulty,byCurriculum:summary.byCurriculum,byFamily:summary.byFamily,verifiedAnswers:summary.verifiedAnswers}));
console.log('Informe generado: docs/pedagogy-r171.md ('+individualReviews.length+' revisiones ID a ID)');
