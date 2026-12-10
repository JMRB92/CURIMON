const questions = [];
const source = 'https://doe.juntaex.es/otrosFormatos/html.php?anio=2022&doe=1640o&xml=2022040165';

function add(key, topic, difficulty, type, prompt, options, answer, explanation, extra = {}) {
  questions.push({
    id: 'final-musica1-' + key,
    course: '1.º ESO',
    stage: 'ESO',
    area: 'Música',
    subject: 'Música',
    topic,
    difficulty,
    type,
    prompt,
    options,
    answer,
    fact: explanation,
    explanation,
    source,
    ...extra
  });
}

function choices(topic, rows) {
  for (const row of rows.trim().split('\n')) {
    const [key, level, prompt, correct, otherA, otherB, explanation] = row.split('|');
    const answer = questions.length % 3;
    const options = [otherA, otherB];
    options.splice(answer, 0, correct);
    add(key, topic, Number(level), 'choice', prompt, options, answer, explanation);
  }
}

choices('Cualidades del sonido y escucha', `
rueda|2|Una nota se mantiene el doble de tiempo, con la misma altura e intensidad. ¿Qué cualidad cambió?|La duración.|El registro.|La frecuencia.|La duración indica cuánto tiempo permanece el sonido.
dos-instrumentos|2|Una flauta y un violín tocan la misma nota al mismo volumen. ¿Qué cualidad permite reconocer cada instrumento?|El timbre.|La altura.|La intensidad.|Cada instrumento combina componentes y modos de ataque distintos, lo que produce timbres reconocibles.
cuerdas-identicas|2|Si dos cuerdas tienen el mismo grosor y tensión, ¿qué sucede al acortar la parte vibrante de una?|Suena más aguda.|Suena más grave.|Siempre conserva la misma altura.|Una longitud vibrante menor produce, en esas condiciones, una frecuencia mayor.
micro|3|Dos grabaciones del mismo golpe suenan a volúmenes distintos. ¿Qué conviene comprobar antes de deducir que el golpe fue más fuerte?|Si cambiaron la distancia al micrófono o el nivel de grabación.|Si la pantalla tenía el mismo brillo.|Si ambos archivos tienen el mismo nombre.|La captación puede cambiar la amplitud registrada sin cambiar el golpe original.
ataque|2|¿Qué diferencia se aprecia al comparar el comienzo de un golpe de caja con el comienzo de una nota de violín sostenida y suave?|El ataque de la caja suele ser mucho más brusco.|La caja carece siempre de inicio audible.|El violín solo se oye al terminar la nota.|El ataque es la manera en que empieza un sonido y contribuye a distinguir timbres.
eco|2|Al gritar en un túnel se oye la palabra repetida con un pequeño retraso. ¿Qué explica la repetición?|El sonido se refleja y una parte vuelve más tarde.|El oído inventa un segundo sonido idéntico.|El tono original se convierte en silencio.|La onda reflejada recorre una distancia mayor y puede oírse como eco separado.
reverberacion|2|Una palmada en una nave vacía parece prolongarse. ¿Qué la hace durar en la escucha?|Múltiples reflexiones muy próximas entre sí.|El pulso de la música de fuera.|Una subida de frecuencia sostenida.|La reverberación es la persistencia del sonido por reflexiones en el espacio.
paisaje|2|¿Qué anotación permite reconstruir un paisaje sonoro grabado en el patio?|«Se oye primero una puerta, luego conversaciones y al fondo pájaros».|«El patio tiene paredes altas y dos bancos».|«La tarde parecía un buen momento».|Una descripción sonora identifica fuentes, orden de aparición y distancia aparente.
absorbente|3|En un aula con demasiada reverberación, ¿qué cambio puede reducirla?|Añadir materiales absorbentes adecuados.|Poner un espejo junto a cada pared.|Aumentar el volumen de todas las voces.|Los materiales absorbentes reducen parte de la energía que se reflejaría en las superficies.
alternancia|2|Un instrumento cambia de grave a agudo sin hacerse más fuerte. ¿Qué ajuste de escucha ayuda a describirlo?|Separar altura de intensidad.|Medir solo el tiempo de cada nota.|Comprobar si el intérprete cambia de sitio.|La frecuencia determina la altura y puede cambiar mientras la intensidad permanece estable.
sostenido-flauta|2|¿Qué necesita una nota de flauta travesera para mantenerse mientras suena?|Un chorro de aire continuo y controlado.|Un golpe que actúe una sola vez al inicio.|Una cuerda tensada hasta el final de la nota.|El chorro de aire mantiene vibrando la columna de aire del tubo.
silencio-entorno|2|Una pieza incluye una pausa breve. ¿Qué puede oírse durante ella en una sala real?|Sonidos ambiente, aunque los instrumentos hayan dejado de tocar.|Otro instrumento necesariamente escrito en la partitura.|Una copia exacta de la nota anterior.|El silencio musical organiza la obra, aunque existan sonidos ajenos a la interpretación.
montaje|2|En una grabación, una voz pasa gradualmente de apenas audible a muy presente. ¿Qué rasgo estás describiendo?|La evolución de su intensidad percibida.|Una transposición a otra tonalidad.|Un cambio obligatorio de compás.|Hacerse más audible describe un aumento de intensidad percibida, independientemente de la altura.
afinacion|3|Dos instrumentos deberían tocar un la al unísono, pero uno mantiene una frecuencia ligeramente distinta. ¿Qué conviene corregir?|La afinación.|La duración del compás.|La posición del acento.|La afinación permite ajustar las frecuencias a la altura de referencia.
localizar|2|Con los ojos cerrados, ¿qué dato permite estudiar si reconoces la procedencia de un sonido?|La dirección que señalas comparada con la posición real de la fuente.|El color que imaginas al escucharlo.|El número de manos de quien lo produjo.|Comparar dirección percibida y real permite evaluar la localización auditiva.
nivel|2|En un ensayo con amplificación, ¿qué práctica reduce la exposición a un volumen excesivo?|Ajustar el nivel y hacer pausas en un entorno menos ruidoso.|Subir el volumen de los auriculares para tapar los altavoces.|Acercarse a las cajas para escuchar durante más tiempo.|Reducir nivel o duración de exposición protege la audición.
fuente|2|Dos clips reproducen la misma campana, uno grabado delante y otro tras una puerta cerrada. ¿Por qué pueden sonar diferentes?|La puerta atenúa parte del sonido antes de que llegue al micrófono.|La campana cambia necesariamente de tamaño.|La puerta obliga a la campana a sonar más rápido.|Una barrera altera la transmisión. Ciertas frecuencias pueden atenuarse más que otras.
sonido-continuo|2|¿Qué contraste distingue mejor un bordón de una serie de golpes separados?|Una altura prolongada frente a ataques discontinuos.|El bordón es agudo por definición y los golpes son graves.|La serie de golpes carece de duración.|Un bordón mantiene una altura de fondo. En los golpes separados se distinguen ataques y pausas.
`);

