const metadata = {
  course: '1.º ESO',
  stage: 'ESO',
  area: 'Segunda Lengua Extranjera',
  subject: 'Inglés',
  source: 'Decreto 110/2022 de Extremadura, modificado por Decreto 155/2026 · Segunda Lengua Extranjera',
  review: 'pending'
};

function topic(name, rows) {
  return rows.trim().split('\n').map((line, index) => {
    const [key, level, prompt, correct, other, alternative, explanation] = line.split('|');
    const options = [other, alternative];
    const answer = index % 3;
    options.splice(answer, 0, correct);
    return {...metadata, id: 'final-fr1-' + key, topic: name, difficulty: Number(level),
      prompt, type: 'choice', options, answer, explanation, fact: explanation};
  });
}

export const frances1 = [
  ...topic('Saludos y vida en el aula', `
a01|1|Entras en la biblioteca por la mañana. ¿Cómo saludas a la bibliotecaria?|Bonjour, madame.|Salut, toi !|Bonne nuit, madame.|Bonjour sirve para saludar educadamente durante el día.
a02|1|Un compañero te dice « À demain ! ». ¿Cuándo espera verte?|Mañana|Esta tarde|Dentro de una semana|Demain significa mañana y à demain es una despedida.
a03|1|Quieres llamar con cortesía la atención de una persona desconocida. ¿Qué dices antes de preguntar?|Excusez-moi.|Et toi ?|Bon appétit !|Excusez-moi permite iniciar una petición de forma cortés.
a04|2|La profesora dice « Soulignez le titre ». ¿Qué debes hacer?|Subrayar el título.|Rodear la fecha.|Copiar el párrafo entero.|Souligner significa subrayar.
a05|1|En la pizarra lees « Ouvrez vos cahiers ». ¿Qué objeto debes abrir?|El cuaderno.|El estuche.|La mochila.|Cahier significa cuaderno, mientras que trousse es estuche.
a06|2|¿Cómo pides al profesor que repita una instrucción?|Vous pouvez répéter, s’il vous plaît ?|Vous pouvez fermer la fenêtre ?|Je peux sortir ?|Répéter significa repetir. Vous y s’il vous plaît marcan cortesía.
a07|2|Un cartel dice « Travaillez par deux ». ¿Cómo se realiza la actividad?|Por parejas.|Individualmente.|En grupos de cuatro.|Par deux significa de dos en dos.
a08|1|« J’ai oublié ma gomme. » ¿Qué objeto ha olvidado la persona?|La goma de borrar.|El sacapuntas.|La regla.|Une gomme es una goma de borrar.
a09|2|No sabes cómo se dice « mochila » en francés. ¿Qué pregunta te permite averiguarlo?|Comment dit-on « mochila » en français ?|Comment tu rentres à la maison ?|Quel âge as-tu ?|Comment dit-on… ? pide el equivalente de una expresión.
a10|1|En clase te indican « Écris ton prénom ici ». ¿Qué va en ese espacio?|Tu nombre de pila.|Tu municipio.|Tu apellido.|Prénom significa nombre de pila y nom suele indicar el apellido en un formulario.
a11|1|¿En qué situación dices « Enchanté ! » o « Enchantée ! »?|Al conocer a alguien.|Al despedirte antes de dormir.|Al dejar el aula durante un examen.|Enchanté expresa gusto por conocer a una persona.
a12|2|Tu amiga se va y la vuelves a ver al instante. ¿Qué despedida transmite esa idea?|À tout de suite !|À la semaine prochaine !|À l’année prochaine !|À tout de suite se usa cuando se espera volver enseguida.
a13|1|« Effacez le tableau. » ¿Qué se debe hacer?|Borrar la pizarra.|Cerrar el libro.|Mover una mesa.|Effacer significa borrar y tableau se refiere aquí a la pizarra.
a14|2|En la tarea lees « Répondez à la dernière question ». ¿Cuál eliges?|La última.|La primera.|La más corta.|Dernière significa última.
a15|2|Después de una explicación dices « Je n’ai pas compris ». ¿Qué comunicas?|Que no has entendido.|Que te falta un lápiz.|Que ya has terminado.|Ne… pas niega la acción de comprendre, entender.
a16|1|Un compañero reclama « C’est mon stylo ». ¿Qué afirma?|Que el bolígrafo es suyo.|Que la regla es tuya.|Que el lápiz es de la profesora.|Mon indica posesión de quien habla; stylo es bolígrafo.
a17|2|« Écoutez d’abord, puis écrivez. » ¿Cuál es el orden?|Escuchar y después escribir.|Escribir y después escuchar.|Leer y después hablar.|D’abord indica el primer paso y puis introduce el siguiente.
a18|2|El profesor señala un ejercicio y tú quieres saber en qué página está. ¿Qué dices?|C’est à quelle page ?|C’est à quelle heure ?|C’est dans quelle ville ?|Quelle page pregunta por la página.
`),
  ...topic('Identidad, familia y relaciones', `
b01|1|« Je m’appelle Léa. » ¿Qué información ofrece Léa?|Su nombre.|Su edad.|Su ciudad de nacimiento.|Je m’appelle equivale a me llamo.
b02|2|« Son frère est plus jeune qu’elle. » ¿Qué relación de edad se describe?|Su hermano es menor que ella.|Su hermano es mayor que ella.|Son gemelos.|Plus jeune que significa más joven que.
b03|1|Quieres decir que tienes doce años. ¿Cómo se expresa?|J’ai douze ans.|Je suis douze ans.|Je fais douze ans.|Para la edad, el francés usa avoir, seguido del número y ans.
b04|2|« Ma cousine habite chez ses grands-parents. » ¿Con quién vive?|Con sus abuelos.|Con sus padres.|Con sus tíos.|Chez indica en casa de; grands-parents son los abuelos.
b05|1|« Le père de Lina a une sœur. » ¿Qué parentesco tiene esa mujer con Lina?|Es su tía.|Es su prima.|Es su abuela.|La hermana del padre es la tía, la tante.
b06|2|Escuchas « Hugo est mon voisin ». ¿Qué vínculo se indica?|Hugo es mi vecino.|Hugo es mi sobrino.|Hugo es mi abuelo.|Un voisin es una persona que vive cerca.
b07|1|Quieres preguntar de dónde viene una compañera. ¿Qué frase sirve?|D’où viens-tu ?|Où vas-tu ?|Que fais-tu ?|D’où pregunta por el origen o la procedencia.
b08|2|« Elle vient de Belgique et elle habite à Lyon. » ¿Dónde vive actualmente?|En Lyon.|En Bélgica.|En París.|Habiter à indica la residencia, mientras que venir de indica procedencia.
b09|2|« Nous sommes espagnols. » ¿Qué dato comunica el grupo?|Su nacionalidad.|Su edad.|Su lengua favorita.|Espagnols es el gentilicio masculino plural.
b10|2|« Elles sont toutes les deux nouvelles au collège. » ¿A cuántas alumnas se refiere?|Dos.|Tres.|Una.|Toutes les deux significa las dos.
b11|2|« Voici les parents de mon amie. » ¿A quién se presenta?|A los padres de mi amiga.|A los familiares de mi madre.|A unos amigos de mis padres.|Parents se usa aquí para el padre y la madre; voici presenta a alguien.
b12|2|Lara escribe « Je parle un peu français ». ¿Qué afirma?|Que habla un poco de francés.|Que habla francés con fluidez.|Que únicamente lee francés.|Un peu expresa una cantidad pequeña.
b13|2|Quieres saber si alguien tiene hermanos. ¿Cuál es la pregunta?|Tu as des frères ou des sœurs ?|Tu vois tes amis le samedi ?|Tu habites près du collège ?|Frères y sœurs preguntan por hermanos y hermanas.
b14|1|« Mon père s’appelle Paul et ma mère s’appelle Anne. » ¿Cómo se llama la madre?|Anne.|Paul.|Marie.|Ma mère significa mi madre.
b15|2|« Je suis enfant unique. » ¿Cómo lo entiendes?|No tengo hermanos.|Tengo un hermano gemelo.|Soy el mayor de mis hermanos.|Enfant unique significa hijo único.
b16|2|¿Qué pregunta permite confirmar el año de nacimiento?|En quelle année es-tu né ?|Quel jour sommes-nous ?|Quelle heure est-il ?|En quelle année pide el año, y né significa nacido.
b17|3|« Ce sont nos cousins. » ¿Quién habla sobre sus familiares?|Un grupo que dice nuestros primos.|Una persona que dice tus primos.|Un grupo que dice sus primos de ellos.|Nos es el posesivo plural de la primera persona plural.
b18|3|Ana habla de su amiga: « Sa mère travaille ici. » ¿De quién es madre esa mujer?|De la amiga.|De Ana.|De quien escucha.|Sa señala posesión de la persona de la que se habla en este contexto.
`),
  ...topic('Horarios, calendario y rutinas', `
c01|1|Un mensaje dice « Le cours commence à neuf heures ». ¿A qué hora empieza?|A las nueve.|A las diecinueve.|A las diez.|Neuf significa nueve.
c02|2|« À huit heures et quart » corresponde a…|8:15|8:45|8:30|Et quart añade quince minutos a la hora indicada.
c03|2|La cita es « à midi et demi ». ¿A qué hora vas?|12:30|0:30|12:15|Midi es mediodía y et demi añade media hora.
c04|2|¿Qué fecha se escribe « le premier mai »?|El 1 de mayo.|El 1 de marzo.|El 5 de abril.|Para el primer día del mes se emplea premier.
c05|1|Un club abre « du lundi au jeudi ». ¿Cuál es el último día de apertura de ese tramo?|Jueves.|Miércoles.|Viernes.|Jeudi significa jueves; au introduce el final del tramo.
c06|2|« Le bus passe tous les quarts d’heure. » ¿Cada cuánto pasa?|Cada quince minutos.|Cada treinta minutos.|Cada cuarenta minutos.|Un quart d’heure es la cuarta parte de una hora.
c07|2|« Je me lève à sept heures, sauf le dimanche. » ¿Qué día rompe la rutina?|Domingo.|Sábado.|Martes.|Sauf introduce una excepción y dimanche significa domingo.
c08|2|« Avant de dormir, je lis dix minutes. » ¿Cuándo lee?|Antes de dormir.|Justo después de despertar.|Durante la comida.|Avant de significa antes de.
c09|2|« Le magasin ferme à six heures moins dix. » ¿A qué hora cierra?|5:50|6:10|6:50|Moins dix resta diez minutos a las seis.
c10|1|¿En qué parte del día se sitúa « l’après-midi »?|La tarde.|La mañana.|La medianoche.|Après-midi designa el periodo posterior al mediodía.
c11|2|« Elsa prend son petit déjeuner à la maison. » ¿Qué hace en casa?|Desayuna.|Merienda.|Cena.|Petit déjeuner es el desayuno.
c12|2|« Paul se couche après son frère. » ¿Quién se acuesta primero?|Su hermano.|Paul.|Los dos se acuestan a la vez.|Après significa después, por lo que Paul va en segundo lugar.
c13|2|Hoy es « vendredi ». ¿A qué día se refiere « après-demain »?|Domingo.|Sábado.|Lunes.|Après-demain significa pasado mañana; dos días después del viernes es domingo.
c14|3|« Le rendez-vous est reporté de mardi à mercredi. » ¿Qué día es ahora la cita?|Miércoles.|Martes.|Jueves.|De mardi à mercredi expresa el cambio del martes al miércoles.
c15|1|¿Qué mes aparece en el cartel « Inscriptions en juillet »?|Julio.|Junio.|Septiembre.|Juillet significa julio; junio se dice juin.
c16|2|¿Qué adverbio completa « Je vais ___ au cinéma, environ une fois par mois »?|parfois|toujours|jamais|Parfois significa a veces y encaja con una frecuencia ocasional.
c17|2|« Je fais mes devoirs tous les soirs. » ¿Con qué frecuencia?|Cada noche.|Solo los viernes.|Cada mañana.|Tous les soirs significa todas las noches.
c18|3|Una actividad va « de quatorze heures à seize heures ». ¿Cuánto dura?|Dos horas.|Cuatro horas.|Una hora y media.|Quatorze es 14 y seize es 16; su diferencia es de dos horas.
`),
  ...topic('Comidas y compras', `
d01|1|En una carta lees « soupe de légumes ». ¿Qué plato es?|Sopa de verduras.|Sopa de pescado.|Ensalada de frutas.|Légumes significa verduras.
d02|1|¿Cómo pides agua de forma cortés?|Je voudrais de l’eau, s’il vous plaît.|Je cherche les toilettes.|Je prends le bus, merci.|Je voudrais permite pedir con cortesía y eau significa agua.
d03|2|« Sans sucre » aparece junto a una bebida. ¿Qué significa?|Sin azúcar.|Con azúcar extra.|Sin hielo.|Sans indica ausencia; sucre es azúcar.
d04|2|« Les fraises sont à quatre euros le kilo. » Si compras medio kilo, ¿cuánto pagas?|Dos euros.|Cuatro euros.|Ocho euros.|Le kilo es el precio por kilo; por medio kilo se paga la mitad.
d05|1|¿Qué pregunta haces para saber el precio de una camiseta?|Combien coûte ce tee-shirt ?|Quelle couleur préfères-tu ?|Où est le tee-shirt ?|Combien coûte… ? pide el precio.
d06|2|El vendedor dice « Vous payez en espèces ou par carte ? ». ¿Qué quiere saber?|Si pagas en efectivo o con tarjeta.|Si comes allí o te llevas la comida.|Si quieres el producto grande o pequeño.|En espèces significa en efectivo.
d07|1|« Je n’aime pas le fromage. » ¿Qué alimento evita esa persona por gusto?|Queso.|Jamón.|Arroz.|Fromage significa queso; n’aime pas expresa rechazo.
d08|2|La camarera te pregunta « Sur place ou à emporter ? ». ¿Qué respondes si vas a comer allí?|Sur place, merci.|À emporter, merci.|L’addition, s’il vous plaît.|Sur place significa en el local; à emporter significa para llevar.
d09|1|Quieres pedir la cuenta. ¿Qué dices al terminar?|L’addition, s’il vous plaît.|Le menu du jour, s’il vous plaît.|À votre santé !|L’addition es la cuenta en un restaurante.
d10|2|« Une tranche de pain » pide una cantidad. ¿Cuál?|Una rebanada de pan.|Una barra entera de pan.|Una bolsa de harina.|Tranche significa rebanada o loncha según el alimento.
d11|2|« Il reste trois pommes, mais plus de bananes. » ¿Qué queda?|Tres manzanas.|Tres plátanos.|Una manzana y dos plátanos.|Il reste equivale a queda; plus de bananes indica que ya no hay plátanos.
d12|1|En una tienda lees « essayage ». ¿Qué espacio buscas para probarte ropa?|El probador.|La caja.|El escaparate.|Essayer un vêtement significa probarse una prenda.
d13|2|« Un sandwich au jambon » contiene…|Jamón.|Atún.|Pollo.|Jambon significa jamón y au introduce aquí el ingrediente.
d14|2|« Nous n’avons que du thé froid. » ¿Qué pueden servirte?|Solo té frío.|Té frío o caliente.|Café, pero no té.|Ne… que equivale a solamente.
d15|1|En la receta aparece « ajoutez deux œufs ». ¿Qué añades?|Dos huevos.|Dos vasos de leche.|Dos cucharadas de sal.|Œufs es el plural de œuf, huevo.
d16|2|En la frutería pides « un kilo et demi de poires ». ¿Qué peso recibirás?|1,5 kg.|0,5 kg.|2,5 kg.|Un kilo et demi suma un kilo y medio kilo.
d17|2|El dependiente dice « Cette veste est trop grande pour vous ». ¿Cuál es el problema?|La chaqueta es demasiado grande.|La chaqueta tiene un precio alto.|La chaqueta está rota.|Trop significa demasiado y grande describe la talla.
d18|3|En la etiqueta lees « à conserver au frais ». ¿Qué haces?|Guardar el producto en un lugar fresco.|Calentarlo antes de guardarlo.|Congelarlo necesariamente.|Au frais indica que debe mantenerse fresco; la indicación no exige congelación.
`),
  ...topic('La ciudad, la orientación y el transporte', `
e01|1|¿Qué lugar indica « la gare » en un plano de transporte?|La estación de tren.|El ayuntamiento.|La oficina de turismo.|Gare se usa para la estación ferroviaria en este contexto.
e02|2|« Tournez à gauche au feu. » ¿Qué haces al llegar al semáforo?|Giras a la izquierda.|Giras a la derecha.|Sigues recto.|À gauche significa a la izquierda y feu se refiere al semáforo.
e03|2|« La piscine est en face du collège. » ¿Dónde está la piscina?|Enfrente del instituto.|Dentro del instituto.|Detrás del instituto.|En face de indica que dos lugares están uno frente a otro.
e04|1|¿Cómo preguntas dónde está el museo?|Où se trouve le musée ?|Quand ferme le musée ?|Combien coûte le musée ?|Où se trouve… ? pregunta por una ubicación.
e05|2|El letrero dice « Entrée interdite ». ¿Qué indica?|Está prohibido entrar.|La entrada es gratuita.|Hay que reservar antes de entrar.|Interdite significa prohibida.
e06|2|« Traversez le pont, puis continuez tout droit. » ¿Qué haces al cruzar el puente?|Sigues recto.|Vuelves sobre tus pasos.|Giras a la derecha.|Tout droit significa todo recto.
e07|1|Viajas en autobús y lees « prochain arrêt ». ¿Qué anuncia?|La próxima parada.|El precio del billete.|El inicio del trayecto a pie.|Prochain significa próximo y arrêt significa parada.
e08|2|« La poste est entre la mairie et la banque. » ¿Qué lugar está en medio?|Correos.|El ayuntamiento.|El banco.|Entre indica la posición de la oficina de correos respecto a los otros edificios.
e09|2|« Le train part du quai numéro quatre. » ¿Dónde esperas?|En el andén cuatro.|En el vagón cuatro.|En la taquilla cuatro.|Quai significa andén; vagón se dice wagon o voiture según el caso.
e10|1|Quieres un billete de ida y vuelta. ¿Qué pides?|Un aller-retour.|Un aller simple.|Un abonnement annuel.|Aller-retour incluye los trayectos de ida y de vuelta.
e11|2|¿Qué significa « descendre à la deuxième station » en el metro?|Bajarse en la segunda estación.|Cambiar de tren en la primera estación.|Subir en la tercera estación.|Descendre significa bajarse y deuxième indica el segundo lugar.
e12|2|Un mapa indica « à côté de la pharmacie ». ¿Dónde debes mirar?|Al lado de la farmacia.|Sobre el tejado de la farmacia.|En la parte opuesta del barrio.|À côté de significa junto a.
e13|2|Si lees « travaux, rue barrée », ¿qué debes prever?|La calle está cortada por obras.|La calle es una zona de tiendas abierta.|Hay un nuevo punto de alquiler de bicicletas.|Travaux son obras, y barrée indica que la calle está cortada.
e14|2|En el billete aparece « départ retardé ». ¿Qué ha ocurrido?|La salida se retrasa.|La llegada se adelanta.|El tren ya ha salido a tiempo.|Départ es salida y retardé significa retrasada.
e15|1|« Accès piétons » orienta a quienes van…|A pie.|En coche.|En patinete eléctrico obligatorio.|Piétons significa peatones.
e16|3|« Continuez jusqu’au rond-point. » ¿Hasta dónde sigues?|Hasta la rotonda.|Hasta el paso a nivel.|Hasta el primer aparcamiento.|Jusqu’à marca el punto final y rond-point es rotonda.
e17|2|Un museo pide « sortie par la cour ». ¿Por dónde sales?|Por el patio.|Por la taquilla.|Por el comedor.|Cour significa patio y par indica el recorrido.
e18|3|« Le bus ne s’arrête pas ici le soir. » ¿Qué ocurre por la noche?|El autobús no para aquí.|El autobús solo para aquí.|El autobús sale siempre de aquí.|Ne… pas niega s’arrêter; le soir sitúa la indicación por la tarde-noche.
`),
  ...topic('Ocio, invitaciones y planes', `
f01|1|« J’aime dessiner après les cours. » ¿Qué actividad le gusta?|Dibujar.|Bailar.|Nadar.|Dessiner significa dibujar.
f02|1|Quieres invitar a tu compañero al cine. ¿Qué pregunta sirve?|Tu veux aller au cinéma avec moi ?|Tu viens de quel pays ?|Tu peux ouvrir le cahier ?|Tu veux aller… avec moi ? propone un plan en compañía.
f03|2|¿Cómo aceptas una invitación con entusiasmo?|Oui, avec plaisir !|Non, je ne peux pas.|Je suis désolé, je ne viens pas.|Avec plaisir expresa aceptación entusiasta.
f04|2|No puedes ir a una fiesta y quieres rechazar la invitación con cortesía. ¿Qué respondes?|Désolé, je ne peux pas venir.|Oui, bien sûr, j’arrive.|Merci, j’invite tout le monde.|La fórmula combina una disculpa con la imposibilidad de asistir.
f05|2|« On se retrouve devant le stade ? » ¿Dónde propone quedar?|Delante del estadio.|En la grada del estadio.|Detrás del estadio.|Se retrouver es quedar; devant significa delante de.
f06|2|« Léon joue de la guitare et fait du vélo. » ¿Qué instrumento toca?|La guitarra.|El violín.|La batería.|Jouer de la guitare significa tocar la guitarra; faire du vélo es montar en bici.
f07|1|Un anuncio invita a « un tournoi de basket ». ¿Qué deporte se practica?|Baloncesto.|Balonmano.|Voleibol.|Le basket es el baloncesto.
f08|2|« Apporte une serviette pour la piscine. » ¿Qué llevas?|Una toalla.|Un impermeable.|Una bufanda.|En el contexto de la piscina, serviette significa toalla.
f09|2|Al proponer un plan, dices « Et si on jouait aux cartes ? ». ¿Qué sugieres?|Jugar a las cartas.|Leer un mapa.|Comprar entradas.|Jouer aux cartes significa jugar a las cartas.
f10|2|« Il y a encore des places pour samedi. » ¿Puedes intentar reservar para el sábado?|Sí, aún quedan plazas.|No, ya se agotaron.|No, solo quedan para el domingo.|Encore indica que la disponibilidad se mantiene.
f11|2|« Elle préfère le théâtre aux matchs de football. » ¿Qué prefiere?|El teatro.|Los partidos de fútbol.|Las dos cosas por igual.|Préférer X à Y expresa preferencia por X.
f12|2|« Je prends des photos quand je me promène. » ¿Cuándo hace fotos?|Cuando sale a pasear.|Cuando cocina.|Cuando lee.|Se promener significa pasear.
f13|1|Un amigo escribe « Je lis une bande dessinée ». ¿Qué lee?|Un cómic.|Una poesía.|Un manual de instrucciones.|Bande dessinée significa historieta o cómic.
f14|2|El cartel dice « Spectacle gratuit, réservation obligatoire ». ¿Cómo puedes asistir?|Reservando, aunque la entrada sea gratuita.|Pagando en la puerta sin reserva.|Llegando sin reservar porque es gratuito.|Dos condiciones conviven: gratuit indica que no cuesta y réservation obligatoire exige reservar.
f15|2|« Nous allons visiter le zoo demain. » ¿Es una visita pasada o un plan?|Un plan para mañana.|Una visita que terminó ayer.|Una costumbre de invierno.|Aller más infinitivo forma el futuro próximo, y demain fija el día.
f16|3|« Ni Zoé ni Malik ne veulent chanter. » ¿Quién quiere cantar de los dos?|Ninguno de los dos.|Solo Malik.|Los dos.|Ni… ni niega ambas posibilidades.
f17|2|Si escuchas « Prends le ballon bleu, pas le rouge », ¿qué debes coger?|El balón azul.|El balón rojo.|Un balón de cada color.|Pas le rouge excluye expresamente el balón rojo.
f18|3|Un correo anuncia « L’atelier est annulé faute d’inscriptions ». ¿Por qué se cancela?|Por falta de inscripciones.|Por problemas con el material.|Porque cambiaron la hora.|Faute de significa por falta de.
`),
  ...topic('La casa, objetos y descripciones', `
g01|1|« La cuisine est petite. » ¿Qué habitación se describe?|La cocina.|El baño.|El dormitorio.|Cuisine significa cocina.
g02|2|« Les clés sont sous le tapis. » ¿Dónde están las llaves?|Debajo de la alfombra.|Encima de la mesa.|Dentro de la mochila.|Sous significa debajo y tapis significa alfombra.
g03|2|« Au premier étage, il y a deux chambres. » ¿Dónde están los dormitorios?|En la primera planta por encima de la planta baja.|En la planta baja.|En el sótano.|Premier étage es la planta situada inmediatamente sobre el rez-de-chaussée.
g04|1|« Il y a un miroir dans la salle de bains. » ¿Qué objeto hay?|Un espejo.|Una ducha.|Un reloj.|Miroir significa espejo.
g05|2|¿Qué adjetivo completa « une porte ___ » para decir que la puerta es blanca?|blanche|blanc|blanches|Porte es femenino singular y requiere blanche.
g06|2|« Tes chaussures sont près du canapé. » ¿Dónde buscas el calzado?|Cerca del sofá.|Lejos del sofá.|Debajo del fregadero.|Près de expresa cercanía; canapé significa sofá.
g07|2|Quieres saber si hay ascensor en el edificio. ¿Qué preguntas?|Est-ce qu’il y a un ascenseur ?|Est-ce qu’il y a une douche ?|Est-ce qu’il y a une fenêtre ?|Ascenseur significa ascensor e il y a pregunta por su existencia.
g08|1|« Ferme le robinet, s’il te plaît. » ¿Qué te piden cerrar?|El grifo.|La ventana.|El armario.|Robinet es un grifo.
g09|2|« La lampe est éteinte. » ¿En qué estado está?|Apagada.|Encendida.|Desenchufada necesariamente.|Éteinte significa apagada, sin indicar cómo.
g10|2|« Les livres sont rangés dans la bibliothèque. » En el salón, ¿qué mueble contiene los libros?|Una estantería.|Un sofá.|Una mesa baja.|Bibliothèque puede designar el mueble que contiene libros.
g11|2|« On descend à la cave. » ¿Adónde baja el grupo?|Al sótano.|Al balcón.|A la terraza.|Cave significa sótano en el contexto de una vivienda.
g12|1|¿Qué texto indica que una habitación tiene una cama?|Il y a un lit dans la chambre.|Il y a une table dans la cuisine.|Il y a un fauteuil dans le salon.|Lit significa cama.
g13|2|« Cette boîte contient des photos de famille. » ¿Qué guarda la caja?|Fotos familiares.|Sellos para cartas.|Ropa de invierno.|Contient significa contiene.
g14|2|« Mets ton sac derrière la porte. » ¿Dónde dejas la mochila?|Detrás de la puerta.|Delante de la puerta.|Entre dos puertas.|Derrière significa detrás de.
g15|3|« Chacun range ses affaires dans son casier. » ¿Qué hace cada persona?|Guarda sus cosas en su propia taquilla.|Intercambia sus cosas con otra persona.|Deja todas las cosas en el suelo.|Chacun significa cada uno y casier es una taquilla o compartimento.
g16|2|« Le jardin est plus grand que la terrasse. » ¿Qué espacio es mayor?|El jardín.|La terraza.|Los dos tienen el mismo tamaño.|Plus grand que indica un tamaño superior.
g17|2|¿Qué descripción dice que una habitación es luminosa?|La chambre est lumineuse.|La chambre est bruyante.|La chambre est sombre.|Lumineuse indica que hay mucha luz.
g18|3|« Il n’y a ni table ni chaise sur le balcon. » ¿Qué afirma?|En el balcón no hay mesa ni silla.|Solo hay mesa en el balcón.|Solo hay silla en el balcón.|Ni… ni niega la presencia de ambos objetos.
`),
  ...topic('Tiempo atmosférico, naturaleza y viaje', `
h01|1|« Il pleut depuis ce matin. » ¿Qué tiempo hace?|Llueve.|Nieva.|Sopla viento seco.|Il pleut expresa lluvia; depuis ce matin indica desde esta mañana.
h02|1|En « Il fait froid, prends ton manteau », ¿qué prenda recomiendan?|El abrigo.|El bañador.|La gorra.|Manteau significa abrigo y il fait froid indica temperatura baja.
h03|2|« La météo annonce de la neige au-dessus de mille mètres. » ¿Dónde se espera nieve?|Por encima de los mil metros.|Únicamente junto al mar.|Exactamente a cien metros.|Au-dessus de significa por encima de.
h04|1|« Le ciel est couvert. » ¿Qué verías al mirar arriba?|Nubes cubriendo el cielo.|El cielo completamente despejado.|Nieve cayendo necesariamente.|Couvert describe un cielo cubierto por nubes.
h05|2|¿Qué estación menciona « Les feuilles tombent en automne »?|Otoño.|Primavera.|Invierno.|Automne significa otoño.
h06|2|« Il fait très chaud, reste à l’ombre. » ¿Dónde recomiendan quedarse?|A la sombra.|Al sol.|En un aparcamiento cerrado por obligación.|À l’ombre significa a la sombra.
h07|2|« Attention, sentier glissant après la pluie. » ¿Qué advierte el cartel?|El sendero resbala después de llover.|Hay que abandonar el sendero por nieve.|Está prohibido caminar durante el verano.|Glissant significa resbaladizo.
h08|1|En un plano de naturaleza, « la rivière » identifica…|Un río.|Una montaña.|Un bosque.|Rivière significa río.
h09|1|« Nous dormons sous une tente. » ¿Dónde pasan la noche?|En una tienda de campaña.|En un vagón.|En un refugio de piedra.|Une tente es una tienda de campaña.
h10|2|« Emporte une gourde pleine. » ¿Qué debes llevar?|Una cantimplora llena.|Una bolsa de basura vacía.|Una caja de herramientas abierta.|Gourde es una botella reutilizable o cantimplora; pleine indica que va llena.
h11|2|Un cartel en una reserva dice « Ne nourrissez pas les animaux ». ¿Qué debes evitar?|Dar de comer a los animales.|Hacer fotos a los animales.|Andar por un sendero permitido.|Nourrir significa alimentar y ne… pas marca prohibición.
h12|2|« Les poubelles sont à l’entrée du parc. » ¿Dónde puedes tirar residuos?|En la entrada del parque.|En el centro del lago.|En la cima de una montaña.|Poubelles son las papeleras o cubos.
h13|2|« Le refuge ferme pendant l’hiver. » ¿En qué periodo está cerrado?|Durante el invierno.|Antes del invierno.|Hasta el inicio del invierno solamente.|Pendant l’hiver significa durante el invierno.
h14|3|La previsión dice « Des éclaircies sont possibles en fin de journée ». ¿Qué podría ocurrir?|Se podrían abrir claros al final del día.|Habrá sol todo el día con seguridad.|Lloverá desde primera hora sin pausa.|Éclaircies son claros y possibles indica incertidumbre.
h15|2|« Nous faisons une randonnée de six kilomètres. » ¿Qué actividad realizan?|Una marcha a pie.|Un trayecto en ascensor.|Una parada para comer.|Randonnée significa excursión a pie o senderismo.
h16|2|« La baignade est surveillée de juin à août. » ¿Qué meses nombra como extremos?|Junio y agosto.|Julio y septiembre.|Mayo y julio.|Juin significa junio y août significa agosto.
h17|2|En la habitación falta una manta y quieres pedirla. ¿Cómo la pides?|Je peux avoir une couverture, s’il vous plaît ?|Je peux avoir une cuillère, s’il vous plaît ?|Je peux avoir une valise, s’il vous plaît ?|Une couverture es una manta.
h18|3|« La visite a lieu même s’il pleut. » ¿Cuándo sigue prevista?|Incluso si llueve.|Solo si no llueve.|Solo en caso de tormenta.|Même si introduce una condición que no impide que se realice la actividad.
`),
  ...topic('Gramática para comunicarse', `
i01|1|¿Qué opción completa « Tu ___ un dictionnaire » si queremos decir que tú tienes uno?|as|a|ai|Tu as es la segunda persona del singular de avoir.
i02|2|Completa « Mes amis ___ dans la cour » con el presente de être.|sont|sommes|êtes|Mes amis corresponde a ils; con ils se usa sont.
i03|2|« Marie et moi ___ au marché. » ¿Qué forma de aller corresponde?|allons|allez|vont|Marie et moi equivale a nous, y nous allons es la forma correcta.
i04|2|¿Cómo niegas « Il aime les oranges »?|Il n’aime pas les oranges.|Il ne aime les oranges pas.|Il aime ne pas les oranges.|La negación rodea el verbo y ne se elide a n’ ante vocal.
i05|2|Después de abrir la puerta ves « ___ arbre ». ¿Qué artículo indefinido necesitas?|un|une|des|Arbre es masculino singular, así que corresponde un.
i06|2|Completa « Tu écris à ___ amis » si son tus amigos.|tes|ton|ta|Para varios amigos se usa tes, que es plural.
i07|2|Completa « deux cahiers ___ » para decir dos cuadernos verdes.|verts|vert|vertes|Cahiers es masculino plural y vert concuerda como verts.
i08|2|¿Qué frase expresa correctamente que ella escucha música todas las noches?|Elle écoute de la musique tous les soirs.|Elle écoutes à la musique tous les soirs.|Elle écoutent la musique tous les soirs.|Écouter toma un complemento directo y elle écoute es tercera persona singular.
i09|3|¿Qué opción completa « Je vais ___ piscine »?|à la|au|aux|Piscine es femenino singular y después de aller se usa à la.
i10|3|Completa « Je rentre ___ gymnase » para decir que vuelvo del gimnasio.|du|de la|des|De y le se contraen en du delante de gymnase.
i11|2|¿Qué pregunta se forma para averiguar quién llama?|Qui appelle ?|Quand appelle ?|Combien appelle ?|Qui pregunta por la persona.
i12|3|Completa « Il faut ___ les consignes » con una orden general de leerlas.|lire|lis|lisez|Il faut va seguido de un infinitivo.
i13|2|¿Qué expresión sirve para señalar varias fotos cercanas?|Ces photos|Cette photos|Ce photos|Ces es la forma plural del demostrativo.
i14|3|« Ce sont des chaussures rouges. » ¿Qué cambia en singular?|C’est une chaussure rouge.|C’est un chaussure rouges.|Ce sont une chaussure rouge.|Se pasa a c’est y al femenino singular une chaussure rouge.
i15|2|Si acompaño cereal con un poco de leche, ¿qué completa « Je bois ___ lait »?|du|de la|des|El partitivo du se usa con una cantidad indeterminada de lait, masculino singular.
i16|2|¿Qué respuesta sustituye « la boîte » sin repetirla en « Je ferme la boîte »?|Je la ferme.|Je le ferme.|Je ferme la.|La sustituye a la boîte y se coloca delante del verbo.
i17|3|« Je ne mange pas de viande. » ¿Qué ocurre con el artículo de « Je mange de la viande »?|De la pasa a de.|De la pasa a du.|No cambia el artículo.|Después de una negación, el partitivo suele reducirse a de, como en este ejemplo.
i18|3|« Demain, ils vont jouer au tennis. » ¿Qué elemento marca el futuro próximo?|Vont jouer.|Au tennis.|Ils.|Vont es aller conjugado y jouer es el infinitivo; juntos forman el futuro próximo.
`),
  ...topic('Mensajes útiles y cultura francófona', `
j01|1|Un mensaje termina « Merci pour ton aide ! ». ¿Qué expresa?|Agradecimiento por la ayuda.|Una petición para llegar pronto.|Una queja por el ruido.|Merci pour agradece aquello que se menciona a continuación.
j02|2|« Salut ! J’arrive dans dix minutes. » ¿Cuándo llegará?|Dentro de diez minutos.|Hace diez minutos que llegó.|A las diez en punto.|Dans más una duración indica cuánto tiempo falta.
j03|2|En un aviso lees « Réponds avant vendredi ». ¿Cuándo se espera la respuesta?|Antes del viernes.|Después del viernes.|Solo el viernes.|Avant introduce el momento anterior al límite mencionado.
j04|2|« Je te souhaite un bon rétablissement. » ¿A quién va dirigido probablemente?|A alguien que se está recuperando.|A alguien que inaugura una tienda.|A alguien que empieza sus vacaciones.|Bon rétablissement desea una pronta recuperación.
j05|2|Un correo formal empieza « Madame, Monsieur ». ¿Qué grado de confianza expresa?|Un trato formal.|Un apodo entre amistades.|Una despedida familiar.|Madame, Monsieur es un saludo respetuoso cuando no se conoce al destinatario.
j06|1|¿En qué día se celebra la fiesta nacional francesa anunciada como « le 14 juillet »?|14 de julio.|14 de junio.|4 de julio.|Juillet significa julio y 14 es quatorze.
j07|2|En una postal leen « Bonjour de Montréal ! ». ¿En qué país está la ciudad que menciona?|Canadá.|Suiza.|Bélgica.|Montreal está en Quebec, Canadá, donde el francés es lengua oficial de la provincia.
j08|2|« Je t’envoie une carte postale de Genève, en Suisse. » ¿En qué país está Ginebra?|Suiza.|Francia.|Luxemburgo.|Suisse es el nombre francés de Suiza.
j09|2|« Il y a des francophones dans plusieurs pays. » ¿Qué quiere decir francophones?|Personas que hablan francés.|Personas que solo viven en París.|Personas que no conocen más de una lengua.|Francophone significa que habla francés, con independencia del país.
j10|2|Una invitación termina « Apporte quelque chose à boire ». ¿Qué sugieren traer?|Algo de beber.|Una prenda de abrigo.|Un objeto para escribir.|À boire indica algo que se bebe.
j11|2|El correo dice « Je joins le programme à ce message ». ¿Dónde debes buscar el programa?|En un archivo adjunto al mensaje.|En el menú del restaurante.|En una taquilla del centro.|Joindre un document à un message significa adjuntarlo.
j12|2|« Rendez-vous à la bibliothèque, pas au parc. » ¿Dónde hay que acudir?|A la biblioteca.|Al parque.|Primero al parque y después a la biblioteca.|Pas au parc excluye el parque; la cita es en la biblioteca.
j13|3|« Si tu es libre, on peut se voir après six heures. » ¿Qué condición menciona?|Que la otra persona esté libre.|Que ambas personas vivan cerca.|Que el acto sea gratuito.|Si tu es libre introduce una condición personal, y après six heures indica el horario.
j14|2|Un grupo amplía una actividad porque « beaucoup d’élèves veulent participer ». ¿Qué motivo da?|Muchos estudiantes quieren participar.|Faltan estudiantes en el grupo.|La actividad se celebra en otro centro.|Beaucoup d’élèves significa muchos estudiantes.
j15|2|Un club escribe « N’oublie pas d’indiquer ton numéro de téléphone ». ¿Qué dato pide?|Tu número de teléfono.|La fecha de tu cumpleaños.|El nombre de tu barrio.|Indiquer es indicar y numéro de téléphone identifica el dato.
j16|3|El museo comunica « L’exposition est ouverte jusqu’à dimanche inclus ». ¿Puedes visitarla el domingo?|Sí, el domingo está incluido.|No, termina el sábado.|Sí, pero solo el lunes siguiente.|Inclus aclara que el plazo incluye el propio domingo.
j17|2|« Je suis en retard parce que mon bus a été annulé. » ¿Qué causó el retraso?|Cancelaron el autobús.|Olvidó la mochila.|Cerraron el instituto.|Parce que introduce la causa y annulé significa cancelado.
j18|2|Un aviso indica « Place réservée aux personnes qui en ont besoin ». ¿Cómo actúas si el asiento está vacío pero no lo necesitas?|Lo dejas disponible para quien lo necesite.|Lo ocupas porque está vacío.|Lo reservas para guardar la mochila.|El aviso destina el asiento a las personas que lo necesitan.
`),
  ...topic('Comprensión de escenas breves', `
k01|2|« Aya a acheté le cadeau mardi. Elle le donne à Lola jeudi. » ¿Cuándo recibe Lola el regalo?|El jueves.|El martes.|El miércoles.|Donne jeudi señala la entrega el jueves, distinta del día de compra.
k02|3|« Il reste une place au premier rang et deux places côte à côte au fond. » Queréis sentaros juntos dos compañeros. ¿Qué elegís?|Las dos plazas del fondo.|La plaza de la primera fila.|Una plaza delante y otra detrás.|Côte à côte indica que las dos plazas del fondo están juntas.
k03|2|« La piscine ouvre à dix heures. Il est neuf heures et demie. » ¿Cuánto falta?|Media hora.|Una hora y media.|Quince minutos.|Neuf heures et demie son las 9:30, treinta minutos antes de las 10:00.
k04|2|« Luc préfère la montagne, mais pour ces vacances il va à la mer. » ¿Dónde pasará estas vacaciones?|En la costa.|En la montaña.|En un lago de montaña.|Va à la mer expresa su destino concreto, aunque su preferencia sea la montaña.
k05|3|« Lina peut venir lundi ou jeudi. Amine ne peut venir que jeudi. » ¿Cuándo pueden quedar los dos?|El jueves.|El lunes.|Lunes o jueves indistintamente.|Ne… que indica que para Amine solo es posible el jueves, que también le va bien a Lina.
`),
];
