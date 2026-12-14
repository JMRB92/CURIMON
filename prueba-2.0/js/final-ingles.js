const metadata = {
  course: '6.º Primaria',
  stage: 'Primaria',
  area: 'Lengua Extranjera',
  subject: 'Inglés',
  source: 'Decreto 107/2022 de Extremadura · Lengua Extranjera, tercer ciclo',
  review: 'pending',
};

function choices(topic, rows) {
  return rows.map(([key, prompt, correct, distractorA, distractorB, explanation, difficulty], index) => {
    const answer = index % 3;
    const options = [distractorA, distractorB];
    options.splice(answer, 0, correct);
    return {
      ...metadata,
      id: 'final-ingles-' + key,
      topic,
      type: 'choice',
      prompt,
      options,
      answer,
      explanation,
      fact: explanation,
      difficulty: difficulty ?? 2,
    };
  });
}

const reading = choices('Comprensión de textos breves', [
  ['library-renovation','Aviso: “The children’s reading room is closed today. You can borrow books at the desk upstairs.” ¿Dónde se pueden sacar libros hoy?','En el mostrador del piso superior','En la sala infantil','En el mostrador de la planta baja','El aviso usa “upstairs” para indicar que el mostrador está en el piso de arriba.'],
  ['wet-picnic','Mensaje: “It’s raining, so meet us in the sports hall. Bring your picnic as planned.” ¿Qué cambia?','El lugar de encuentro','La comida que hay que llevar','El día del encuentro','La lluvia cambia el lugar al pabellón. “As planned” indica que el pícnic se mantiene.'],
  ['forgotten-key','Lena escribe: “I left my key on the kitchen table. Please wait for me at the gate.” ¿Por qué necesita probablemente que la esperen?','Porque no lleva la llave','Porque olvidó dónde está la entrada','Porque la cocina está cerrada','Menciona que dejó la llave. La petición de esperar en la entrada se entiende a partir de esa pista.',3],
  ['returns-window','Cartel: “Please return your skates ten minutes before the rink closes at six.” ¿A qué hora deben estar devueltos como tarde?','A las 17:50','A las 18:00','A las 18:10','“Before” señala un momento anterior. Diez minutos antes de las seis son las 17:50.',3],
  ['swimming-requirement','Ficha: “Swimming club: open to children aged 10 to 12 who can swim 25 metres without help.” ¿Quién cumple el requisito?','Una niña de 11 años que nada 25 m sola','Un niño de 10 años que necesita ayuda','Una niña de 13 años que nada 50 m sola','Se deben cumplir dos condiciones: la edad y la distancia recorrida sin ayuda.',3],
  ['weather-tip','Pronóstico: “Sunny in the morning. Heavy showers after lunch.” ¿Qué consejo encaja con el pronóstico?','Take an umbrella in the afternoon.','Put on sunglasses for the showers.','Stay inside all morning because of the rain.','“After lunch” sitúa los chubascos en la tarde. Un paraguas ayuda a protegerse de ellos.'],
  ['cafe-stock','Cartel en una cafetería: “No sandwiches left. Soup and fruit still available.” ¿Qué puede pedir quien quiera algo caliente?','Soup','A sandwich','Fruit','“Still available” indica que aún queda sopa. “No sandwiches left” indica que se han acabado los bocadillos.'],
  ['music-bring','Mensaje: “For Friday’s rehearsal, borrow a guitar from school if you don’t have one. Everyone must bring a pencil.” ¿Qué debe llevar todo el mundo?','Un lápiz','Una guitarra propia','Un cuaderno de música','“Everyone must bring” indica una obligación general. La guitarra se puede pedir prestada.'],
  ['two-exits','Señal: “Use the main entrance after 9 a.m. The side door is for staff only.” A las 10, ¿por dónde debe entrar un visitante?','Por la entrada principal','Por la puerta lateral','Por cualquiera de las puertas','“Staff only” restringe la puerta lateral al personal. La entrada principal se utiliza a partir de las nueve.'],
  ['trip-spaces','Aviso: “There are three seats left on the trip. Write your name on the list by Wednesday.” ¿Qué debe hacer alguien para apuntarse?','Escribir su nombre como tarde el miércoles','Esperar hasta el jueves para escribir su nombre','Reservar tres asientos por correo','“By Wednesday” marca la fecha límite para escribir el nombre en la lista.'],
  ['dog-lead','En un parque se lee: “Dogs must be kept on a lead near the pond.” ¿Qué regla establece el cartel?','Llevar al perro con correa cerca del estanque','Pasear al perro solo por el sendero principal','Evitar el estanque aunque el perro lleve correa','En este contexto, “a lead” es una correa. “Near the pond” delimita la zona de la regla.'],
  ['bean-diary','Diario: “On Monday I planted a bean. By Thursday, a little green shoot had appeared.” ¿Qué fue lo primero que hizo la persona?','Sembró una semilla','Midió un brote','Regó una planta con hojas','La primera acción aparece con “On Monday”. La aparición del brote se cuenta después.'],
  ['quiet-carriage','Pegatina de tren: “Quiet carriage. Please use headphones and keep phone calls short and quiet.” ¿Qué respeta la norma?','Escuchar música con auriculares','Reproducir vídeos con altavoz','Mantener una llamada larga en voz alta','“Use headphones” pide usar auriculares para no molestar a los demás viajeros.'],
  ['fair-change','Correo: “The school fair is still on Saturday, but it will start an hour later than planned.” ¿Qué dato hay que actualizar?','La hora de inicio','La fecha','La duración','“Start an hour later” modifica la hora de comienzo. La feria sigue siendo el sábado.'],
  ['bake-sale-purpose','Anuncio: “Buy a slice of cake and help our class pay for new plants for the courtyard.” ¿Para qué se recauda el dinero?','Para comprar plantas para el patio','Para pagar una excursión','Para comprar más tartas para la clase','“Help our class pay for new plants” explica en qué se empleará el dinero.'],
  ['lost-scarf','Nota: “A striped scarf was found under a bench. Ask at reception.” ¿Cómo se describe la prenda?','A rayas','De cuadros','Lisa','“Striped” equivale a “a rayas”. “Under a bench” indica dónde apareció la bufanda.'],
  ['quiz-meaning','En una historia, alguien dice “I was worried about the quiz, but it turned out to be easy.” ¿Qué sintió antes del cuestionario?','Preocupación','Aburrimiento','Satisfacción','“Worried” describe su estado inicial. “Turned out” introduce lo que descubrió después.'],
  ['bus-cancellation','Mensaje: “The 4:10 bus will not run today. The next one leaves from the same stop at 4:40.” ¿Qué se mantiene?','La parada','La hora de salida','El trayecto de las 4:10','“The same stop” confirma que la parada se mantiene aunque cambie la hora.',3],
]);