choices('Ritmo, pulso y compás', `
subdivision|2|Un pulso de negra se divide en dos partes iguales y se toca una nota en cada parte. ¿Qué figuras corresponden?|Dos corcheas.|Dos blancas.|Dos semicorcheas.|Cada corchea ocupa la mitad de una negra.
cuatro-negras|2|¿Qué combinación ocupa cuatro tiempos si la negra vale un tiempo?|Una blanca y dos negras.|Una blanca y una negra.|Dos corcheas y una negra.|La blanca ocupa dos tiempos y cada negra uno. En total suman cuatro.
seis-ocho|3|En un 6/8 habitual, ¿cómo se agrupan las seis corcheas al marcar los dos pulsos grandes?|En dos grupos de tres.|En dos grupos de dos.|En cuatro grupos alternos.|En el compás binario compuesto de 6/8 cada pulso se divide normalmente en tres corcheas.
contratiempo|3|En una serie de pulsos marcados, se deja en silencio el tiempo fuerte y se toca en la parte débil siguiente. ¿Qué recurso aparece?|Un contratiempo.|Un calderón.|Un cambio de clave.|El contratiempo coloca sonido en la parte débil y omite el apoyo fuerte mediante un silencio.
sincopa|3|Se empieza una nota en una parte débil y se la prolonga sobre una parte fuerte. ¿Qué fenómeno aparece?|Una síncopa.|Una anacrusa.|Un staccato.|La síncopa desplaza el acento esperado al prolongar un sonido desde una parte débil.
anacrusa|3|La melodía empieza con dos notas antes del primer tiempo fuerte completo del compás. ¿Cómo se llama ese comienzo?|Anacrusa.|Coda.|Da capo.|La anacrusa anticipa la entrada del primer compás completo.
puntillo|2|Una negra tiene puntillo. ¿Cuánto dura si una negra simple vale un tiempo?|Un tiempo y medio.|Dos tiempos exactos.|Medio tiempo.|El puntillo añade la mitad de la duración de la figura a la que acompaña.
ligadura-union|2|Dos negras consecutivas de la misma altura están unidas por una ligadura de prolongación. ¿Cuántas veces ataca el sonido?|Una vez, y se prolonga dos tiempos.|Dos veces, una por negra.|Una vez, pero dura un solo tiempo.|La ligadura de prolongación suma duraciones y elimina el segundo ataque.
division|2|Cuatro semicorcheas ocupan un pulso de negra. ¿Qué relación expresa cada semicorchea?|Un cuarto de ese pulso.|La mitad de ese pulso.|Dos pulsos completos.|Cuatro duraciones iguales de un cuarto completan el valor de una negra.
silencio-compas|2|Para completar un 3/4 ya hay una blanca sonando. ¿Qué silencio añade el tiempo que falta?|Un silencio de negra.|Un silencio de blanca.|Un silencio de corchea.|La blanca dura dos tiempos de negra. Queda un tiempo para completar el compás.
metronomo|2|En el metrónomo se cambia de 72 a 96 pulsaciones por minuto. ¿Qué experimenta el grupo?|Los pulsos están más juntos en el tiempo.|Los pulsos se hacen más graves.|Los compases siempre pasan de tres a cuatro tiempos.|Con más pulsaciones por minuto se reduce el intervalo entre ellas.
matiz-ritmo|2|Tres intérpretes siguen el mismo patrón de duraciones, pero uno cambia el instrumento que toca. ¿Qué se mantiene?|El ritmo del patrón.|El timbre exacto.|La digitación.|El ritmo organiza las duraciones y los ataques, que pueden mantenerse al cambiar el instrumento.
ostinato|2|La percusión repite un patrón de dos compases mientras la voz cambia de melodía. ¿Qué nombre recibe el patrón repetido?|Ostinato.|Cadenza.|Glissando.|Un ostinato es una figura que vuelve repetidamente mientras otros elementos evolucionan.
acento|2|Al marcar «UNO-dos-tres, UNO-dos-tres», ¿qué propiedad destaca el «UNO»?|El acento regular cada tres pulsos.|Una nota nueva en el pentagrama.|Un cambio de tempo en cada grupo.|El acento facilita percibir cómo se agrupan los pulsos.
compas-doble|3|¿Por qué 3/4 y 6/8 pueden sumar seis corcheas y sonar distintos?|En 3/4 suelen agruparse de dos en dos y en 6/8 de tres en tres.|En 3/4 el sonido siempre es el doble de fuerte.|En 6/8 solo existen seis alturas posibles.|La suma de duraciones puede coincidir, pero el grupo de pulsos y sus acentos marcan otro compás.
separacion|2|En una partitura, dos trazos verticales separan bloques de duraciones. ¿Qué indican las líneas divisorias simples?|El límite entre compases.|Que hay que cambiar de instrumento.|El lugar donde se duplican todas las notas.|Las líneas divisorias agrupan las figuras según la estructura del compás.
ritmo-voz|2|Pronuncias «mar» durante un tiempo y «luciérnaga» con cuatro sílabas iguales en otro tiempo. ¿Qué muestra el ejercicio?|Un pulso puede contener números distintos de ataques.|Cada palabra cambia por sí sola el compás.|La voz no puede subdividir un pulso.|La subdivisión permite encajar varias sílabas o notas dentro de un mismo pulso.
entrada|3|El director cuenta cuatro pulsos antes de empezar. Parte del grupo entra en el cuarto en vez del siguiente. ¿Qué conviene ensayar?|Completar la cuenta previa y atacar juntos en el pulso posterior.|Cambiar la letra de la pieza justo antes de entrar.|Tomar el cuarto pulso como una pausa ilimitada.|Una cuenta previa establece pulso y tempo. La entrada acordada llega después de esa cuenta.
`);

choices('Lectura y escritura musical', `
nota-sol|2|En clave de sol, ¿qué nota ocupa la segunda línea contando desde abajo?|Sol.|Mi.|Si.|La espiral de la clave de sol señala la línea del sol.
primer-espacio|2|En clave de sol, ¿qué nota ocupa el primer espacio desde abajo?|Fa.|Mi.|La.|Entre la primera línea, mi, y la segunda, sol, se sitúa fa.
adicional|2|En clave de sol, ¿dónde se escribe el do central respecto al pentagrama?|En una línea adicional por debajo.|En el primer espacio interior.|En la línea central del pentagrama.|El do central queda una tercera por debajo del mi de la primera línea.
semitono|2|¿Cuál de estos pares de notas naturales está separado por un semitono ascendente?|Mi–fa.|Fa–sol.|La–si.|Entre mi y fa no hay otra tecla del piano, igual que entre si y do.
sostenido|2|Una nota fa lleva un sostenido. ¿Qué cambio indica respecto al fa natural?|Subir medio tono.|Bajar medio tono.|Prolongar medio tiempo.|El sostenido eleva un semitono la altura indicada.
bemol|2|¿Qué efecto tiene un bemol junto a una nota natural?|La baja un semitono.|La baja una octava.|Eleva su intensidad sin cambiar la altura.|El bemol altera la altura un semitono hacia abajo.
becuadro|2|En una pieza, la armadura tiene un si bemol y una nota si lleva becuadro. ¿Qué se toca en esa nota?|Si natural.|Si doble bemol.|Do natural.|El becuadro cancela la alteración de la nota en ese lugar.
armadura|3|¿Para qué se escribe la armadura al comienzo de un pentagrama, después de la clave?|Para indicar las alteraciones que se aplican por defecto.|Para marcar qué silencios duran más.|Para señalar cómo sostener el instrumento.|La armadura evita repetir las mismas alteraciones en cada nota afectada.
registro|2|Si una nota salta una octava ascendente, ¿qué conserva en la notación habitual?|El nombre de la nota.|La frecuencia exacta.|La posición en la misma línea del pentagrama.|Una octava separa dos alturas del mismo nombre; la frecuencia de la aguda duplica la de la grave.
clave-fa|3|La clave de fa de uso habitual tiene dos puntos a ambos lados de una línea. ¿Qué nota señala esa línea?|Fa.|Do.|Sol.|Los puntos señalan la línea del fa. En la clave de fa más habitual es la cuarta línea.
staccato|2|¿Qué indica un punto de staccato escrito por encima o debajo de una nota?|Articularla corta y separada de las siguientes.|Añadirle la mitad de su duración escrita.|Tocar la misma nota una octava más alta.|El staccato modifica la articulación. El puntillo que añade duración va a la derecha de la figura.
ligadura-frase|3|Una línea curva une cuatro notas consecutivas de alturas distintas. ¿Qué indica normalmente?|Tocarlas ligadas como grupo.|Sumarlas como si fueran una única altura sostenida.|Saltarse las dos notas interiores.|Una ligadura de expresión agrupa sonidos. La de prolongación une notas de igual altura.
repeticion|2|Al encontrar una doble barra con dos puntos a su izquierda, ¿qué hace el intérprete si ya ha visto el signo de inicio correspondiente?|Vuelve al inicio marcado y repite el tramo.|Salta a la última línea de la página.|Repite solo el primer sonido del último compás.|Los puntos de repetición indican los límites del pasaje que debe volver a interpretarse.
calderon|2|¿Cómo afecta un calderón sobre una nota a su duración?|Permite prolongarla por encima de su valor escrito.|La reduce a un cuarto de su valor.|Obliga a tocarla dos veces a idéntica duración.|El calderón suspende momentáneamente el transcurso regular y permite sostener la nota.
forte|1|En una partitura, ¿qué indica la letra «f» como matiz?|Sonar fuerte.|Tocar la nota fa en todo el pasaje.|Volver al principio de la obra.|La f es la abreviatura de forte y marca intensidad.
diminuendo|2|¿Qué indica un regulador de dinámica que se cierra progresivamente hacia la derecha?|Reducir la intensidad poco a poco.|Subir una octava cada compás.|Acortar todas las notas a la mitad.|El signo que se estrecha indica diminuendo o decrescendo.
signo-fino|3|La partitura indica «D. C. al Fine». ¿Qué recorrido pide?|Volver al principio y terminar donde dice Fine.|Pasar a la última página y leerla desde abajo.|Repetir únicamente el compás donde figura la indicación.|Da capo significa volver al comienzo. Al Fine señala el punto donde termina el recorrido repetido.
digitacion|2|Un método de teclado muestra números pequeños junto a algunas notas. ¿Qué pueden indicar, si así lo aclara la leyenda?|Los dedos recomendados para tocar las notas.|Cuántos segundos dura cada sonido sin importar el tempo.|El número de oyentes que se necesitan para el ensayo.|Una digitación orienta qué dedo usar para facilitar el movimiento al tocar.
`);

