// Conceptos originales y problemas con variantes controladas. No se declaran saberes oficialmente verificados.
export const academyContent=[];
function add(course,subject,area,topic,fact,prompt,answer,options=[],explanation=fact,difficulty=2,template=null){academyContent.push({id:'academy-'+(academyContent.length+1),course,subject,area,topic,fact,prompt,answer,options,explanation,type:options.length?'choice':'number',difficulty,template,source:'Elaboración propia · clasificación curricular orientativa',review:'pending'});}
const course=y=>y<=4?y+'.º ESO':(y-4)+'.º Bachillerato';
function concept(y,s,a,t,f,p,g,b,c,d=2){let o=[g,b,c],i=academyContent.length%3;[o[0],o[i]]=[o[i],o[0]];add(course(y),s,a,t,f,p,i,o,'Respuesta: '+g+'. '+f,d);}
const cards=[
[5,'Latín','Latín I','Morfología','La primera declinación latina tiene genitivo singular en -ae.','¿Cuál es el genitivo singular de rosa?','rosae','rosam','rosā'],
[5,'Latín','Latín I','Sintaxis','El acusativo puede expresar el complemento directo.','En puella rosam videt, ¿qué función desempeña rosam?','Complemento directo','Sujeto','Vocativo'],
[5,'Latín','Latín I','Léxico','El verbo sum significa ser o estar.','¿Qué significa sumus?','Somos','Sois','Eran'],
[6,'Latín','Latín II','Sintaxis','Un ablativo absoluto puede estar formado por sustantivo y participio en ablativo.','¿Qué construcción es urbe capta?','Ablativo absoluto','Acusativo con infinitivo','Vocativo'],
[6,'Latín','Latín II','Literatura','Virgilio escribió la Eneida.','¿Qué obra narra el viaje de Eneas?','Eneida','Metamorfosis de Ovidio','Anales de Tácito'],
[5,'Griego','Griego I','Alfabeto','La letra griega β se llama beta.','¿Qué nombre tiene β?','Beta','Delta','Gamma'],
[5,'Griego','Griego I','Léxico','Logos puede significar palabra, discurso o razón.','¿Qué raíz griega aparece en biología?','logos','hippos','chronos'],
[6,'Griego','Griego II','Literatura','Sófocles escribió Edipo rey.','¿A qué género pertenece Edipo rey?','Tragedia','Épica','Fábula'],
[6,'Griego','Griego II','Sintaxis','El artículo griego concuerda con el nombre en género, número y caso.','¿Qué expresa la concordancia del artículo?','Género, número y caso','Solo tiempo verbal','Solo persona'],
[5,'Lengua','Literatura Universal','Literatura comparada','La Odisea narra el regreso de Odiseo a Ítaca.','¿Qué motivo articula la Odisea?','El regreso al hogar','La industrialización','La expansión espacial'],
[5,'Lengua','Literatura Universal','Teatro','Hamlet es una tragedia de William Shakespeare.','¿Quién escribió Hamlet?','Shakespeare','Molière','Dante'],
[5,'Matemáticas','Matemáticas Generales','Modelización','Una función lineal afín modela un coste fijo más uno variable.','Si C(x)=10+3x, ¿qué representa 10?','Coste fijo','Coste marginal','Número de unidades'],
[5,'Economía','Economía, Emprendimiento y Actividad Empresarial','Decisiones','El coste de oportunidad es el valor de la mejor alternativa a la que se renuncia.','Al dedicar una tarde a una actividad, ¿qué es el coste de oportunidad?','La mejor alternativa sacrificada','Todo el dinero disponible','El precio de cualquier producto'],
[5,'Economía','Economía, Emprendimiento y Actividad Empresarial','Emprendimiento','Un prototipo permite contrastar una idea antes de desarrollarla completamente.','¿Para qué sirve probar un prototipo?','Detectar problemas y validar hipótesis','Garantizar ventas','Evitar toda revisión'],
[6,'Biología','Ciencias Generales','Investigación','Un grupo control ayuda a identificar el efecto de la variable estudiada.','¿Qué grupo sirve de comparación en un experimento?','Grupo control','Grupo aleatorio sin registro','Grupo de resultados eliminados'],
[6,'Biología','Ciencias Generales','Sostenibilidad','La huella de carbono estima emisiones de gases de efecto invernadero expresadas en CO₂ equivalente.','¿Qué mide la huella de carbono?','Emisiones de gases de efecto invernadero','Solo consumo de agua','Número de especies'],
[6,'Educación Plástica','Movimientos Culturales y Artísticos','Arte contemporáneo','El dadaísmo cuestionó las convenciones artísticas.','¿Qué movimiento se relaciona con los ready-made de Duchamp?','Dadaísmo','Románico','Clasicismo'],
[6,'Educación Plástica','Movimientos Culturales y Artísticos','Vanguardias','El surrealismo explora el inconsciente y asociaciones oníricas.','¿Qué movimiento se asocia a Dalí y los sueños?','Surrealismo','Realismo académico','Neoclasicismo'],
[5,'Educación Plástica','Dibujo Artístico I','Forma','El encaje establece proporciones generales antes de dibujar detalles.','¿Qué conviene hacer al iniciar un dibujo de observación?','Encajar proporciones','Dibujar solo detalles','Borrar todos los contornos'],
[6,'Educación Plástica','Dibujo Artístico II','Luz','El claroscuro modela el volumen mediante luces y sombras.','¿Qué técnica ayuda a representar volumen por contraste tonal?','Claroscuro','Puntuar únicamente','Eliminar sombras'],
[5,'Educación Plástica','Dibujo Técnico Aplicado a las Artes Plásticas y al Diseño I','Geometría','La bisectriz divide un ángulo en dos iguales.','¿Qué divide un ángulo por la mitad?','Bisectriz','Mediatriz de cualquier segmento','Tangente'],
[6,'Educación Plástica','Dibujo Técnico Aplicado a las Artes Plásticas y al Diseño II','Perspectiva','En perspectiva cónica, las líneas paralelas no paralelas al plano del cuadro convergen en puntos de fuga.','¿Qué representa un punto de fuga?','Convergencia aparente de líneas paralelas','Centro de gravedad','Longitud real'],
[5,'Educación Plástica','Proyectos Artísticos','Proceso','Un boceto permite explorar soluciones antes de realizar la obra.','¿Qué ayuda a comparar ideas inicialmente?','Bocetos','Eliminar alternativas','Copiar siempre una solución'],
[5,'Educación Plástica','Volumen','Escultura','El modelado añade y transforma material plástico; la talla suele retirarlo.','¿Qué técnica es sustractiva?','Talla','Modelado en arcilla','Ensamblaje'],
[6,'Educación Plástica','Técnicas de Expresión Gráfico-plástica','Técnicas','La acuarela utiliza pigmentos dispersados en agua.','¿Qué técnica aprovecha la transparencia del papel?','Acuarela','Talla en piedra','Fundición'],
[6,'Educación Plástica','Diseño','Ergonomía','La ergonomía adapta productos y entornos a las personas.','¿Qué analiza la ergonomía de una silla?','Adaptación a usuarios y uso','Solo el nombre comercial','Solo el embalaje'],
[5,'Artes escénicas','Artes Escénicas I','Interpretación','La expresión corporal comunica mediante postura, gesto y movimiento.','¿Qué recurso comunica sin palabras?','Gesto','Solo acotación escrita','Rima interna'],
[6,'Artes escénicas','Artes Escénicas II','Puesta en escena','La dramaturgia organiza acciones y conflictos escénicos.','¿Qué elemento articula la acción dramática?','Conflicto','Número de butacas','Color del programa'],
[6,'Artes escénicas','Literatura Dramática','Texto teatral','Las acotaciones orientan la representación teatral.','¿Qué indica normalmente una acotación?','Movimientos o acciones escénicas','Número de ejemplares vendidos','Opiniones de lectores'],
[5,'Música','Coro y Técnica Vocal I','Voz','La respiración y el apoyo favorecen la emisión vocal controlada.','¿Qué hábito protege la voz?','Evitar forzarla','Gritar para calentar','Cantar con dolor'],
[6,'Música','Coro y Técnica Vocal II','Interpretación','Un coro a cappella canta sin acompañamiento instrumental.','¿Qué significa a cappella?','Sin acompañamiento instrumental','Con percusión obligatoria','En silencio'],
[5,'Música','Lenguaje y Práctica Musical','Ritmo','Un silencio tiene duración rítmica igual que una figura equivalente.','¿Qué representa un silencio de negra?','Un tiempo de negra sin sonido','Dos compases siempre','Una nota aguda'],
[6,'Música','Historia de la Música y de la Danza','Historia','El barroco musical incluye el desarrollo del bajo continuo.','¿Qué recurso es característico del barroco?','Bajo continuo','Sintetizador digital','Música concreta'],
[5,'Matemáticas','Matemáticas Aplicadas a las Ciencias Sociales I','Estadística','La mediana es el valor central de los datos ordenados.','¿Cuál es la mediana de 2, 4, 9, 12, 15?','9','4','12'],
[6,'Matemáticas','Matemáticas Aplicadas a las Ciencias Sociales II','Optimización','En programación lineal, un óptimo finito puede alcanzarse en un vértice de un polígono factible.','¿Dónde se evalúa la función objetivo en el método gráfico?','Vértices de la región factible','Todos los puntos fuera de ella','Solo el origen siempre'],
[5,'Biología','Biología, Geología y Ciencias Ambientales','Ecología','La sucesión ecológica cambia comunidades a lo largo del tiempo.','¿Qué proceso describe la colonización progresiva tras una perturbación?','Sucesión ecológica','Fisión nuclear','Ósmosis'],
[6,'Biología','Biología','Genética','En el código genético, varios codones pueden codificar el mismo aminoácido.','¿Qué propiedad expresa esta redundancia?','Degeneración del código','Replicación semiconservativa','Transporte activo'],
[5,'Física','Física y Química','Dinámica','La fuerza neta nula implica aceleración nula.','Si la fuerza neta sobre un móvil es cero, ¿qué puede ocurrir?','Mantener velocidad constante','Acelerar siempre','Detenerse necesariamente'],
[6,'Física','Física','Ondas','La interferencia resulta de superponer ondas.','¿Cuándo hay interferencia destructiva ideal entre ondas iguales?','En oposición de fase','En fase','Con frecuencia nula necesariamente'],
[6,'Química','Química','Redox','La oxidación implica pérdida de electrones.','¿Qué proceso sufre una especie que pierde electrones?','Oxidación','Reducción','Neutralización siempre'],
[5,'Tecnología','Tecnología e Ingeniería I','Sistemas','Un diagrama de bloques representa relaciones funcionales.','¿Qué facilita un diagrama de bloques?','Entender el flujo de señales','Medir masa directamente','Cambiar la tensión sin circuito'],
[6,'Tecnología','Tecnología e Ingeniería II','Control','La realimentación negativa compara salida y referencia para corregir el error.','¿Qué necesita un sistema de lazo cerrado?','Información de salida','Eliminar sensores','Impedir toda corrección'],
[1,'Lengua','Lengua Castellana y Literatura','Comunicación','Un texto informativo busca transmitir hechos de forma clara.','¿Cuál sería un texto informativo?','Noticia factual','Poema lírico','Diálogo teatral ficticio'],
[1,'Inglés','Lengua Extranjera','Grammar','There is is singular; there are is plural.','___ three books on the table.','There are','There is','It are'],
[1,'Biología','Biología y Geología','Célula','La membrana plasmática regula el intercambio con el exterior.','¿Qué delimita la célula?','Membrana plasmática','Cromosoma','Ribosoma'],
[1,'Geografía','Geografía e Historia','Relieve','Una cuenca hidrográfica recoge el agua hacia un río y sus afluentes.','¿Qué delimita una cuenca?','Divisorias de aguas','Meridianos siempre','Límites de provincias necesariamente'],
[1,'Educación Plástica','Educación Plástica, Visual y Audiovisual','Forma','Una simetría axial refleja una figura respecto a una recta.','¿Qué elemento define esa simetría?','Eje','Volumen','Temperatura'],
[1,'Música','Música','Sonido','La frecuencia se relaciona con la altura de un sonido.','¿Qué suele tener un sonido más agudo?','Frecuencia mayor','Masa mayor necesariamente','Duración mayor siempre'],
[2,'Lengua','Lengua Castellana y Literatura','Gramática','El atributo aparece con verbos copulativos.','En «La tarde está fría», ¿cuál es el atributo?','Fría','La tarde','Está'],
[2,'Inglés','Lengua Extranjera','Grammar','The past continuous describes an action in progress in the past.','At eight, I ___ dinner.','was cooking','cook tomorrow','am cooked'],
[2,'Historia','Geografía e Historia','Edad Media','Los monasterios medievales preservaron y copiaron manuscritos.','¿Qué actividad realizaban los copistas?','Reproducir manuscritos','Imprimir con impresoras digitales','Fabricar motores eléctricos'],
[2,'Física','Física y Química','Materia','La densidad es masa por unidad de volumen.','Dos objetos tienen igual volumen. ¿Cuál es más denso?','El de mayor masa','El de menor masa','Siempre ambos igual'],
[2,'Tecnología','Tecnología y Digitalización','Estructuras','La triangulación puede rigidizar estructuras articuladas.','¿Qué figura evita deformaciones de un marco articulado?','Triángulo','Cuadrilátero sin diagonal','Línea curva sin apoyo'],
[3,'Lengua','Lengua Castellana y Literatura','Literatura','El narrador omnisciente puede conocer pensamientos de personajes.','¿Qué narrador conoce lo que piensan varios personajes?','Omnisciente','Testigo limitado necesariamente','Lector'],
[3,'Inglés','Lengua Extranjera','Grammar','A first conditional describes a possible future consequence.','If it rains, we ___ stay home.','will','would have','had'],
[3,'Biología','Biología y Geología','Nutrición','Los riñones regulan sustancias y agua en la sangre.','¿Qué órgano forma orina?','Riñón','Páncreas','Pulmón'],
[3,'Química','Física y Química','Átomo','El número atómico es el número de protones.','¿Qué determina el elemento químico?','Protones','Neutrones solamente','Volumen'],
[3,'Geografía','Geografía e Historia','Economía','El sector terciario agrupa actividades de servicios.','¿Cuál es un ejemplo de servicio?','Atención sanitaria','Extracción de mineral','Producción de acero'],
[4,'Lengua','Lengua Castellana y Literatura','Sintaxis','Una subordinada adverbial causal expresa motivo.','En «No salí porque llovía», ¿qué expresa porque llovía?','Causa','Finalidad','Comparación'],
[4,'Inglés','Lengua Extranjera','Grammar','Present perfect uses have or has plus past participle.','She ___ finished her homework.','has','have','did has'],
[4,'Historia','Geografía e Historia','Contemporánea','La división de poderes es una garantía contra la concentración del poder.','¿Qué poder elabora leyes?','Legislativo','Judicial','Ejecutivo necesariamente'],
[4,'Física','Física y Química','Energía','La energía se transforma y se conserva en un sistema aislado.','¿Qué ocurre con la energía total en un sistema aislado?','Se conserva','Desaparece','Aumenta sin causa'],
[4,'Digitalización','Digitalización','Privacidad','Los permisos de una aplicación deben corresponder a su función.','¿Qué conviene hacer ante un permiso innecesario?','Denegarlo','Conceder todos siempre','Publicar contraseñas'],
[4,'Filosofía','Educación en Valores Cívicos y Éticos','Argumentación','Una generalización apresurada extrae una conclusión de pocos casos.','¿Qué error hay al juzgar un grupo entero por un único caso?','Generalización apresurada','Deducción válida','Definición precisa']
];
for(const row of cards)concept(...row);
function num(y,s,a,t,f,p,v,e,template,d=3){add(course(y),s,a,t,f,p,v,[],e,d,template);}
for(let n=1;n<=60;n++){
const a=n+2,b=n%7+2,c=n%5+2;
for(let y=1;y<=4;y++){
const proportionalityArea=y===4?'Matemáticas A':'Matemáticas';
const algebraArea=y===4?'Matemáticas B':'Matemáticas';
num(y,'Matemáticas',proportionalityArea,'Proporcionalidad','Calcula primero el valor unitario y después la cantidad pedida.','Un lote de '+b+' paquetes cuesta '+a*b+' €. ¿Cuánto cuestan '+(b+c)+' paquetes?',a*(b+c),a*b+' ÷ '+b+' × '+(b+c)+' = '+a*(b+c),'eso-prop-'+y,2);
if(y>=2)num(y,'Matemáticas',algebraArea,'Ecuaciones','Distribuye el factor y aísla x.','Resuelve '+b+'(x + '+c+') = '+b*(a+c)+'.',a,b*(a+c)+' ÷ '+b+' − '+c+' = '+a,'eso-eq-'+y);
if(y>=3)num(y,'Física','Física y Química','Energía','El trabajo a fuerza constante paralela al desplazamiento es F·d.','Una fuerza de '+a+' N desplaza un objeto '+b+' m; otra fuerza opuesta de '+c+' N actúa durante el recorrido. ¿Trabajo neto en J?',(a-c)*b,'('+a+' − '+c+') × '+b+' = '+(a-c)*b,'eso-work-'+y);
}
num(5,'Matemáticas','Matemáticas Aplicadas a las Ciencias Sociales I','Matemática financiera','Con interés compuesto, el capital se multiplica por (1+i) cada periodo.','Un capital de '+10000*a+' € aumenta un 10 % anual durante dos años. Calcula el capital final en euros.',12100*a,'C= '+10000*a+' × 1,1² = '+12100*a,'compound');
num(5,'Matemáticas','Matemáticas Generales','Modelización','Iguala dos funciones de coste para hallar su punto de cruce.','Plan A: '+(10*a)+' € fijos y '+(b+2)+' €/uso. Plan B: '+(10*a+2*c)+' € fijos y '+b+' €/uso. ¿Para cuántos usos cuestan igual?',c,'2x = '+2*c+'; x = '+c,'plans');
num(5,'Física','Física y Química','Cinemática','La distancia desde reposo con aceleración constante es at²/2.','Un móvil parte del reposo con a='+2*b+' m/s². ¿Qué distancia recorre en '+c+' segundos?',b*c*c,'d = '+2*b+' × '+c+'² / 2 = '+b*c*c,'mrua');
num(5,'Química','Física y Química','Estequiometría','En 2H₂+O₂→2H₂O, dos moles de H₂ producen dos moles de agua.','Reaccionan '+2*a+' mol de H₂ con '+a+' mol de O₂. ¿Cuántos mol de agua se forman?',2*a,'La proporción H₂:H₂O es 1:1, resultado '+2*a,'stoich');
num(5,'Economía','Economía, Emprendimiento y Actividad Empresarial','Costes','El beneficio resta costes fijos y variables de ingresos.','Vendes '+10*a+' unidades a '+(b+5)+' €. Coste variable '+b+' €/unidad y fijo '+10*c+' €. ¿Beneficio en euros?',50*a-10*c,'Ingresos − costes = 50 × '+a+' − '+10*c+' = '+(50*a-10*c),'business');
num(6,'Matemáticas','Matemáticas II','Derivadas','Un mínimo interior de una cuadrática con coeficiente positivo se encuentra donde la derivada es cero.','¿En qué valor de x tiene mínimo f(x)='+b+'x²−'+2*a*b+'x+'+c+'?',a,'f′='+2*b+'x−'+2*a*b+'=0; x='+a,'min-quadratic');
num(6,'Matemáticas','Matemáticas II','Integrales','La integral de kx² entre 0 y a es ka³/3.','Calcula la integral de '+3*b+'x² de 0 a '+c+'.',b*c*c*c,'['+b+'x³] = '+b*c*c*c,'integral-cubic');
num(6,'Matemáticas','Matemáticas Aplicadas a las Ciencias Sociales II','Probabilidad','La probabilidad del complemento de A es 1−P(A).','La probabilidad de aprobar es '+a+' %. ¿Cuál es el porcentaje de no aprobar?',100-a,'100−'+a+' = '+(100-a),'complement');
num(6,'Física','Física','Electricidad','La energía almacenada en un condensador es CV²/2.','Un condensador de '+2*b+' μF está a '+a+' V. Calcula la energía almacenada en μJ.',b*a*a,'E = '+2*b+' × '+a+'² / 2 = '+b*a*a,'capacitor');
num(6,'Química','Química','Termoquímica','La ley de Hess permite sumar entalpías de etapas.','Una reacción consta de dos etapas de entalpías −'+(10*a)+' y +'+(10*b)+' kJ/mol. Calcula la entalpía total en kJ/mol.',10*(b-a),'-'+10*a+' + '+10*b+' = '+10*(b-a),'hess');
num(6,'Tecnología','Tecnología e Ingeniería II','Neumática','F=pA; 1 bar=10⁵ Pa y 1 cm²=10⁻⁴ m².','Un cilindro ideal trabaja a '+b+' bar con área '+a+' cm². Calcula la fuerza en N.',10*a*b,'F='+b+'×10⁵ × '+a+'×10⁻⁴ = '+10*a*b,'pneumatic');
num(6,'Economía','Empresa y Diseño de Modelos de Negocio','Rentabilidad','Rentabilidad económica = BAII / activo ×100.','BAII='+100*a*b+' € y activo='+10000*b+' €. ¿Rentabilidad económica en %?',a,100*a*b+' / '+10000*b+' × 100 = '+a,'roi');
num(6,'Geografía','Geografía','Demografía','El saldo total suma crecimiento natural y saldo migratorio.','Nacimientos '+100*a+', defunciones '+50*a+', inmigrantes '+10*b+' y emigrantes '+10*c+'. Calcula el saldo demográfico.',50*a+10*b-10*c,'N−D+I−E = '+(50*a+10*b-10*c),'population');
}