const interaction = choices('Interacción y comunicación cotidiana', [
  ['clarify-price','En una tienda oyes “fifteen” o “fifty” y no estás seguro. ¿Cómo compruebas el precio?','Did you say fifteen or fifty?','Do you sell only fifteen?','Can I pay fifty minutes later?','Repetir las dos posibilidades ayuda a confirmar si el precio es quince o cincuenta.'],
  ['patient-repetition','Tu compañero te explica un juego demasiado deprisa. ¿Cómo le pides que lo repita más despacio?','Could you say that again more slowly, please?','Can you play a faster game, please?','Could you write the score, please?','“Say that again” pide una repetición. “More slowly” precisa cómo quieres oírla.'],
  ['borrow-ruler','Necesitas una regla y quieres devolverla al acabar. ¿Qué dices a tu compañera?','Can I borrow your ruler?','Can I buy your ruler?','Can I lend you my ruler?','“Borrow” significa tomar prestado. “Lend” significa prestar algo a otra persona.'],
  ['refuse-invitation','Te invitan a jugar el sábado pero tienes una celebración familiar. ¿Qué respuesta es adecuada?','Thanks for asking! I can’t on Saturday.','You must play with someone else.','Thanks, I can come on Saturday.','Puedes agradecer la invitación y explicar con claridad que ese día no puedes.'],
  ['repair-conversation','Al describir a tu mascota, alguien entiende “a big dog”, pero quieres decir “a big frog”. ¿Qué frase corrige el malentendido?','Sorry, I meant a big frog.','Sorry, I met a big dog.','Sorry, I want a big frog.','“I meant” sirve para indicar lo que querías decir y aclarar el mensaje.'],
  ['where-try-shoes','Quieres probarte unas zapatillas en una tienda. ¿Qué preguntas?','Can I try these on, please?','Can I turn these on, please?','Can I take these off, please?','“Try on” significa probarse ropa o calzado antes de decidir.'],
  ['order-politeness','En una cafetería quieres pedir un bocadillo de queso. ¿Qué frase sirve para pedirlo con cortesía?','I’d like a cheese sandwich, please.','I made a cheese sandwich yesterday.','I like cheese sandwiches best.','“I’d like” seguido del producto es una forma habitual de hacer un pedido.'],
  ['feedback-kind','Quieres proponer una mejora en el cartel de tu equipo. ¿Qué dices?','Could we make the title bigger?','Did you make the title bigger yesterday?','The title is big enough for everyone.','“Could we…” permite sugerir una acción conjunta con cortesía.'],
  ['suggest-rain','Llueve y no podéis salir a montar en bici. ¿Qué frase propone un plan bajo techo?','Why don’t we play cards inside?','What time did we go cycling?','How far is the bike park?','“Why don’t we…” introduce una propuesta. “Inside” sitúa el plan bajo techo.'],
  ['directions-help','Ves a una familia que no encuentra el museo. ¿Cómo les ofreces ayuda?','Can I help you find it?','Could you help me to leave?','Can I ask them to wait?','“Can I help you…?” ofrece ayuda. Aquí “find it” se refiere a encontrar el museo.'],
  ['draw-turn','Estáis jugando por turnos. ¿Qué le dices a Sam cuando le corresponde sacar una carta?','It’s your turn, Sam.','That’s your card, Sam.','It’s my turn, Sam.','“It’s your turn” anuncia que ahora le toca actuar a la persona a la que hablas.'],
  ['asking-spelling','Te dan un apellido oralmente y necesitas anotarlo. ¿Qué preguntas?','How do you spell it?','How do you feel today?','How often do you say it?','El verbo “spell” se refiere a deletrear una palabra.'],
  ['ask-arrival','Quieres saber a qué hora llegará tu amigo a tu casa. ¿Qué mensaje envías?','What time are you coming?','How often do you come?','How long do you stay at home?','“What time” pregunta por una hora concreta, como las cinco o las seis.'],
  ['food-check','Quieres preguntar si una sopa lleva leche. ¿Qué frase pide confirmar el ingrediente?','Is there any milk in the soup?','Is the soup next to the milk?','Can I have milk after the soup?','“Is there any milk in…?” pregunta si el ingrediente está presente.'],
  ['ask-permission-photo','Antes de fotografiar a una amiga, ¿qué pregunta pide su permiso?','Can I take a photo of you?','Can you bring me a photo of your dog?','Can I show you a photo of my room?','“Can I take…” pide autorización para hacer la foto de la persona aludida.'],
  ['encourage-speaking','Tu compañera está nerviosa antes de leer en inglés. ¿Qué mensaje la anima?','Take your time. You can do it!','Hurry up. We haven’t got all day.','Speak louder. I can hear you already.','“Take your time” transmite calma y “You can do it” expresa confianza en la otra persona.'],
  ['reply-thanks','Alguien te dice “Thanks for helping me.” ¿Qué respuesta encaja?','You’re welcome.','Nice to meet you.','See you yesterday.','“You’re welcome” es una respuesta habitual a un agradecimiento.'],
  ['phone-check','Al llamar a casa de Maya, otra persona contesta. ¿Qué dices para hablar con ella?','Hello, could I speak to Maya, please?','Hello, could Maya turn down my phone?','Hello, does Maya speak any French?','“Could I speak to…?” permite pedir con cortesía que se ponga otra persona al teléfono.'],
]);

