import {content} from '../js/content.js';
import {incubationQuestions} from '../js/incubation.js';
import {displayArea} from '../js/academy.js';
const bank=[...content.filter(q=>!q.retiredForProgression),...incubationQuestions];
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[^\p{L}\p{N}\p{Sm}♯♭♮°%/^-]+/gu,' ').trim();
const rows=new Map(), samples=new Map(), signatures=new Map();
for(const q of bank){
 const key=q.course+' | '+displayArea(q), counts=rows.get(key)||{total:0,short:0,tautology:0,context:0,duplicate:0};
 counts.total++;const p=norm(q.prompt), e=norm(q.explanation), answer=Number.isInteger(q.answer)&&['choice','boolean'].includes(q.type)?norm(q.options[q.answer]):'';
 const flags=[];
 if(p.length<15){counts.short++;flags.push('short');}
 if(e===p||(answer&&e===answer)||/responde a la situacion planteada|es el aspecto principal/.test(e)){counts.tautology++;flags.push('tautology');}
 if(/segun (la imagen|el texto|la tabla|el grafico|el fragmento)/.test(p)&&p.length<90){counts.context++;flags.push('context');}
 const sig=q.course+'|'+p+'|'+q.options.map(norm).sort().join('|');if(signatures.has(sig)){counts.duplicate++;flags.push('duplicate');}else signatures.set(sig,q.id);
 rows.set(key,counts);
 for(const flag of flags){const list=samples.get(flag)||[];list.push({id:q.id,course:q.course,subject:q.subject,area:displayArea(q),topic:q.topic,type:q.type,difficulty:q.difficulty,prompt:q.prompt,options:q.options,answer:q.answer,explanation:q.explanation});samples.set(flag,list);}
}
console.log('Active questions scanned:',bank.length);
for(const [key,c] of rows)console.log(key,JSON.stringify(c));
for(const [flag,list] of samples)console.log(flag,JSON.stringify(list));
console.log('Heuristic triage only; not academic certification.');
