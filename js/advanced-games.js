// Advanced mini-games with explicit level ranges and independent rules.
const s=(prompt,options,answer,explanation)=>({mode:'select',prompt,options,answer:[answer],explanation});
const m=(prompt,options,answer,explanation)=>({mode:'multi',prompt,options,answer,explanation});
const o=(prompt,options,answer,explanation)=>({mode:'sequence',prompt,options,answer,explanation});
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const numeric=(prompt,v,explanation)=>s(prompt,[String(v),String(v+1),String(v-2)],0,explanation);

const esNumber=new Intl.NumberFormat('es-ES',{maximumFractionDigits:2,useGrouping:false});
const numES=value=>esNumber.format(value);
function electricityQuestion(prompt,solution,unit,explanation,wrong,input){
  const values=[...new Set([solution,...wrong].filter(n=>Number.isFinite(n)&&n>=0))];
  for(let n=1;values.length<4;n++)if(!values.includes(solution+n))values.push(solution+n);
  return {...s(prompt,values.slice(0,4).map(n=>numES(n)+' '+unit),0,explanation),
    electricity:{family:input.family,template:input.template,data:input.data,solution,unit}};
}
// Two different unknowns where the circuit allows them; small integer data maintain exact solutions.
const electricityFamilies={
  serie:[
    ({rand:n,ask})=>{const a=n(2,12),b=n(2,12),c=n(2,12),r=a+b+c;
      return ask(`Tres resistencias de ${a} Ω, ${b} Ω y ${c} Ω forman una sola rama en serie. ¿Cuánto vale la resistencia equivalente?`,r,'Ω',
        `En serie, Rₑ = R₁ + R₂ + R₃ = ${a} + ${b} + ${c} = ${r} Ω.`,[a+b,b+c,Math.max(a,b,c)],{a,b,c});},
    ({rand:n,ask})=>{const a=n(2,12),b=n(2,12),i=n(1,5),r=a+b,v=i*r;
      return ask(`Una fuente de ${v} V alimenta resistencias de ${a} Ω y ${b} Ω en serie. ¿Qué corriente pasa por ambas?`,i,'A',
        `Rₑ = ${a} + ${b} = ${r} Ω. La corriente es la misma en ambas: I = V/Rₑ = ${v}/${r} = ${i} A.`,[v,v/a,i*2],{a,b,i,v});}
  ],
  paralelo:[
    ({rand:n,ask})=>{const k=n(2,12),a=2*k,b=2*k;
      return ask(`Conectas dos resistencias de ${a} Ω entre los mismos dos bornes, en paralelo. ¿Qué resistencia equivalente resulta?`,k,'Ω',
        `Dos resistencias iguales en paralelo equivalen a la mitad de una: Rₑ = ${a}/2 = ${k} Ω.`,[a,a+b,k+1],{a,b});},
    ({rand:n,ask})=>{const k=n(2,10),a=2*k,b=3*k,v=6*k*n(1,5),i=v/a+v/b;
      return ask(`Dos ramas en paralelo de ${a} Ω y ${b} Ω se conectan a ${v} V. ¿Qué corriente total entrega la fuente?`,i,'A',
        `Ambas ramas reciben ${v} V. Se suman sus corrientes: ${v}/${a} + ${v}/${b} = ${v/a} + ${v/b} = ${i} A.`,[v/a,v/b,v],{a,b,v});}
  ],
  mixto:[
    ({rand:n,ask})=>{const k=n(2,10),a=n(2,12),b=2*k,c=2*k,r=a+k;
      return ask(`Un circuito mixto tiene una resistencia de ${a} Ω en serie con un bloque de dos resistencias en paralelo, de ${b} Ω y ${c} Ω. ¿Cuál es la resistencia total?`,r,'Ω',
        `El bloque en paralelo equivale a ${b}/2 = ${k} Ω. Luego, en serie: Rₑ = ${a} + ${k} = ${r} Ω.`,[a+b+c,k,a+b],{a,b,c});},
    ({rand:n,ask})=>{const k=n(2,10),a=n(2,12),b=3*k,c=6*k,i=n(1,5),r=a+2*k,v=i*r;
      return ask(`Una fuente de ${v} V alimenta una resistencia de ${a} Ω en serie con un bloque en paralelo de ${b} Ω y ${c} Ω. ¿Qué corriente total sale de la fuente?`,i,'A',
        `El paralelo da (${b} × ${c})/(${b} + ${c}) = ${2*k} Ω. Rₑ = ${r} Ω; I = ${v}/${r} = ${i} A.`,[v,v/a,i*2],{a,b,c,v});}
  ],
  ohm:[
    ({rand:n,ask})=>{const r=n(2,18),i=n(1,6),v=r*i;
      return ask(`Una resistencia óhmica de ${r} Ω conduce ${i} A. ¿Qué tensión se mide entre sus extremos?`,v,'V',
        `Ley de Ohm: V = R × I = ${r} × ${i} = ${v} V.`,[r+i,r/i,v+2],{r,i});},
    ({rand:n,ask})=>{const r=n(2,18),i=n(2,6),v=r*i;
      return ask(`En un componente óhmico se miden ${v} V y ${i} A. ¿Cuánto vale su resistencia?`,r,'Ω',
        `Ley de Ohm despejada: R = V/I = ${v}/${i} = ${r} Ω.`,[v*i,v-i,v],{v,i});}
  ],
  potencia:[
    ({rand:n,ask})=>{const v=n(3,18),i=n(2,6),w=v*i;
      return ask(`Un motor de corriente continua funciona a ${v} V y toma ${i} A. ¿Qué potencia eléctrica recibe?`,w,'W',
        `P = V × I = ${v} × ${i} = ${w} W.`,[v+i,v/i,w+3],{v,i});},
    ({rand:n,ask})=>{const r=n(2,16),i=n(2,6),w=i*i*r;
      return ask(`Una resistencia de ${r} Ω lleva una corriente de ${i} A. ¿Cuánta potencia disipa como calor?`,w,'W',
        `P = I²R = ${i}² × ${r} = ${w} W.`,[i*r,i*i+r,w+3],{r,i});}
  ],
  energia:[
    ({rand:n,ask})=>{const w=10*n(2,20),h=n(2,8),wh=w*h;
      return ask(`Una luminaria de ${w} W permanece encendida durante ${h} horas. ¿Cuánta energía consume en vatios hora?`,wh,'Wh',
        `E = P × t = ${w} W × ${h} h = ${wh} Wh.`,[w+h,w/h,wh*60],{w,h});},
    ({rand:n,ask})=>{const w=250*n(2,8),h=2*n(1,6),kwh=w*h/1000;
      return ask(`Un equipo de ${w} W funciona ${h} horas. ¿Cuánto marca el contador en kilovatios hora para ese equipo?`,kwh,'kWh',
        `E = ${w} × ${h} = ${w*h} Wh. Al dividir entre 1000 se obtienen ${numES(kwh)} kWh.`,[w*h,kwh*10,kwh+1],{w,h});}
  ]
};
export function makeElectricityQuestion({family,template,random=Math.random}={}){
  const keys=Object.keys(electricityFamilies);
  const n=(min,max)=>min+Math.floor(random()*(max-min+1));
  family??=keys[n(0,keys.length-1)];
  if(!Object.hasOwn(electricityFamilies,family))throw new RangeError('Familia eléctrica desconocida.');
  const rows=electricityFamilies[family];
  template??=n(0,rows.length-1);
  if(!Number.isInteger(template)||!rows[template])throw new RangeError('Modelo eléctrico desconocido.');
  const ask=(prompt,solution,unit,explanation,wrong,data)=>
    electricityQuestion(prompt,solution,unit,explanation,wrong,{family,template,data});
  return rows[template]({rand:n,ask});
}