const grammar = choices('Estructuras lingüísticas en contexto', [
  ['right-now-action','By the window, Ben ___ a picture right now.','is drawing','draws every day','drew yesterday','“Right now” sitúa la acción en el momento actual. “Is drawing” es el presente continuo.'],
  ['routine-verb','On school days, my sister ___ breakfast at seven.','has','have','having','“My sister” es tercera persona del singular. En presente simple, “have” pasa a “has”.'],
  ['future-evidence','Look at those dark clouds! It ___ rain.','is going to','goes to','was going to','Se usa “is going to” para una predicción basada en indicios que observamos ahora.'],
  ['past-negation','We wanted to play outside, but it rained. We ___ football.','didn’t play','didn’t played','don’t play','Tras “didn’t”, el verbo principal se mantiene en su forma base: “play”.'],
  ['past-question','¿Qué pregunta se corresponde con “Yes, I finished it last night”?','Did you finish your model?','Do you finish your model every night?','Are you finishing your model now?','“Did” pregunta por una acción pasada. “Last night” confirma esa referencia temporal.'],
  ['irregular-caught','The fishing line moved and I ___ a fish.','caught','catched','catch','El pasado de “catch” es “caught”. Se usa al contar la secuencia pasada con “moved”.'],
  ['while-past','I was looking for my hat when the bell ___.','rang','ring','is ringing','“Rang” es el pasado irregular de “ring” y expresa el hecho puntual dentro de otra acción en curso.',3],
  ['possessive-plural','The bags belong to both girls. Choose the correct label.','The girls’ bags','The girl’s bags','The girls bag','El apóstrofo va detrás de la “s” en un posesivo plural regular como “girls’”.',3],
  ['whose-scarf','“Whose scarf is this?” “It’s ___.” La bufanda es mía.','mine','my','me','“Mine” sustituye a “my scarf”. “My” debe ir delante de un sustantivo.'],
  ['some-biscuits','En una visita, ¿cómo ofreces unas galletas?','Would you like some biscuits?','Would you like much biscuits?','Would you like a little biscuits?','“Some” puede usarse con plurales contables en ofrecimientos como este.'],
  ['few-vs-little','Miramos en la nevera y hay algo de zumo, pero muy poco. ¿Qué frase encaja?','There is very little juice.','There are very few juices.','There isn’t any juice.','“Very little” expresa una cantidad pequeña de un nombre incontable como “juice”.',3],
  ['plural-there','En la foto hay dos ratones bajo la mesa. ¿Qué dice el pie?','There are two mice under the table.','There is two mice under the table.','There are two mouse under the table.','“There are” acompaña al plural y “mice” es el plural irregular de “mouse”.'],
  ['shortest-bus-route','Las rutas de bus duran 12, 19 y 24 minutos. ¿Qué frase corresponde a la ruta de 12 minutos?','It is the shortest route.','It is shorter than none of them.','It is the longest route.','“The shortest” compara esa ruta con todas las demás y señala que es la más corta.'],
  ['comparison-better','Yesterday I got four points. Today I got eight. I played ___ today.','better','gooder','best than','“Better” es la forma comparativa irregular de “well”. Ocho puntos mejoran el resultado anterior.'],
  ['before-verb','¿Qué frase expresa correctamente que Mia nunca pierde el autobús?','Mia never misses the bus.','Mia misses never the bus.','Mia doesn’t never miss the bus.','“Never” va normalmente delante del verbo principal y ya expresa negación.'],
  ['neednt-buy','Your ticket is included. You ___ buy another one.','don’t need to','must','have to','“Don’t need to” indica que comprar otro billete es innecesario.'],
  ['after-school-plan','Dos amigos ya han quedado para las cuatro. ¿Qué frase confirma el plan?','We’re meeting at four.','We met at four yesterday.','We meet at four every day.','El presente continuo puede expresar un plan ya acordado con una hora concreta.'],
  ['because-cause','I wore boots ___ the ground was muddy.','because','although','but','“Because” introduce una causa. El barro fue la razón de ponerse botas.'],
  ['if-condition','If you finish early, ___ quietly until the bell.','read','reading','to read','“If you finish early” fija la condición y el imperativo “read” da la instrucción aplicable.'],
  ['need-adverb','The baby is asleep. Please close the door ___.','quietly','quiet','quieter than','“Quietly” modifica “close” y describe cómo realizar esa acción.'],
  ['object-pronoun','I can’t find my gloves. Have you seen ___?','them','they','their','“Them” sustituye a “my gloves” como objeto del verbo “seen”.'],
  ['relative-place','A bakery is a place ___ you can buy bread.','where','who','when','“Where” introduce información relativa a un lugar.'],
]);

const vocabulary = choices('Vocabulario en situaciones cotidianas', [
  ['shelves','En una biblioteca, ¿dónde buscarías libros si te dicen “on the top shelf”?','En el estante superior','En el cajón de abajo','Encima del mostrador','“Shelf” es estante y “top” indica la parte más alta.'],
  ['pedestrian-crossing','¿Dónde debes cruzar si alguien dice “Use the pedestrian crossing”?','Por el paso de peatones','Por el carril bici','Por la parada de autobús','“Pedestrian” alude a quien se desplaza a pie y “crossing” indica un lugar de paso.'],
  ['kettle','¿Qué objeto se usa para la acción “boil water for tea”?','A kettle','A grater','A frying pan','“Kettle” es un hervidor, un recipiente que sirve para calentar agua.'],
  ['tool-needle','La nota dice “Fix the button with a needle and thread.” ¿Qué herramientas se piden?','Aguja e hilo','Tijeras y cinta adhesiva','Alfileres y pegamento','“Needle” significa aguja y “thread” es el hilo de coser.'],
  ['crowded-station','“The station was crowded.” ¿Qué situación ilustra mejor la frase?','Había tanta gente que costaba pasar','La estación estaba vacía','Todos los andenes estaban mojados','“Crowded” significa que un lugar está muy lleno de gente.'],
  ['turn-off-tap','¿Qué acción pide “Turn off the tap while you brush your teeth”?','Cerrar el grifo mientras te cepillas los dientes','Encender la luz del baño antes de cepillarte','Abrir el grifo todo el tiempo que te cepillas','“Turn off the tap” significa cerrar el grifo para detener el agua.'],
  ['collect-parcel','El correo dice “You can collect your parcel next Monday.” ¿Qué podrás hacer el lunes?','Recoger el paquete','Enviar tu paquete','Devolver el paquete a su país','Aquí “collect” significa ir a recoger algo que ya está preparado.'],
  ['pavement','En una calle británica te dicen “Walk on the pavement.” ¿Por dónde te piden caminar?','Por la acera','Por el centro de la calzada','Por el arcén de una autopista','En inglés británico, “pavement” es la acera por la que se camina.'],
  ['trousers','“Put your trousers in the washing basket.” ¿Qué prenda va al cesto?','Pantalones','Calcetines','Camisetas','“Trousers” equivale a pantalones y se usa como sustantivo plural.'],
  ['kind-word','“Jack was kind to our new classmate.” ¿Qué describe “kind” en esta frase?','Que fue amable','Que fue curioso','Que fue impaciente','“Kind” como adjetivo significa amable o bondadoso.'],
  ['rip-paper','La instrucción “Do not tear off this page” aparece en un cuaderno. ¿Qué acción prohíbe?','Arrancar la página','Doblar la página','Escribir en la página','“Tear off” es quitar algo rasgándolo, como una hoja de un cuaderno.'],
  ['dry-somewhere','“Hang the towel outside to dry.” ¿Qué se quiere conseguir?','Que se seque la toalla','Que la toalla recoja lluvia','Que se moje solo una esquina','El infinitivo “to dry” expresa el propósito de tender la toalla fuera.'],
  ['plenty-room','“There is plenty of room in the back of the car.” ¿Qué transmite el mensaje?','Que sobra espacio detrás','Que no queda hueco detrás','Que el maletero va cerrado','“Plenty of” indica que hay suficiente cantidad, e incluso de sobra.'],
  ['keep-recipe-stir','En una receta lees “Stir the mixture until it is smooth.” ¿Qué haces?','Remueves la mezcla hasta que quede homogénea','Escurres la mezcla hasta que se seque','Cortas la mezcla en tiras iguales','“Stir” significa remover y “smooth” describe una mezcla sin grumos.'],
  ['tight-shoe','“My shoes feel tight.” ¿Qué problema expresa la frase?','Los zapatos aprietan','Los zapatos se salen al andar','Los zapatos pesan poco','“Tight” significa ajustado. En esta frase los zapatos quedan demasiado apretados.'],
  ['raincoat-outfit','¿Qué llevarías para cumplir el aviso “Wear a waterproof jacket”?','Una chaqueta impermeable','Una bufanda de lana','Una camiseta de manga larga','“Waterproof” señala que la prenda no deja pasar el agua.'],
  ['dull-vs-sharp','“This pencil is blunt.” ¿Qué necesita el lápiz?','Que le saquen punta','Que le pongan una goma','Que lo partan por la mitad','“Blunt” significa que ha perdido el filo o la punta.'],
  ['headache-info','“She has got a headache.” ¿Qué le duele?','La cabeza','El estómago','La garganta','“Headache” une “head” (cabeza) y “ache” (dolor).'],
  ['half-price','Una etiqueta dice “Half price”. El precio anterior era de £8. ¿Cuánto cuesta ahora?','£4','£6','£16','“Half price” indica que se paga la mitad del precio anterior.'],
  ['distance-advice','Una persona describe dos piscinas: “The outdoor pool is farther away.” ¿Cuál está a mayor distancia?','La piscina exterior','La piscina cubierta','Las dos están igual de lejos','“Farther away” indica una distancia mayor desde el punto de referencia.',3],
]);