choices('Melodía, armonía, textura y forma', `
motivo|2|Una melodía empieza con tres notas que reaparecen más tarde transformadas. ¿Cómo puedes referirte a esas notas como idea reconocible?|Como un motivo.|Como una indicación de metrónomo.|Como una barra final.|Un motivo es una idea musical breve que puede repetirse o transformarse.
contorno|2|En la sucesión do–mi–sol–fa, ¿qué describe el contorno?|Sube dos veces y luego baja.|Baja dos veces y luego sube.|Se mantiene en una sola altura.|Las dos primeras relaciones son ascendentes y el paso de sol a fa desciende.
frase|2|¿Qué ayuda a reconocer el final de una frase al cantar una melodía?|Un punto de reposo que permite respirar antes de otra idea.|Cualquier cambio del nombre de una nota.|La primera vez que se oye cada instrumento.|Las frases organizan ideas y suelen tener puntos de llegada y respiración.
pregunta-respuesta-musical|2|Un dúo toca un fragmento que parece quedar abierto y el otro completa la idea con reposo. ¿Qué relación se oye?|Pregunta y respuesta musical.|Cambio de digitación obligatorio.|Silencio de compás completo.|La respuesta musical complementa o cierra la idea planteada por la primera frase.
acorde|2|Un teclado toca do, mi y sol simultáneamente. ¿Qué construye con esas notas?|Un acorde de do mayor.|Una escala completa por grados conjuntos.|Tres compases de silencio.|Do, mi y sol forman la tríada de do mayor cuando se combinan.
arpegio|2|El guitarrista toca consecutivamente las notas de un mismo acorde en lugar de hacerlas sonar a la vez. ¿Cómo se llama ese recurso?|Arpegio.|Trino.|Calderón.|Arpegiar un acorde es desplegar sus notas de manera sucesiva.
unisono|2|Diez personas cantan la misma melodía en las mismas alturas y al mismo tiempo, sin acompañamiento. ¿Qué textura producen?|Monodia al unísono.|Polifonía de diez melodías distintas.|Melodía acompañada por acordes.|Aunque haya muchas voces, en el unísono se oye una sola línea melódica.
bordones|2|Bajo una melodía cambiante suena siempre la misma nota grave. ¿Qué función cumple esa nota?|Bordón o nota pedal de apoyo.|Solo melódico en contrapunto.|Final de cada compás.|Una altura mantenida bajo la melodía puede funcionar como soporte estable.
canon|2|Dos grupos cantan la misma línea, pero el segundo empieza más tarde mientras el primero sigue. ¿Qué procedimiento usan?|Canon.|Unísono.|Melodía sin repetición.|En un canon una voz imita la línea de otra con una entrada posterior.
homofonia|3|Se oyen una melodía principal y acordes subordinados que la apoyan. ¿Qué nombre describe bien esta textura?|Melodía acompañada.|Monodia sin acompañamiento.|Polifonía de voces melódicamente iguales en importancia.|La melodía acompañada distingue una línea principal y un apoyo armónico.
bajo|2|En una canción, ¿qué papel musical puede cumplir el bajo eléctrico?|Sostener el registro grave y conectar armonía y ritmo.|Duplicar obligatoriamente toda la melodía en el registro agudo.|Sustituir todas las funciones de la voz.|El bajo apoya el ritmo y aporta notas que ayudan a definir los acordes.
secciones|2|Un fragmento tiene una sección A, otra B distinta y luego reaparece A. ¿Qué esquema representa esa forma?|ABA.|ABB.|ABC.|Las letras distinguen materiales diferentes e indican que la primera sección vuelve al final.
rondo|3|Una obra tiene una sección que vuelve entre episodios diferentes: A–B–A–C–A. ¿Qué forma ilustra?|Rondó.|Forma binaria simple AB.|Forma estrófica sin episodios.|En el rondó un tema recurrente alterna con episodios contrastantes.
estrofa|2|Varias estrofas usan la misma música con textos diferentes. ¿Qué elemento cambia en esas repeticiones?|El texto.|El diseño melódico completo.|El compás necesariamente.|En una forma estrófica pueden cambiar las palabras mientras la música se conserva.
estribillo|2|En una canción popular vuelve la misma frase musical con la misma letra tras cada bloque narrativo. ¿Qué sección vuelve?|El estribillo.|La introducción instrumental.|La primera estrofa con letra nueva.|El estribillo es una sección recurrente que alterna con otras secciones.
variacion|3|Una segunda versión conserva el contorno de un tema, pero adorna sus sonidos con más notas. ¿Qué relación mantiene con él?|Es una variación reconocible.|Es un tema sin ninguna relación.|Se convierte obligatoriamente en una escala ascendente.|Una variación transforma aspectos de un tema mientras conserva rasgos que permiten reconocerlo.
coda|2|Tras la última vuelta del estribillo, se añade un breve fragmento de cierre. ¿Qué función cumple ese fragmento?|Coda.|Anacrusa inicial.|Cuenta previa para empezar la pieza.|La coda aparece al final y prolonga o refuerza el cierre de la obra.
puente|2|Entre dos secciones de una canción aparece una parte que introduce contraste y conecta con el regreso del estribillo. ¿Cómo suele llamarse?|Puente.|Afinación.|Bordón.|Un puente desempeña una función de enlace y puede ofrecer material contrastante.
`);

