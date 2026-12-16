// Referencias oficiales y mapa de materias; las etiquetas de actividades son orientativas.
export const sources={Primaria:'https://www.boe.es/eli/es/rd/2022/03/01/157/con',ESO:'https://www.boe.es/eli/es/rd/2022/03/29/217/con',Bachillerato:'https://www.boe.es/eli/es/rd/2022/04/05/243/con',ExtremaduraESO:'https://doe.juntaex.es/otrosFormatos/html.php?anio=2022&doe=1640o&xml=2022040165',ExtremaduraESO2026:'https://doe.juntaex.es/eli/es-ex/d/2026/07/28/155',ExtremaduraBach:'https://doe.juntaex.es/eli/es-ex/d/2025/07/08/73'};
const first='1.º Bachillerato',second='2.º Bachillerato';
const comunes=[['Educación Física','Educación Física'],['Filosofía','Filosofía'],['Lengua Castellana y Literatura I','Lengua'],['Lengua Extranjera I','Inglés']];
const comunes2=[['Historia de España','Historia'],['Historia de la Filosofía','Filosofía'],['Lengua Castellana y Literatura II','Lengua'],['Lengua Extranjera II','Inglés']];
const modalities=[
['Comunes',comunes,comunes2],
['Ciencias y Tecnología',[['Matemáticas I','Matemáticas'],['Biología, Geología y Ciencias Ambientales','Biología'],['Dibujo Técnico I','Educación Plástica'],['Física y Química','Física'],['Tecnología e Ingeniería I','Tecnología']],[['Matemáticas II','Matemáticas'],['Matemáticas Aplicadas a las Ciencias Sociales II','Matemáticas'],['Biología','Biología'],['Dibujo Técnico II','Educación Plástica'],['Física','Física'],['Geología y Ciencias Ambientales','Geología'],['Química','Química'],['Tecnología e Ingeniería II','Tecnología']]],
['Humanidades y Ciencias Sociales',[['Latín I','Latín'],['Matemáticas Aplicadas a las Ciencias Sociales I','Matemáticas'],['Economía','Economía'],['Griego I','Griego'],['Historia del Mundo Contemporáneo','Historia'],['Literatura Universal','Lengua']],[['Latín II','Latín'],['Matemáticas Aplicadas a las Ciencias Sociales II','Matemáticas'],['Empresa y Diseño de Modelos de Negocio','Economía'],['Geografía','Geografía'],['Griego II','Griego'],['Historia del Arte','Educación Plástica']]],
['Artes · Plásticas, Imagen y Diseño',[['Dibujo Artístico I','Educación Plástica'],['Cultura Audiovisual','Educación Plástica'],['Dibujo Técnico Aplicado a las Artes Plásticas y al Diseño I','Educación Plástica'],['Proyectos Artísticos','Educación Plástica'],['Volumen','Educación Plástica']],[['Dibujo Artístico II','Educación Plástica'],['Dibujo Técnico Aplicado a las Artes Plásticas y al Diseño II','Educación Plástica'],['Diseño','Educación Plástica'],['Fundamentos Artísticos','Educación Plástica'],['Técnicas de Expresión Gráfico-plástica','Educación Plástica']]],
['Artes · Música y Artes Escénicas',[['Análisis Musical I','Música'],['Artes Escénicas I','Artes escénicas'],['Coro y Técnica Vocal I','Música'],['Cultura Audiovisual','Educación Plástica'],['Lenguaje y Práctica Musical','Música']],[['Análisis Musical II','Música'],['Artes Escénicas II','Artes escénicas'],['Coro y Técnica Vocal II','Música'],['Historia de la Música y de la Danza','Música'],['Literatura Dramática','Artes escénicas']]],
['General',[['Matemáticas Generales','Matemáticas'],['Economía, Emprendimiento y Actividad Empresarial','Economía']],[['Ciencias Generales','Biología'],['Movimientos Culturales y Artísticos','Educación Plástica']]]
];
export const bachSubjects=modalities.flatMap(([route,a,b])=>[[first,a],[second,b]].flatMap(([course,rows])=>rows.map(([name,subject])=>({route,course,name,subject,source:sources.Bachillerato}))));
export const primarySubjects=[['Conocimiento del Medio Natural, Social y Cultural','Biología'],['Educación Artística','Educación Plástica'],['Educación Física','Educación Física'],['Lengua Castellana y Literatura','Lengua'],['Lengua Extranjera','Inglés'],['Matemáticas','Matemáticas'],['Educación en Valores Cívicos y Éticos','Filosofía']].map(([name,subject])=>({course:'6.º Primaria',name,subject,route:'Primaria · tercer ciclo',source:sources.Primaria}));
// Decreto 110/2022, artículos 12 y 13, redacción modificada por Decreto 155/2026.
const esoCommon=[['Educación Física','Educación Física'],['Geografía e Historia','Historia'],['Lengua Castellana y Literatura','Lengua'],['Lengua Extranjera','Inglés']];
const esoBio=['Biología y Geología','Biología'],esoArt=['Educación Plástica, Visual y Audiovisual','Educación Plástica'],esoPhys=['Física y Química','Física'],esoTech=['Tecnología y Digitalización','Tecnología'],esoMusic=['Música','Música'],esoMath=['Matemáticas','Matemáticas'];
const secondLanguage=['Segunda Lengua Extranjera','Inglés'],reinforce=[['Refuerzo Sociolingüístico','Lengua'],['Refuerzo Científico-Tecnológico','Matemáticas']],regional=['Extremestiza: puente entre Extremadura y América','Historia'],europe=['Unión Europea','Geografía'];
const esoRows=[
[1,[...esoCommon,esoMath,esoBio,esoArt,esoMusic],[secondLanguage,...reinforce,['Digitalización Básica','Digitalización']]],
[2,[...esoCommon,esoMath,esoPhys,esoMusic,esoTech,['Educación en Valores Cívicos y Éticos','Filosofía']],[secondLanguage,...reinforce,['Emprendimiento Social y Sostenibilidad','Economía']]],
[3,[...esoCommon,esoMath,esoBio,esoArt,esoPhys,esoTech],[secondLanguage,['Cultura Clásica','Latín'],europe,regional,['Proyecto interdisciplinar u oferta propia','Cultura general']]],
[4,[...esoCommon,['Matemáticas A','Matemáticas'],['Matemáticas B','Matemáticas']],[esoBio,['Digitalización','Digitalización'],['Economía y Emprendimiento','Economía'],['Expresión Artística','Educación Plástica'],esoPhys,['Formación y Orientación Personal y Profesional','Filosofía'],['Latín','Latín'],esoMusic,secondLanguage,['Tecnología','Tecnología'],europe,['Introducción a la Filosofía','Filosofía'],regional,['Proyecto interdisciplinar u oferta propia','Cultura general']]]
];
export const esoSubjects=esoRows.flatMap(([n,core,options])=>[['Comunes y elección de matemáticas',core],['Optativas y materias de elección',options]].flatMap(([route,rows])=>rows.map(([name,subject])=>({route,course:n+'.º ESO',name,subject,source:sources.ExtremaduraESO}))));
export const catalog=[...primarySubjects,...esoSubjects,...bachSubjects,
  // Materias complementarias: se documentan como optativas propias, no como materias estatales.
  {route:'Optativas de centro',course:first,name:'Inteligencia Artificial',subject:'Inteligencia artificial',source:'Programación de centro · optativa propia; no se atribuye como materia estatal'},
  {route:'Competencia digital transversal / optativa de centro',course:first,name:'Competencia digital',subject:'Digitalización',source:'Competencia digital transversal u optativa propia; no se atribuye como materia estatal'}
];
const subjectAliases={'Biología y Geología':['Biología','Geología'],'Física y Química':['Física','Química'],'Geografía e Historia':['Geografía','Historia'],'Tecnología y Digitalización':['Tecnología','Digitalización'],'Educación Artística':['Música','Educación Plástica'],'Conocimiento del Medio Natural, Social y Cultural':['Biología','Geología','Historia','Geografía','Tecnología','Digitalización']};
export function assignArea(q){const rows=catalog.filter(m=>m.course===q.course);if(rows.some(m=>m.name===q.area))return q.area;if(q.course==='4.º ESO'&&q.subject==='Matemáticas'){
  if(String(q.id||'').startsWith('intensive-eso4-matha-a-'))return 'Matemáticas A';
  if(String(q.id||'').startsWith('intensive-eso4-mathb-b-'))return 'Matemáticas B';
  return 'Matemáticas A/B · sin clasificar';
}if(q.area&&q.area!==q.subject&&q.area!=='Competencia digital')return q.area;const candidates=rows.filter(m=>m.route!=='Optativas y materias de elección'&&(m.subject===q.subject||subjectAliases[m.name]?.includes(q.subject)));const names=[...new Set(candidates.map(x=>x.name))];return names.length===1?names[0]:q.area||q.subject;}