const mediation = choices('Mediación y comunicación intercultural', [
  ['bring-not-provided','La monitora te pide explicar “Gloves are not provided” a un grupo que habla español. ¿Qué les dices?','Tenéis que traer los guantes','Os darán los guantes al llegar','Hay que devolver los guantes al terminar','“Not provided” significa que la organización no entrega los guantes.'],
  ['closed-public-holiday','Tu familia pregunta por qué no abre el centro. El cartel dice “Closed for the public holiday.” ¿Qué les explicas?','Hoy es festivo y el centro está cerrado','Hoy abre más tarde por el horario de verano','Durante las vacaciones solo abre el vestíbulo','“Public holiday” es un día festivo y “closed” indica que el centro no abre.'],
  ['water-fountain-out','El aviso dice “Water fountain out of order. Use the one next to the gym.” ¿Cómo ayudas a alguien que busca agua?','Le dices que use la fuente junto al gimnasio','Le pides que espere a que arreglen el gimnasio','Le dices que la fuente junto al gimnasio está rota','“Out of order” significa que el equipo no funciona. La alternativa está junto al gimnasio.'],
  ['metric-distance','Un cartel anuncia “Car park: 500 m”. Un compañero identifica “m” con minutos. ¿Qué aclaras?','El aparcamiento está a 500 metros','El aparcamiento cierra dentro de 500 minutos','El aparcamiento tiene 500 plazas','Tras una indicación de lugar, “500 m” expresa una distancia en metros.'],
  ['share-school-detail','Quieres explicar en inglés que en vuestro colegio el recreo es a las once. ¿Qué frase usas?','At our school, break time is at eleven.','Our school opens at eleven.','At our school, lunch ends at eleven.','“Break time” nombra el recreo. La expresión “at eleven” indica a qué hora es.'],
  ['timetable-abroad','Un intercambio escolar indica “Registration at 8:45; lessons from 9:05.” ¿Qué anotas para el grupo?','Registro a las 8:45 y clases desde las 9:05','Clases a las 8:45 y registro a las 9:05','Registro desde las 8:45 hasta el final de las clases','El punto y coma separa dos actividades. “From” indica a partir de cuándo hay clase.'],
  ['half-past-teacher','Un visitante entiende que “half past two” son las dos menos media hora. ¿Qué hora le señalas?','Las dos y media','La una y media','Las dos en punto','“Past” indica minutos que han pasado de las dos, por lo que son las 2:30.'],
  ['day-sequence','Para un grupo hispanohablante lees “Tuesday and Thursday only” en el horario de la biblioteca. ¿Qué días son?','Martes y jueves','Jueves y sábado','Martes a jueves, incluidos todos','“Tuesday” y “Thursday” nombran martes y jueves. “Only” limita la apertura a esos días.'],
  ['date-ordinal','Una tarjeta británica indica “Saturday 12 October”. ¿Qué apuntas en tu calendario en español?','Sábado 12 de octubre','Domingo 12 de octubre','Sábado 10 de diciembre','La tarjeta da el día de la semana, el número del día y el mes, en ese orden.'],
  ['no-photos', 'En una sala lees “Photography is allowed without flash.” ¿Qué le dices a quien quiere retratar el cuadro?', 'Puede hacer fotos si desactiva el flash', 'Solo puede usar la cámara con flash', 'Puede fotografiar únicamente el exterior', '“Allowed” señala permiso y “without flash” marca la condición.'],
  ['special-diet','La etiqueta dice “May contain traces of nuts.” Si solo te piden traducir la advertencia, ¿qué dices?','Puede contener trazas de frutos de cáscara','Solo contiene frutos de cáscara','Está garantizado que no contiene frutos de cáscara','“May contain” expresa una posibilidad. “Traces” alude a cantidades muy pequeñas.'],
  ['keep-left','En un pasillo del estadio pone “Keep left unless overtaking.” ¿Cómo lo explicas?','Manteneos a la izquierda salvo para adelantar','Adelantad siempre por la izquierda','No uséis el lado izquierdo del pasillo','“Unless” introduce la excepción a la instrucción “keep left”.',3],
  ['holiday-questions','Una compañera vuelve de un intercambio y quieres conocer una costumbre sin darla por hecha. ¿Qué pregunta haces?','What do people usually eat at school there?','Everyone there eats the same thing, right?','Why does nobody there eat real food?','Preguntar qué se suele comer permite escuchar su experiencia sin atribuir la misma costumbre a todo el mundo.'],
  ['football-name','Un amigo de EE. UU. llama “soccer” al deporte que en Reino Unido llaman normalmente “football”. ¿Qué explicas?','Pueden usar nombres distintos para el mismo deporte','Una de las dos palabras está mal escrita','Los dos nombres significan baloncesto','Las dos variedades emplean palabras diferentes para el deporte en el que se chuta un balón hacia la portería.'],
  ['same-varieties','En un programa británico lees “autumn” y en uno estadounidense “fall”. ¿Qué puedes explicar sobre sus fechas?','Los dos términos se refieren al otoño','Fall anuncia únicamente el último día de otoño','Autumn corresponde a primavera','“Autumn” y “fall” pueden nombrar la misma estación del año.'],
  ['new-classmate-name','Un alumno se presenta con un nombre que nunca has oído. ¿Qué pregunta muestra interés por respetar su pronunciación?','How do you pronounce your name?','Can I use a different name for you?','Can everyone pronounce your name for you?','“How do you pronounce…?” permite escuchar cómo prefiere decir su nombre.'],
  ['unfamiliar-word','Un visitante te pregunta en inglés qué es una dehesa. ¿Qué explicación breve le orienta?','It is land with scattered trees where animals can graze.','It is a town square with shops and no trees.','It is a thick forest where no one raises animals.','“Scattered trees” y “graze” ayudan a explicar el paisaje y uno de sus usos sin recurrir a una traducción literal.',3],
  ['say-again-spanish','En un juego, tu amigo entiende inglés pero el visitante muestra una tarjeta en español, “Roba dos cartas”. ¿Qué le indicas?','Draw two cards.','Show your last two cards.','Put two cards back.','En los juegos de cartas, “draw” indica tomar una carta del mazo.'],
]);