const entries=[
['discount','Mercado de descuentos','🛒','Matemáticas',4,()=>{let n=rand(2,20);return numeric('Un precio de '+4*n+' € baja un 25 %. Precio final en €:',3*n,'Quedan tres cuartas partes: '+3*n+'.');}],
['fractionorder','Escalera de fracciones','🧮','Matemáticas',5,()=>o('Ordena de menor a mayor.',['3/4','1/4','1/2','1'],[1,2,0,3],'1/4 < 1/2 < 3/4 < 1.')],
['mapscale','Cartógrafo','🗺️','Geografía',6,()=>{let n=rand(2,12),k=rand(2,5);return numeric('Cada cm del mapa representa '+k+' km. Calcula la distancia real de '+n+' cm.',n*k,n+' × '+k+' km.');}],
['syntactic','Detective sintáctico','🔎','Lengua',7,()=>m('Selecciona los verbos conjugados.',['Cantábamos','Cantante','Dibujaron','Dibujo (sustantivo)','Leeremos'],[0,2,4],'Los verbos conjugados expresan persona y número.')],
['pastverbs','Viaje al pasado','⌛','Inglés',8,()=>m('Selecciona las formas correctas de pasado simple.',['went','goed','ate','eated','wrote'],[0,2,4],'Go → went; eat → ate; write → wrote.')],
['biocycle','Ciclo vital','🌱','Biología',9,()=>o('Ordena el ciclo de una planta con semilla desde la germinación.',['Producción de semillas','Germinación','Floración','Crecimiento'],[1,3,2,0],'Germinación, crecimiento, floración y producción de semillas.')],
['timecalc','Reloj maestro','🕰️','Matemáticas',10,()=>{let h=rand(1,4),n=rand(1,5)*10;return numeric(h+' h y '+n+' min equivalen a ¿cuántos minutos?',h*60+n,'60 minutos por hora.');}],
['laborder','Método científico','🧪','Biología',16,()=>o('Ordena una investigación sencilla.',['Analizar resultados','Formular hipótesis','Plantear pregunta','Experimentar'],[2,1,3,0],'Pregunta, hipótesis, experimento, análisis.')],
['coordinates','Mapa cartesiano','📍','Matemáticas',18,()=>{let a=rand(1,9),b=rand(1,9);return s('¿En qué cuadrante está ('+(-a)+','+b+')?',['II','I','IV','III'],0,'x negativa, y positiva: segundo cuadrante.');}],
['roman','Cronista romano','🏛️','Historia',20,()=>o('Ordena las etapas políticas de Roma.',['Imperio','República','Monarquía'],[2,1,0],'Monarquía → República → Imperio.')],
['circuitseries','Laboratorio de circuitos','🔋','Tecnología',23,()=>makeElectricityQuestion()],
['phases','Cambios de estado','🧊','Física',25,()=>m('Selecciona cambios que absorben calor en condiciones habituales.',['Fusión','Condensación','Vaporización','Solidificación'],[0,2],'Fusión y vaporización absorben energía.')],
['ratio','Reto proporcional','📐','Matemáticas',30,()=>{let a=rand(3,15),b=rand(2,6);return numeric(b+' piezas cuestan '+a*b+' €. ¿Cuánto cuestan '+(b+1)+'?',a*(b+1),'Cada pieza cuesta '+a+' €.');}],
['oxidation','Átomo en equilibrio','⚛️','Química',32,()=>{let a=rand(3,15);return numeric('Átomo neutro con '+a+' protones. ¿Cuántos electrones tiene?',a,'En un átomo neutro las cargas se compensan.');}],
['energy','Central energética','⚡','Física',36,()=>{let a=rand(2,12),b=rand(2,8);return numeric('Masa '+2*a+' kg; velocidad '+b+' m/s. Energía cinética en J:',a*b*b,'Ec=mv²/2.');}],
['netprivacy','Escudo de permisos','🔒','Digitalización',38,()=>m('Una calculadora pide permisos. ¿Cuáles suelen ser innecesarios?',['Contactos','Micrófono','Ubicación precisa','Usar el teclado de la app'],[0,1,2],'Una calculadora no necesita contactos, micrófono ni ubicación.')],
['genetics','Cruce genético','🧬','Biología',42,()=>s('Cruce Aa × Aa. ¿Qué proporción esperada tiene aa?',['1/4','1/2','3/4'],0,'Combinaciones AA, Aa, aA, aa.')],
['parabola','Cazador de raíces','📈','Matemáticas',46,()=>{let a=rand(2,9),b=rand(10,18);return m('Selecciona las raíces de x²−'+(a+b)+'x+'+a*b+'=0.',[String(a),String(b),String(a+b),String(a*b)],[0,1],'Suma '+(a+b)+' y producto '+a*b+'.');}],
['debate','Debate razonado','💬','Filosofía',48,()=>s('Un argumento desacredita al interlocutor en lugar de sus razones. ¿Qué falacia es?',['Ad hominem','Modus ponens','Reducción al absurdo'],0,'Ataca a la persona y no a la afirmación.')],
['chronicle','Archivo contemporáneo','📰','Historia',52,()=>o('Ordena los acontecimientos.',['Caída del muro de Berlín (1989)','Crac de 1929','Fin de la Segunda Guerra Mundial (1945)','Inicio de la Primera Guerra Mundial (1914)'],[3,1,2,0],'1914, 1929, 1945, 1989.')],
['control','Control automático','🎛️','Tecnología',55,()=>o('Ordena un ciclo de control con realimentación.',['Actuador','Comparar referencia y salida','Medir salida','Calcular acción de control'],[2,1,3,0],'Medición, comparación, control y actuación.')],
['trig','Triángulo experto','📐','Matemáticas',61,()=>{let n=rand(1,12);return numeric('Triángulo rectángulo: hipotenusa '+5*n+', cateto '+3*n+'. Otro cateto:',4*n,'Terna pitagórica 3-4-5 escalada.');}],
['reaction','Balance de reacción','⚗️','Química',62,()=>m('En CH₄ + 2O₂ → CO₂ + 2H₂O, selecciona las afirmaciones correctas.',['Se conserva C','Se conserva H','Se conserva O','Se destruyen átomos'],[0,1,2],'Se conservan los átomos de todos los elementos.')],
['latin','Declinador','📜','Latín',64,()=>s('Genitivo singular de rosa, rosae:',['rosae','rosam','rosas'],0,'Primera declinación: genitivo singular -ae.')],
['staging','Escenario maestro','🎭','Artes escénicas',66,()=>m('Selecciona elementos que contribuyen directamente a una puesta en escena.',['Iluminación','Interpretación','Escenografía','Precio del papel de la entrada'],[0,1,2],'Luz, interpretación y espacio configuran la puesta en escena.')],
['counterpoint','Taller musical','🎼','Música',70,()=>s('Dos melodías independientes suenan simultáneamente. ¿Qué textura es?',['Polifonía','Monodia','Silencio'],0,'Polifonía: varias líneas melódicas simultáneas.')],
['derivative','Cazador de extremos','📉','Matemáticas',81,()=>{let n=rand(1,15);return numeric('¿En qué x tiene mínimo f(x)=x²−'+2*n+'x+1?',n,'f′=2x−'+2*n+'=0.');}],
['capacitance','Laboratorio eléctrico','⚡','Física',84,()=>{let a=rand(1,12),b=rand(2,8);return numeric('C='+2*a+' μF; V='+b+' V. Energía en μJ:',a*b*b,'E=CV²/2.');}],
['business','Dirección de empresa','💼','Economía',88,()=>{let a=rand(2,10),b=rand(2,8);return numeric('Costes fijos '+100*a*b+' €, margen por unidad '+10*b+' €. Umbral en unidades:',10*a,'Coste fijo dividido por margen.');}],
['greek','Traductor heleno','🏺','Griego',90,()=>m('Selecciona letras del alfabeto griego.',['α','β','δ','Ж','Ñ'],[0,1,2],'Alfa, beta y delta son letras griegas.')]
];
export const advancedGames=entries.map(([id,name,icon,subject,minLevel])=>({id:'adv-'+id,name,icon,subject,minLevel,type:'choice'}));
export const advancedVariants=Object.fromEntries(entries.map(([id,,,,,factory])=>['adv-'+id,factory]));

