import {infantAreas,curriculumSources} from './evolution.js';
export const schoolContent=[];
function add(course,subject,area,topic,fact,prompt,options,answer,explanation,difficulty=1){let stage=course==='Infantil'?'Infantil':course.includes('Primaria')?'Primaria':course.includes('ESO')?'ESO':'Bachillerato';schoolContent.push({id:'ev-school-'+(schoolContent.length+1),course,subject,area,stage,topic,fact,prompt,options,answer,explanation,difficulty,type:!options.length?'number':'choice',source:curriculumSources[stage].join(' · ')+' · propuesta didáctica',review:'pending'});}
const [growth,environment,communication]=infantAreas;
for(const [emoji,n,article,opts] of [['🍎','manzana','la',['🍎','🚗','🐶']],['🐱','gato','el',['🐶','🐱','🍌']],['☀️','sol','el',['🌙','🌧️','☀️']],['🔵','círculo','el',['🔺','🔵','🟩']],['🐟','pez','el',['🐟','🐦','🐘']],['🚲','bicicleta','la',['🚗','🚲','🍎']]])add('Infantil','Cultura general',communication,'Identificación visual','Observa: '+emoji+' representa '+n+'.','¿Dónde está '+article+' '+n+'?',opts,opts.indexOf(emoji),'¡Es '+emoji+'!');
for(let n=1;n<=10;n++)add('Infantil','Matemáticas',environment,'Conteo','Cuenta los puntos uno por uno.','¿Cuántos hay? '+ '● '.repeat(n),[String(n+1),String(n),String(n+2)],1,'Hay '+n+(n===1?' punto.':' puntos.'));
for(const [fact,prompt,options,answer] of [['Lavarse las manos ayuda a cuidarnos.','¿Qué usamos para lavarnos las manos?',['🧼','🧸','📕'],0],['Beber agua ayuda a nuestro cuerpo.','¿Qué bebemos si tenemos sed?',['🪨','💧','🧦'],1],['Dormir nos ayuda a descansar.','¿Dónde podemos dormir?',['🚗','🍎','🛏️'],2],['Podemos expresar cómo nos sentimos.','¿Qué cara está alegre?',['😊','😢','😡'],0],['Los dientes se limpian con un cepillo.','¿Qué objeto necesitamos?',['🍴','🪥','⚽'],1]])add('Infantil','Educación Física',growth,'Cuidado personal',fact,prompt,options,answer,fact);
for(let y=1;y<=6;y++){let c=y+'.º Primaria',d=y<=2?1:y<=4?2:3;for(let i=1;i<=24;i++){let a=y*3+i,b=y+i%5+1,op=y<=2?'+':y<=4?'×':'÷',res=op==='+'?a+b:op==='×'?a*b:a;let prompt=op==='÷'?(a*b)+' ÷ '+b:a+' '+op+' '+b;add(c,'Matemáticas','Matemáticas','Sentido numérico',op==='+'?'Sumar es reunir cantidades.':op==='×'?'Multiplicar es sumar grupos iguales.':'Dividir permite repartir en partes iguales.', 'Calcula: '+prompt,[],res,prompt+' = '+res,d);}
for(const [s,area,topic,fact,prompt,options,answer] of [
['Lengua','Lengua Castellana y Literatura','Comunicación','Un sustantivo nombra personas, animales, lugares o cosas.','¿Cuál es un sustantivo?',['correr','mesa','rápido'],1],
['Inglés','Lengua Extranjera','Comunicación','Apple significa manzana.','¿Qué palabra significa manzana?',['book','apple','chair'],1],
['Biología','Conocimiento del Medio Natural, Social y Cultural','Cultura científica','Las plantas necesitan agua y luz para crecer.','¿Qué necesita una planta?',['Luz y agua','Plástico','Sal en abundancia'],0],
['Geografía','Conocimiento del Medio Natural, Social y Cultural','Sociedades y territorios','Los mapas representan lugares.','¿Qué instrumento ayuda a orientarnos?',['Cuchara','Brújula','Peine'],1],
['Historia','Conocimiento del Medio Natural, Social y Cultural','Sociedades y territorios','Una línea del tiempo ordena sucesos.','¿Qué ocurrió antes?',['Mañana','Ayer','Dentro de una semana'],1],
['Música','Educación Artística','Música y artes escénicas','Un tambor es un instrumento de percusión.','¿Cuál es de percusión?',['Tambor','Flauta','Violín'],0],
['Educación Plástica','Educación Artística','Artes plásticas','Un collage reúne materiales o imágenes.','¿Qué podemos hacer con recortes?',['Un collage','Una ecuación','Una brújula'],0],
['Educación Física','Educación Física','Vida activa y saludable','Moverse y descansar ayudan a cuidar el cuerpo.','¿Qué actividad implica movimiento?',['Saltar','Dormir','Leer sentado'],0],
['Tecnología','Conocimiento del Medio Natural, Social y Cultural','Tecnología y digitalización','Las máquinas sencillas facilitan tareas.','¿Cuál ayuda a cortar papel?',['Tijeras','Vaso','Calcetín'],0],
['Filosofía','Educación en Valores Cívicos y Éticos','Convivencia','Escuchar a otras personas facilita la convivencia.','Si otra persona habla, ¿qué podemos hacer?',['Interrumpir','Escuchar','Burlarnos'],1]
]){if(s==='Filosofía'&&y<5)continue;add(c,s,area,topic,fact,prompt,options,answer,fact,1);}
}
for(let n=1;n<=120;n++){let a=n+2,b=n%9+2;add('1.º Bachillerato','Matemáticas','Matemáticas I','Álgebra','Si ax+b=c, x=(c-b)/a.','Resuelve '+b+'x + '+n+' = '+(a*b+n),[],a,'x = '+a,3);add('2.º Bachillerato','Matemáticas','Matemáticas II','Análisis','La derivada de ax² es 2ax.','Si f(x)='+b+'x², calcula f′('+a+').',[],2*a*b,'2 × '+b+' × '+a+' = '+2*a*b,3);}
for(const [c,subject,topic,fact,prompt,opts,ans] of [
['1.º ESO','Lengua','Reflexión sobre la lengua','Los adjetivos aportan información sobre el sustantivo.','En «casa azul», ¿cuál es el adjetivo?',['casa','azul','en'],1],
['2.º ESO','Historia','Sociedades y territorios','El feudalismo fue un sistema de relaciones sociales de la Edad Media.','¿En qué etapa se desarrolló el feudalismo europeo?',['Edad Media','Edad Contemporánea','Prehistoria'],0],
['3.º ESO','Biología','Cuerpo humano','Los alvéolos pulmonares permiten el intercambio de gases.','¿Dónde tiene lugar gran parte del intercambio gaseoso?',['Estómago','Alvéolos','Riñón'],1],
['4.º ESO','Filosofía','Pensamiento crítico','Un argumento contiene razones que apoyan una conclusión.','¿Qué fortalece un argumento?',['Insultos','Pruebas pertinentes','Repetirlo más alto'],1],
['1.º Bachillerato','Filosofía','Conocimiento','La epistemología estudia el conocimiento.','¿Qué estudia la epistemología?',['El conocimiento','Los minerales','El clima'],0],
['2.º Bachillerato','Historia','Historia contemporánea','La Constitución española de 1978 establece la monarquía parlamentaria.','¿Cuál es la forma política del Estado?',['República federal','Monarquía parlamentaria','Monarquía absoluta'],1],
['2.º Bachillerato','Lengua','Educación literaria','El narrador no tiene por qué coincidir con el autor.','¿Son necesariamente la misma persona?',['Sí','No'],1]
])add(c,subject,subject,topic,fact,prompt,opts,ans,fact,3);