const writing = choices('Producción escrita y organización del mensaje', [
  ['informal-opener','¿Con qué inicio puedes dirigirte a una amiga en un mensaje sobre el fin de semana?','Hi, Eva!','Dear customer,','To whom it may concern,','“Hi” es un saludo informal que encaja con una persona cercana.'],
  ['email-subject','Escribes para preguntar por la hora del ensayo. ¿Qué asunto anticipa mejor el contenido?','Question about rehearsal time','My favourite instrument','School news from last week','Un buen asunto identifica el tema antes de abrir el correo. “Rehearsal time” indica la hora del ensayo.'],
  ['apology-message','Olvidaste devolver un libro prestado. ¿Qué mensaje reconoce el problema y ofrece una solución?','Sorry I forgot your book. I’ll bring it tomorrow.','I read your book because mine was short.','I’ll borrow your book next time.','Un mensaje de disculpa puede reconocer el olvido y concretar cuándo se devolverá el libro.'],
  ['connect-two-ideas','Quieres expresar que te gusta nadar, aunque no nadas muy rápido. ¿Qué versión conserva ambas ideas?','I like swimming, but I’m not very fast.','I like swimming because I’m very fast.','I like swimming, so I’m very fast.','“But” enlaza las ideas con un contraste entre gusto y habilidad.'],
  ['date-punctuation','¿Qué versión usa mayúsculas de acuerdo con la escritura habitual en inglés?','We’re going to Dublin on Monday.','We’re going to dublin on monday.','We’re going to Dublin on monday.','Los nombres propios y los días de la semana se escriben con mayúscula inicial en inglés.'],
  ['question-punctuation','¿Qué versión está escrita como pregunta directa en inglés?','Where did you put my map?','Where did you put my map.','¿Where did you put my map?','En inglés, una pregunta directa lleva signo de interrogación al final.'],
  ['description-specific','¿Qué descripción ayuda a identificar una mochila perdida?','It’s blue and has a yellow star on the front.','It’s my favourite thing at school.','It usually goes everywhere with me.','El color y la estrella son rasgos visibles que alguien puede comprobar al encontrarla.'],
  ['topic-sentence','Tu párrafo cuenta cómo cuidas un huerto. ¿Qué primera frase presenta bien ese tema?','My class looks after a small vegetable garden.','My school has a basketball competition.','Our winter holidays last two weeks.','La primera frase presenta el asunto general y prepara los detalles sobre el cuidado del huerto.'],
  ['clear-final-request','Quieres que te confirmen si vienen. ¿Qué frase es adecuada al cerrar una invitación?','Please tell me if you can come.','Tell me whether you came last week.','Thanks for coming yesterday.','“If you can come” plantea la asistencia futura a quien lee la invitación.'],
  ['adjust-formality','Escribes para pedir información a una responsable de la biblioteca que no conoces. ¿Qué frase encaja?','Could you please tell me when the library closes?','Hey, tell me when you shut the library.','Send me your closing time now.','“Could you please…” formula la petición de manera cortés y concreta.'],
  ['correct-reference','En tu texto aparecen Ana y Bea. Luego dices “She is the captain”, pero solo Ana es capitana. ¿Qué revisión evita la confusión?','Ana is the captain.','She is the captain of them.','She is that captain.','Mencionar a Ana directamente permite resolver a quién se refería el pronombre.'],
  ['negative-contraction','¿Qué versión dice que no podrán ir y coloca bien el apóstrofo?','We can’t come.','We cant’ come.','We ca’nt come.','La contracción “can’t” lleva el apóstrofo antes de la “t”.'],
  ['sequence-sentence','En unas instrucciones, primero doblas el papel y luego lo cortas por la línea. ¿Qué versión lo refleja?','First, fold the paper. Then, cut along the line.','First, cut along the line. Then, fold the paper.','Fold the paper instead of cutting along the line.','“First” y “then” marcan el orden de los pasos.'],
  ['short-recipe-command','¿Qué línea encaja como instrucción directa en una receta?','Add two spoons of yoghurt.','The yoghurt was in the fridge.','Would the yoghurt be fresh?','El imperativo “add” introduce la acción que debe realizar quien sigue la receta.'],
  ['slip-vs-card','Escribes en una tarjeta para felicitar a una amiga por cumplir años. ¿Qué frase usarías?','Hope you have a lovely birthday!','Get well soon and take care.','Good luck in your new school!','La palabra “birthday” y el deseo positivo corresponden a una felicitación de cumpleaños.'],
  ['relative-rewrite','¿Qué opción une “I found a book” y “The book tells stories about the sea”?','I found a book that tells stories about the sea.','I found a book who tells stories about the sea.','I found a book it tells stories about the sea.','“That” introduce la información que describe el libro sin duplicar el sujeto.',3],
  ['advertising-honesty','Tu cartel debe anunciar un intercambio gratuito de libros, sin venta. ¿Qué título comunica mejor la idea?','Free book swap','Books for sale','Buy one, get one free','“Swap” indica intercambio y “free” indica que no se paga.'],
  ['journal-tense','Escribes la entrada del diario después de una excursión que ya terminó hoy. ¿Qué frase es adecuada?','We visited the Roman theatre this morning.','We visit the Roman theatre every morning.','We are going to visit the Roman theatre tomorrow.','El pasado simple “visited” encaja con la actividad ya realizada esta mañana.'],
]);