// Retos avanzados alternativos con contenido diferenciado.
const pick=rows=>rows[rand(0,rows.length-1)];
Object.assign(advancedVariants,{
'adv-fractionorder':()=>{const n=rand(5,12);return o('Ordena de menor a mayor.',[3+'/'+n,1+'/'+n,2+'/'+n],[1,2,0],'Con igual denominador se ordenan los numeradores.');},
'adv-syntactic':()=>{const a=pick([['Cantábamos','Dibujaron','Leeremos','Cantante','Dibujo (nombre)'],['Escribo','Corrieron','Vivís','Escritor','Carrera'],['Saldrás','Comieron','Dormimos','Salida','Comida']]);return m('Selecciona los verbos conjugados.',a,[0,1,2],'Las tres formas verbales expresan persona y número.');},
'adv-pastverbs':()=>{const a=pick([['went','ate','wrote','goed','eated'],['saw','took','made','seed','taked'],['bought','ran','drank','buyed','runned']]);return m('Selecciona las formas correctas de pasado simple.',a,[0,1,2],a.slice(0,3).join(', ')+' son formas correctas.');},
'adv-biocycle':()=>{const [p,a]=pick([['planta',['Germinación','Crecimiento','Floración','Producción de semillas']],['mariposa',['Huevo','Oruga','Crisálida','Mariposa adulta']],['rana',['Huevo','Renacuajo','Metamorfosis','Rana adulta']]]);return o('Ordena el ciclo vital de '+p+'.',a,[0,1,2,3],a.join(' → '));},
'adv-laborder':()=>{const p=pick(['crecimiento de plantas','disolución de sal','germinación de semillas']);return o('Para investigar '+p+', ordena las etapas.',['Pregunta','Hipótesis','Experimento','Análisis de resultados'],[0,1,2,3],'Primero se plantea la pregunta y después se contrasta la hipótesis.');},
'adv-coordinates':()=>{const x=rand(1,9)*(rand(0,1)?1:-1),y=rand(1,9)*(rand(0,1)?1:-1),q=x>0?(y>0?0:3):(y>0?1:2);return s('¿En qué cuadrante está ('+x+', '+y+')?',['I','II','III','IV'],q,'Los signos de las coordenadas determinan el cuadrante.');},
'adv-roman':()=>{const a=pick([['Monarquía','República','Imperio'],['Fundación tradicional de Roma (753 a. C.)','Inicio de la República (509 a. C.)','Augusto (27 a. C.)'],['César cruza el Rubicón (49 a. C.)','Augusto (27 a. C.)','Caída del Imperio de Occidente (476)']]);return o('Ordena los hitos romanos del más antiguo al más reciente.',a,[0,1,2],a.join(' → '));},
'adv-phases':()=>{const hot=rand(0,1);return m('Selecciona cambios que '+(hot?'absorben':'ceden')+' calor.',['Fusión','Condensación','Vaporización','Solidificación'],hot?[0,2]:[1,3],hot?'Fusión y vaporización absorben calor.':'Condensación y solidificación ceden calor.');},
'adv-genetics':()=>{const [p,i]=pick([['Aa × Aa',0],['Aa × aa',1],['AA × aa',2],['aa × aa',3]]);return s('Cruce '+p+'. ¿Qué proporción esperada tiene aa?',['1/4','1/2','0','1'],i,'Con segregación mendeliana, la proporción es '+['1/4','1/2','0','1'][i]+'.');},
'adv-debate':()=>{const [p,i]=pick([['Se ataca a la persona en vez de sus razones',0],['Se atribuye al rival una versión deformada de su argumento',1],['Se presentan solo dos opciones cuando existen más',2]]);return s(p+'. ¿Qué falacia es?',['Ad hominem','Hombre de paja','Falso dilema'],i,'Corresponde a '+['ad hominem','hombre de paja','falso dilema'][i]+'.');},
'adv-chronicle':()=>{const a=pick([['1914: inicio de la Primera Guerra Mundial','1929: crac bursátil','1945: fin de la Segunda Guerra Mundial'],['1945: creación de la ONU','1957: Tratados de Roma','1989: caída del Muro de Berlín'],['1789: Revolución francesa','1815: Congreso de Viena','1871: Imperio alemán']]);return o('Ordena del más antiguo al más reciente.',a,[0,1,2],a.join(' → '));},
'adv-latin':()=>{const a=pick(['rosa','puella','terra','aqua']);return s('Genitivo singular de '+a+' (primera declinación):',[a+'e',a+'m',a+'s'],0,'El genitivo singular termina en -ae.');},
'adv-counterpoint':()=>{const [p,i]=pick([['Dos melodías independientes simultáneas',0],['Una melodía sola sin acompañamiento',1],['Una melodía principal con acompañamiento de acordes',2]]);return s(p+'. ¿Qué textura es?',['Polifonía contrapuntística','Monodia','Melodía acompañada'],i,'La organización de las voces define la textura.');},
'adv-greek':()=>{const a=pick([['α','β','δ','Ж','Ñ'],['λ','μ','π','Д','Ç'],['θ','φ','ω','Я','Ł']]);return m('Selecciona las letras griegas.',a,[0,1,2],a.slice(0,3).join(', ')+' pertenecen al alfabeto griego.');}
});