choices('Instrumentos, voces y agrupaciones', `
aerofono|2|En un órgano de tubos, ¿qué vibra dentro de cada tubo para producir el sonido?|El aire.|Una cuerda.|Una membrana.|Aunque se acciona con teclas, el órgano de tubos produce sonido mediante aire.
piano-mecanismo|2|Al pulsar una tecla de un piano acústico, ¿qué sucede dentro del instrumento?|Un martillo golpea una cuerda.|El aire vibra en un tubo abierto.|Una púa estira la cuerda y la suelta.|El piano es un instrumento de teclado con cuerdas percutidas por martillos.
clavicembalo|3|¿En qué se distingue el mecanismo del clave o clavicémbalo del del piano?|Una púa pulsa la cuerda en vez de golpearla con martillo.|Un tubo recibe aire mediante una tecla.|La cuerda vibra al frotarse con arco.|El clave pinza la cuerda. El piano la percute con un martillo.
cuerda-frotada|1|¿Qué pareja de instrumentos se toca habitualmente con arco?|Viola y violonchelo.|Arpa y laúd.|Trompa y trombón.|El arco frota las cuerdas de la viola y del violonchelo para hacerlas vibrar.
pizzicato|2|Una partitura para violín indica «pizzicato». ¿Cómo se produce el sonido en ese tramo?|Pulsando las cuerdas con un dedo.|Golpeando la caja con el arco.|Soplando por una abertura del instrumento.|En el pizzicato se pinza la cuerda con los dedos en lugar de frotarla con el arco.
longitud-trombon|2|¿Cómo cambia el trombonista la longitud del tubo durante la interpretación?|Moviendo la vara deslizante.|Girando una clavija como en una guitarra.|Desplazando la boquilla por el labio.|La vara alarga o acorta el recorrido del aire, lo que permite obtener otras alturas.
flauta-metal|3|¿Por qué la flauta travesera se agrupa en viento madera aunque esté fabricada en metal?|Por su mecanismo de producción sonora y su tradición en esa familia.|Porque su tubo metálico se cubre de madera durante cada concierto.|Porque solo puede compartir partitura con instrumentos de madera.|La clasificación instrumental no siempre depende del material visible. En la flauta importa cómo se sopla contra el borde.
lengueta|2|En un oboe, ¿qué elemento vibra al soplar y pone en movimiento el aire del tubo?|Dos láminas de caña que forman una lengüeta doble.|Una cuerda delgada estirada entre dos llaves.|Una membrana circular como la de la caja.|El oboe usa dos láminas finas enfrentadas que vibran con el aire.
membranofono|2|¿Qué instrumento genera su sonido principalmente mediante una membrana tensa golpeada?|Timbal.|Triángulo.|Xilófono.|El timbal usa un parche tenso. En el triángulo o xilófono vibra el propio cuerpo del instrumento.
idiofono|2|Al tocar dos claves de madera entre sí, ¿qué vibra principalmente?|Las propias piezas de madera.|El aire de un tubo interior.|Una piel tensada sobre el extremo.|Las claves son idiófonos porque vibra su propio material.
metalofono|2|¿Qué distingue a un metalófono escolar de un xilófono escolar?|El metalófono usa láminas metálicas y el xilófono usa láminas de madera.|El metalófono tiene cuerdas y el xilófono usa láminas.|El metalófono es de viento y el xilófono de percusión.|Ambos se percuten, pero el material de las láminas cambia su timbre.
sintetizador|2|¿Cómo obtiene un sintetizador electrónico un sonido que no necesita tubos ni cuerdas vibrantes en el instrumento?|Generándolo mediante circuitos o software.|Descubriendo sonidos que siempre estaban en el teclado mecánico.|Afinando un conjunto de membranas con las teclas.|Un sintetizador crea señales sonoras electrónicamente. El altavoz las convierte en vibraciones del aire.
formacion|2|Una formación incluye dos violines, viola y violonchelo. ¿Qué nombre recibe habitualmente?|Cuarteto de cuerda.|Trío con piano.|Quinteto de viento.|El cuarteto de cuerda habitual combina cuatro instrumentos de cuerda frotada con esas partes.
coro-partes|2|En un coro SATB, ¿qué nombre corresponde a la voz que representa la B?|Bajo.|Barítono.|Barra de compás.|SATB abrevia soprano, alto, tenor y bajo.
a-cappella|2|Un coro canta sin acompañamiento instrumental. ¿Cómo puede describirse?|A cappella.|Con bajo continuo instrumental.|Con orquestación completa.|Cantar a cappella significa interpretar solo con voces.
solista|2|Mientras el conjunto sostiene un acompañamiento sencillo, una trompeta interpreta el pasaje destacado. ¿Qué papel cumple esa trompeta?|Solista.|Metrónomo.|Responsable de la afinación general por definición.|Una parte solista se destaca frente al acompañamiento del resto del conjunto.
trio|1|Se anuncia un trío de violín, clarinete y piano. ¿Qué indica la palabra trío?|Que participan tres intérpretes en esa formación.|Que todas las piezas tienen tres compases.|Que todos los instrumentos pertenecen a la misma familia.|Trío describe el número de integrantes, con independencia de sus instrumentos.
voz-muda|2|Se canta una melodía usando «mmm», sin pronunciar palabras. ¿Qué rasgo sigue siendo audible?|El contorno de alturas.|El significado de una letra exacta.|La digitación de la mano acompañante.|Tararear permite conservar alturas y ritmo aun sin un texto articulado.
`);