const strategies = choices('Estrategias de comprensión y aprendizaje', [
  ['glossary-purpose','Lees “The hedgehog hid in the leaves.” Entiendes la acción, pero no sabes qué animal es. ¿Qué palabra buscas?','hedgehog','hid','leaves','“The hedgehog” es el sujeto del verbo “hid”. Para identificar al animal buscas “hedgehog”.'],
  ['scanning-number','Tienes un texto largo sobre un refugio y solo necesitas un número de teléfono. ¿Qué técnica permite encontrarlo rápido?','Buscar grupos de cifras o una línea de contacto','Traducir primero cada verbo del primer párrafo','Leer solo el título y adivinar las cifras','Una lectura de búsqueda localiza un dato concreto. Un teléfono suele aparecer como grupos de cifras.'],
  ['skimming-heading','Quieres saber si un folleto habla de aves antes de leerlo entero. ¿Por dónde empiezas?','Por el título, sus apartados y las imágenes','Por todas las palabras desconocidas de la última página','Por copiar los números de página','Títulos, subtítulos e imágenes ayudan a hacerse una idea del tema general de un vistazo.'],
  ['context-seat','“Have a seat while you wait,” dice la recepcionista señalando una silla. ¿Qué pista te ayuda a entender “seat”?','Que señala una silla mientras habla','Que se presenta como recepcionista','Que hay una puerta a su derecha','El gesto conecta la expresión “have a seat” con una invitación a sentarse.'],
  ['context-cause','Lees “The path was slippery after the rain, and Noah nearly fell.” ¿Qué deduces sobre el camino?','Era fácil resbalarse en él','Estaba cubierto de hojas secas','Era muy fácil encontrarlo en el mapa','La lluvia y el hecho de que Noah casi se caiga ayudan a inferir que el camino resbalaba.'],
  ['word-parts-replay','Al ver “replay” en un reproductor, ¿qué pista permite deducir su función?','“Re-” puede indicar que se repite una acción','“Play” significa que se borra lo anterior','“Re-” indica que se pausa hasta mañana','La combinación de “re-” y “play” significa volver a reproducir algo.'],
  ['false-friend-library','Algo de lo que lees no encaja: “I borrowed a book from the library.” ¿Qué pista permite evitar traducir “library” por “librería”?','El verbo “borrowed” habla de un préstamo','La palabra “the” indica que es una tienda','“Book” indica que el libro es nuevo','El préstamo orienta hacia “biblioteca”. “Bookshop” es la palabra británica habitual para una librería.'],
  ['pron-check-dictionary','Un diccionario en papel te da la traducción, pero quieres oír cómo se dice “through”. ¿Qué recurso buscas?','Una entrada de diccionario con audio','Una lista alfabética sin grabaciones','Una traducción de otra palabra parecida','Escuchar una entrada con audio permite comprobar la pronunciación de la palabra exacta.'],
  ['subtitle-strategy','En un vídeo corto, quieres asociar lo que oyes en inglés con su ortografía. ¿Qué recurso te ayuda?','Activar subtítulos en inglés y repetir el fragmento','Activar el audio en español y quitar los subtítulos','Silenciar el vídeo y mirar únicamente el final','Los subtítulos en el idioma del audio relacionan las palabras oídas con sus formas escritas.'],
  ['memorize-phrase','Quieres recordar cómo pedir ayuda en inglés y poder usarlo en un viaje. ¿Qué práctica sirve?','Ensayar “Could you help me, please?” en situaciones diferentes','Copiar “help” diez veces sin leerlo en voz alta','Memorizar que “could” tiene cinco letras','Practicar una frase completa en varios contextos facilita recuperarla cuando la necesitas.'],
  ['draft-check','Has escrito un correo para convocar al equipo a las cinco. ¿Qué compruebas primero antes de enviarlo?','Que incluya el lugar y la hora acordados','Que ninguna palabra se repita en todo el texto','Que tenga el mayor número de palabras posible','Los datos esenciales son prioritarios: sin hora o lugar, el equipo no puede acudir.'],
  ['infer-owner','Una chaqueta está en una silla. Lees “Sofia picked it up and checked the label.” ¿Qué sustituye “it”?','La chaqueta','La silla','La etiqueta','“Pick it up” se refiere al objeto que recoge y que tiene una etiqueta: la chaqueta.',3],
  ['prediction-title','Un relato se titula “The Lost Key”. ¿Qué pregunta ayuda a anticipar su contenido al empezar?','Who lost the key, and will they find it?','How much was the new bicycle?','Which ingredients went into the soup?','Una predicción razonable parte de información que sí aporta el título y luego se confirma al leer.'],
  ['sound-rhyme','En una rima lees “bright / night”. ¿Qué parte del sonido comparten?','El sonido final de “-ight”','El primer sonido de cada palabra','El mismo número de letras al inicio','Ambas palabras terminan en la secuencia sonora /aɪt/, aunque empiezan con consonantes distintas.'],
  ['group-vocabulary','Para ordenar “fork”, “bowl”, “plate” y “shelf” en tu glosario, ¿qué pareja eliges como recipientes para servir comida?','bowl y plate','fork y shelf','shelf y bowl','“Bowl” y “plate” son cuenco y plato. Agrupar palabras por función ayuda a relacionarlas con su uso.'],
]);

function activities(type, rows) {
  return rows.map(([key, topic, prompt, options, answer, explanation, pairs, difficulty]) => ({
    ...metadata,
    id: 'final-ingles-' + key,
    topic,
    type,
    prompt,
    options,
    answer,
    explanation,
    fact: explanation,
    ...(pairs ? { pairs } : {}),
    difficulty: difficulty ?? 2,
  }));
}

const yesNo = ['Verdadero', 'Falso'];
const evidence = activities('boolean', [
  ['shaded-route','Comprensión de textos breves','Aviso: “The trail is shady in the morning but gets full sun at midday.” Verdadero o falso: el sendero está a la sombra al mediodía.',yesNo,1,'“Full sun at midday” indica que al mediodía recibe sol directo.'],
  ['second-hand','Comprensión de textos breves','Anuncio: “Second-hand bikes. All bikes have been used before.” Verdadero o falso: las bicicletas del anuncio son de segunda mano.',yesNo,0,'“Second-hand” indica que ya se han usado. La segunda frase confirma ese significado.'],
  ['anytime-ticket','Comprensión de textos breves','Billete: “Valid from 10 a.m. on weekdays.” Verdadero o falso: se admite a las 9 de la mañana de un martes.',yesNo,1,'El martes es un día laborable habitual, pero “from 10 a.m.” fija el comienzo de la validez a las diez.'],
  ['keep-the-stub','Comprensión de textos breves','Instrucción: “Keep this part of your ticket in case you need to leave and come back.” Verdadero o falso: esa parte puede servir para volver a entrar.',yesNo,0,'“Come back” indica regresar. Conservar esa parte del billete permite acreditar la entrada.'],
  ['first-aid-beside','Mediación y comunicación intercultural','Indicaciones: “The first-aid kit is beside the sink, not inside the cupboard.” Verdadero o falso: el botiquín está dentro del armario.',yesNo,1,'“Beside the sink” indica junto al lavabo. La indicación descarta el interior del armario.'],
  ['end-early-once','Comprensión de textos breves','“Our class usually ends at three, but today it ended at two.” Verdadero o falso: hoy la clase terminó antes de lo habitual.',yesNo,0,'“Usually” marca lo que pasa normalmente. Hoy acabó a las dos, una hora antes.'],
  ['some-vs-all','Estructuras lingüísticas en contexto','“Some of the players brought water.” Verdadero o falso: podemos confirmar solo con esta frase que cada jugador llevó agua.',yesNo,1,'“Some of” permite afirmar que algunos llevaron agua. Para garantizar que fueron todos se usaría “all of”.'],
  ['need-for-safety','Comprensión de textos breves','“You must wear a helmet. Gloves are optional.” Verdadero o falso: el casco es obligatorio y los guantes son opcionales.',yesNo,0,'“Must” señala una obligación. “Optional” permite elegir si llevar los guantes.'],
  ['borrowed-vs-owned','Comprensión de textos breves','“I lent Zoe my umbrella.” Verdadero o falso: el paraguas era de Zoe antes del préstamo.',yesNo,1,'“My umbrella” indica que pertenece a la persona que habla, que se lo presta a Zoe.'],
  ['battery-sign','Comprensión de textos breves','“Bring spare batteries if you have them. We already have enough for every torch.” Verdadero o falso: ya hay suficientes pilas para todas las linternas.',yesNo,0,'“Already have enough” confirma que se dispone de las pilas necesarias. “Spare” se refiere a pilas de reserva.'],
  ['once-a-week','Estructuras lingüísticas en contexto','“We practise once a week.” Verdadero o falso: el grupo practica una vez al mes.',yesNo,1,'“Once” significa una vez y “a week” expresa que la unidad de tiempo es la semana.'],
  ['option-for-swap','Comprensión de textos breves','“You can choose a book or a comic, but you can’t take both.” Verdadero o falso: se puede elegir un cómic.',yesNo,0,'“Or” presenta el cómic como una opción válida. La restricción es llevarse solo una de las dos cosas.'],
]);