export function coverage(bank,course){return catalog.filter(m=>m.course===course).map(m=>{const questions=bank.filter(q=>!q.retiredForProgression&&q.course===m.course&&displayArea(q)===m.name);return {...m,count:questions.length,topics:new Set(questions.map(q=>q.topic).filter(Boolean)).size};});}

// Display aliases leave stored questions and historical mastery keys intact.
const displayAliases={
  '1.º ESO':{'Digitalización':'Digitalización Básica'},
  '4.º ESO':{'Física':'Física y Química','Química':'Física y Química','Biología':'Biología y Geología','Geología':'Biología y Geología','Economía':'Economía y Emprendimiento','Filosofía':'Introducción a la Filosofía'},
  '1.º Bachillerato':{'Inteligencia artificial':'Inteligencia Artificial'},
  '2.º Bachillerato':{'Matemáticas Aplicadas a las CCSS II':'Matemáticas Aplicadas a las Ciencias Sociales II'}
};

export function displayArea(q){
  const area=q.area||q.subject;
  if(q.course==='4.º ESO'&&area==='Matemáticas A/B · sin clasificar'){
    if(String(q.id||'').startsWith('intensive-eso4-matha-a-'))return 'Matemáticas A';
    if(String(q.id||'').startsWith('intensive-eso4-mathb-b-'))return 'Matemáticas B';
  }
  const aliases=displayAliases[q.course];
  return aliases&&Object.hasOwn(aliases,area)?aliases[area]:area;
}