choices('Interpretación y práctica de conjunto', `
preparar|2|El pasaje más difícil falla al tempo final. ¿Qué práctica permite trabajarlo con precisión?|Tocarlo despacio por fragmentos y subir el tempo gradualmente.|Acelerar cada vez que aparezca para salir del paso.|Ensayar solo lo que está antes y después.|Practicar a una velocidad controlable facilita detectar errores y coordinar movimientos.
desfase|3|Dos grupos pierden la coordinación a mitad del canon. ¿Qué referencia pueden acordar?|Marcar un pulso común y fijar las entradas con la partitura.|Pedir a cada grupo que mantenga su propio tempo.|Cambiar la letra si alguien se adelanta.|Mantener una referencia común permite que las voces tengan entradas distintas sin desajustarse.
balance|2|En una canción, las voces quedan tapadas por la percusión aunque el ritmo es correcto. ¿Qué ajuste conviene probar?|Reducir el nivel de la percusión o recolocar al grupo.|Hacer que la percusión toque más notas.|Eliminar el pulso de las voces.|El balance dinámico permite oír la línea que debe destacar sin perder el acompañamiento.
respirar|2|Una frase cantada queda partida en mitad de una palabra. ¿Qué preparación puede evitarlo?|Marcar en el texto un punto de respiración que respete la frase.|Cantar antes de cada consonante sin mirar la palabra.|Retener el aire durante toda la pieza.|Planificar respiraciones ayuda a sostener el sentido del texto y el fraseo.
gesto|2|El conjunto va a terminar junto con una nota larga. ¿Qué gesto debe conocer de antemano?|La señal de corte que indica cuándo dejar de sonar.|El gesto para empezar a leer otra obra.|La posición de la primera nota de cada instrumento.|Una señal de corte común coordina el final, aunque cada intérprete tenga una función distinta.
postura|2|Al practicar un instrumento se acumula tensión en los hombros. ¿Qué ajuste tiene sentido?|Revisar la altura del atril o asiento y relajar la postura durante pausas.|Tocar con más fuerza para que la tensión desaparezca.|Subir el volumen para corregir la colocación.|Una posición adaptada y las pausas reducen esfuerzo innecesario.
enlace|3|El grupo toca bien dos secciones por separado, pero se detiene al cambiar de una a otra. ¿Qué conviene ensayar?|Los últimos compases de la primera junto con los primeros de la siguiente.|Solamente el primer compás de la pieza completa.|Dos versiones de la última nota de la obra.|Ensayar a ambos lados de la transición permite practicar el enlace donde ocurre el fallo.
anotacion|2|¿Qué puede marcar un intérprete en una copia de ensayo para evitar perderse al contar silencios largos?|Referencias a entradas de otras voces próximas a su turno.|El color favorito de cada participante.|Una etiqueta que diga «tocar todo desde arriba».|Las entradas audibles de otras voces sirven para ubicarse antes de tocar.
respeto-interpretacion|2|Dos interpretaciones difieren en la intensidad de la misma frase, dentro de lo que permite la partitura. ¿Cómo compararlas?|Explicar qué efecto expresivo produce cada decisión.|Concluir que toda diferencia constituye un error de nota.|Contar las líneas de cada atril y decidir por ese dato.|Una misma partitura admite elecciones expresivas. La escucha razonada permite compararlas.
sin-voz|2|En pleno ensayo, una persona no puede cantar con comodidad. ¿Qué adaptación mantiene su participación?|Darle un papel que no la obligue a forzar la voz mientras se reorganiza el grupo.|Pedir que cante con más volumen para superar la molestia.|Hacer que mantenga todas las notas más tiempo.|Un papel alternativo permite participar sin insistir en una acción que causa molestias.
pulsacion-corporal|2|¿Qué combinación permite distinguir pulso y subdivisión en un ejercicio corporal?|Dar un paso por pulso y dos palmadas iguales durante cada paso.|Dar siempre un paso por palmada sin alternar la densidad.|Hacer dos pasos después de cada pausa sin referencia temporal.|Mantener pasos regulares y duplicar las palmadas hace audible la división de cada pulso.
instructor|2|En una interpretación en equipo, ¿qué aportación ayuda después de una primera grabación?|Identificar un momento concreto de desajuste y proponer cómo ensayarlo.|Dar una nota general sin indicar qué se ha oído.|Cambiar todas las partes porque una persona hizo un error.|La observación concreta permite orientar la siguiente práctica.
silla|2|Se va a tocar en círculo por primera vez. ¿Qué disposición favorece coordinar entradas y escuchar?|Colocar a cada persona con visión de las señales y espacio para su instrumento.|Orientar a todos hacia fuera del círculo con un muro enfrente.|Poner los atriles tan altos que oculten las señales.|Ver las señales y oír al conjunto facilita una interpretación coordinada.
marcador|2|Si la versión del ensayo marca «poco a poco más despacio», ¿qué debería hacer la persona que dirige?|Espaciar gradualmente los pulsos de su gesto.|Subir los brazos cada vez más alto sin variar el pulso.|Mover la mano a otra zona manteniendo idéntico intervalo.|Una reducción gradual de tempo se transmite aumentando el intervalo entre pulsos.
rotacion-musical|2|En un arreglo sencillo, el grupo quiere que todo el mundo experimente tanto melodía como acompañamiento. ¿Qué organización sirve?|Intercambiar papeles al repetir el fragmento.|Doble número de solistas en el mismo sitio con los mismos papeles.|Repetir la música sin cambiar el reparto.|Rotar partes permite experimentar funciones musicales distintas con el mismo material.
adaptar-voz|3|La melodía queda demasiado aguda para las voces del grupo. ¿Qué intervención ajusta la altura sin cambiar el contorno?|Transportar todas sus notas hacia un registro más grave.|Cambiar solo las notas largas a otra posición al azar.|Tocar la melodía más lenta sin cambiar ninguna altura.|Transportar desplaza las notas en el mismo intervalo, conservando sus relaciones.
inicio-libre|3|Una introducción sin pulso marcado da paso a un compás regular. ¿Cómo acuerda el grupo el cambio?|Preparar una señal de entrada y fijar el nuevo pulso juntos.|Empezar cada persona su pulso donde le parezca.|Ajustar solo el volumen cuando aparezca el compás.|Una señal común establece con claridad el momento de pasar al tempo regular.
duo|2|En un dúo se producen dos comienzos ligeramente separados. ¿Qué rutina puede evitarlo?|Respirar juntos y mirar la señal inmediatamente antes del ataque.|Cerrar los ojos para depender de cada reloj interno.|Acortar la nota final para compensar el retraso inicial.|Una preparación visible y compartida coordina el instante del ataque.
`);


choices('Música y patrimonio', `
archivo-local|2|Una biblioteca quiere documentar una canción que aún recuerdan personas del pueblo. ¿Qué material aporta información musical directa?|Una grabación autorizada que incluya la interpretación completa.|Un listado de los préstamos del último año.|Una fotografía exterior de la biblioteca.|Una grabación conserva aspectos como la melodía, el ritmo y la manera de interpretar.
transmision-oral|2|Dos familias aprenden de oído la misma canción y conservan estrofas algo distintas. ¿Qué lo explica?|La transmisión oral puede producir variantes.|Cada variante obliga a descartar la otra.|El ritmo de una canción impide cambiar una palabra.|Al transmitir una canción de oído pueden aparecer cambios que acaban formando versiones diferentes.
flamenco-palmas|2|En un fragmento flamenco, unas personas marcan con palmas un patrón que vuelve mientras se oye el cante. ¿Qué función cumplen esas palmas?|Sostienen un acompañamiento rítmico.|Reemplazan la letra del cante.|Indican la altura exacta de cada sílaba.|Las palmas articulan el ritmo y pueden subrayar puntos concretos del ciclo.
carnaval-texto|2|En una agrupación de carnaval se usa una melodía conocida para cantar sobre noticias locales. ¿Qué elemento se adapta de forma más evidente?|El texto.|La velocidad de propagación del sonido.|La familia instrumental de las voces.|Colocar palabras nuevas sobre una melodía permite comentar hechos recientes usando una referencia reconocible.
recogida-datos|3|¿Qué datos conviene guardar junto a una grabación de una canción tradicional para poder situarla en el tiempo y el espacio?|El lugar, la fecha y quién la interpretó.|El tamaño de la mochila que llevaba quien grabó.|El número de borradores del cartel del concierto.|Lugar, fecha e intérpretes son datos básicos para contextualizar una interpretación.
ronda-contexto|2|Lees que cierta música de ronda se tocaba al recorrer las calles. ¿Qué explica ese dato?|Una función social ligada a salir y tocar en grupo.|La altura individual de cada nota.|La tonalidad de todas las versiones conservadas.|El recorrido ayuda a conocer cuándo, dónde y con quién se interpretaba la música.
voces-minoritarias|3|De un festival antiguo solo quedan las reseñas de un periódico. ¿Qué otra fuente puede ampliar la perspectiva de quien investiga?|Entrevistas a participantes de distintas agrupaciones.|Otra impresión de las mismas reseñas.|Un listado de calles actuales sin relación con el festival.|Testimonios diversos ayudan a recuperar experiencias que el periódico pudo pasar por alto.
cancion-cuna|1|¿En qué situación encaja la función de una nana?|Acompañar el momento de dormir a un bebé.|Dar la señal de salida en una competición.|Avisar de una parada de tren.|La nana acompaña el descanso infantil con un repertorio habitualmente tranquilo.
escena-folclore|3|Un baile tradicional pasa de una fiesta al aire libre a un escenario frontal. ¿Qué ajuste puede facilitar que el público vea sus figuras?|Reorientar las formaciones hacia el público y conservar sus pasos principales.|Suprimir los pasos y conservar únicamente el nombre.|Acelerar todas las figuras sin cambiar las formaciones.|Adaptar las formaciones al espacio puede mejorar la visibilidad y mantener rasgos de la danza.
documentar-versos|2|Una persona no recuerda cómo acaba una estrofa de un canto antiguo. ¿Cómo registras ese fragmento con fidelidad?|Transcribir lo recordado e indicar el tramo incompleto.|Inventar los versos finales y presentarlos como originales.|Omitir todas las estrofas que se han entendido.|Señalar las lagunas permite distinguir lo recogido de cualquier reconstrucción.
`);

