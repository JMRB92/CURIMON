// Ejercicios paramétricos originales. Fórmulas comprobables; revisión curricular externa pendiente.
export const expanded=[];
const add=(id,subject,course,topic,fact,prompt,answer,explanation,options=[],type='number',difficulty=2)=>expanded.push({id:`b12-${id}`,subject,course,topic,fact,prompt,answer,explanation,options,type,difficulty,source:`Elaboración propia · ${topic}`,review:'pending'});
const num=(id,s,c,t,f,p,a,e,d=2)=>add(id,s,c,t,f,p,a,e,[],'number',d);
for(let i=1;i<=200;i++){
 const a=3+i%19,b=2+Math.floor((i-1)/19),c=5+i%13;
 num(`fraction-${i}`,'Matemáticas','1.º ESO','Fracciones','Para hallar una fracción de una cantidad, multiplica por el numerador y divide por el denominador.',`¿Cuánto es ${a}/${a+1} de ${(a+1)*b}?`,a*b,`${(a+1)*b} ÷ ${a+1} × ${a} = ${a*b}.`,1);
 num(`linear-${i}`,'Matemáticas','2.º ESO','Ecuaciones','En ax+b=c, despejamos x=(c-b)/a.',`Resuelve ${a}x + ${c} = ${a*b+c}.`,b,`x=(${a*b+c}−${c})/${a}=${b}.`);
 num(`area-${i}`,'Matemáticas','2.º ESO','Geometría','Área del triángulo = base × altura / 2.',`Triángulo de base ${2*a} cm y altura ${b} cm. Área en cm².`,a*b,`${2*a}×${b}/2=${a*b}.`);
 num(`speed-${i}`,'Física','2.º ESO','Cinemática','La rapidez media es distancia recorrida dividida por tiempo.',`Recorres ${a*b} m en ${b} s. Rapidez media en m/s.`,a,`v=${a*b}/${b}=${a}.`);
 num(`force-${i}`,'Física','4.º ESO','Dinámica','La fuerza neta es masa por aceleración.',`Una masa de ${a} kg acelera a ${b} m/s². Fuerza neta en N.`,a*b,`F=${a}×${b}=${a*b} N.`);
 num(`ohm-${i}`,'Tecnología','3.º ESO','Electricidad','La ley de Ohm se expresa V=I·R.',`Por un resistor de ${a} Ω circulan ${b} A. Tensión en V.`,a*b,`V=${a}×${b}=${a*b} V.`);
 num(`power-${i}`,'Tecnología','4.º ESO','Potencia','La potencia eléctrica en corriente continua es P=V·I.',`Un receptor consume ${a} A a ${b} V. Potencia en W.`,a*b,`P=${a}×${b}=${a*b} W.`);
 num(`discount-${i}`,'Economía','4.º ESO','Descuentos','Un descuento del 10 % equivale a restar una décima parte del precio.',`Un artículo vale ${10*(i+4)} €. ¿Precio final tras un 10 % de descuento?`,9*(i+4),`${10*(i+4)}−${i+4}=${9*(i+4)} €.`);
 num(`density-${i}`,'Química','2.º ESO','Densidad','La densidad se calcula dividiendo masa por volumen.',`Una muestra de ${a*b} g ocupa ${b} cm³. Densidad en g/cm³.`,a,`ρ=${a*b}/${b}=${a}.`);
 num(`scale-${i}`,'Geografía','1.º ESO','Escalas','A escala 1:100 000, un centímetro equivale a un kilómetro real.',`En un mapa 1:100 000 mides ${i+1} cm. Distancia real en km.`,i+1,`${i+1} cm × 1 km/cm = ${i+1} km.`,1);
 num(`bits-${i}`,'Digitalización','4.º ESO','Información digital','Un byte contiene ocho bits.',`¿Cuántos bits hay en ${i+1} bytes?`,8*(i+1),`${i+1}×8=${8*(i+1)} bits.`,1);
 num(`pulse-${i}`,'Educación Física','2.º ESO','Medición del pulso','Para extrapolar un recuento de 15 segundos a un minuto, multiplica por cuatro; es una estimación.',`En 15 s cuentas ${15+i%26} pulsaciones. Estimación por minuto.`,4*(15+i%26),`${15+i%26}×4=${4*(15+i%26)}.`);
}
const rows=[
['Lengua','1.º ESO','Ortografía','Las palabras agudas llevan tilde cuando terminan en vocal, n o s.','¿Cuál está correctamente escrita?',['camión','camion','cámion'],0,'Camión es aguda y termina en n.'],
['Lengua','3.º ESO','Sintaxis','Un complemento directo puede sustituirse frecuentemente por lo, la, los o las.','En «Leo un libro», ¿qué es «un libro»?',['Sujeto','Complemento directo','Complemento de lugar'],1,'Lo leo: «lo» sustituye al complemento directo.'],
['Inglés','1.º ESO','Vocabulario','A leaf is a part of a plant.','Which word means hoja de una planta?',['Root','Leaf','Stone'],1,'Leaf significa hoja.'],
['Inglés','2.º ESO','Gramática','The third person singular of the present simple normally adds -s.','She ___ football.',['play','plays','playing'],1,'She plays football.'],
['Historia','2.º ESO','Edad Media','La imprenta de tipos móviles se difundió en Europa durante el siglo XV.','¿Qué facilitó su difusión?',['Reproducción de libros','Navegación por satélite','Fotografía digital'],0,'Permitió reproducir textos en mayor cantidad.'],
['Historia','4.º ESO','Contemporánea','La Revolución francesa comenzó en 1789.','¿En qué siglo comenzó?',['XVII','XVIII','XIX'],1,'1789 pertenece al siglo XVIII.'],
['Biología','1.º ESO','Ecología','Los productores elaboran materia orgánica a partir de sustancias inorgánicas.','¿Cuál es un productor fotosintético?',['Roble','Lobo','Águila'],0,'El roble realiza fotosíntesis.'],
['Biología','3.º ESO','Cuerpo humano','Los alvéolos pulmonares permiten el intercambio de gases.','¿Dónde se intercambia oxígeno y dióxido de carbono en el pulmón?',['Alvéolos','Estómago','Hígado'],0,'Los alvéolos tienen una amplia superficie de intercambio.'],
['Geología','1.º ESO','Rocas','El granito es una roca ígnea plutónica.','¿Cómo se forma el granito?',['Enfriamiento del magma en profundidad','Compactación de nieve','Evaporación de agua marina exclusivamente'],0,'El magma cristaliza lentamente en profundidad.'],
['Geología','4.º ESO','Tiempo geológico','La datación relativa ordena sucesos sin asignarles necesariamente edades numéricas.','¿Qué permite conocer?',['Orden temporal','Masa del Sol','Velocidad de un avión'],0,'Establece qué ocurrió antes o después.'],
['Inteligencia artificial','1.º Bachillerato','Datos','Separar datos de entrenamiento y evaluación ayuda a medir generalización.','¿Para qué se usa un conjunto de prueba independiente?',['Evaluar casos no usados para entrenar','Copiar respuestas de entrenamiento','Eliminar toda incertidumbre'],0,'Evalúa el rendimiento en datos no vistos durante el entrenamiento.'],
['Inteligencia artificial','1.º Bachillerato','Clasificación','Clasificar consiste en asignar una categoría a una entrada.','¿Cuál es un ejemplo de clasificación?',['Distinguir correo legítimo de spam','Medir una regla','Sumar dos enteros'],0,'Spam y legítimo son categorías.'],
['Música','1.º ESO','Ritmo','Un compás de 3/4 contiene tres pulsos de negra.','¿Cuántos pulsos de negra hay en un compás de 3/4?',['Dos','Tres','Cuatro'],1,'El numerador indica tres unidades y el denominador la negra.'],
['Música','2.º ESO','Timbre','El timbre permite distinguir sonidos incluso con la misma altura e intensidad.','¿Qué distingue un violín de una flauta en una misma nota?',['Timbre','Duración necesariamente','Silencio'],0,'Sus espectros y envolventes son distintos.'],
['Educación Plástica','1.º ESO','Color','En mezcla aditiva de luz, rojo y verde producen amarillo.','¿Qué color resulta de sumar luces roja y verde?',['Amarillo','Azul','Negro'],0,'Es una mezcla aditiva de luz.'],
['Educación Plástica','3.º ESO','Geometría','La simetría axial refleja una figura respecto a una recta.','¿Qué elemento define esa reflexión?',['Eje','Volumen','Temperatura'],0,'Los puntos correspondientes quedan a igual distancia del eje.'],
['Filosofía','1.º Bachillerato','Argumentación','Una falacia ad hominem ataca a la persona en vez de examinar su argumento.','¿Cuál es un ataque ad hominem?',['Tu idea es falsa porque me caes mal','La conclusión no se sigue de las premisas','Los datos contradicen la hipótesis'],0,'Ataca a la persona y no al razonamiento.'],
['Filosofía','2.º Bachillerato','Ética','La ética reflexiona críticamente sobre la acción moral.','¿Qué pregunta es ética?',['¿Qué deberíamos hacer ante una injusticia?','¿Cuánto mide la mesa?','¿Cuál es el símbolo del sodio?'],0,'Pregunta por cómo deberíamos actuar.'],
['Cultura general','Cultura general','Astronomía','La luz del Sol tarda aproximadamente ocho minutos y veinte segundos en llegar a la Tierra.','¿La luz solar llega de forma instantánea?',['No','Sí','Solo de noche'],0,'La luz tiene velocidad finita.'],
['Cultura general','Cultura general','Inventos','Un termómetro mide temperatura.','¿Qué instrumento mide temperatura?',['Barómetro','Termómetro','Brújula'],1,'El termómetro mide la temperatura.']];
rows.forEach(([s,c,t,f,p,o,a,e],i)=>add(`concept-${i}`,s,c,t,f,p,a,e,o,'choice',c.includes('Bach')?3:1));
// Evitar repetir en el banco enunciados idénticos de los generadores.
const seen=new Set();for(let i=0;i<expanded.length;){const k=expanded[i].subject+'|'+expanded[i].prompt;if(seen.has(k))expanded.splice(i,1);else{seen.add(k);i++;}}
