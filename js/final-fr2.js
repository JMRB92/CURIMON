const metadata = {
  course: '2.º ESO', stage: 'ESO', area: 'Segunda Lengua Extranjera', subject: 'Inglés',
  source: 'Decreto 110/2022 de Extremadura, modificado por Decreto 155/2026 · Segunda Lengua Extranjera',
  review: 'pending'
};

function topic(name, rows) {
  return rows.trim().split('\n').map((line, index) => {
    const [key, level, prompt, correct, other, alternative, explanation] = line.split('|');
    const base = {...metadata, id: 'final-fr2-' + key, topic: name, difficulty: Number(level),
      prompt, explanation, fact: explanation};
    if (other === '') return {...base, type: 'number', options: [], answer: Number(correct)};
    const options = [other, alternative];
    const answer = index % 3;
    options.splice(answer, 0, correct);
    return {...base, type: 'choice', options, answer};
  });
}

export const frances2 = [
  ...topic('Relato breve y pasado reciente', `
a01|2|« Hier, nous avons pris le tram au lieu du bus. » ¿Qué transporte usaron?|El tranvía.|El autobús.|El metro.|Au lieu de introduce aquello que fue sustituido.
a02|2|« Je viens de perdre mes clés. » ¿Cuándo las ha perdido?|Hace muy poco.|Antes de ayer.|Hace un año.|Venir de más infinitivo forma el pasado reciente.
a03|2|Para narrar « El lunes me quedé en casa », ¿qué frase eliges?|Lundi, je suis resté à la maison.|Lundi, je vais rester à la maison.|Lundi, je reste souvent à la maison.|Rester forma el passé composé con être.
a04|2|Completa « Elle a ___ ses devoirs avant le dîner ».|fini|finit|finir|El participio pasado de finir es fini; a ya funciona como auxiliar.
a05|3|« Le train est parti avant notre arrivée. » ¿Qué pasó primero?|Salió el tren.|Llegó el grupo.|Ambas cosas al mismo tiempo.|Avant sitúa la salida del tren antes de la llegada.
a06|2|« Les filles sont arrivées à temps. » ¿Por qué aparece arrivées?|Concuerda con les filles.|Arriver requiere siempre -ées.|Concuerda con à temps.|Con être, el participio suele concordar con el sujeto.
a07|2|¿Cuál expresa que el grupo visitó ayer el castillo?|Hier, on a visité le château.|Hier, on va visiter le château.|Hier, on visite le château demain.|A visité expresa una acción terminada en el pasado.
a08|3|« J’ai déjà vu ce film, mais je ne me souviens pas de la fin. » ¿Qué recuerda sobre haberlo visto?|Sabe que lo ha visto, pero no recuerda el final.|Recuerda el final, aunque nunca vio la película.|Vio solo el final y quiere ver el comienzo.|Déjà indica una experiencia previa; se souvenir de significa recordar.
a09|2|« Tu as reçu mon colis ? » ¿Qué quiere saber la persona?|Si has recibido su paquete.|Si has enviado otra carta.|Si quieres cambiar de dirección.|Reçu es el participio de recevoir.
a10|2|« Après la visite, ils ont mangé au parc. » ¿Cuándo comieron?|Después de la visita.|Antes de la visita.|Durante una pausa de la visita.|Après indica lo que sucede después.
a11|3|« Elle n’a pas entendu la sonnerie. » ¿Qué parte del verbo queda entre n’ y pas?|El auxiliar a.|El participio entendu.|El verbo en infinitivo.|En este passé composé, ne y pas rodean el auxiliar.
a12|2|« Nous avons éteint les lumières avant de sortir. » ¿Qué hicimos con las luces?|Las apagamos.|Las encendimos.|Las dejamos tal como estaban.|Éteint es el participio de éteindre, apagar.
a13|2|Completa « Ils sont ___ en vacances dimanche » con el participio de partir.|partis|partir|parties|Con être, el participio concuerda con ils en masculino plural.
a14|3|« D’abord, Juliette a appelé Tom. Ensuite, elle a envoyé le plan à Sara. » ¿Qué acción ocurrió en segundo lugar?|Mandar el plano a Sara.|Llamar a Tom.|Recibir un plano de Sara.|Ensuite introduce la acción siguiente.
a15|2|« Vous avez attendu longtemps ? » ¿Qué pregunta se formula?|Si han esperado mucho.|Si deben salir pronto.|Si el camino es largo.|Attendu es el participio de attendre, esperar.
a16|2|¿Cómo dices que no compraste nada?|Je n’ai rien acheté.|J’ai acheté rien de pas.|Je ne rien ai acheté.|Rien sigue al auxiliar en esta negación de un tiempo compuesto.
a17|2|« Sarah est devenue déléguée de classe. » ¿Qué cambio se describe?|Pasó a ser delegada.|Renunció como delegada.|Trasladó de clase a la delegada.|Devenir indica que alguien pasa a una situación nueva.
a18|3|« La salle était vide quand nous sommes entrés. » ¿Qué parte describe el estado de fondo?|La salle était vide.|Nous sommes entrés.|Quand.|Était describe una situación, mientras que sommes entrés indica un hecho puntual.
a19|2|« J’ai trouvé la réponse sans utiliser le dictionnaire. » ¿Qué recurso no necesitó?|El diccionario.|La respuesta de un amigo.|Un ejercicio previo.|Sans más infinitivo expresa que la acción no se realizó.
`),
  ...topic('Planes, citas e invitaciones', `
b01|2|« Notre entraînement est avancé d’une heure : rendez-vous à 16 h. » ¿A qué hora empezaba antes, en formato de 24 horas?|17|||Avancer d’une heure significa mover una hora antes, así que las 16 sustituyen a las 17.
b02|2|¿Qué opción expresa un plan de cocinar esta noche?|On va préparer le dîner ce soir.|On a préparé le dîner ce matin.|On prépare le dîner le lundi.|Va más infinitivo expresa futuro próximo; ce soir significa esta noche.
b03|3|« On se voit dans deux semaines, sauf si l’examen change de date. » ¿Qué podría alterar el plan?|Un cambio de fecha del examen.|Que haga buen tiempo.|Que termine esta semana.|Sauf si introduce la única excepción mencionada.
b04|2|Quieres cambiar una cita sin señalar aún un nuevo momento. ¿Qué dices?|On peut reporter le rendez-vous ?|On peut fermer la porte ?|On peut payer ensemble ?|Reporter le rendez-vous significa posponer la cita.
b05|2|« Le groupe se réunit un mercredi sur deux. » ¿Con qué frecuencia se reúne?|Cada dos semanas.|Cada miércoles.|Dos veces cada miércoles.|Un mercredi sur deux indica miércoles alternos.
b06|3|« Il nous manque encore une personne pour former deux équipes de quatre. » ¿Cuántas personas hay ahora?|7|||Hacen falta ocho en total y falta una.
b07|2|« Tu peux venir dès dix heures. » ¿Cuál es la primera hora posible?|Las diez.|Las nueve.|Las once.|Dès fija el inicio a partir del cual algo es posible.
b08|2|¿Cómo propones « ¿Y si hacemos un picnic el domingo? »?|Et si on faisait un pique-nique dimanche ?|On a fait un pique-nique dimanche dernier ?|Pourquoi le pique-nique est-il terminé ?|Et si on faisait… ? funciona como una sugerencia.
b09|2|« Je te préviens si je suis en retard. » ¿Qué promete la persona?|Avisar si llega tarde.|Llegar necesariamente tarde.|Avisar aunque no pueda asistir nadie.|Prévenir es avisar y si introduce la condición.
b10|3|La actividad ocupa « de 15 h 20 à 16 h 05 ». ¿Cuántos minutos dura?|45|||Desde las 15:20 hasta las 16:00 pasan cuarenta minutos y se añaden cinco.
b11|2|« Nous n’irons pas à la plage : il va pleuvoir. » ¿Por qué no irán?|Porque va a llover.|Porque ya han vuelto de la playa.|Porque se acerca el anochecer.|Il va pleuvoir anuncia lluvia.
b12|2|Quieres decir que estás disponible toda la tarde. ¿Qué frase sirve?|Je suis libre tout l’après-midi.|Je suis libre à midi seulement.|Je suis occupé toute la journée.|Tout l’après-midi incluye toda la tarde.
b13|2|« Le rendez-vous est maintenu malgré la grève. » ¿Qué ocurre con la cita?|Se mantiene aunque haya huelga.|Se cancela debido a la huelga.|Se traslada antes de la huelga.|Maintenu se refiere a algo que sigue previsto; malgré introduce la dificultad.
b14|2|« Tu préfères mercredi plutôt que jeudi ? » ¿Qué contrasta la pregunta?|El miércoles frente al jueves.|El jueves frente al viernes.|La tarde frente a la noche.|Plutôt que expresa aquí preferencia por una opción frente a otra.
b15|2|¿Qué pregunta sirve para confirmar cuántas personas vendrán?|Combien de personnes vont venir ?|Où les personnes se retrouvent-elles ?|Pourquoi les personnes attendent-elles ?|Combien de pide una cantidad.
b16|3|Un partido estaba previsto para las 18 h. « Il commencera avec vingt minutes de retard. » ¿Cuántos minutos pasarán desde las 18 h hasta el comienzo?|20|||Avec vingt minutes de retard añade veinte minutos al horario inicial.
b17|2|« Pense à apporter ton autorisation signée. » ¿Qué necesitas llevar?|La autorización firmada.|La autorización sin rellenar.|El horario fotocopiado.|Signée significa firmada y pense à pide acordarse de llevarla.
b18|2|¿Qué frase pregunta si es posible reservar por Internet?|Est-ce qu’on peut réserver en ligne ?|Est-ce qu’on doit payer sur place ?|Est-ce qu’on peut entrer gratuitement ?|En ligne significa por Internet.
b19|3|« Nous pouvons jouer dehors à condition de ranger le matériel après. » ¿Qué requisito hay?|Recoger el material después.|Comprar material antes.|Jugar únicamente con material propio.|À condition de introduce un requisito para realizar la actividad.
`),
  ...topic('Conversación y gestiones prácticas', `
c01|2|No has entendido los dos últimos dígitos en una llamada. ¿Qué dices?|Pouvez-vous répéter les deux derniers chiffres ?|Pouvez-vous épeler le premier prénom ?|Pouvez-vous changer le numéro ?|Derniers chiffres significa últimos dígitos.
c02|2|En un comercio preguntas « Vous échangez les articles avec le ticket ? ». ¿Qué deseas saber?|Si aceptan cambios con el recibo.|Si entregan bolsas con la compra.|Si se puede pagar con tarjeta.|Échanger les articles significa cambiar los productos.
c03|2|« Je vous laisse un message après le bip. » ¿Dónde se grabará?|En el buzón de voz.|En un papel sobre la mesa.|En un formulario electrónico.|Après le bip alude a la señal del contestador.
c04|2|Una persona te pregunta « Je peux prendre votre commande ? ». ¿Qué está ofreciendo?|Tomarte nota del pedido.|Cambiarte de asiento.|Enseñarte cómo cocinar.|Prendre une commande significa tomar un pedido.
c05|2|« L’envoi est compris dans le prix. » ¿Qué incluye el importe?|El envío.|El seguro adicional.|El siguiente producto.|Compris dans le prix significa incluido en el precio.
c06|3|¿Cómo dices que el precio supera tu presupuesto?|C’est au-dessus de mon budget.|C’est en dessous de mon budget.|C’est exactement mon budget.|Au-dessus de indica que se supera una cantidad.
c07|2|« Je voudrais retirer mon colis. » ¿Para qué vas a la oficina?|Para recoger el paquete.|Para devolver la caja vacía.|Para escribir una postal.|Retirer un colis significa recoger un envío.
c08|2|« Gardez le reçu pour la garantie. » ¿Qué debes conservar?|El comprobante.|La bolsa.|La etiqueta del escaparate.|Reçu es el recibo, útil para acreditar la compra.
c09|2|Quieres explicar que has recibido el artículo equivocado. ¿Qué dices?|J’ai reçu le mauvais article.|J’ai bien reçu tous les articles.|Je voudrais commander un autre article.|Mauvais indica que el artículo recibido no corresponde.
c10|2|« Il me faut une pièce d’identité. » ¿Qué documento solicita la persona?|Un documento de identidad.|Una entrada para un espectáculo.|Un plano del establecimiento.|Pièce d’identité es el documento que identifica a una persona.
c11|3|El sobre pesa 90 g y el límite dice « jusqu’à 100 g inclus ». ¿Cuántos gramos adicionales admite?|10|||El máximo incluido son 100 g; faltan diez para alcanzarlo.
c12|2|« La pointure 38 n’est plus disponible. » ¿De qué producto hablan probablemente?|De calzado.|De una bebida.|De un billete de tren.|Pointure es el número del calzado.
c13|2|¿Cómo pides la misma prenda en una talla más pequeña?|Vous avez le même modèle en plus petit ?|Vous avez le même modèle en plus cher ?|Vous avez un autre modèle à la même taille ?|En plus petit expresa un tamaño inferior sin cambiar de modelo.
c14|3|« Vous recevrez un remboursement sous huit jours. » ¿Qué promete la tienda?|Una devolución del importe en un máximo de ocho días.|Un envío nuevo dentro de ocho semanas.|Un descuento que empieza al día siguiente.|Remboursement es devolución del dinero; sous ocho días marca un plazo máximo.
c15|2|« Le magasin est fermé pour inventaire. » ¿Por qué no abre?|Porque está revisando sus existencias.|Porque ofrece un descuento especial.|Porque un cliente olvidó su paquete.|Inventaire es el recuento de productos o existencias.
c16|2|Un formulario pide « Indiquez une adresse où vous joindre. » ¿Qué tipo de dato solicita?|Una dirección de contacto.|La dirección del comercio.|La ubicación del producto perdido.|Joindre une personne significa contactar con ella.
c17|2|Quieres averiguar si admiten una devolución sin abrir la caja. ¿Qué pregunta haces?|Puis-je rendre l’article si la boîte n’a pas été ouverte ?|Puis-je essayer l’article avant de fermer la boîte ?|Puis-je payer la boîte plus tard ?|Rendre l’article es devolver el producto, y si fija la condición.
c18|3|« Les billets sont nominatifs et non transférables. » ¿Puedes regalar el billete a otra persona para que lo use?|No, está a tu nombre y no se puede ceder.|Sí, puede cederse sin modificar el nombre.|Sí, si otra persona lo imprime.|Nominatif significa que lleva un nombre y non transférable impide cederlo.
c19|2|« La file d’attente commence à l’extérieur. » ¿Dónde hay que ponerse en cola?|Fuera.|Junto a la caja dentro.|Al fondo del establecimiento.|À l’extérieur significa en el exterior.
`),
  ...topic('Movilidad, alojamiento y orientación', `
d01|2|« La correspondance pour Tours est assurée. » ¿Qué comunica el aviso ferroviario?|La conexión para Tours se mantiene.|La tarifa a Tours ha subido.|El trayecto a Tours se ha cancelado.|Correspondance es el enlace entre servicios.
d02|2|« Prenez la rue parallèle à l’avenue. » ¿Qué calle debes tomar?|La que discurre en paralelo a la avenida.|La que termina en la avenida.|La que cruza la avenida perpendicularmente.|Parallèle à describe la orientación de la calle.
d03|3|« Au lieu de prendre l’escalier, suivez la rampe près de la sortie. » ¿Por dónde debes ir?|Por la rampa cerca de la salida.|Por la escalera.|Por el pasillo hasta el ascensor.|Au lieu de introduce el camino que se evita.
d04|2|El billete dice « valable jusqu’à 18 h ». ¿Qué indica?|Se puede usar hasta las 18 h.|Empieza a ser válido a las 18 h.|Permite un trayecto de 18 horas.|Valable significa válido y jusqu’à marca su límite.
d05|2|« Le train dessert toutes les gares sauf Mantes. » ¿Qué ocurre en Mantes?|El tren no para.|El tren hace una parada más larga.|El tren termina su trayecto allí.|Sauf separa la única estación que el servicio no cubre.
d06|2|En recepción preguntas « La chambre donne sur la cour ? ». ¿Qué quieres saber?|Si la habitación tiene vistas al patio.|Si la habitación tiene entrada desde la calle.|Si hay una habitación libre en otra planta.|Donner sur significa dar a un espacio o tener vistas a él.
d07|2|« Vous devez libérer la chambre avant dix heures. » ¿Qué te piden?|Dejar libre la habitación antes de las diez.|Reservar una habitación después de las diez.|No molestar hasta las diez.|Libérer la chambre es dejar la habitación disponible.
d08|2|« Le petit déjeuner est servi au rez-de-chaussée. » ¿En qué planta lo sirven?|En la planta baja.|En la primera planta.|En el sótano.|Rez-de-chaussée identifica el nivel de entrada del edificio.
d09|3|Si el tren sale a las 9:40 y « l’embarquement ferme cinq minutes avant le départ », ¿cuántos minutos después de las 9:30 cierra el embarque?|5|||Cierra a las 9:35, cinco minutos después de las 9:30.
d10|2|Un itinerario recomienda « contournez la place par la droite ». ¿Qué haces?|Rodeas la plaza por la derecha.|Cruzas la plaza por el centro.|Giras a la izquierda sin pasar por la plaza.|Contourner significa rodear.
d11|2|« Restez sur le trottoir jusqu’au passage piéton. » ¿Dónde debes permanecer de momento?|En la acera.|En la carretera.|En el aparcamiento.|Trottoir significa acera.
d12|2|Una estación anuncia « Le guichet est fermé, utilisez la borne automatique ». ¿Dónde puedes comprar el billete?|En la máquina automática.|En la taquilla cerrada.|A bordo sin más indicaciones.|Borne automatique identifica el terminal de autoservicio.
d13|2|¿Cómo preguntas si incluye una noche adicional?|Le prix comprend une nuit supplémentaire ?|Le prix change selon le trajet ?|Le prix est affiché sur la porte ?|Nuit supplémentaire significa noche adicional.
d14|2|« Suivez les panneaux jaunes vers le centre-ville. » ¿En qué referencia visual te fijas?|En las señales amarillas.|En las señales azules.|En las puertas amarillas.|Panneaux jaunes identifica los carteles de color amarillo.
d15|3|« Le dernier départ est à vingt-trois heures moins le quart. » ¿A qué hora sale?|A las 22:45.|A las 23:15.|A las 23:45.|Moins le quart resta quince minutos a las 23:00.
d16|2|« Il vaut mieux réserver à l’avance. » ¿Qué aconsejan?|Reservar con antelación.|Reservar después de llegar.|Evitar cualquier reserva.|À l’avance significa antes del momento previsto.
d17|2|En un plano de albergue se indica « douches communes ». ¿Qué característica tienen?|Son compartidas.|Están dentro de cada habitación.|Están cerradas.|Communes señala que son de uso común.
d18|3|« L’arrêt est déplacé temporairement rue des Fleurs. » ¿Dónde debes esperar durante el cambio?|En la calle des Fleurs.|En la parada antigua.|En la parada final sin más datos.|Déplacé temporairement indica que se cambia de sitio por un periodo limitado.
d19|2|« Prenez le bus dans le sens opposé. » ¿Qué cambio debes hacer?|Tomarlo en dirección contraria.|Tomarlo a la misma hora otro día.|Bajarte una parada antes.|Sens opposé indica el sentido de circulación contrario.
`),
  ...topic('Salud, bienestar y hábitos', `
e01|2|« J’ai mal à la gorge quand j’avale. » ¿Dónde nota dolor?|En la garganta.|En la muñeca.|En el pie.|Gorge significa garganta; avaler es tragar.
e02|2|¿Cómo le dices a una persona que te duele la cabeza?|J’ai mal à la tête.|J’ai froid aux pieds.|J’ai soif.|Avoir mal à expresa dolor, y tête es cabeza.
e03|2|« Repose-toi avant de reprendre l’entraînement. » ¿Qué recomienda primero?|Descansar.|Volver a entrenar.|Aumentar el ritmo.|Repose-toi es una forma de pedir que la persona descanse.
e04|2|« Elle se sent mieux depuis ce matin. » ¿Qué comunica?|Se encuentra mejor desde esta mañana.|Se encontraba bien y ha empeorado esta mañana.|Dormirá mejor mañana.|Se sentir mieux significa encontrarse mejor.
e05|2|« Pense à boire de l’eau pendant la pause. » ¿Cuándo sugiere beber?|Durante la pausa.|Antes de llegar al lugar.|Al marcharse sin descanso.|Pendant significa durante.
e06|2|Si una persona dice « J’ai besoin d’un peu de calme », ¿qué pide?|Un poco de tranquilidad.|Una bebida con hielo.|Un cambio de zapatillas.|Avoir besoin de significa necesitar; calme es tranquilidad.
e07|3|« Elle a quitté la salle parce qu’elle ne se sentait pas bien. » ¿Por qué salió?|Porque no se encontraba bien.|Porque terminó un ejercicio.|Porque alguien cerró la sala.|Parce que introduce la causa.
e08|2|El centro dice « L’infirmerie est au bout du couloir ». ¿Dónde está la enfermería?|Al final del pasillo.|En el primer tramo del pasillo.|En el patio.|Au bout de señala el extremo de un recorrido.
e09|2|« Ce fruit est mûr et celui-là ne l’est pas encore. » ¿Cuál está maduro?|El primero que se señala.|El segundo.|Los dos.|Celui-là se refiere al segundo y pas encore expresa que todavía no está maduro.
e10|2|« Je me brosse les dents après le repas. » ¿Qué parte del cuerpo se lava?|Los dientes.|Las manos.|La cara.|Dents significa dientes.
e11|2|¿Qué palabra completa « Il faut se laver les ___ avant de cuisiner »?|mains|cheveux|yeux|Se laver les mains es lavarse las manos.
e12|2|« Ce produit contient des noix. » ¿Qué información ofrece?|Contiene frutos de nogal.|No contiene ingredientes de origen vegetal.|Contiene semillas de girasol.|Noix se refiere aquí a las nueces propiamente dichas.
e13|3|« J’ai bu moins d’eau aujourd’hui qu’hier. » ¿Cuándo bebió más?|Ayer.|Hoy.|Bebió lo mismo ambos días.|Moins… que marca una cantidad menor hoy que ayer.
e14|2|« Je me suis foulé la cheville en tombant. » ¿Qué parte del cuerpo se menciona?|El tobillo.|El codo.|La rodilla.|Cheville significa tobillo.
e15|2|¿Qué frase comunica que alguien está cansado porque durmió poco?|Je suis fatigué parce que j’ai peu dormi.|Je suis fatigué parce que j’ai trop mangé.|Je suis en forme parce que j’ai bien dormi.|Peu dormi significa que durmió poco.
e16|3|« Manger avant le départ lui a évité d’avoir faim en route. » ¿Qué hizo para evitar el hambre durante el trayecto?|Comió antes de salir.|Bebió después de llegar.|Se detuvo a mitad del trayecto.|Avant le départ sitúa la comida antes de salir.
e17|2|« Prenez une pause toutes les deux heures. » ¿Cada cuántas horas se pide hacer una pausa?|2|||Toutes les deux heures indica un intervalo de dos horas.
e18|2|Si escuchas « Ça va mieux ou pareil ? », ¿qué comparación te piden?|Si estás mejor o igual.|Si estás peor o igual.|Si tienes frío o calor.|Mieux significa mejor y pareil equivale a igual.
e19|2|« Le bruit m’empêche de dormir. » ¿Qué efecto tiene el ruido?|Le impide dormir.|Le ayuda a concentrarse.|Le permite levantarse más tarde.|Empêcher de significa impedir una acción.
`),
  ...topic('Comparación, preferencias y opiniones', `
f01|2|« Ce roman est moins long que l’autre. » ¿Qué se afirma?|Esta novela es más corta.|Esta novela es más difícil.|Esta novela es igual de larga.|Moins long que indica menor longitud.
f02|2|« À mon avis, la fin est réussie. » ¿Cómo presenta la valoración?|Como su opinión.|Como una pregunta.|Como una cita de otra persona.|À mon avis equivale a en mi opinión.
f03|2|« Je suis d’accord avec ton idée, mais le délai est court. » ¿Qué objeción pone?|El plazo es corto.|La idea le parece mala.|No conoce la propuesta.|Mais introduce una objeción tras el acuerdo inicial.
f04|3|« Ce trajet est plus rapide mais aussi plus cher. » ¿Qué equilibrio plantea?|Se tarda menos, pero cuesta más.|Se tarda más y cuesta menos.|Se tarda menos y cuesta menos.|Plus rapide indica mayor rapidez y plus cher, mayor precio.
f05|2|El anuncio vende una tableta « aussi légère que l’ancien modèle ». ¿Qué compara?|Que pesa igual que el modelo anterior.|Que pesa menos que el modelo anterior.|Que tiene la misma pantalla.|Aussi… que expresa igualdad en la característica mencionada.
f06|2|¿Cómo expresas que te parece útil practicar con otra persona?|Je trouve utile de pratiquer avec quelqu’un.|Je trouve dommage de pratiquer seul.|Je déteste pratiquer après le cours.|Je trouve utile de introduce una valoración de utilidad.
f07|2|« Parmi les trois affiches, celle-ci est la plus claire. » ¿Cuál considera más clara?|Esta de aquí.|La más antigua.|La que está al fondo, necesariamente.|Celle-ci señala una opción cercana, y la plus claire indica el máximo del grupo.
f08|3|« Je préfère en parler demain plutôt que de répondre sans réfléchir. » ¿Por qué pospone la conversación?|Para evitar responder sin reflexionar.|Porque prefiere enviar un correo hoy.|Porque no comprende quién debe contestar.|Plutôt que introduce la opción que quiere evitar.
f09|2|« L’idée me plaît, pourtant je ne peux pas participer. » ¿Qué introduce pourtant?|Un contraste.|Una causa.|Una lista cronológica.|Pourtant equivale a sin embargo.
f10|2|« Ce dessin ressemble à une carte. » ¿Qué relación se plantea?|Se parece a un mapa.|Forma parte de un mapa vendido.|Sirve de marco para el mapa.|Ressembler à significa parecerse a.
f11|2|« Les deux sacs sont solides, mais celui de gauche a plus de poches. » ¿Qué diferencia señala?|El de la izquierda tiene más bolsillos.|El de la derecha es más resistente.|El de la izquierda pesa menos.|Plus de poches significa más bolsillos.
f12|2|¿Qué frase expresa desacuerdo de manera respetuosa?|Je ne suis pas tout à fait d’accord.|Je ne veux plus te parler.|Je décide seul.|Pas tout à fait suaviza el desacuerdo.
f13|2|« Ce n’est ni trop long ni trop compliqué. » ¿Cómo valora el ejercicio?|No lo considera demasiado largo ni complicado.|Lo considera largo y complicado.|Solo le preocupa que sea complicado.|Ni… ni niega ambas características.
f14|3|« Plus on s’entraîne, plus on se sent à l’aise. » ¿Qué relación describe?|La comodidad aumenta con la práctica.|La práctica reduce siempre la comodidad.|Las personas cómodas practican menos.|Plus… plus asocia dos incrementos.
f15|2|« La seconde version est meilleure que la première. » ¿Qué versión considera mejor?|La segunda.|La primera.|Las dos por igual.|Meilleure es el comparativo femenino de bon.
f16|2|« Ce casque est assez confortable pour une courte sortie. » ¿Qué grado expresa assez?|Suficientemente cómodo.|Demasiado cómodo.|Nada cómodo.|Assez expresa suficiencia o un grado moderado.
f17|3|« Une place coûte 8 €, une autre 11 €. » ¿Cuántos euros de diferencia hay?|3|||La diferencia se obtiene restando 8 a 11.
f18|2|¿Qué puedes contestar para pedir que expliquen el motivo de una opinión?|Pourquoi penses-tu cela ?|Quand vas-tu rentrer ?|Combien en veux-tu ?|Pourquoi pregunta por el motivo.
f19|2|« J’aime surtout les films qui font rire. » ¿Qué rasgo destaca?|Que hagan reír.|Que tengan una segunda parte.|Que duren poco.|Surtout destaca una preferencia y faire rire es hacer reír.
`),
  ...topic('Entorno, lectura de carteles y medioambiente', `
g01|2|« Ne jetez rien dans la rivière. » ¿Qué se pide?|No arrojar nada al río.|Sacar todos los peces del agua.|Dejar los residuos junto al río.|Jeter significa tirar y ne… rien expresa prohibición de tirar cosa alguna.
g02|2|« Les emballages vont dans le bac jaune. » En este cartel, ¿qué contenedor se indica?|El amarillo.|El verde.|El azul.|Jaune significa amarillo.
g03|2|« Cette gourde est réutilisable. » ¿Qué quiere decir?|Puede usarse varias veces.|Debe desecharse después de un uso.|Debe llenarse una sola vez.|Réutilisable se refiere a algo que puede reutilizarse.
g04|2|« Éteignez la lumière en quittant la salle. » ¿En qué momento se apaga?|Al salir de la sala.|Al entrar en la sala.|Mientras se prepara el material.|En quittant significa al abandonar el lugar.
g05|2|Un sendero lleva « accès fermé en période de crue ». ¿Cuándo está cerrado?|Durante las crecidas.|Cuando baja el nivel del agua.|Todos los veranos.|Crue es una subida importante del nivel de un río.
g06|3|« L’école a réduit sa consommation de papier de 120 à 90 feuilles par jour. » ¿Cuántas hojas ahorra cada día?|30|||De 120 a 90 hay una reducción de treinta hojas.
g07|2|« Laissez cet endroit propre. » ¿Qué acción corresponde al mensaje?|Dejar el lugar limpio después de usarlo.|Cerrar siempre todas las puertas.|Dejar los envoltorios en el suelo.|Propre significa limpio.
g08|2|« Les bénévoles ramassent les déchets sur la plage. » ¿Qué hacen?|Recogen los residuos.|Venden bebidas.|Distribuyen billetes.|Ramasser significa recoger y déchets indica residuos.
g09|2|« Le niveau du lac a baissé après plusieurs semaines sans pluie. » ¿Qué cambio se describe?|Bajó el nivel del lago.|Subió el nivel del lago.|No cambió el nivel del lago.|Baisser significa bajar.
g10|2|« Utilisez le chemin balisé. » ¿Qué camino se debe seguir?|El que está señalizado.|Cualquiera que parezca más corto.|El que atraviesa una zona cerrada.|Balisé indica que hay señales o marcas.
g11|2|« Le vélo est une solution pour de courts déplacements. » ¿En qué tipo de trayecto la proponen?|En desplazamientos cortos.|En cualquier travesía de alta montaña.|En recorridos de varios días exclusivamente.|Courts déplacements significa desplazamientos cortos.
g12|3|« Bien qu’il fasse froid, la neige ne tient pas au sol. » ¿Qué ocurre con la nieve?|No se queda en el suelo pese al frío.|Cubre el suelo porque la temperatura sube.|Todavía no ha empezado a nevar.|Bien que expresa concesión; ne tient pas excluye que permanezca en el suelo.
g13|2|« Le jardin partagé est ouvert aux habitants du quartier. » ¿A quién se dirige el proyecto?|A los vecinos del barrio.|Solo a visitantes de otra ciudad.|Solo a los vendedores del mercado.|Habitants du quartier significa habitantes del barrio.
g14|2|« Évitez les trajets en voiture si vous pouvez venir à pied. » ¿Qué opción favorece el aviso?|Ir andando cuando sea posible.|Ir siempre en coche.|Esperar el coche aunque el destino esté cerca.|À pied indica a pie.
g15|3|« Le refuge sera alimenté par l’énergie solaire. » ¿Qué fuente de energía menciona?|La solar.|La del viento.|La de una corriente de agua.|Énergie solaire corresponde a la energía procedente del sol.
g16|2|« Ce terrain est réservé aux plantes locales. » ¿Qué tipo de plantas se quiere cultivar?|Las propias de la zona.|Las más exóticas.|Cualesquiera sin restricción.|Locales se refiere a plantas del entorno del lugar.
g17|2|« L’orage arrive, le parc ferme plus tôt que prévu. » ¿Qué produce la tormenta?|Un cierre anticipado.|Una ampliación del horario.|Un cambio de entrada al parque.|Plus tôt que prévu indica que cierra antes de lo planeado.
g18|2|« Recouvrez la terre de feuilles mortes pour la protéger. » ¿Con qué se cubre el suelo?|Con hojas secas o caídas.|Con botellas de plástico.|Con fruta fresca.|Feuilles mortes son hojas caídas que ya no están vivas.
g19|3|« Ce produit a été fabriqué près d’ici, ce qui limite le transport. » ¿Qué ventaja menciona?|Necesita menos transporte hasta ese lugar.|Dura menos tiempo.|Solo se vende en Internet.|Près d’ici indica cercanía y limite le transport explica la consecuencia.
`),
  ...topic('Proyectos, mensajes y trabajo en grupo', `
h01|2|« Peux-tu mettre la photo en pièce jointe ? » ¿Qué acción te piden?|Adjuntar la fotografía al mensaje.|Imprimirla en una hoja separada.|Usarla como fondo de pantalla.|Pièce jointe es un archivo adjunto.
h02|2|« Le document doit être rendu avant midi. » ¿Cuál es el límite que indican?|Antes de mediodía.|A partir de mediodía.|Antes de medianoche.|Midi es mediodía y avant marca un momento previo.
h03|2|¿Cómo preguntas quién se encarga de anotar las decisiones?|Qui prend des notes ?|Où se trouve la salle ?|Quelle couleur choisissez-vous ?|Prendre des notes significa tomar notas.
h04|2|« Je relis ton texte pour corriger les fautes. » ¿Por qué vuelve a leer?|Para corregir errores.|Para empezar a escribir otro texto.|Para cambiar el tema del trabajo.|Relire es volver a leer y fautes son faltas o errores.
h05|3|« Partage seulement le lien, pas le fichier. » ¿Qué se comparte?|Solo el enlace.|Solo el archivo.|El enlace y el archivo.|Seulement restringe al enlace y pas le fichier excluye el archivo.
h06|2|« Nous allons répartir les tâches entre quatre groupes. » ¿Qué se hará?|Repartir las tareas entre cuatro grupos.|Reunir cuatro tareas en un grupo.|Cambiar de sitio a cuatro grupos.|Répartir significa distribuir o repartir.
h07|2|¿Qué pregunta ayuda a confirmar la fecha de entrega?|Pour quelle date faut-il rendre ce projet ?|Quel est le titre du projet ?|Qui va corriger ce projet ?|Pour quelle date pide el momento límite previsto.
h08|2|« Lisez la consigne à voix basse. » ¿Cómo se debe leer?|En voz baja.|En voz muy alta.|Sin mirar el texto.|À voix basse indica volumen de voz bajo.
h09|3|Un compañero escribe « Je m’occupe du titre, à toi de choisir les images ». ¿Qué tarea te asigna?|Elegir las imágenes.|Preparar el título.|Redactar el pie de página.|À toi de introduce la tarea que corresponde a la otra persona.
h10|2|« Il faut citer la source des images. » ¿Qué dato debe acompañar las imágenes?|La fuente de procedencia.|El tamaño de la pantalla.|El número del pupitre.|Citer la source significa indicar de dónde se obtuvieron.
h11|2|« Cet article n’est pas à jour. » ¿Qué observación hace?|Está desactualizado.|No se puede leer de día.|Está protegido por contraseña.|Être à jour significa estar actualizado.
h12|2|La plataforma marca « Enregistrer les modifications ». ¿Qué hace ese botón?|Guardar los cambios.|Eliminar todos los archivos.|Cerrar sin guardar.|Enregistrer significa guardar o registrar.
h13|2|« Le message a été envoyé par erreur. » ¿Qué pasó?|Lo enviaron por equivocación.|Lo guardaron como borrador.|Lo escribieron sin faltas.|Par erreur significa por error.
h14|3|Hay cinco equipos y cada uno prepara tres diapositivas. « Trois diapositives par équipe. » ¿Cuántas diapositivas preparan en total?|15|||Par équipe indica la cantidad de cada grupo: 5 × 3.
h15|2|« Le fichier est trop lourd pour être envoyé. » En un correo, ¿qué problema hay?|Su tamaño es demasiado grande.|La ortografía impide leerlo.|El teclado está desconectado.|Para un archivo, lourd se refiere al gran tamaño en memoria.
h16|2|« Merci de ne pas diffuser ce brouillon. » ¿Qué no debes compartir?|El borrador.|El título definitivo.|La hora de clase.|Brouillon significa borrador.
h17|2|« Nous avons ajouté une légende sous chaque image. » ¿Qué se añadió?|Un texto explicativo bajo cada imagen.|Una imagen adicional al final.|Un enlace sobre cada fotografía.|Légende designa el pie que acompaña una imagen.
h18|3|« S’il te manque un document, demande-le à Ana. » ¿Qué debes hacer si te falta un documento?|Pedírselo a Ana.|Pedir a Ana que borre sus archivos.|Enviárselo primero a Ana.|Demande-le à Ana quiere decir pídeselo a Ana.
h19|2|¿Qué frase ofrece ayuda para comprobar un trabajo antes de entregarlo?|Je peux t’aider à vérifier le travail avant de le rendre.|Tu dois le rendre avant de le vérifier.|J’ai déjà rendu ton travail sans le lire.|Aider à vérifier significa ayudar a comprobar.
`),
  ...topic('Pronombres, conectores y estructuras', `
i01|2|« Je vois tes parents au marché. » ¿Cómo sustituyes tes parents por un pronombre directo?|Je les vois au marché.|Je leur vois au marché.|Je vois ils au marché.|Les sustituye a un complemento directo plural delante del verbo.
i02|2|« Je parle à Nina. » ¿Cómo sustituyes à Nina por un pronombre indirecto?|Je lui parle.|Je la parle.|Je leur parle.|Parler à quelqu’un usa lui para una sola persona.
i03|3|¿Cómo contestas afirmativamente a « Tu vas à la patinoire ? » sin repetir el lugar?|Oui, j’y vais.|Oui, je le vais.|Oui, j’en vais.|Y sustituye al complemento de lugar à la patinoire.
i04|3|« Tu veux du pain ? » ¿Qué respuesta evita repetir du pain?|Oui, j’en veux.|Oui, je lui veux.|Oui, j’y veux.|En sustituye al grupo partitivo du pain.
i05|2|Completa « Elle a acheté ___ carnet hier » hablando de este cuaderno en particular.|ce|cet|cette|Carnet es masculino y empieza por consonante, por lo que corresponde ce.
i06|2|¿Qué une bien estas ideas: « Je prends mon parapluie. Il pleut. »?|Je prends mon parapluie parce qu’il pleut.|Je prends mon parapluie donc il pleut.|Je prends mon parapluie même s’il fait sec.|Parce que introduce la causa de coger el paraguas.
i07|3|« Je prends cet escalier ___ monte à la terrasse. » ¿Qué relativo funciona como sujeto de monte?|qui|que|où|Qui sustituye al sujeto del verbo en la relativa.
i08|3|« Voici la BD ___ je cherche depuis lundi. » ¿Qué relativo funciona como complemento directo?|que|qui|dont|El sujeto de cherche es je y que sustituye al complemento buscado.
i09|3|Completa « C’est le quartier ___ j’ai grandi ».|où|que|qui|Où introduce un lugar en el que ocurre algo.
i10|2|¿Qué opción completa « Elle ne regarde ___ la télévision le matin » para indicar frecuencia nula?|jamais|toujours|souvent|Ne… jamais significa nunca.
i11|2|Completa « Nous mangeons peu ___ chocolat en semaine ».|de|du|des|Después de peu, se emplea de para introducir el sustantivo.
i12|3|¿Cuál corresponde a una instrucción dirigida a varias personas?|Fermez vos cahiers.|Fermer ton cahier.|Tu fermes son cahier.|Fermez es el imperativo de vous y vos concuerda con la persona destinataria.
i13|2|« Je rentre tôt pour finir mon travail. » ¿Qué introduce pour finir?|La finalidad de volver temprano.|El lugar al que regresa.|Una fecha de entrega.|Pour más infinitivo expresa finalidad.
i14|3|Completa « Alex apprend le français ___ deux ans et continue cette année ».|depuis|dans|avant|Depuis expresa el inicio o la duración transcurrida de una situación que continúa.
i15|2|Si una persona dice « Paul est chez moi », ¿dónde está Paul?|En casa de quien habla.|En su propia casa necesariamente.|En casa de quien escucha.|Chez moi remite al lugar donde vive la persona que habla.
i16|2|Elige una frase que deje claro que varias compañeras compraron algo.|Mes camarades ont acheté des carnets.|Mes camarades a acheté des carnets.|Mes camarades achète des carnets hier.|Con un sujeto plural se utiliza ont como auxiliar de avoir.
i17|3|« Il y a trois mois » en « Nous avons déménagé il y a trois mois » sitúa la mudanza…|Hace tres meses.|Dentro de tres meses.|Durante tres meses.|Il y a más una duración sitúa un hecho pasado a esa distancia temporal.
i18|2|¿Qué oración utiliza un conector de consecuencia?|Il faisait chaud, donc on a ouvert la fenêtre.|On a ouvert la fenêtre parce qu’il faisait chaud.|On a ouvert la fenêtre avant le repas.|Donc introduce la consecuencia de que hiciera calor.
i19|3|« Je mange pendant que tu termines le dessin. » ¿Qué relación hay entre las acciones?|Ocurren a la vez.|La comida ocurre tras terminar el dibujo.|La comida impide terminar el dibujo.|Pendant que marca simultaneidad.
`),
  ...topic('Escenas y mediación intercultural', `
j01|2|Paisaje de una postal: « Des canaux traversent le centre-ville ». ¿Qué cruza el centro?|Canales de agua.|Túneles de ferrocarril.|Escaleras mecánicas.|Canaux es el plural de canal.
j02|2|En un acto cultural anuncian « Lecture de poèmes à voix haute ». ¿Qué actividad habrá?|Lectura en voz alta de poemas.|Exposición silenciosa de esculturas.|Concurso de dibujo.|À voix haute indica que se lee oralmente con voz audible.
j03|2|Un folleto de Suiza dice « Plusieurs langues sont parlées dans le pays ». ¿Qué comunica?|Se hablan varias lenguas en el país.|Solo se usa una lengua.|Hay una sola escuela que enseña lenguas.|Plusieurs significa varias.
j04|2|« Bruxelles est la capitale de la Belgique. » ¿Qué ciudad menciona como capital?|Bruselas.|Brujas.|Brest.|Bruxelles es el nombre en francés de Bruselas.
j05|2|Un club propone « Un échange avec une classe du Sénégal ». ¿Qué actividad anuncia?|Un intercambio con una clase senegalesa.|Un viaje de un día por Francia.|La sustitución de una asignatura.|Échange designa un intercambio.
j06|3|« Pour les moins de douze ans, l’entrée coûte 4 € au lieu de 7 €. » ¿Cuántos euros ahorra una persona de diez años?|3|||Au lieu de indica que se pagan cuatro euros en vez de siete.
j07|2|Un cartel dice « Entrée libre, dans la limite des places disponibles ». ¿Qué diferencia hay con una plaza garantizada?|Se puede acceder si quedan plazas.|Cada persona tiene un asiento asegurado.|Se entra siempre aunque se alcance el aforo.|Dans la limite marca el límite del aforo disponible.
j08|2|En una exposición proponen « Vous pouvez toucher les reproductions ». ¿Qué está permitido tocar?|Las reproducciones.|Todas las piezas originales.|Únicamente la puerta de entrada.|El permiso menciona reproductions, copias de las piezas.
j09|2|Un folleto anuncia « Visite guidée suivie d’un atelier ». ¿Qué ocurre después de la visita?|Un taller.|Una segunda visita idéntica.|La compra de entradas.|Suivie de indica lo que se celebra a continuación.
j10|3|« Le musée prête gratuitement des audioguides, sur présentation d’une pièce d’identité. » ¿Qué condición acompaña al préstamo?|Mostrar un documento de identidad.|Pagar una entrada doble.|Entregar los auriculares propios.|Sur présentation indica un requisito de mostrar el documento.
j11|2|Un adolescente dice « Pendant les vacances, j’ai accueilli un correspondant ». ¿Qué hizo?|Acogió a un estudiante de intercambio.|Se apuntó a un deporte nuevo.|Envió paquetes a un amigo.|Accueillir significa recibir o acoger; correspondant puede ser el participante de un intercambio.
j12|2|« La collection permanente et l’exposition temporaire ouvrent à des heures différentes. » ¿Qué conviene comprobar antes de ir?|El horario de la muestra que quieres visitar.|La talla de la ropa que se vende allí.|La distancia entre dos ciudades.|À des heures différentes indica horarios distintos.
j13|2|Un instituto publica « Les travaux sont exposés jusqu’à la fin du mois ». Aquí, ¿a qué se refiere travaux?|A los trabajos exhibidos.|A obras de reparación de la calle.|A recibos de compra.|En exposer des travaux, travaux se refiere a las obras o tareas realizadas.
j14|3|Una actividad recibe grupos « à raison de huit personnes par groupe ». Con 24 participantes, ¿cuántos grupos completos se forman?|3|||Par groupe fija ocho personas por grupo; 24 dividido entre 8 es 3.
j15|2|« Un exemplaire par famille, merci. » ¿Cuál es la instrucción?|Coger un ejemplar por familia.|Coger un ejemplar por cada miembro.|Coger dos ejemplares por aula.|Par famille fija la unidad de reparto.
j16|2|El pie de foto dice « Participants venus de diverses régions ». ¿De dónde llegan?|De distintas regiones.|De un solo barrio.|Únicamente del país anfitrión.|Diverses régions significa varias regiones diferentes.
j17|2|« Les inscriptions se font sur place, dans le hall. » ¿Dónde se inscribe la gente?|Allí mismo, en el vestíbulo.|Por correo electrónico antes de llegar.|Solo en la sede central de otra ciudad.|Sur place significa en el propio lugar, y hall indica vestíbulo.
j18|3|En un menú lees « Le service est compris, mais le pourboire est facultatif ». ¿Qué puedes decidir?|Si dejas o no propina.|Si pagas el servicio por separado obligatoriamente.|Si pagas el precio indicado por la comida.|Pourboire es propina y facultatif indica que es voluntaria.
j19|2|« La visite est proposée en français ou en néerlandais. » ¿Qué opciones lingüísticas ofrece?|Francés o neerlandés.|Francés o alemán.|Neerlandés o inglés.|Néerlandais es neerlandés y ou introduce la alternativa.
`),
];