choices('Música, imagen y escena', `
leit-escena|2|Siempre que aparece cierta exploradora se oye la misma frase musical. ¿Qué función cumple su repetición?|Asociar un motivo sonoro con el personaje.|Ajustar el brillo de la imagen.|Anunciar que el diálogo acaba en ese instante.|Un motivo recurrente puede ayudar a identificar un personaje aunque no se le mencione.
musica-en-escena|3|Los personajes escuchan y apagan la radio que suena en una escena. ¿Qué indica eso sobre esa música?|Forma parte del mundo que viven los personajes.|Solo existe para quienes ven la película.|Es un efecto sin fuente dentro de la historia.|La radio proporciona una fuente audible para los personajes, propia de la música diegética.
accion-sin-ver|2|En una animación, una puerta queda fuera de plano y se oye un chirrido seguido de pasos. ¿Qué aporta el sonido?|Sugiere acciones que la imagen no muestra.|Hace que los pasos sean visibles en todos los planos.|Determina el color de la puerta.|Los sonidos fuera de campo pueden sugerir acciones sin necesidad de mostrarlas.
sincronizar-caida|2|Un golpe musical debe coincidir con una pelota que toca el suelo en el vídeo. ¿Qué referencia sirve para sincronizarlo?|El fotograma del contacto.|El nombre de la carpeta de exportación.|La duración del vídeo completo sin ver la acción.|Situar el inicio del golpe en el instante del contacto sincroniza sonido e imagen.
mezcla-escena|2|Una banda sonora oculta una frase imprescindible del diálogo. ¿Qué ajuste se puede probar?|Bajar la música durante esa frase.|Reducir la voz todavía más en ese instante.|Cambiar la letra de los créditos.|Ajustar niveles permite que la voz quede en primer plano cuando contiene información relevante.
misma-imagen|3|Dos versiones de una escena muestran la misma imagen, pero una usa música inquietante y otra alegre. ¿Qué comparación puedes hacer?|Si la música cambia la interpretación emocional de la escena.|Si la música ha cambiado los píxeles de la grabación.|Si una de las pistas añade diálogo necesariamente.|La música puede orientar cómo se entiende una situación incluso con imágenes idénticas.
silencio-corte|2|Después de un fragmento sonoro continuo queda silencio justo antes del desenlace. ¿Qué recurso se usa?|Contraste entre presencia y ausencia de sonido.|Repetición de una melodía en otra altura.|Aumento de volumen con reproducción continua.|Interrumpir un sonido esperado crea contraste y puede atraer la atención.
ambiente-montaje|3|Al unir dos tomas de una misma conversación se oye un salto en el ruido de fondo. ¿Qué ayuda a disimularlo?|Colocar ambiente continuo compatible a través del corte.|Subir la música antes de cada palabra.|Alternar entre izquierda y derecha en cada frase.|Un fondo estable puede evitar que el corte de imagen produzca un salto sonoro involuntario.
gesto-coreografia|2|¿Qué se ensaya para que un giro de danza caiga en el momento acordado?|La relación entre la cuenta musical y el inicio del giro.|El número de cámaras que filmarán la sala.|El tamaño de la portada del programa.|Situar el giro en una cuenta conocida permite repetirlo en el mismo punto de la música.
ensayo-mimo|2|En una escena muda, la música cambia de sección cuando entra otra figura. ¿Cómo puede coordinarse el reparto?|Acordar qué señal sonora coincide con esa entrada.|Elegir que cada figura entre al escuchar cualquier instrumento.|Definir la entrada solo mediante el color del vestuario.|Una señal sonora específica sirve de referencia común durante la función.
`);

choices('Audio y creación digital', `
onda-pico|2|Una forma de onda presenta un único pico cuando cae un objeto durante la grabación. ¿Dónde buscarías ese fallo al editar?|En el instante que corresponde al pico.|En el menú de nombres de pistas.|En el tamaño del dibujo de portada.|La línea temporal relaciona cada pico de la forma de onda con un instante de la grabación.
saturacion-prueba|3|Una grabación de percusión suena deformada cuando sus ondas alcanzan el límite del equipo. ¿Qué cambio probarías al repetirla?|Reducir la ganancia de entrada y comprobar los picos.|Aumentar la ganancia de entrada al máximo.|Subir únicamente el volumen de reproducción.|Una ganancia de entrada menor deja margen para los sonidos fuertes antes de la saturación.
pista-guia|2|Quieres superponer una melodía nueva a un ritmo ya grabado. ¿Qué facilita tocar en sincronía?|Oír la pista de ritmo como referencia durante la grabación.|Escuchar la pista cuando ya se ha apagado el grabador.|Cambiar el formato del nombre de la melodía.|La referencia sonora permite ajustar las entradas y la velocidad a la pista anterior.
bucle-borde|3|Al repetir una muestra aparece un salto entre el final y el comienzo. ¿Qué ajuste debería ensayarse?|Elegir límites que enlacen limpiamente con el patrón.|Mover el volumen general sin escuchar el empalme.|Cambiar el nombre de la muestra entre repeticiones.|Un bucle se repite desde sus límites; ajustarlos puede evitar un corte audible o rítmico.
panorama-mezcla|2|En unos auriculares, una campana se oye un poco más por la derecha. ¿Qué ajuste del programa permite crear esa colocación?|El panorama estéreo.|El contador de compases.|La resolución de la imagen de portada.|El panorama modifica la distribución de señal entre los canales izquierdo y derecho.
solo-pista|2|Quieres detectar una nota accidental de la flauta en una grabación multipista. ¿Qué control permite escuchar esa pista aislada?|Activar solo en la pista de flauta.|Enmudecer todas las pistas, incluida la flauta.|Aumentar el número de canales de salida.|El control solo conserva audible la pista elegida para revisarla por separado.
archivo-edicion|3|El equipo necesitará mover la voz y la percusión por separado más adelante. ¿Qué material debe guardar?|El proyecto editable con las pistas independientes.|Solo una captura de pantalla del mezclador.|Únicamente la mezcla final ya unida.|Las pistas independientes permiten retocar cada elemento sin reconstruir el proyecto.
micro-viento|2|Una toma exterior tiene rachas que tapan las palabras. ¿Qué cambio es pertinente al volver a grabarla?|Proteger el micrófono del viento y buscar un lugar resguardado.|Tapar con viento el oído de quien revisa.|Alejar al máximo el micrófono de la voz.|Disminuir el aire que golpea el micrófono ayuda a reducir ese ruido en origen.
exportacion-volumen|3|Una mezcla parece más potente que otra solo porque una se escucha más alta. ¿Qué facilita comparar el timbre de ambas?|Escucharlas con niveles similares.|Comparar solo el tamaño de los nombres.|Subir la más fuerte y bajar la más suave.|Igualar el nivel reduce el efecto que el volumen tiene en la impresión de escucha.
marcas-edicion|1|En una sesión larga quieres volver enseguida al comienzo del estribillo. ¿Qué herramienta resulta útil?|Una marca en la línea temporal.|Un cambio de color de toda la pantalla.|Un borrado de la primera pista.|Una marca permite localizar un momento concreto sin buscarlo desde el principio cada vez.
`);

