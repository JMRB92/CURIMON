// Refuerzo de 6.º de Primaria. Problemas contextualizados, no currículo exhaustivo.
export const sixth=[];
function add(subject,area,topic,fact,prompt,answer,options=[],explanation=fact,difficulty=2){sixth.push({id:'sixth-'+(sixth.length+1),course:'6.º Primaria',stage:'Primaria',subject,area,topic,fact,prompt,answer,options,explanation,type:options.length?'choice':'number',difficulty,source:'Elaboración propia · nivel orientativo de 6.º de Primaria',review:'pending'});}
const mat=(t,f,p,a,e,d=2)=>add('Matemáticas','Matemáticas',t,f,p,a,[],e,d);
for(let n=1;n<=24;n++){let a=n+3,b=n%7+3,c=n%4+2,total=20*a;
mat('Porcentajes','El porcentaje expresa una parte de cien.','Una mochila cuesta '+total+' €. Tiene un descuento del 25 %. ¿Cuál es su precio final en euros?',15*a,total+' − '+5*a+' = '+15*a,3);
const fractionB=n===17?7:n===21?4:b;mat('Fracciones','Para calcular una fracción de una cantidad, divide por el denominador y multiplica por el numerador.','Un depósito contiene '+(a*fractionB*5)+' L. Se usan 3/5 de su contenido. ¿Cuántos litros quedan?',2*a*fractionB,'Quedan 2/5: '+(a*fractionB*5)+' ÷ 5 × 2 = '+2*a*fractionB,3);
mat('Proporcionalidad','En una relación directamente proporcional se mantiene el precio por unidad.','Si '+b+' cuadernos cuestan '+(a*b)+' €, ¿cuánto cuestan '+(b+c)+' cuadernos?',a*(b+c),'Precio unitario '+a+' €. Total '+a+' × '+(b+c)+' = '+a*(b+c),3);
mat('Medida','El volumen de un prisma rectangular es largo × ancho × alto.','Una caja mide '+a+' cm por '+b+' cm por '+c+' cm. Calcula su volumen en cm³.',a*b*c,'V = '+a+' × '+b+' × '+c+' = '+a*b*c);
mat('Estadística','La media aritmética se obtiene al sumar los datos y dividir por su número.','Las temperaturas medidas son '+a+', '+(a+2)+', '+(a+4)+' y '+(a+6)+' °C. Calcula la media.',a+3,'Media = '+(4*a+12)+' ÷ 4 = '+(a+3));
mat('Medida','Un kilómetro equivale a 1000 metros.','Una ruta tiene '+a+' km y '+b*100+' m. ¿Cuántos metros se recorren en total?',a*1000+b*100,a+' × 1000 + '+b*100+' = '+(a*1000+b*100));
mat('Geometría','El área de un triángulo es base por altura dividido por dos.','Un huerto triangular tiene base '+2*a+' m y altura '+b+' m. ¿Qué superficie ocupa en m²?',a*b,'A = '+2*a+' × '+b+' ÷ 2 = '+a*b);
mat('Operaciones combinadas','Los paréntesis indican qué operación se realiza primero.','Calcula '+c+' × ('+a+' + '+b+') − '+a+'.',c*(a+b)-a,c+' × '+(a+b)+' − '+a+' = '+(c*(a+b)-a),3);
mat('Probabilidad','La probabilidad de casos equiprobables se expresa como casos favorables entre el total.','Hay '+a+' bolas rojas, '+b+' verdes y '+(a+2*b)+' azules. ¿Cuántas bolas NO son azules?',a+b,a+' + '+b+' = '+(a+b));
mat('Tiempo','Una hora equivale a 60 minutos.','Una película dura '+c+' h y '+b*5+' min. ¿Cuántos minutos dura?',c*60+b*5,c+' × 60 + '+b*5+' = '+(c*60+b*5));
}
const rows=[
['Lengua','Lengua Castellana y Literatura','Gramática','El sujeto concuerda con el verbo en persona y número.','En «Llegaron ayer los excursionistas», ¿cuál es el sujeto?','Los excursionistas','Ayer','Llegaron'],
['Lengua','Lengua Castellana y Literatura','Gramática','El pretérito imperfecto expresa acciones pasadas habituales o en desarrollo.','¿Qué forma verbal está en pretérito imperfecto?','Cantábamos','Cantaremos','Canté'],
['Lengua','Lengua Castellana y Literatura','Ortografía','Las palabras agudas llevan tilde cuando terminan en vocal, n o s.','¿Qué palabra necesita tilde?','Cancion','Reloj','Pared'],
['Lengua','Lengua Castellana y Literatura','Ortografía','Las palabras esdrújulas siempre llevan tilde.','¿Cuál está correctamente escrita?','Pájaro','Pajáro','Pajaro'],
['Lengua','Lengua Castellana y Literatura','Vocabulario','Los prefijos modifican el significado de una palabra.','¿Qué significa el prefijo des- en deshacer?','Invertir la acción','Repetir la acción','Hacer más rápido'],
['Lengua','Lengua Castellana y Literatura','Comprensión','Una inferencia permite deducir información implícita.','«Laura cerró el paraguas al entrar». ¿Qué se puede inferir razonablemente?','Probablemente venía de la calle','Laura es médica','El paraguas era rojo'],
['Lengua','Lengua Castellana y Literatura','Literatura','Los recursos literarios enriquecen la expresión.','En «sus ojos eran estrellas», ¿qué recurso se usa?','Metáfora','Enumeración','Onomatopeya'],
['Lengua','Lengua Castellana y Literatura','Gramática','Un pronombre puede sustituir a un grupo nominal.','En «Ana compró un libro y lo leyó», ¿a qué se refiere lo?','Un libro','Ana','Compró'],
['Inglés','Lengua Extranjera','Past simple','Use the past simple for finished past events.','Yesterday we ___ to the museum.','went','go','going'],
['Inglés','Lengua Extranjera','Comparatives','Long adjectives normally use more in comparatives.','This exercise is ___ difficult than the first one.','more','most','many'],
['Inglés','Lengua Extranjera','Future','We can use going to for plans.','Tomorrow I am ___ visit my cousins.','going to','went to','go'],
['Inglés','Lengua Extranjera','Quantifiers','Uncountable nouns are not counted individually.','How ___ water do you need?','much','many','few'],
['Inglés','Lengua Extranjera','Prepositions','Prepositions express spatial relationships.','The library is ___ the school and the park.','between','during','under'],
['Inglés','Lengua Extranjera','Reading','A timetable gives information about times.','The train leaves at 9:15 and arrives at 10:00. How long is the journey?','45 minutes','15 minutes','90 minutes'],
['Biología','Conocimiento del Medio Natural, Social y Cultural','Nutrición','La digestión transforma los alimentos en sustancias aprovechables.','¿Dónde se absorbe la mayor parte de los nutrientes?','Intestino delgado','Esófago','Boca'],
['Biología','Conocimiento del Medio Natural, Social y Cultural','Circulación','Los vasos sanguíneos conectan los tejidos y el corazón.','¿Qué define una arteria?','Transporta sangre desde el corazón','Siempre transporta sangre sin oxígeno','Siempre transporta sangre hacia el corazón'],
['Biología','Conocimiento del Medio Natural, Social y Cultural','Ecosistemas','La materia circula por los ecosistemas.','¿Qué función suelen realizar los hongos descomponedores?','Reciclar materia orgánica','Fabricar luz solar','Evitar toda descomposición'],
['Biología','Conocimiento del Medio Natural, Social y Cultural','Ecosistemas','Los seres vivos están conectados por relaciones alimentarias.','Si disminuye mucho una presa, ¿qué podría ocurrir con su depredador?','Puede encontrar menos alimento','Siempre aumenta su población','Deja de necesitar alimento'],
['Geografía','Conocimiento del Medio Natural, Social y Cultural','Cartografía','La escala relaciona distancias del mapa y de la realidad.','En un mapa, 1 cm representa 2 km. Dos pueblos están a 4 cm. ¿Qué distancia real representan?','8 km','2 km','6 km'],
['Geografía','Conocimiento del Medio Natural, Social y Cultural','Organización territorial','España se organiza en municipios, provincias y comunidades autónomas.','¿En qué comunidad autónoma se encuentra Mérida?','Extremadura','Andalucía','Castilla y León'],
['Geografía','Conocimiento del Medio Natural, Social y Cultural','Economía','El sector secundario transforma materias primas.','¿Qué actividad pertenece al sector secundario?','Fabricar muebles','Cultivar trigo','Vender billetes'],
['Historia','Conocimiento del Medio Natural, Social y Cultural','Edad Contemporánea','La industrialización transformó el trabajo.','¿Qué cambio caracteriza la Revolución Industrial?','Mecanización de la producción','Invención de la escritura','Desaparición de las ciudades'],
['Historia','Conocimiento del Medio Natural, Social y Cultural','Cronología','Los siglos se numeran desde el año 1 de nuestra era.','¿A qué siglo pertenece el año 1812?','XIX','XVIII','XX'],
['Historia','Conocimiento del Medio Natural, Social y Cultural','Democracia','Una constitución establece normas fundamentales.','¿Qué norma fundamental organiza el Estado español?','Constitución','Reglamento deportivo','Mapa político'],
['Tecnología','Conocimiento del Medio Natural, Social y Cultural','Electricidad','Un circuito cerrado permite el paso de corriente.','Si dos bombillas están en serie y una se rompe abriendo el circuito, ¿qué ocurre con la otra?','Se apaga','Brilla siempre más','Se convierte en pila'],
['Tecnología','Conocimiento del Medio Natural, Social y Cultural','Energía','Una fuente renovable se repone mediante procesos naturales en escalas humanas.','¿Cuál es una fuente renovable?','Viento','Carbón','Petróleo'],
['Digitalización','Conocimiento del Medio Natural, Social y Cultural','Seguridad','Los mensajes fraudulentos pueden intentar obtener contraseñas.','Recibes un enlace inesperado que pide tu contraseña. ¿Qué haces?','Verificar por un canal oficial','Introducirla de inmediato','Reenviar el enlace a todos'],
['Música','Educación Artística','Ritmo','Dos corcheas duran lo mismo que una negra.','¿Cuántas corcheas equivalen a cuatro negras?','Ocho','Cuatro','Dos'],
['Educación Plástica','Educación Artística','Color','En pintura con pigmentos se pueden mezclar colores.','¿Qué color suele resultar al mezclar azul y amarillo?','Verde','Rojo','Violeta'],
['Educación Física','Educación Física','Salud','El calentamiento prepara gradualmente el cuerpo para el esfuerzo.','¿Qué es más adecuado antes de una actividad intensa?','Calentamiento progresivo','Empezar al máximo','No mover las articulaciones'],
['Filosofía','Educación en Valores Cívicos y Éticos','Convivencia','Una decisión justa considera los derechos de las personas implicadas.','Dos compañeros quieren usar el mismo material. ¿Qué solución favorece la convivencia?','Acordar turnos','Quitar el material por la fuerza','Excluir a uno sin motivo']
];
for(const [s,a,t,f,p,g,b,c] of rows){let o=[g,b,c],k=sixth.length%3;[o[0],o[k]]=[o[k],o[0]];add(s,a,t,f,p,k,o,'Respuesta: '+g+'. '+f,2);}
