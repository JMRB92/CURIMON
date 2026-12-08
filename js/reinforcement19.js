// Refuerzo de las entradas menos representadas del catálogo existente.
// Cada fila evalúa un objetivo diferente; no son preguntas oficiales.
export const reinforcement19=[];
const courses=['6.º Primaria','1.º ESO','2.º ESO','3.º ESO','4.º ESO','1.º Bachillerato','2.º Bachillerato'];
function group(y,subject,area,rows){for(const [topic,p,g,b,z,e] of rows){const n=reinforcement19.length,options=[g,b,z],answer=n%3;[options[0],options[answer]]=[options[answer],options[0]];reinforcement19.push({id:'reinforce19-'+(n+1),template:'reinforce19-'+(n+1),course:courses[y],subject,area,topic,type:'choice',options,answer,prompt:p,fact:e,explanation:'Respuesta: '+g+'. '+e,difficulty:y<2?2:3,source:'Elaboración propia · refuerzo de contenidos',review:'pending'});}}
group(0,'Filosofía','Educación en Valores Cívicos y Éticos',[
['Privacidad','Una compañera te envía una foto personal. ¿Qué debes hacer antes de publicarla?','Pedirle permiso','Publicarla si parece graciosa','Compartirla con todo el grupo','Compartir imágenes personales requiere respetar la privacidad y el consentimiento.']]);
group(1,'Educación Física','Educación Física',[
['Coordinación','¿Qué capacidad permite combinar movimientos de brazos y piernas al saltar a la comba?','Coordinación','Resistencia máxima','Fuerza estática','La coordinación organiza movimientos simultáneos o sucesivos.'],
['Equilibrio','¿Qué postura suele mejorar la estabilidad al estar de pie?','Separar ligeramente los pies','Juntar los pies y ponerse de puntillas','Cerrar los ojos sobre una superficie inestable','Una base de apoyo más amplia suele favorecer la estabilidad.'],
['Juego limpio','Un árbitro señala una falta contra tu equipo. ¿Cuál es la respuesta deportiva?','Aceptar la decisión y continuar','Insultar al árbitro','Abandonar para impedir el juego','El respeto a las reglas y participantes forma parte del juego limpio.']]);
group(1,'Inglés','Segunda Lengua Extranjera',[
['Francés: artículos','Completa: ___ maison est grande.','La','Le','Les','Maison es un sustantivo femenino singular.'],
['Francés: números','¿Qué número corresponde a quinze?','15','5','50','Quinze significa quince.'],
['Francés: presente','Completa: Tu ___ un livre. (avoir)','as','a','avons','La segunda persona singular de avoir es as.']]);
group(1,'Lengua','Refuerzo Sociolingüístico',[
['Orden temporal','«Primero desayunó; después salió». ¿Qué relación expresa después?','Sucesión temporal','Causa','Oposición','Los marcadores temporales organizan acontecimientos.'],
['Sinonimia','¿Qué palabra puede sustituir a veloz en «un corredor veloz»?','Rápido','Pesado','Lejano','Un sinónimo contextual conserva el significado principal.'],
['Información explícita','«El taller abre los martes a las cuatro». ¿Qué dato aparece literalmente?','La hora de apertura','El precio del taller','El nombre del profesor','Hay que distinguir información explícita de información no indicada.']]);
group(1,'Matemáticas','Refuerzo Científico-Tecnológico',[
['Unidades','Una mesa mide 1,2 m. ¿Cuánto mide en centímetros?','120 cm','12 cm','1200 cm','Un metro equivale a cien centímetros.'],
['Datos','Tres medidas son 8, 10 y 12 cm. ¿Cuál es su media?','10 cm','30 cm','8 cm','La media es la suma dividida por el número de valores.'],
['Estimación','¿Qué unidad es adecuada para expresar la capacidad de una botella de agua?','Litros','Kilómetros','Kilogramos por metro','La capacidad se expresa habitualmente en litros.']]);
group(2,'Educación Física','Educación Física',[
['Resistencia','¿Qué actividad trabaja principalmente resistencia aeróbica?','Caminar rápido de forma sostenida','Un único salto máximo','Un lanzamiento aislado','El esfuerzo aeróbico sostenido exige aporte continuado de oxígeno.'],
['Movilidad','¿Qué movimiento es apropiado al trabajar movilidad?','Mover la articulación dentro de un rango cómodo','Forzar hasta sentir dolor intenso','Mantener la respiración siempre','La movilidad se desarrolla con movimientos controlados y adaptados.'],
['Táctica','En un juego de invasión, ¿qué facilita recibir un pase?','Desmarcarse hacia un espacio libre','Colocarse detrás de un defensor','Mirar únicamente al suelo','El desmarque crea una línea de pase.']]);
group(2,'Lengua','Lengua Castellana y Literatura',[
['Morfología','En «deshacer», ¿qué elemento es un prefijo?','des-','-hacer','-er','Un prefijo se añade antes de la base léxica.']]);
group(2,'Inglés','Lengua Extranjera',[
['Past simple','Yesterday we ___ to the museum.','went','go','gone','The past simple of go is went.']]);
group(2,'Filosofía','Educación en Valores Cívicos y Éticos',[
['Discriminación','¿Qué situación ejemplifica discriminación?','Excluir a alguien por su origen sin motivo relevante','Adaptar una actividad a diferentes necesidades','Aplicar una norma común justificada','La discriminación implica trato desigual injustificado.'],
['Consumo','¿Qué información permite valorar mejor el impacto de una compra?','Durabilidad y condiciones de producción','Solo el color del envoltorio','Solo el anuncio','El consumo responsable considera impactos sociales y ambientales.'],
['Participación','¿Qué facilita una decisión democrática en clase?','Debate informado y reglas acordadas','Imponer una decisión sin escuchar','Ocultar alternativas','La participación democrática combina deliberación y procedimientos justos.']]);
group(2,'Inglés','Segunda Lengua Extranjera',[
['Francés: negación','Completa: Je ___ parle ___ anglais.','ne / pas','pas / ne','ne / très','La negación básica rodea al verbo con ne y pas.'],
['Francés: lugar','¿Qué significa devant la porte?','Delante de la puerta','Detrás de la puerta','Dentro de la puerta','Devant indica posición delante de algo.'],
['Francés: adjetivos','Completa: une fille ___.','sportive','sportif','sportifs','El adjetivo concuerda en femenino singular.'],
['Francés: preguntas','¿Qué pregunta significa «Dónde vives»?','Où habites-tu ?','Quand arrives-tu ?','Qui es-tu ?','Où pregunta por un lugar.']]);
group(2,'Lengua','Refuerzo Sociolingüístico',[
['Resumen','¿Qué sobra normalmente en un resumen breve?','Ejemplos secundarios repetidos','La idea principal','La conclusión esencial','Un resumen conserva las ideas relevantes.'],
['Vocabulario','En «un problema complejo», ¿qué significa complejo?','Difícil de resolver o con muchas partes','Necesariamente imposible','Muy breve','El contexto permite interpretar el sentido de una palabra.'],
['Fuentes','Dos textos ofrecen cifras diferentes. ¿Qué conviene comprobar?','Fecha, método y población de cada dato','Qué texto tiene más colores','Cuál tiene letra más grande','Comparar metodología y contexto permite interpretar discrepancias.']]);
group(2,'Matemáticas','Refuerzo Científico-Tecnológico',[
['Porcentajes','Un recipiente de 80 L está al 25%. ¿Qué volumen contiene?','20 L','25 L','60 L','25% equivale a una cuarta parte.'],
['Gráficas','Una gráfica distancia-tiempo horizontal indica que la distancia no cambia. ¿Qué representa?','Reposo respecto a la referencia','Aceleración constante positiva','Velocidad cada vez mayor','Una pendiente cero representa ausencia de cambio de distancia.'],
['Medición','Una balanza marca 0,75 kg. ¿Cuántos gramos son?','750 g','75 g','7500 g','Un kilogramo equivale a mil gramos.']]);
group(2,'Economía','Emprendimiento Social y Sostenibilidad',[
['Cooperación','¿Qué permite repartir responsabilidades de un proyecto colectivo?','Definir tareas, plazos y responsables','Asignar todo a una persona sin acuerdo','Evitar registrar tareas','Una organización clara facilita coordinación y seguimiento.']]);
group(3,'Educación Física','Educación Física',[
['Orientación','En una actividad de orientación, ¿qué se utiliza para relacionar mapa y terreno?','Referencias visibles y brújula','Solo el tamaño del mapa','El color de la mochila','Orientar el mapa permite situar referencias del entorno.'],
['Condición física','¿Qué registro permite comparar tu evolución en una misma prueba?','Resultados obtenidos en condiciones similares','Resultados de ejercicios diferentes sin contexto','Solo la ropa utilizada','La comparación requiere condiciones y criterios comparables.'],
['Expresión corporal','¿Qué recurso ayuda a comunicar una emoción sin hablar?','Postura, gesto y movimiento','Solo el nombre de la actividad','El precio del equipo','La expresión corporal transmite información mediante el movimiento.']]);
group(3,'Inglés','Lengua Extranjera',[
['Relative clauses','This is the book ___ I bought yesterday.','that','where','who','That puede introducir una relativa especificativa referida a una cosa.'],
['Quantifiers','There is not ___ milk left.','much','many','a few','Much se usa con nombres incontables en este contexto.']]);
group(3,'Matemáticas','Matemáticas',[
['Sucesiones','¿Cuál es el término siguiente de 3, 7, 11, 15 si se mantiene la diferencia?','19','18','21','La progresión aritmética tiene diferencia común 4.']]);
group(3,'Inglés','Segunda Lengua Extranjera',[
['Francés: pasado','Completa: Hier, nous avons ___ au tennis.','joué','jouer','jouons','El passé composé con avoir utiliza participio pasado.'],
['Francés: comparación','Completa: Paul est plus grand ___ Marc.','que','de','à','La comparación de superioridad utiliza plus... que.'],
['Francés: pronombres','Sustituye le livre: Je lis le livre.','Je le lis.','Je lui lis.','Je les lis.','Le sustituye un complemento directo masculino singular.'],
['Francés: futuro próximo','Completa: Elles vont ___ demain.','partir','partent','parties','Aller conjugado seguido de infinitivo expresa futuro próximo.']]);
group(3,'Latín','Cultura Clásica',[
['Instituciones','¿Qué institución romana deliberaba sobre asuntos públicos durante la República?','Senado','Oráculo de Delfos','Consejo feudal','El Senado tuvo un papel central en la vida política romana.'],
['Mitología','¿Qué personaje griego se asocia con el laberinto de Creta?','Minotauro','Ícaro como guardián del laberinto','Aquiles','El Minotauro es la criatura vinculada al laberinto cretense.'],
['Patrimonio','¿Qué función cumplían los acueductos romanos?','Transportar agua','Construir exclusivamente tumbas','Medir el tiempo','Los acueductos conducían agua mediante sistemas hidráulicos.']]);
group(3,'Geografía','Unión Europea',[
['Instituciones','¿Qué institución reúne a los ministros nacionales según el asunto tratado?','Consejo de la Unión Europea','Banco Central Europeo','Parlamento Europeo','El Consejo representa a los gobiernos mediante sus ministros.'],
['Movilidad','¿Qué objetivo tiene Erasmus+ en educación?','Favorecer aprendizaje y cooperación internacional','Sustituir todos los centros educativos','Eliminar todas las lenguas nacionales','Erasmus+ promueve movilidad y cooperación educativa.'],
['Sostenibilidad','¿Por qué puede ser útil coordinar políticas ambientales entre países?','Los impactos ambientales atraviesan fronteras','Cada río permanece en un solo municipio','La contaminación no se desplaza','La cooperación permite abordar problemas compartidos.']]);
group(3,'Historia','Extremestiza: puente entre Extremadura y América',[
['Fuentes','¿Qué aporta consultar testimonios de pueblos americanos junto a crónicas europeas?','Contrastar perspectivas sobre los mismos procesos','Demostrar que todos los testimonios son idénticos','Eliminar la necesidad de contexto','La diversidad de fuentes ayuda a comprender experiencias y relaciones de poder.'],
['Intercambios','¿Qué producto de origen americano pasó a formar parte de la alimentación europea?','Maíz','Trigo','Olivo','El maíz fue domesticado en América y se difundió después del contacto transatlántico.'],
['Patrimonio','¿Cómo estudiar el legado de una ciudad vinculada a la historia transatlántica?','Investigar edificios, archivos y relatos de distintos grupos','Atender solo a la estética de las fachadas','Suponer que no hubo conflictos','El patrimonio se interpreta con fuentes y contextos diversos.']]);
group(3,'Cultura general','Proyecto interdisciplinar u oferta propia',[
['Medición','Un proyecto pretende ahorrar agua. ¿Qué dato permite medir su resultado?','Litros consumidos antes y después','Número de fotografías','Color de la presentación','Los indicadores deben relacionarse con el objetivo.'],
['Planificación','¿Qué herramienta permite visualizar cuándo se realiza cada tarea?','Cronograma','Diccionario de sinónimos','Tabla periódica','Un cronograma ordena tareas y plazos.'],
['Comunicación','¿Qué debe incluir una presentación de resultados?','Objetivo, método, evidencias y conclusiones','Solo una afirmación de éxito','Exclusivamente nombres del equipo','La comunicación clara permite valorar el proceso y los resultados.']]);
group(4,'Educación Física','Educación Física',[
['Planificación','¿Qué distingue el volumen de la intensidad del entrenamiento?','Volumen es cantidad de trabajo; intensidad es grado de esfuerzo','Son siempre idénticos','Intensidad significa duración total únicamente','Son variables diferentes de la carga.'],
['Primeros auxilios','Si una persona se lesiona durante una actividad, ¿qué acción inicial es apropiada?','Detener la actividad y avisar al responsable','Obligarla a continuar','Moverla bruscamente sin valorar la situación','La actuación inicial evita agravar lesiones y permite pedir ayuda.'],
['Autonomía','¿Qué criterio ayuda a escoger una actividad física sostenible en el tiempo?','Intereses, capacidades y disponibilidad real','Solo imitar a deportistas profesionales','Elegir siempre la más extrema','La adherencia mejora cuando la actividad se adapta a la persona.']]);
group(4,'Lengua','Lengua Castellana y Literatura',[
['Literatura','¿Qué recurso atribuye cualidades humanas a objetos o fenómenos?','Personificación','Hipérbaton','Anáfora','La personificación atribuye rasgos humanos a seres no humanos u objetos.'],
['Cohesión','«María compró el libro. Lo leyó ayer». ¿A qué se refiere lo?','Al libro','A María','A ayer','El pronombre recupera un referente mencionado.']]);
group(4,'Inglés','Lengua Extranjera',[
['Reported speech','He said, “I am tired”. Choose the usual reported form in past context.','He said he was tired.','He said I is tired.','He said he be tired.','Reported speech commonly shifts present to past in a past reporting context.'],
['Modals','You ___ wear a helmet here; it is compulsory.','must','might','could','Must expresa obligación en este contexto.'],
['Connectors','Choose a connector of contrast: It was raining; ___, we went out.','however','therefore','for example','However introduce contraste.']]);
group(4,'Matemáticas','Matemáticas A',[
['Interés simple','Un capital de 200 € gana un 5% anual durante un año. ¿Interés obtenido?','10 €','5 €','210 €','Interés = capital × tipo × tiempo.'],
['Probabilidad','Una bolsa contiene 3 bolas rojas y 7 azules. ¿Probabilidad de sacar una roja?','3/10','3/7','7/10','Se divide el número de casos favorables entre los posibles.'],
['Consumo','Una oferta de 3 kg cuesta 9 €. Otra de 2 kg cuesta 7 €. ¿Cuál tiene menor precio por kg?','La de 3 kg','La de 2 kg','Ambas igual','Los precios unitarios son 3 y 3,5 €/kg.']]);
group(4,'Matemáticas','Matemáticas B',[
['Sistemas','¿Qué solución satisface x+y=7 y x−y=1?','x=4, y=3','x=3, y=4','x=7, y=1','Sumar ecuaciones da 2x=8; entonces y=3.'],
['Trigonometría','En un triángulo rectángulo, un cateto opuesto mide 3 y la hipotenusa 5. ¿Seno del ángulo?','3/5','5/3','4/5','El seno es cateto opuesto dividido por hipotenusa.'],
['Funciones','¿Qué representa la pendiente de y=−2x+4?','Disminuye 2 unidades de y por cada unidad de x','Aumenta 4 unidades por cada x','La recta es horizontal','El coeficiente de x determina la pendiente.']]);
group(4,'Educación Plástica','Expresión Artística',[
['Color','¿Qué pareja presenta contraste complementario en el modelo pictórico tradicional RYB?','Azul y naranja','Azul y verde','Rojo y naranja','Los complementarios se sitúan en posiciones opuestas del círculo cromático tradicional.'],
['Textura','¿Qué técnica permite crear una textura visual sin relieve real?','Dibujar una trama de líneas','Añadir necesariamente arena','Tallado profundo obligatorio','La textura visual puede sugerir superficie sin modificar físicamente el soporte.'],
['Composición','¿Qué efecto puede producir repetir formas con separación regular?','Ritmo visual','Ausencia de toda organización','Cambio automático de perspectiva','La repetición organizada genera ritmo.'],
['Proceso','¿Qué permite comparar dos propuestas para un mural?','Bocetos y criterios relacionados con el objetivo','Solo el número de pinceles','Elegir siempre la primera','Los criterios ayudan a evaluar alternativas.']]);
group(4,'Filosofía','Formación y Orientación Personal y Profesional',[
['Autoconocimiento','¿Qué evidencia ayuda a reconocer una fortaleza personal?','Experiencias concretas y feedback contrastado','Una etiqueta fija sin evidencia','Compararse solo con una persona','Las fortalezas se identifican mediante reflexión y evidencias.'],
['Itinerarios','Antes de elegir una formación, ¿qué conviene comprobar?','Requisitos, contenidos y salidas','Solo el nombre del centro','Únicamente la opinión de un amigo','La información permite comparar itinerarios realistas.'],
['Trabajo en equipo','¿Qué respuesta favorece la resolución de un desacuerdo laboral?','Escuchar, explicar necesidades y negociar','Interrumpir continuamente','Ignorar el problema siempre','La comunicación asertiva facilita acuerdos.']]);
group(4,'Latín','Latín',[
['Morfología','En puellae rosas portant, ¿qué forma es acusativo plural?','rosas','puellae','portant','La terminación -as es acusativo plural de la primera declinación.'],
['Léxico','¿Qué palabra castellana se relaciona con el latín scribere?','Escribir','Escuchar','Dormir','Scribere significa escribir.'],
['Sintaxis','En Marcus ambulat, ¿qué palabra es el verbo?','ambulat','Marcus','Ninguna','Ambulat es tercera persona singular del presente de ambulare.']]);
group(4,'Música','Música',[
['Dinámica','¿Qué indicación musical pide tocar progresivamente más fuerte?','Crescendo','Diminuendo','Staccato','Crescendo indica aumento gradual de intensidad.'],
['Intervalos','¿Qué intervalo separa do y sol ascendentes dentro de una octava?','Quinta justa','Tercera mayor','Segunda menor','Do-re-mi-fa-sol forman una quinta de siete semitonos.'],
['Producción','¿Qué control de una mezcla modifica el nivel de una pista?','Ganancia o fader de volumen','Nombre del archivo','Compás de la partitura','Los niveles permiten equilibrar pistas de audio.']]);
group(4,'Inglés','Segunda Lengua Extranjera',[
['Francés: imperfecto','Quand j’étais petit, je ___ souvent au parc.','jouais','jouer','joué','El imperfecto describe hábitos pasados.'],
['Francés: pronombres','Sustituye à Marie: Je téléphone à Marie.','Je lui téléphone.','Je la téléphone.','Je les téléphone.','Lui sustituye un complemento indirecto singular.'],
['Francés: condición','Si tu étudies, tu ___ mieux préparé.','seras','étais hier','être','Si con presente puede combinarse con futuro para una condición posible.']]);
group(4,'Tecnología','Tecnología',[
['Automatización','Un sistema enciende luz al detectar poca iluminación. ¿Qué elemento mide la luminosidad?','Sensor de luz','Motor de corriente continua','Resistencia mecánica','El sensor transforma la magnitud medida en una señal.']]);
group(4,'Geografía','Unión Europea',[
['Instituciones','¿Quién propone habitualmente nueva legislación de la UE?','Comisión Europea','Tribunal de Justicia como función principal','Banco Central Europeo para cualquier materia','La Comisión tiene, con carácter general, iniciativa legislativa.'],
['Ciudadanía','¿Qué derecho está asociado a la ciudadanía de la UE en otro Estado miembro, bajo las condiciones aplicables?','Participar en elecciones municipales','Votar automáticamente en cualquier elección nacional','Ocupar cualquier cargo sin requisitos','La ciudadanía europea incluye derechos de participación municipal y europea en el Estado de residencia.'],
['Mercado','¿Qué facilita el reconocimiento de normas comunes de productos?','Comercio entre Estados miembros','Eliminar toda protección del consumidor','Impedir la circulación de bienes','Las normas comunes reducen barreras técnicas y protegen intereses compartidos.'],
['Cooperación','¿Qué finalidad tienen las políticas de cohesión territorial?','Reducir disparidades regionales','Concentrar recursos solo en las regiones más ricas','Eliminar todos los municipios','La cohesión busca reducir diferencias económicas, sociales y territoriales.']]);
group(4,'Filosofía','Introducción a la Filosofía',[
['Epistemología','¿Qué diferencia una hipótesis de una certeza demostrada?','La hipótesis requiere contrastación','La hipótesis es necesariamente falsa','La certeza depende solo de popularidad','Una hipótesis es una propuesta que debe evaluarse.'],
['Ética','¿Qué pregunta distingue una reflexión ética de una descripción de costumbres?','¿Está justificada esta práctica?','¿Cuántas personas la practican?','¿Desde cuándo existe?','La ética evalúa razones normativas además de describir conductas.']]);
group(4,'Historia','Extremestiza: puente entre Extremadura y América',[
['Demografía','¿Qué factor contribuyó gravemente a la caída demográfica indígena tras el contacto europeo?','Enfermedades epidémicas introducidas, junto con otros factores','Solo cambios de idioma','Desaparición natural de todos los cultivos','Epidemias, violencia y explotación influyeron en la catástrofe demográfica.'],
['Intercambio','¿Qué animal doméstico difundieron los europeos hacia América tras 1492?','Caballo','Llama','Alpaca','Los caballos fueron reintroducidos en América por los europeos.'],
['Memoria','¿Qué enfoque ayuda a analizar un monumento histórico controvertido?','Estudiar contexto, significado original y memorias diversas','Aceptar una única interpretación obligatoria','Ignorar toda evidencia histórica','El análisis histórico diferencia contexto original y recepción posterior.'],
['Migraciones','¿Qué fuentes permiten estudiar migraciones entre Extremadura y América?','Registros de pasajeros, cartas y archivos civiles','Solo mapas sin fechas','Únicamente leyendas anónimas','Las fuentes documentales permiten reconstruir trayectorias migratorias.']]);
group(4,'Cultura general','Proyecto interdisciplinar u oferta propia',[
['Prototipos','¿Para qué sirve probar un prototipo con sus usuarios?','Detectar problemas de uso reales','Garantizar éxito sin revisión','Evitar recibir opiniones','Las pruebas permiten contrastar supuestos de diseño.'],
['Evidencias','¿Qué comparación es válida para medir el efecto de una intervención escolar?','Datos antes y después con condiciones comparables','Datos de centros elegidos al azar sin contexto','Solo impresiones del equipo','Una evaluación necesita criterios y comparabilidad.'],
['Presupuesto','Un proyecto dispone de 120 € y gasta 45 € en materiales. ¿Cuánto queda?','75 €','165 €','45 €','El presupuesto restante es 120−45.'],
['Revisión','¿Qué debe hacerse si una prueba contradice la hipótesis inicial?','Registrar el resultado y revisar la hipótesis','Borrar los datos','Modificar la hipótesis sin documentarlo','La revisión basada en evidencias es parte del trabajo de investigación.']]);
group(5,'Educación Plástica','Dibujo Artístico I',[
['Observación','¿Qué permite comprobar proporciones antes de dibujar detalles?','Comparar ejes y relaciones de tamaño','Añadir sombras intensas desde el inicio','Copiar únicamente el contorno final','El encaje establece relaciones estructurales.']]);
group(5,'Educación Plástica','Dibujo Técnico Aplicado a las Artes Plásticas y al Diseño I',[
['Polígonos','¿Cuánto mide cada ángulo interior de un hexágono regular?','120°','60°','90°','La suma es (6−2)×180°=720°; cada ángulo mide 120°.']]);
group(5,'Educación Plástica','Proyectos Artísticos',[
['Documentación','¿Qué documento permite rastrear cambios entre idea y obra final?','Diario de proceso con decisiones y pruebas','Solo factura de materiales','Únicamente una foto final','Documentar iteraciones permite justificar decisiones creativas.']]);
group(5,'Música','Coro y Técnica Vocal I',[
['Dicción','¿Qué práctica mejora la comprensión del texto cantado?','Coordinar articulación y consonantes del conjunto','Pronunciar cada palabra con ritmos arbitrarios','Evitar todas las consonantes','La dicción coordinada favorece inteligibilidad.']]);
group(5,'Música','Lenguaje y Práctica Musical',[
['Lectura','¿Cuántas corcheas equivalen a una negra con puntillo?','Tres','Dos','Cuatro','El puntillo añade la mitad de la duración original.']]);
group(5,'Matemáticas','Matemáticas Generales',[
['Modelización','Una tarifa incluye 8 € fijos y 3 € por uso. ¿Qué expresión modela el coste de x usos?','8+3x','8x+3','11x','Una función afín combina término fijo y coste variable.'],
['Probabilidad','Se lanzan dos monedas equilibradas e independientes. ¿Probabilidad de exactamente una cara?','1/2','1/4','3/4','Dos de los cuatro resultados equiprobables tienen exactamente una cara.']]);
group(6,'Educación Plástica','Dibujo Artístico II',[
['Series','¿Qué criterio permite que una serie de dibujos conserve unidad sin ser idéntica?','Mantener relaciones formales reconocibles y variar elementos','Usar obligatoriamente el mismo dibujo','Eliminar todo elemento común','La unidad de una serie puede coexistir con variación.']]);
group(6,'Educación Plástica','Dibujo Técnico Aplicado a las Artes Plásticas y al Diseño II',[
['Normalización','¿Qué ventaja tiene acotar un objeto con criterios normalizados?','Facilita interpretar dimensiones sin ambigüedad','Sustituye toda necesidad de escala','Elimina la geometría del objeto','Las convenciones de acotación facilitan comunicación técnica.']]);
group(6,'Educación Plástica','Fundamentos Artísticos',[
['Recepción','¿Qué permite distinguir interpretación de mera descripción de una obra?','Relacionar recursos formales con significados contextualizados','Enumerar colores sin explicar relaciones','Copiar únicamente el título','Interpretar implica formular significados apoyados en evidencias de la obra y su contexto.']]);
group(6,'Música','Coro y Técnica Vocal II',[
['Balance','En un coro, una voz secundaria tapa la melodía principal. ¿Qué ajuste es adecuado?','Reequilibrar dinámicas según función musical','Aumentar todas las voces indiscriminadamente','Cambiar la letra','El balance permite percibir las funciones de cada línea musical.']]);