choices('Composición y representación', `
consigna-repetir|2|Un grupo crea un motivo de cuatro notas y quiere que se reconozca durante la pieza. ¿Qué decisión lo consigue directamente?|Hacer que vuelva en varios momentos.|Cambiar las cuatro notas cada vez sin conservar relaciones.|Tocar el motivo una vez fuera del ensayo.|La repetición de rasgos reconocibles ayuda a identificar un motivo.
cambiar-final-frase|2|Quieres que una frase recordada conserve su inicio y termine de otra manera. ¿Qué operación aplicarías?|Repetir las primeras notas y variar el cierre.|Cambiar todas las primeras notas y dejar el cierre igual.|Repetir la frase completa sin ningún cambio.|La variación parcial conserva parte de la identidad de la frase.
mapa-texturas|3|En un esquema, cuatro líneas muestran cuándo suena cada voz. ¿Qué representación indica que coinciden tres voces durante un pasaje?|Tres barras superpuestas en el mismo tramo temporal.|Tres barras sucesivas sin solaparse.|Una barra repetida en la esquina del título.|El solapamiento temporal de barras representa sonidos simultáneos de las voces.
compas-suma|2|En un compás de 4/4 ya están escritas una blanca y una negra. ¿Qué figura completa la duración disponible?|Una negra.|Una blanca.|Una redonda.|La blanca ocupa dos pulsos y la negra uno; falta un pulso de negra.
lar-atado|2|Una ligadura de prolongación une dos notas consecutivas de igual altura. ¿Cómo se toca el resultado?|Con un solo ataque y la suma de las duraciones.|Con dos ataques y la segunda nota más aguda.|Con un silencio entre dos ataques breves.|La ligadura de prolongación suma los valores sin volver a iniciar el sonido.
signo-dinamica|1|En la partitura ves piano al principio de un pasaje. ¿Qué indica esa palabra cuando actúa como signo dinámico?|Tocar suave.|Cambiar de instrumento a teclado.|Tocar obligatoriamente más despacio.|Como indicación dinámica, piano pide menor intensidad.
compas-tres-corcheas|3|En un compás de 3/8, ¿qué combinación ocupa la duración completa?|Una negra y una corchea.|Una blanca y una corchea.|Una negra y dos corcheas.|La negra equivale a dos corcheas, así que negra y corchea suman tres.
contorno-letra|2|En un borrador de melodía, la nota más alta coincide con la palabra central de un verso. ¿Qué puede conseguir esa decisión?|Dar relieve a esa palabra con un ascenso melódico.|Quitar la palabra del texto cantado.|Alargar siempre la duración de todas las palabras.|Un punto alto puede atraer la atención hacia una sílaba o palabra sin cambiar el texto.
intercambiar-timbres|2|Dos versiones mantienen las notas, pero una se toca con metalófono y otra con flauta. ¿Qué cambia en primer lugar?|El timbre.|El orden de alturas escrito.|La cantidad de notas.|Cambiar el instrumento modifica la producción y el color del sonido aunque se lea la misma melodía.
acorde-repartir|3|Tres instrumentos deben comenzar juntos un acorde de tres notas distintas. ¿Cómo se reparte el trabajo de forma directa?|Una nota diferente para cada instrumento y un mismo instante de entrada.|Tres notas seguidas para cada instrumento entrando por turnos.|La nota más aguda para todos y una pausa antes de cada entrada.|Un acorde reparte alturas simultáneas; la señal compartida favorece el inicio conjunto.
`);

choices('Escucha crítica y convivencia', `
valoracion-criterio|3|Un compañero dice que una pieza «está bien» y el grupo quiere saber qué funcionó. ¿Qué valoración aporta más información?|«Las entradas de las dos voces coincidieron después del silencio».|«Fue buena porque la escuché sentado».|«Le doy una puntuación sin decir qué he oído».|Una valoración basada en un hecho audible permite al grupo repetir o mejorar la decisión interpretativa.
prestamo-instrumento|1|Un instrumento compartido queda en una zona de paso al terminar el ensayo. ¿Qué decisión facilita que lo use el siguiente grupo?|Devolverlo a su lugar de guardado y avisar si se observó algún daño.|Moverlo hasta un lugar distinto sin informar a nadie.|Dejarlo preparado en mitad del paso.|El cuidado del material incluye guardarlo en el sitio acordado y comunicar problemas.
audicion-volumen|2|Los grupos de trabajo reproducen sus piezas al mismo tiempo y cuesta atender al propio audio. ¿Qué organización mejora la escucha?|Reproducir por turnos o usar escucha individual a un nivel cómodo.|Aumentar cada grupo el volumen para tapar al resto.|Cambiar de sitio los carteles sin tocar la reproducción.|Reducir la interferencia entre fuentes permite atender mejor a una pista.
pulso-accesible|2|Un compañero percibe mejor el pulso con señales visuales que con un metrónomo sonoro. ¿Qué ajuste favorece la práctica en común?|Acompañar el pulso con un gesto regular y visible.|Cambiar el pulso de manera imprevisible.|Pedirle que se dé la vuelta para que no vea las manos.|Una referencia visual regular ofrece otra vía para seguir la misma organización temporal.
cuerpo-partitura|2|El grupo prepara una partitura corporal para compartirla con otra clase. ¿Qué información debe añadir a sus símbolos inventados?|Una leyenda que explique qué movimiento corresponde a cada símbolo.|El color favorito de cada intérprete.|El precio de las fotocopias del aula.|La leyenda permite convertir los símbolos en acciones sin conocer previamente el código del grupo.
credito-arreglo|2|Una interpretación usa una letra propia y un arreglo hecho por otra clase. ¿Cómo presentar la autoría?|Identificando a quien escribió la letra y al grupo autor del arreglo.|Asignando el arreglo a quien tocó más alto en el concierto.|Atribuyendo toda la música al público porque la ha escuchado.|Distinguir las aportaciones reconoce a quienes hicieron las distintas partes del trabajo.
permiso-grabar|2|Un grupo ha ensayado una pieza y quiere compartir el vídeo público. ¿Qué debe comprobar antes?|El permiso para compartir las imágenes y el audio de las personas que aparecen.|Que todas las personas tengan el mismo instrumento.|Que el vídeo dura menos de un minuto para no pedir permiso.|La participación en un ensayo no implica permiso automático para difundir la grabación.
instrumentos-roles|2|Una persona quiere aprender acompañamiento, pero siempre le asignan la melodía. ¿Qué acuerdo facilita la participación?|Practicar las dos partes y turnarse en las repeticiones.|Confundir las instrucciones de cada parte durante el ensayo.|Impedir que cambie de función en todo el curso.|Un reparto por turnos abre oportunidades de aprender y mantiene las funciones claras.
estereotipo-musical|2|En clase proponen que ciertos instrumentos sean solo para un género. ¿Qué decisión garantiza una oportunidad equitativa?|Repartir los turnos según el interés y el acceso de cada estudiante.|Elegir según una idea previa de cómo debe actuar cada género.|Dejar los instrumentos más visibles sin posibilidad de préstamo.|La elección individual y los turnos permiten explorar instrumentos sin imponer papeles estereotipados.
dialogo-revision|2|Dos personas tienen propuestas distintas para el final de una pieza. ¿Qué dinámica permite decidir con una comparación musical?|Ensayar las dos versiones y acordar qué efecto se busca.|Descartar una versión sin escucharla.|Cambiar ambas sin tocar ninguna ni discutir su finalidad.|Probar las dos versiones permite comparar cómo suena cada final y decidir con un criterio compartido.
`);