const shortText = activities('text', [
  ['trip-destination','Comprensión de textos breves','Correo: “Last year our club visited Cork. This year we’re going to Galway.” Escribe el nombre de la ciudad que visitarán este año.',[],'Galway','“This year we’re going to Galway” da el destino actual. Cork fue el destino del año pasado.'],
  ['pasta-vegetable','Comprensión de textos breves','Etiqueta: “Ingredients: pasta, tomato, salt and olive oil.” Copia la palabra inglesa que nombra el tomate.',[],'tomato','“Tomato” aparece en la lista de ingredientes justo después de “pasta”.'],
  ['do-not-contraction','Producción escrita y organización del mensaje','Escribe la contracción de “do not”. Usa un apóstrofo recto (\').',[],"don't",'La contracción “don’t” usa el apóstrofo en el lugar de la “o” de “not”.'],
  ['past-saw','Estructuras lingüísticas en contexto','Completa con el pasado de “see”: “I ___ an owl last night.” Escribe solo la palabra que falta.',[],'saw','“Saw” es el pasado irregular de “see” y se emplea para la acción de anoche.'],
  ['children-plural','Estructuras lingüísticas en contexto','Completa con el plural de “child”: “The ___ are in the playground.”',[],'children','“Children” es el plural irregular de “child” y concuerda con “are”.'],
  ['carefully-adverb','Estructuras lingüísticas en contexto','Completa con una palabra de la misma familia que “careful”: “Please carry the glass ___.”',[],'carefully','“Carefully” describe la forma de llevar el vaso. El sufijo “-ly” forma el adverbio.'],
  ['train-platform','Comprensión de textos breves','Panel bilingüe incompleto: “Train to Leeds. Platform 3.” Copia la palabra inglesa para “andén”.',[],'platform','“Platform” nombra el andén desde el que sale o al que llega un tren.'],
  ['behind-word','Vocabulario en situaciones cotidianas','Escribe la preposición de lugar inglesa que empieza por “beh-” y significa “detrás de”.',[],'behind','“Behind” sitúa algo o a alguien en la parte posterior con respecto a una referencia.'],
  ['cloud-adjective','Vocabulario en situaciones cotidianas','Añade el sufijo “-y” a “cloud” para escribir el adjetivo que describe un cielo cubierto de nubes.',[],'cloudy','“Cloud” es la nube y “cloudy” describe el cielo nuboso.'],
  ['term-word-free','Comprensión de textos breves','Aviso: “Join our free workshop. Materials are included.” Copia la única palabra que indica que el taller es gratuito.',[],'free','En este aviso, “free” indica que participar no cuesta dinero.'],
  ['swimming-gerund','Estructuras lingüísticas en contexto','Completa con la forma en “-ing” de “swim”: “My friends are ___.”',[],'swimming','Antes de “-ing” se duplica la “m” final de “swim”: “swimming”.'],
  ['whose-word','Interacción y comunicación cotidiana','Completa la pregunta de una sola palabra interrogativa: “___ sketchbook is this?” Quieres saber de quién es.',[],'whose','“Whose” pregunta por la persona a la que pertenece un objeto.'],
]);

const links = activities('match', [
  ['places-services','Vocabulario en situaciones cotidianas','Relaciona cada sitio con el servicio que normalmente ofrece.',['Post office','Bakery','Library'],[1,2,0],'En la oficina postal se envían cartas, en la panadería se hace pan y en la biblioteca se prestan libros.',['Borrow books','Send letters','Buy fresh bread']],
  ['wh-answers','Interacción y comunicación cotidiana','Relaciona cada pregunta con su respuesta.',['How often do you swim?','How long is the film?','How far is the market?'],[2,0,1],'“How often” pregunta por frecuencia, “how long” por duración y “how far” por distancia.',['Ninety minutes.','About two kilometres.','Every Saturday.']],
  ['choose-surroundings','Vocabulario en situaciones cotidianas','Asocia cada lugar con la actividad que indica el cartel.',['Changing room','Cycle lane','Bus stop'],[2,0,1],'“Changing room” es vestuario, “cycle lane” es carril bici y “bus stop” es parada de autobús.',['Ride your bike here','Wait here for the bus','Change your clothes here']],
  ['signal-connectors','Producción escrita y organización del mensaje','Relaciona cada enlace con la relación que expresa.',['because','after that','but'],[1,2,0],'“Because” introduce una causa, “after that” sitúa el siguiente paso y “but” expresa contraste.',['Contraste','Causa','Paso posterior']],
  ['sound-common','Pronunciación y ortografía','Asocia cada pareja de palabras con el sonido vocálico que comparten.',['ship / fish','sheep / feet','shop / clock (inglés británico estándar)'],[1,2,0],'“Ship” y “fish” tienen /ɪ/, “sheep” y “feet” tienen /iː/, y “shop” y “clock” tienen /ɒ/ en esa pronunciación.',['/ɒ/','/ɪ/','/iː/'],3],
  ['discourse-responses','Interacción y comunicación cotidiana','Relaciona cada petición con una respuesta coherente.',['Please pass the salt.','Would you like to sit down?','Could you open the window?'],[2,0,1],'Cada respuesta mantiene el tema de la petición: sentarse, abrir la ventana o pasar la sal.',['No, thanks. I’ve been sitting all day.','Of course. It’s hot in here.','Here you are. It was next to my plate.']],
  ['british-american','Mediación y comunicación intercultural','Relaciona cada término británico con un equivalente frecuente en inglés estadounidense.',['lift','flat','lorry'],[2,0,1],'“Flat” y “apartment” nombran un piso, “lorry” y “truck” un camión, y “lift” y “elevator” un ascensor.',['apartment','truck','elevator']],
  ['animal-parts','Vocabulario en situaciones cotidianas','Asocia cada palabra con su descripción.',['beak','fin','hoof'],[1,2,0],'“Beak” es el pico de un ave, “fin” es una aleta y “hoof” es una pezuña.',['The hard part of a horse’s foot','The hard mouth part of a bird','A body part that helps a fish swim']],
  ['sentence-purpose','Comprensión de textos breves','Identifica qué hace cada frase.',['Let’s visit the aquarium.','You can’t eat in this room.','The aquarium opens at ten.'],[2,0,1],'“Let’s…” sugiere un plan, “you can’t…” indica aquí una prohibición y “opens at ten” aporta un dato.',['Prohibir una acción','Dar una hora de apertura','Sugerir un plan']],
  ['sign-meaning','Mediación y comunicación intercultural','Asocia cada cartel con una explicación para un visitante.',['Mind the gap','Tickets sold out','Please queue here'],[1,2,0],'“Mind” pide prestar atención, “sold out” anuncia que se agotó el producto y “queue” significa hacer cola.',['Haz la cola en este sitio','Ten cuidado con el hueco','Se han agotado las entradas']],
]);

