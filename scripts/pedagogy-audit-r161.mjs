import {content} from '../js/content.js';
import {incubationQuestions} from '../js/incubation.js';
import {subjects} from '../js/catalog.js';
import {displayArea,assignArea,catalog} from '../js/academy.js';
import {validQuestion} from '../js/engine.js';
import {curriculumSources} from '../js/evolution.js';

const bank=[...content.filter(q=>!q.retiredForProgression),...incubationQuestions];
const norm=v=>String(v??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const normOption=v=>String(v??'').normalize('NFC').replace(/\s+/gu,' ').trim();
const curriculumCourses=new Set(catalog.map(x=>x.course));
const rows=[], flags={};
const add=(q,kind,detail)=>{rows.push({id:q.id,course:q.course,subject:q.subject,area:displayArea(q),topic:q.topic||'',difficulty:q.difficulty||0,type:q.type,prompt:q.prompt,options:q.options,answer:q.answer,fact:q.fact,explanation:q.explanation,kind,detail});flags[kind]=(flags[kind]||0)+1;};
const prompts=new Map(),signatures=new Map();
const catalogKeys=new Set(catalog.map(x=>x.course+'|'+x.name));
const courseStage=c=>/infantil/i.test(c||'')?'Infantil':/primaria/i.test(c||'')?'Primaria':c==='Cultura general'?'General':c?.includes('ESO')?'ESO':c?.includes('Bachillerato')?'Bachillerato':'unknown';
for(const q of bank){
  if(!validQuestion(q))add(q,'invalid-schema','El motor rechaza la estructura o la respuesta.');
  if(courseStage(q.course)==='unknown')add(q,'course-unknown','Etapa o curso no reconocido.');
  if(!subjects.includes(q.subject))add(q,'subject-unknown','Materia ausente del catálogo.');
  const candidate={...q,area:undefined},storedArea=displayArea(q),fallbackArea=displayArea(candidate),resolvedArea=catalogKeys.has(q.course+'|'+storedArea)?storedArea:catalogKeys.has(q.course+'|'+fallbackArea)?fallbackArea:assignArea(candidate);
  if(curriculumCourses.has(q.course)&&!catalogKeys.has(q.course+'|'+resolvedArea))add(q,'curriculum-route','Curso y área no enlazan con el catálogo curricular.');
  if(!String(q.prompt||'').trim()||norm(q.prompt).length<8||(norm(q.prompt).length<12&&norm(q.fact).length<20))add(q,'prompt-clarity','Enunciado y contexto demasiado breves; requiere lectura humana.');
  if(!String(q.fact||'').trim()||!String(q.explanation||'').trim()||!String(q.source||'').trim())add(q,'pedagogical-metadata','Falta hecho, explicación o referencia declarada.');
  if(!Number.isInteger(q.difficulty)||q.difficulty<1||q.difficulty>3)add(q,'difficulty-range','Dificultad fuera de 1–3.');
  if(['choice','boolean','multi','order','match','memory'].includes(q.type)){
    const opts=q.options.map(normOption);
    if(new Set(opts).size!==opts.length)add(q,'duplicate-distractor','Opciones repetidas tras normalizar.');
    if(q.type==='choice'||q.type==='boolean'){
      if(!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.options.length)add(q,'answer-index','Índice de respuesta fuera de rango.');
      else if(q.options.filter(x=>normOption(x)===normOption(q.options[q.answer])).length!==1)add(q,'answer-ambiguous','La opción correcta no es única.');
    }
    if(q.type==='boolean'&&(q.options.length!==2||new Set(q.options.map(normOption)).size!==2))add(q,'boolean-format','Verdadero/falso no presenta dos opciones diferenciadas.');
  }
  if(q.type==='number'){
    if(!Number.isFinite(q.answer))add(q,'numeric-answer','Respuesta numérica no finita.');
    if(q.type==='number'&&['Física','Química','Tecnología'].includes(q.subject)&&/\b(distancia|masa|temperatura|velocidad|corriente|tensi[oó]n|resistencia|energ[ií]a|[aá]rea|volumen|presi[oó]n|fuerza|longitud|superficie|potencia|densidad|altura|radio|per[ií]metro|tiempo|peso|concentraci[oó]n)\b/i.test(q.prompt+' '+q.fact)&&!/(\b(?:cm|m|km|mm|kg|g|mg|s|min|h|A|V|J|W|mol|L|mL|Hz|rpm|Pa|kPa|N|K|C|F|mA|mV|kW|kWh|Wh|m\/s|m\/s²|N\/C|g\/L|mol\/L|cm²|m²|cm³|m³)\b|Ω|€|%|°C|°)/i.test(q.prompt+' '+q.fact))add(q,'unit-review','Posible magnitud sin unidad explícita; requiere revisión contextual.');
  }
  if(/\b(seg[uú]n|observa|mira)\s+(la imagen|el texto|la tabla|el gr[aá]fico|el fragmento)\b/i.test(q.prompt)&&!q.visual&&!q.image&&!q.media&&!q.context)add(q,'missing-context','El enunciado parece depender de un recurso no declarado.');
  const answerKey=Array.isArray(q.answer)?q.answer.map(i=>normOption(q.options?.[i])).join('>'):normOption(q.answer);
  const contextKey=q.visual?JSON.stringify(q.visual):String(q.image||q.media||'');
  const optionsKey=(q.options||[]).map(normOption).sort().join('|');
  const promptKey=q.course+'|'+normOption(q.prompt)+'|'+normOption(q.fact)+'|'+optionsKey+'|'+answerKey+'|'+contextKey;
  if(prompts.has(promptKey))add(q,'prompt-duplicate','Coincide con '+prompts.get(promptKey));
  else prompts.set(promptKey,q.id);
  const sig=q.course+'|'+normOption(q.prompt)+'|'+normOption(q.fact)+'|'+(q.options||[]).map(normOption).sort().join('|')+'|'+answerKey+'|'+contextKey;
  if(signatures.has(sig)&&signatures.get(sig)!==q.id)add(q,'item-duplicate','Coincide con '+signatures.get(sig));
  else signatures.set(sig,q.id);
  const explanation=norm(q.explanation),answer=Array.isArray(q.answer)?q.answer.map(i=>norm(q.options?.[i])).join(' '):typeof q.answer==='number'&&q.type!=='number'?norm(q.options?.[q.answer]):norm(q.answer);
  if(explanation&& (explanation===norm(q.prompt)||explanation===answer||/responde a la situacion planteada|es el aspecto principal/.test(explanation)))add(q,'explanation-review','Explicación posiblemente tautológica o que repite la respuesta.');
  if(courseStage(q.course)==='unknown'||!curriculumSources[courseStage(q.course)]&&courseStage(q.course)!=='General')add(q,'curriculum-stage','Etapa sin referencia curricular configurada.');
}
const grouped=new Map();
for(const q of bank){const k=q.course+'|'+q.subject;const r=grouped.get(k)||{course:q.course,subject:q.subject,total:0,topics:new Set(),types:new Set(),levels:new Set()};r.total++;if(q.topic)r.topics.add(q.topic);r.types.add(q.type);r.levels.add(q.difficulty);grouped.set(k,r);}
const diversity=[...grouped.values()].map(x=>({course:x.course,subject:x.subject,total:x.total,topics:x.topics.size,types:x.types.size,difficulties:x.levels.size})).filter(x=>x.total>=10&&(x.topics<2||x.types<2||x.difficulties<2));
const result={active:bank.length,activeContent:content.filter(q=>!q.retiredForProgression).length,incubation:incubationQuestions.length,screenedRecords:bank.length,humanReviewedRecords:0,flags,screenedWithoutFlags:bank.length-new Set(rows.map(x=>x.id)).size,flaggedRecords:new Set(rows.map(x=>x.id)).size,diversityWarnings:diversity.length,diversity,findings:rows};
export {result,rows};
if(process.argv[1]&&import.meta.url===new URL(process.argv[1],'file:').href){
 const counts=Object.entries(flags).sort((a,b)=>b[1]-a[1]);
 const samplesByKind=Object.fromEntries(counts.map(([kind])=>[kind,rows.filter(x=>x.kind===kind).slice(0,15)]));
 const courseCounts={},routeSubjects={};for(const row of rows){const key=row.course+' | '+row.kind;courseCounts[key]=(courseCounts[key]||0)+1;if(row.kind==='curriculum-route'){const skey=row.course+' | '+row.subject+' | '+row.area;routeSubjects[skey]=(routeSubjects[skey]||0)+1;}}
 console.log(JSON.stringify({active:result.active,flags:Object.fromEntries(counts),flaggedRecords:result.flaggedRecords,screenedRecords:result.screenedRecords,humanReviewedRecords:result.humanReviewedRecords,diversityWarnings:diversity.length,samplesByKind,courseCounts,routeSubjects,diversity},null,2));
 console.log('Automated screening only. No item is certified or auto-rewritten.');
}