choices('Patrones de géneros y agrupaciones', `
orquesta-camara|2|En una audición intervienen cuatro intérpretes, cada uno a cargo de su parte de cuerda. ¿Qué nombre describe el grupo?|Cuarteto de cuerda.|Coro mixto.|Banda de metales.|En un cuarteto de cuerda convencional intervienen dos violines, viola y violonchelo.
coro-antifona|3|Un grupo vocal canta una frase y otro responde con la misma durante varias estrofas. ¿Qué organización usa?|Alternancia de llamada y respuesta.|Recitado monótono de una voz sin contestación.|Dos textos independientes que empiezan siempre a la vez.|El intercambio regular de frases entre grupos crea un patrón de pregunta y respuesta.
jazz-referencia|2|En una actuación, un solista inventa frases nuevas mientras la sección rítmica mantiene un acompañamiento conocido. ¿Qué destreza aplica el solista?|Improvisación sobre una base.|Lectura idéntica de cada nota escrita.|Cambio de afinación de todos los instrumentos sin tocar.|La improvisación crea música en el momento y puede apoyarse en pautas compartidas.
musical-historia|2|En una obra, una canción revela la decisión de un personaje de abandonar su casa. ¿Qué función ocupa en esa escena?|Hace avanzar la narración.|Ajusta únicamente el sonido de los altavoces.|Sirve de música ambiental sin relación con la historia.|Una canción teatral puede comunicar decisiones o acciones que desarrollan la trama.
electronica-secuenciador|2|Un patrón de percusión electrónica vuelve después de ocho pasos programados. ¿Qué permite el secuenciador?|Ordenar y repetir eventos en posiciones temporales definidas.|Cambiar el oído de quienes escuchan cada ocho segundos.|Convertir por sí solo todos los golpes en instrumentos acústicos.|El secuenciador organiza eventos como golpes o notas según su posición en el patrón.
bajo-funcion|2|En una banda, un bajo acompaña con notas graves mientras la voz canta el tema. ¿Qué función cumple ese bajo?|Refuerza la base armónica y rítmica.|Lee la letra a una altura más aguda que la voz.|Acompaña cambiando la iluminación del escenario.|La parte de bajo puede señalar las notas de apoyo y definirse rítmicamente junto a la percusión.
escucha-a-capela|1|Cuatro personas interpretan una pieza solo con sus voces, sin acompañamiento de instrumentos. ¿Cómo se llama esa manera de cantar?|A capela.|Con acompañamiento orquestal.|En solo instrumental.|Cantar a capela significa interpretar sin acompañamiento instrumental.
grupo-compas|2|Una agrupación de danza y otra de percusión actúan juntas. ¿Qué punto de acuerdo conviene establecer antes?|Qué pulsos y acentos compartidos organizan los movimientos.|Qué tipo de enchufe usará el cartel de entrada.|Qué nota exacta emitirá cada paso del baile.|Compartir referencias de pulso y acento permite pasar de los golpes a los movimientos coordinados.
acustica-amplificacion|2|Una cantante usa un micrófono para llegar a un auditorio grande. ¿Qué elemento convierte su voz en una señal para el equipo de sonido?|El micrófono.|El elemento de iluminación frontal.|El cartel con el repertorio.|El micrófono transforma cambios de presión sonora en una señal que puede tratarse y amplificarse.
seccion-recital|2|En un recital se anuncia que un fragmento breve se repetirá como bis. ¿En qué momento suele situarse ese bis?|Después del programa previsto, como pieza adicional.|Antes de que el auditorio permita entrar al público.|En cada compás de la primera obra.|Un bis es una intervención adicional tras el programa, habitualmente al final de la actuación.
`);

const reconocimiento = 'Ritmo y lectura aplicada';
add('mitades-pulso', reconocimiento, 2, 'number',
  'Cada negra equivale a dos corcheas. ¿Cuántas corcheas ocupan el mismo tiempo que tres negras?',
  [], 6, 'Tres negras equivalen a 3 × 2 corcheas, es decir, seis corcheas.');
add('ensayo-compases-duracion', reconocimiento, 3, 'number',
  'Un patrón tiene cinco compases de 4/4 y se toca sin repetir. ¿Cuántos pulsos de negra contiene?',
  [], 20, 'En 4/4 entran cuatro pulsos de negra por compás. Cinco compases suman 20 pulsos.');
add('cambio-tempo-orden', reconocimiento, 2, 'order',
  'Ordena estos tempos de menor a mayor número de pulsos por minuto.',
  ['115 pulsos por minuto', '70 pulsos por minuto', '92 pulsos por minuto'], [1, 2, 0],
  'Con números menores hay menos pulsos por minuto. El orden numérico es 70, 92 y 115.');

const taller = 'Proyecto musical y edición';
add('flujo-grabacion', taller, 2, 'order',
  'Ordena los pasos del ensayo con grabación: se quiere decidir el arreglo después de oír una toma de prueba.',
  ['Escuchar la toma', 'Grabar una interpretación de prueba', 'Decidir los ajustes del arreglo'], [1, 0, 2],
  'La prueba produce una toma que se puede escuchar para decidir después qué ajustes aplicar.');
add('capas-orden', taller, 2, 'order',
  'Ordena la preparación de un acompañamiento para el que ya dispones de todas las pistas en un proyecto editable.',
  ['Exportar la mezcla', 'Equilibrar niveles de las pistas', 'Escuchar el archivo exportado'], [1, 0, 2],
  'Primero se mezclan las pistas, después se exporta el resultado y por último se comprueba el archivo generado.');
add('ruidos-separar', taller, 3, 'multi',
  'Vas a captar la voz de una compañera en un pasillo. Elige las dos acciones que ayudan a distinguir su voz de las conversaciones del fondo.',
  ['Acercar el micrófono a la voz a una distancia adecuada', 'Abrir la puerta que da al patio concurrido', 'Elegir un momento con menos conversaciones', 'Colocar el micrófono en la dirección opuesta a la voz'],
  [0, 2], 'La voz próxima llega con más nivel al micrófono y un entorno tranquilo reduce el ruido que compite con ella.');
add('escucha-protocolo', taller, 2, 'multi',
  'En una revisión del ensayo queréis identificar dificultades de sincronización. Selecciona dos datos que conviene anotar.',
  ['El momento del audio donde se aprecia el desajuste', 'El número de sillas de todo el centro', 'Qué partes empezaron en momentos diferentes', 'El diseño de la carpeta de la asignatura'],
  [0, 2], 'El instante y las partes implicadas permiten reproducir y trabajar el desajuste concreto.');
add('ambiente-identificar', taller, 2, 'match',
  'Empareja cada necesidad de una grabación con su recurso.',
  ['Mantener una referencia de pulso', 'Dejar constancia del comienzo de una sección', 'Comprobar el resultado escuchado'], [2, 0, 1],
  'El metrónomo da un pulso; una marca localiza una sección y la reproducción comprueba el resultado.',
  {pairs: ['Marca temporal', 'Reproducción de la mezcla', 'Metrónomo']});

const escucha = 'Lenguaje musical y escucha';
add('duracion-parejas', escucha, 2, 'match',
  'Empareja cada figura con su duración en pulsos de negra.',
  ['Blanca', 'Corchea', 'Negra'], [1, 2, 0],
  'La blanca dura dos pulsos de negra, la corchea dura la mitad y la negra dura uno.',
  {pairs: ['Un pulso', 'Dos pulsos', 'Medio pulso']});
add('expresion-atencion', escucha, 2, 'match',
  'Relaciona la indicación musical con el cambio que pide.',
  ['Crescendo', 'Accelerando', 'Diminuendo'], [1, 2, 0],
  'Crescendo aumenta gradualmente la intensidad; diminuendo la reduce; accelerando acelera el pulso.',
  {pairs: ['Cada vez más suave', 'Cada vez más fuerte', 'Cada vez más rápido']});
add('roles-audicion-relacion', escucha, 3, 'match',
  'Relaciona cada papel de una interpretación vocal con la tarea que describe.',
  ['Solista', 'Coro', 'Dirección'], [2, 0, 1],
  'El coro actúa en conjunto, la dirección coordina y el solista asume una parte individual destacada.',
  {pairs: ['Interpretar una parte vocal colectiva', 'Coordinar entradas y cierres con señales', 'Interpretar una parte individual destacada']});
add('termino-ritardando', escucha, 2, 'text',
  'Escribe la indicación italiana de una palabra que suele abreviarse «rit.» y pide desacelerar gradualmente.',
  [], 'ritardando', 'Ritardando indica que el pulso debe hacerse gradualmente más lento.');
add('estribillo-reconocer', escucha, 2, 'text',
  'En una canción, tras estrofas con letras cambiantes suele volver una sección cantada con la misma letra y melodía. Escribe su nombre en singular, sin artículo.',
  [], 'estribillo', 'El estribillo suele conservar letra y melodía y regresar entre diferentes estrofas.');
add('coda-reconocer', escucha, 3, 'text',
  'Escribe el nombre musical de cuatro letras que recibe la sección final añadida para dar cierre a una obra. No uses artículo.',
  [], 'coda', 'La coda es una sección de cierre que remata una pieza o un movimiento.');

export {questions as musica1};
