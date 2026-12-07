// Contenido editorial nuevo. Referencias temáticas orientativas, no revisión externa.
export const rcContent=[];
const add=(id,subject,course,topic,fact,prompt,answer,options,explanation,type='choice',difficulty=1)=>rcContent.push({id:`rc1-${id}`,subject,course,topic,fact,prompt,answer,options,explanation,type,difficulty,source:'Elaboración propia · '+topic,review:'pending'});
// Cada bloque contiene hechos independientes. Se alterna la posición de la respuesta.
const blocks=[
['Lengua','1.º ESO','Gramática',`Adjetivo|Describe cualidades de un sustantivo|Nombra acciones|Une oraciones
Verbo|Expresa acciones, estados o procesos|Nombra únicamente objetos|Indica siempre una cantidad
Pronombre|Puede ocupar el lugar de un grupo nominal|Es siempre un artículo|Solo indica lugar
Adverbio|Puede modificar un verbo, adjetivo u otro adverbio|Concuerda siempre en género|Es siempre un sustantivo
Preposición|Introduce un término y establece relaciones|Tiene tiempo verbal|Designa únicamente personas
Conjunción|Enlaza elementos u oraciones|Indica siempre plural|Es una forma verbal
Sinónimo|Palabra de significado igual o semejante|Palabra de significado contrario|Palabra sin significado
Antónimo|Palabra de significado opuesto|Palabra de igual sonido necesariamente|Nombre propio
Diptongo|Dos vocales en una misma sílaba|Dos consonantes seguidas|Dos vocales en sílabas distintas
Hiato|Vocales contiguas en sílabas distintas|Dos vocales en una misma sílaba|Una consonante muda`],
['Lengua','3.º ESO','Literatura',`Símil|Comparación explícita de dos realidades|Exageración deliberada|Repetición de sonidos
Hipérbole|Exageración expresiva|Descripción objetiva exacta|Comparación siempre con como
Anáfora|Repetición al comienzo de enunciados|Inversión de letras|Eliminación de todos los verbos
Personificación|Atribución de rasgos humanos a seres no humanos|Enumeración numérica|Definición de una palabra
Narrador omnisciente|Conoce pensamientos de los personajes|Solo habla en versos|Siempre es protagonista
Verso|Unidad rítmica de un poema|Capítulo de novela|Acotación teatral
Estrofa|Conjunto de versos|Conjunto de capítulos|Lista de personajes
Acotación|Indicación escénica en una obra teatral|Rima consonante|Nombre de un autor`],
['Inglés','1.º ESO','Vocabulario',`apple|manzana|pera|uva
pear|pera|manzana|plátano
grape|uva|fresa|naranja
bread|pan|leche|arroz
milk|leche|agua|zumo
rice|arroz|trigo|maíz
chair|silla|mesa|cama
table|mesa|silla|puerta
window|ventana|pared|suelo
door|puerta|techo|ventana
river|río|montaña|lago
mountain|montaña|valle|río
forest|bosque|desierto|océano
cloud|nube|viento|trueno
rain|lluvia|nieve|sol
snow|nieve|lluvia|niebla
sun|sol|luna|estrella
moon|luna|sol|cielo
star|estrella|nube|lago
school|escuela|hospital|mercado
teacher|profesor|alumno|médico
student|estudiante|profesor|cocinero
pencil|lápiz|regla|mochila
notebook|cuaderno|pizarra|bolígrafo
journey|viaje|comida|descanso
bridge|puente|túnel|carretera
island|isla|continente|montaña
beach|playa|bosque|desierto
feather|pluma|escama|hoja
wing|ala|pata|cola
root|raíz|flor|fruto
seed|semilla|tallo|rama
heart|corazón|pulmón|hueso
brain|cerebro|estómago|riñón
bone|hueso|músculo|piel
light|luz|sombra|sonido
shadow|sombra|luz|calor
sound|sonido|color|peso
clock|reloj|espejo|ventana
key|llave|candado|caja`],
['Historia','2.º ESO','Civilizaciones e historia',`Mesopotamia|Región histórica entre el Tigris y el Éufrates|Isla del Atlántico|Península escandinava
Polis griega|Ciudad-estado de la antigua Grecia|Provincia romana moderna|Castillo feudal
República romana|Etapa anterior al Imperio romano|Etapa posterior a Bizancio|Reino medieval francés
Feudalismo|Organización basada en vínculos de dependencia y tierras|Sistema de fábricas mecanizadas|Sistema electoral universal moderno
Al-Ándalus|Territorio ibérico bajo poder musulmán en diferentes épocas|Imperio de los aztecas|Región de Escandinavia
Renacimiento|Movimiento cultural europeo que recuperó modelos clásicos|Periodo de glaciación|Revolución informática
Humanismo|Corriente que revalorizó el estudio del ser humano y los clásicos|Teoría de la electricidad|Sistema de cultivo
Gremio|Asociación de artesanos de un oficio|Legión romana|Conjunto de planetas
Mecenas|Persona que apoya económicamente a artistas o intelectuales|Soldado sin rango|Comerciante exclusivamente marítimo
Sufragio|Derecho o ejercicio del voto|Impuesto sobre cosechas|Sistema de escritura`],
['Biología','1.º ESO','Seres vivos',`Mitocondria|Orgánulo relacionado con la respiración celular|Parte del oído|Tipo de roca
Cloroplasto|Orgánulo donde ocurre la fotosíntesis|Hueso del brazo|Grupo de bacterias
Membrana plasmática|Regula el intercambio entre célula y medio|Produce todos los anticuerpos|Es el esqueleto de un animal
ADN|Molécula que almacena información genética|Gas atmosférico|Tipo de grasa exclusivamente
Ecosistema|Seres vivos y entorno físico que interactúan|Solo animales domésticos|Solo el clima
Hongo|Organismo que obtiene nutrientes por absorción|Planta con raíces necesariamente|Roca sedimentaria
Bacteria|Organismo unicelular procariota|Animal pluricelular|Mineral
Vertebrado|Animal con columna vertebral|Animal sin células|Planta con flores
Anfibio|Grupo que incluye ranas y salamandras|Grupo que incluye tiburones|Grupo de árboles
Estoma|Abertura regulable en órganos aéreos de plantas|Cavidad del corazón|Mineral del suelo
Polinización|Transferencia de polen|Digestión de proteínas|Formación de minerales
Biodiversidad|Variedad de formas de vida|Cantidad de agua dulce|Velocidad del viento
Descomponedor|Organismo que degrada materia orgánica|Animal que solo come frutas|Instrumento de medida
Hábitat|Lugar y condiciones donde vive un organismo|Nombre de una especie|Tipo de célula
Cromosoma|Estructura que contiene ADN asociado a proteínas|Vaso sanguíneo|Tipo de tejido muscular`],
['Geología','1.º ESO','Tierra',`Erosión|Desgaste y retirada de materiales|Formación de ADN|Evaporación exclusiva
Sedimentación|Depósito de materiales transportados|Fusión de un metal|Respiración celular
Basalto|Roca ígnea volcánica|Roca formada por conchas necesariamente|Tipo de gas
Caliza|Roca formada principalmente por carbonato cálcico|Metal puro|Roca hecha solo de hielo
Mármol|Roca metamórfica derivada de calizas o dolomías|Roca volcánica vítrea|Tipo de suelo orgánico
Fósil|Resto o señal de actividad de organismos del pasado|Planeta en formación|Mineral artificial necesariamente
Epicentro|Punto de la superficie situado sobre el foco sísmico|Centro exacto de la Tierra|Crater de cualquier volcán
Litosfera|Capa rígida exterior de la Tierra|Parte líquida de una célula|Capa de nubes
Manto terrestre|Capa entre corteza y núcleo|Capa de ozono|Océano más profundo
Cuenca hidrográfica|Territorio cuyas aguas drenan hacia una salida común|Un tipo de volcán|Un planeta enano`],
['Inteligencia artificial','1.º Bachillerato','Conceptos de IA',`Dato de entrenamiento|Ejemplo utilizado para ajustar un modelo|Resultado siempre verdadero|Contraseña de usuario
Sobreajuste|Ajuste excesivo a datos de entrenamiento que dificulta generalizar|Falta de batería|Compresión de una imagen
Regresión|Predicción de valores numéricos|Clasificación de letras exclusivamente|Borrado de datos
Sesgo en datos|Desbalance o patrón que puede afectar resultados|Garantía de imparcialidad|Ruido de altavoces
Etiqueta|Categoría o valor asociado a un ejemplo|Código de acceso secreto|Tamaño del ordenador
Aprendizaje supervisado|Aprendizaje a partir de ejemplos con resultados conocidos|Aprendizaje sin datos|Una red social
Aprendizaje no supervisado|Busca patrones sin etiquetas de salida dadas|Exige una etiqueta por ejemplo|Siempre usa imágenes
Validación|Evaluación para seleccionar o ajustar decisiones del modelo|Entrenamiento ilimitado|Publicación sin revisar
Alucinación de un modelo|Salida aparentemente plausible pero no fundamentada|Prueba de conciencia|Error de teclado únicamente
Privacidad|Protección y uso adecuado de información personal|Difusión obligatoria de todos los datos|Eliminar toda contraseña`],
['Música','1.º ESO','Lenguaje musical',`Tempo|Velocidad del pulso musical|Altura de una nota|Material de un instrumento
Pulso|Referencia regular que organiza el tiempo musical|Volumen máximo|Nombre de una escala
Melodía|Sucesión organizada de alturas|Conjunto de silencios únicamente|Instrumento de cuerda
Armonía|Combinación y relaciones entre sonidos simultáneos|Velocidad de un baile|Dibujo de una partitura
Intensidad|Cualidad relacionada con la fuerza sonora|Duración de la nota exclusivamente|Nombre de una clave
Pentagrama|Cinco líneas donde se escribe música|Cuatro instrumentos de viento|Ocho notas simultáneas
Clave de sol|Signo que fija la posición de una nota de referencia|Indicación de velocidad|Nombre de un tambor
Silencio musical|Signo que representa una duración sin sonido|Nota más aguda|Sonido más fuerte
Crescendo|Aumento gradual de intensidad|Disminución de velocidad necesariamente|Pausa de toda la obra
Orquesta|Agrupación de instrumentos que interpretan música|Una única nota|Tipo de danza exclusivamente`],
['Educación Plástica','1.º ESO','Arte y diseño',`Perspectiva|Representación de profundidad en una superficie|Mezcla exclusiva de rojo y azul|Textura de un papel
Punto de fuga|Punto hacia el que convergen líneas paralelas proyectadas en perspectiva|Centro de cualquier círculo|Color primario
Contraste|Diferencia perceptible entre elementos|Ausencia total de diferencias|Tipo de pincel
Textura|Cualidad visual o táctil de una superficie|Número de lados de un polígono|Medida del tiempo
Silueta|Contorno o forma exterior reconocible|Interior de un motor|Escala musical
Collage|Composición que reúne materiales o fragmentos|Escultura exclusivamente de mármol|Técnica de afinar instrumentos
Grabado|Técnica de impresión desde una matriz trabajada|Mezcla de gases|Cálculo de áreas
Composición|Organización de elementos en una obra|Borrado de una imagen|Tipo de roca
Color complementario|Color opuesto a otro en un modelo cromático dado|Color idéntico|Color siempre negro
Saturación|Grado de pureza o intensidad cromática|Tamaño del lienzo|Longitud de una línea`],
['Filosofía','1.º Bachillerato','Pensamiento crítico',`Premisa|Proposición de partida de un razonamiento|Conclusión necesariamente falsa|Emoción sin argumento
Conclusión|Proposición que se deriva o se pretende justificar|Dato irrelevante por definición|Pregunta sin respuesta
Deducción|Razonamiento en el que una conclusión se sigue de premisas si es válido|Adivinación|Votación popular
Inducción|Inferencia general a partir de casos o evidencias particulares|Repetición literal de una frase|Medición de velocidad
Epistemología|Estudio filosófico del conocimiento|Estudio de los volcanes|Estudio de los insectos
Estética|Reflexión filosófica sobre arte y experiencia estética|Cálculo de impuestos|Estudio de células
Falacia|Razonamiento defectuoso que puede parecer convincente|Prueba siempre válida|Dato experimental infalible
Dilema moral|Situación que enfrenta obligaciones o valores difíciles de conciliar|Operación de suma|Juego de palabras exclusivamente
Autonomía moral|Capacidad de decidir reflexivamente según principios|Obediencia automática|Ausencia de toda responsabilidad
Justicia|Concepto relativo a lo debido y al trato equitativo|Velocidad de caída|Tipo de instrumento`],
['Cultura general','Cultura general','Ciencia y cultura',`Telescopio|Instrumento para observar objetos lejanos|Instrumento para medir masa|Instrumento para cortar papel
Microscopio|Instrumento para observar objetos muy pequeños|Instrumento para medir distancia en kilómetros|Instrumento musical
Brújula|Instrumento que orienta mediante una aguja magnética u otro sistema|Instrumento para medir volumen|Máquina de imprimir
Barómetro|Instrumento para medir presión atmosférica|Instrumento para medir masa|Instrumento para medir tiempo
Sismógrafo|Instrumento que registra movimientos sísmicos|Instrumento para medir humedad del aire|Instrumento para cocinar
Espectroscopio|Instrumento que permite estudiar espectros|Instrumento para pesar frutas|Instrumento para medir horas
Biblioteca|Colección organizada de recursos de lectura y consulta|Estación de tren|Tipo de clima
Museo|Institución que conserva e interpreta patrimonio|Máquina de sumar|Tipo de volcán
Ecuador terrestre|Circunferencia de referencia de latitud cero|Meridiano de longitud cero|Órbita lunar
Año bisiesto|Año de 366 días en el calendario gregoriano|Año de 365 días siempre|Año de 400 días`]
];
let k=0;
for(const [subject,course,topic,rows] of blocks)for(const row of rows.split('\n')){const [term,correct,...wrong]=row.split('|');const english=subject==='Inglés';const fact=english?`En inglés, «${term}» significa «${correct}».`:`${term}: ${correct}.`;const o=[correct,...wrong];const i=k%3;[o[0],o[i]]=[o[i],o[0]];add(`concept-${k}`,subject,course,topic,fact,english?`¿Qué significa «${term}» en inglés?`:`¿Qué describe mejor «${term}»?`,i,o,fact);k++;}
// Problemas prácticos con parámetros variados; identificadores estables y soluciones explícitas.
const num=(id,s,c,t,f,p,a,e,d=2)=>add(id,s,c,t,f,p,a,[],e,'number',d);
for(let i=1;i<=180;i++){
 const a=2+i%19,b=3+Math.floor(i/19),n=i+10;
 num(`percent-${i}`,'Matemáticas','1.º ESO','Porcentajes','Un porcentaje es una parte de cada cien.',`¿Cuánto es el ${5*a} % de ${20*n}?`,a*n,`${5*a}×${20*n}/100=${a*n}.`,1);
 num(`volume-${i}`,'Matemáticas','2.º ESO','Volumen','El volumen de un prisma rectangular es largo × ancho × alto.',`Caja de ${a} cm de largo, ${b} cm de ancho y 4 cm de alto. Volumen en cm³.`,4*a*b,`${a}×${b}×4=${4*a*b}.`);
 num(`energy-${i}`,'Física','4.º ESO','Energía cinética','La energía cinética es mv²/2.',`Un cuerpo de ${2*a} kg se mueve a ${b} m/s. Energía cinética en J.`,a*b*b,`${2*a}×${b}²/2=${a*b*b}.`);
 num(`work-${i}`,'Física','4.º ESO','Trabajo','El trabajo de una fuerza constante paralela al desplazamiento es F·d.',`Una fuerza constante de ${a*5} N desplaza un objeto ${b} m en su dirección. Trabajo en J.`,a*5*b,`${a*5}×${b}=${a*5*b}.`);
 num(`resistors-${i}`,'Tecnología','3.º ESO','Resistencias','Las resistencias en serie se suman.',`Tres resistencias en serie de ${a*10}, ${b*10} y ${n} Ω. Resistencia total en Ω.`,a*10+b*10+n,`${a*10}+${b*10}+${n}=${a*10+b*10+n}.`);
 num(`gears-${i}`,'Tecnología','3.º ESO','Engranajes','En dos engranajes, las velocidades son inversamente proporcionales a sus dientes.',`Engranaje motriz de ${a*10} dientes a ${b*100} rpm y conducido de ${a*20} dientes. Rapidez del conducido en rpm.`,b*50,`${a*10}×${b*100}/${a*20}=${b*50}.`);
 num(`solution-${i}`,'Química','3.º ESO','Concentración','La concentración en masa es masa de soluto entre volumen de disolución.',`Hay ${a*b} g de soluto en ${b} L de disolución. Concentración en g/L.`,a,`${a*b}/${b}=${a}.`);
 num(`budget-${i}`,'Economía','4.º ESO','Presupuesto','El saldo es la diferencia entre ingresos y gastos.',`Ingresas ${n*10} € y gastas ${n*7} €. ¿Cuánto ahorras?`,n*3,`${n*10}−${n*7}=${n*3}.`);
 num(`population-${i}`,'Geografía','3.º ESO','Demografía','La densidad de población es población dividida por superficie.',`Una región tiene ${a*b*100} habitantes y ${b*10} km². Densidad en habitantes/km².`,a*10,`${a*b*100}/${b*10}=${a*10}.`);
 num(`storage-${i}`,'Digitalización','4.º ESO','Almacenamiento','En unidades decimales, un GB equivale a 1000 MB.',`¿Cuántos MB decimales hay en ${i} GB?`,i*1000,`${i}×1000=${i*1000}.`,1);
}
const seen=new Set();for(let i=0;i<rcContent.length;){const q=rcContent[i],key=q.subject+'|'+q.prompt;if(seen.has(key))rcContent.splice(i,1);else{seen.add(key);i++;}}
