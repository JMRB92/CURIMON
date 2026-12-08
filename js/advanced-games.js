// Advanced mini-games with explicit level ranges and independent rules.
const s=(prompt,options,answer,explanation)=>({mode:'select',prompt,options,answer:[answer],explanation});
const m=(prompt,options,answer,explanation)=>({mode:'multi',prompt,options,answer,explanation});
const o=(prompt,options,answer,explanation)=>({mode:'sequence',prompt,options,answer,explanation});
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const numeric=(prompt,v,explanation)=>s(prompt,[String(v),String(v+1),String(v-2)],0,explanation);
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
['circuitseries','Circuito en serie','🔋','Tecnología',23,()=>{let a=rand(2,20),b=rand(2,20);return numeric('Resistencias de '+a+' Ω y '+b+' Ω en serie. Resistencia total (Ω):',a+b,'En serie se suman.');}],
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