const sequences = activities('order', [
  ['plant-steps','Comprensión de textos breves','Ordena las instrucciones para sembrar una semilla en una maceta.',['Water the soil gently.','Put soil in the pot.','Cover the seed with a little soil.','Make a hole and put the seed in.'],[1,3,2,0],'Primero se prepara la tierra; luego se introduce la semilla, se cubre y se riega.'],
  ['birthday-email-order','Producción escrita y organización del mensaje','Ordena este mensaje de cumpleaños: saludo, felicitación, comentario sobre el regalo y despedida.',['See you soon, Tom.','Hi, Ava!','Have a wonderful birthday.','I hope you like the book I got you.'],[1,2,3,0],'El saludo abre el mensaje, la felicitación presenta el motivo, el regalo es un detalle y la despedida firma.'],
  ['weekday-order','Vocabulario en situaciones cotidianas','Ordena estos días de una misma semana, del primero al último.',['Thursday','Sunday','Monday','Wednesday'],[2,3,0,1],'El orden es lunes, miércoles, jueves y domingo.'],
  ['directions-order','Comprensión de textos breves','Sigue el recorrido: “First go straight, then turn left at the bridge. Finally go through the blue gate.” Ordena los pasos.',['Go through the blue gate.','Go straight.','Turn left at the bridge.'],[1,2,0],'“First” introduce el primer paso, “then” el siguiente y “finally” el último.'],
  ['question-order-where','Estructuras lingüísticas en contexto','Ordena los fragmentos de una pregunta para saber dónde compraron las entradas.',['you','buy the tickets?','Where','did'],[2,3,0,1],'El orden es “Where” + auxiliar “did” + sujeto “you” + verbo “buy” y su complemento.'],
  ['story-shadow','Comprensión de textos breves','Ordena las escenas según el paso del tiempo, desde primera hora hasta la noche.',['After lunch we drew the bird.','At dawn we heard a strange call.','At night I wrote about it in my diary.','In the morning we found the bird in a tree.'],[1,3,0,2],'“Dawn” es el amanecer, seguido de la mañana, después de comer y la noche.'],
  ['order-shopping-dialogue','Interacción y comunicación cotidiana','Ordena este diálogo en la tienda; el cliente abre la conversación.',['Here you are.','How much is this postcard?','Thank you. Here’s your change.','It’s one pound fifty.'],[1,3,0,2],'Al pedir el precio, la persona recibe la cifra, entrega el dinero y finalmente recibe el cambio.'],
  ['weather-forecast-order','Comprensión de textos breves','Ordena estas previsiones para hoy y la noche siguiente, de la más temprana a la más tardía.',['Strong winds overnight after midnight','Clear skies before breakfast','Light rain at noon','Fog just after sunset'],[1,2,3,0],'Antes del desayuno llega antes que el mediodía. El atardecer precede la noche y la medianoche.'],
  ['order-review','Estrategias de comprensión y aprendizaje','Ordena los pasos para mejorar un mensaje antes de enviarlo.',['Send the checked message.','Write the first draft.','Check if the reader will know where and when to go.'],[1,2,0],'Primero se prepara el borrador, luego se comprueba que transmita lo necesario y finalmente se envía.'],
  ['order-recipe-cold','Comprensión de textos breves','Ordena la receta según sus pistas: “First wash”, “then cut”, “mix before serving”, “serve last”.',['Serve in small bowls.','Wash the strawberries.','Mix the chopped fruit in a bowl.','Cut the fruit into small pieces.'],[1,3,2,0],'Se lava la fruta, se corta, se mezcla y se sirve. Las pistas temporales señalan el orden.'],
]);

const multiSelect = activities('multi', [
  ['kit-list','Comprensión de textos breves','Nota: “Bring a towel and sandals. We will lend you a swimming cap.” Marca todo lo que debes llevar de casa.',['Swimming cap','Towel','Football boots','Sandals'],[1,3],'La orden “bring” se aplica a la toalla y las sandalias. El gorro lo presta la organización.'],
  ['healthy-lunch-ask','Interacción y comunicación cotidiana','En un campamento quieres saber si hay fruta en el menú. Marca las dos preguntas que piden ese dato.',['Is there any fruit today?','Where do you buy fresh fruit?','Are we having any fruit for lunch?','Why do you leave fruit on the table?'],[0,2],'La primera y la tercera preguntan por la presencia de fruta en la comida. Las otras preguntan por lugar o causa.'],
  ['past-time-markers','Estructuras lingüísticas en contexto','Marca todas las expresiones que sitúan un hecho en el pasado.',['Next month','A week ago','Last Tuesday','Tomorrow afternoon'],[1,2],'“Ago” cuenta hacia atrás desde el presente y “last Tuesday” señala el martes anterior; las otras expresiones son futuras.'],
  ['caption-evidence','Comprensión de textos breves','“Amir hopped over two puddles, but the third one was too wide.” Marca las afirmaciones que se pueden confirmar con la frase.',['There were at least three puddles.','The third puddle was dry.','Amir got over two puddles.','Amir filled the third puddle.'],[0,2],'“Two puddles” indica los dos saltos logrados y “the third one” confirma la existencia de al menos tres.',null,3],
  ['silent-k','Pronunciación y ortografía','Marca las palabras en las que la letra inicial “k” no se pronuncia.',['keep','knee','kite','knife'],[1,3],'En “knee” y “knife”, la secuencia inicial “kn” se pronuncia sin /k/.'],
  ['welcome-pack','Mediación y comunicación intercultural','En el correo del intercambio pone “Lunch is included. Please bring a refillable bottle and a notebook.” Marca las dos indicaciones que transmitirías sobre lo que hay que llevar.',['Una libreta','Comida para el almuerzo','Una botella rellenable','Una bolsa para recoger el almuerzo'],[0,2],'“Please bring” se aplica a la botella y el cuaderno. “Lunch is included” indica que el almuerzo se proporciona.'],
]);

export const ingles = [
  ...reading,
  ...interaction,
  ...grammar,
  ...vocabulary,
  ...mediation,
  ...writing,
  ...strategies,
  ...evidence,
  ...shortText,
  ...links,
  ...sequences,
  ...multiSelect,
];
