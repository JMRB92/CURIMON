import {content} from '../js/content.js';

const courseYear = course => Number(/^([1-5])\.º Primaria$/.exec(course)?.[1] || 0);
const activeMath = content.filter(q => !q.retiredForProgression && courseYear(q.course) && q.subject === 'Matemáticas');
const classify = q => {
  const year=courseYear(q.course), id=q.id;
  let family, curriculum, context, clarity, difficulty, diversity, arithmetic;
  if(id.startsWith('ev-school-')){
    const m=/Calcula:\s*(\d+)\s*([+×÷])\s*(\d+)/.exec(q.prompt);
    if(!m) throw new Error('Formato inesperado '+id);
    const a=Number(m[1]),op=m[2],b=Number(m[3]);
    const expected=op==='+'?a+b:op==='×'?a*b:a/b;
    if(op==='÷' && a%b!==0) throw new Error('División no exacta '+id);
    if(q.answer!==expected) throw new Error('Respuesta incorrecta '+id+': '+q.answer+' != '+expected);
    family=op==='+'?'suma directa':op==='×'?'multiplicación directa':'división exacta';
    curriculum=year<=2?'Decreto 107/2022, Anexo III, Matemáticas: A. Sentido numérico, sentido de las operaciones (primer ciclo)':'Decreto 107/2022, Anexo III, Matemáticas: A. Sentido numérico, sentido de las operaciones (ciclo correspondiente)';
    context='Sin situación cotidiana: ejercicio de cálculo directo; adecuado como práctica, no evidencia por sí solo de resolución contextualizada.';
    clarity='Claro: operación y datos explícitos.';
    difficulty=year<=2?'Baja y coherente con la dificultad declarada.':year<=4?'Baja-media; una operación directa.':'Una división exacta de una etapa; nivel básico-medio. La etiqueta 3 es alta respecto a la demanda observada, pero no se cambia sin rúbrica.';
    diversity='Formato numérico y una operación repetida; diversidad interna limitada.';
    arithmetic='Correcta; operación y resultado verificados con los operandos del enunciado.';
  } else if(id.startsWith('exp12-')){
    if(q.topic==='Sentido numérico'){
      const m=/Tienes (\d+) fichas y regalas (\d+)\. ¿Cuántas quedan\?/.exec(q.prompt);
      if(!m) throw new Error('Enunciado de resta inesperado '+id);
      const total=Number(m[1]),given=Number(m[2]),expected=total-given;
      if(q.answer!==expected) throw new Error('Resta incorrecta '+id);
      family='resta contextualizada con fichas';
      curriculum='Decreto 107/2022, Anexo III, Matemáticas: A. Sentido numérico, sentido de las operaciones; suma y resta en situaciones contextualizadas.';
      context='Contexto breve y genérico (fichas); comprensible, aunque poco variado.';
      clarity='Claro: estado inicial, cambio y pregunta están expresos.';
      difficulty=year<=2?'Baja y coherente con primer ciclo.':'Baja-media; resta de una etapa con números naturales.';
      diversity='Plantilla repetida de resta; escasa diversidad de estrategia y contexto.';
      arithmetic='Correcta; cantidad inicial menos fichas regaladas coincide con la respuesta.';
    } else if(q.topic==='Medida'){
      const m=/Un rectángulo mide (\d+) cm por (\d+) cm\. ¿Cuál es su perímetro en cm\?/.exec(q.prompt);
      if(!m) throw new Error('Enunciado de perímetro inesperado '+id);
      const a=Number(m[1]),b=Number(m[2]),expected=2*(a+b);
      if(q.answer!==expected) throw new Error('Perímetro incorrecto '+id);
      family='perímetro de rectángulo';
      curriculum='Decreto 107/2022, Anexo III, Matemáticas: B. Sentido de la medida y C. Sentido espacial; correspondencia temática con medición y propiedades de figuras. No se asigna un criterio literal de perímetro sin cita específica.';
      context='Contexto geométrico explícito con dos longitudes y unidad cm; falta representación gráfica, pero no es necesaria para el cálculo pedido.';
      clarity='Claro: figura, dimensiones, magnitud y unidad de respuesta están indicadas.';
      difficulty='Una aplicación directa de P=2(a+b), sin conversión de unidades; básica-media. El currículo no prescribe el curso exacto de esta fórmula en la ficha.';
      diversity='Segunda plantilla numérica, pero un único tipo de figura y fórmula repetida.';
      arithmetic='Correcta; 2 × (lado + lado) comprobado para los valores del enunciado.';
    } else throw new Error('Tema inesperado '+id+' '+q.topic);
  } else throw new Error('ID no reconocido '+id);
  return {id,course:q.course,prompt:q.prompt,answer:q.answer,explanation:q.explanation,family,topic:q.topic,difficultyDeclared:q.difficulty,clarity,context,difficulty,diversity,curriculum,arithmetic,decision:'Sin defecto aritmético o de claridad demostrado; no modificar pregunta, respuesta ni explicación.'};
};
export const individualReviews=activeMath.map(classify);
export const summary={
  total:individualReviews.length,
  byCourse:Object.fromEntries([1,2,3,4,5].map(y=>[y+'.º Primaria',individualReviews.filter(x=>x.course===y+'.º Primaria').length])),
  byFamily:Object.fromEntries([...new Set(individualReviews.map(x=>x.family))].map(k=>[k,individualReviews.filter(x=>x.family===k).length])),
  ids:individualReviews.map(x=>x.id)
};
export {classify};
