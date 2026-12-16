import {advancedGames} from './advanced-games.js';
import {schoolYears,careRules} from './evolution.js';
import {extraGames} from './extra-games.js';
import {furniture,clothing} from './customization.js';
// Catálogos de arranque. IDs estables: no renombrar al ampliar contenidos.
export const VERSION='1.9.2';
export const subjects=['Matemáticas','Lengua','Inglés','Francés','Geografía','Historia','Biología','Geología','Física','Química','Tecnología','Digitalización','Inteligencia artificial','Educación Física','Música','Educación Plástica','Economía','Filosofía','Latín','Griego','Artes escénicas','Cultura general'];
export const courses=[...schoolYears,'Cultura general'];
export const families=[
{id:'nature',name:'Natural',emoji:'🌿',color:'#83c69b',accent:'#438e61',pet:'Brotín',rarity:'Común',subject:'Biología'},
{id:'tech',name:'Tecnológico',emoji:'⚙️',color:'#9ac7e8',accent:'#4d82a6',pet:'Bit',rarity:'Común',subject:'Tecnología'},
{id:'mystery',name:'Misterioso',emoji:'✨',color:'#b9a2e8',accent:'#7756ac',pet:'Lumi',rarity:'Común',subject:'Cultura general'},
{id:'fire',name:'Elemental',emoji:'🔥',color:'#ffc18b',accent:'#c87c43',pet:'Chispa',rarity:'Rara',subject:'Física'},
{id:'ancient',name:'Ancestral',emoji:'🏛️',color:'#e4c28e',accent:'#a57a42',pet:'Nilo',rarity:'Rara',subject:'Historia'},
{id:'ocean',name:'Acuático',emoji:'🌊',color:'#88d6db',accent:'#39959d',pet:'Burbú',rarity:'Común',subject:'Biología'},
{id:'space',name:'Cósmico',emoji:'🌙',color:'#a9a8ee',accent:'#6661b6',pet:'Nova',rarity:'Épica',subject:'Física'},
{id:'art',name:'Artístico',emoji:'🎨',color:'#f5a9c1',accent:'#c76e93',pet:'Píxel',rarity:'Común',subject:'Educación Plástica'},
{id:'logic',name:'Lógico',emoji:'🔷',color:'#b9dd94',accent:'#6a9c48',pet:'Nexo',rarity:'Común',subject:'Matemáticas'},
{id:'sound',name:'Musical',emoji:'🎵',color:'#e1b5ed',accent:'#a56bb7',pet:'Eco',rarity:'Rara',subject:'Música'},
{id:'travel',name:'Explorador',emoji:'🧭',color:'#f0d47a',accent:'#ae8f31',pet:'Atlas',rarity:'Rara',subject:'Geografía'},
{id:'legend',name:'Legendario',emoji:'🌈',color:'#f4d0a8',accent:'#ad795b',pet:'Aura',rarity:'Legendaria',subject:'Cultura general'}];
export const stages=[{level:0,name:'Huevo',icon:'🥚'},{level:1,name:'Bebé',icon:'🌱'},{level:21,name:'Juvenil',icon:'⭐'},{level:41,name:'Especialista',icon:'✨'},{level:61,name:'Adulto',icon:'🪽'},{level:81,name:'Maestro',icon:'🔮'},{level:100,name:'Definitiva',icon:'👑'}];
export const needs={health:{name:'Vida',icon:'❤️',rate:0},food:{name:'Alimentación',icon:'🍎',rate:20},water:{name:'Hidratación',icon:'💧',rate:25},joy:{name:'Felicidad',icon:'😊',rate:15},energy:{name:'Energía',icon:'⚡',rate:0}};
export const actions=[{id:'food',name:'Alimentar',icon:'🍎',item:'apple'},{id:'water',name:'Beber',icon:'💧',item:'glasswater'},{id:'joy',name:'Jugar',icon:'🎮',item:'toy'},{id:'sleep',name:'Descansar',icon:'🌙'},{id:'learn',name:'Aprender',icon:'📚'},{id:'explore',name:'Explorar',icon:'🗺️'}];
export const items=[{id:'apple',name:'Manzana',icon:'🍎',type:'care',need:'food',value:30,price:8},{id:'water',name:'Botella de agua',icon:'💧',type:'care',need:'water',value:35,price:6},{id:'toy',name:'Pelota',icon:'⚽',type:'care',need:'joy',value:30,price:8},{id:'soap',name:'Jabón',icon:'🧼',type:'care',need:'clean',value:35,price:6},{id:'meal',name:'Comida completa',icon:'🥗',type:'care',need:'food',value:55,price:15},{id:'hat',name:'Sombrero',icon:'🎩',type:'clothes',price:25},{id:'glasses',name:'Gafas',icon:'🕶️',type:'clothes',price:30},{id:'crown',name:'Corona',icon:'👑',type:'clothes',price:80},{id:'plant',name:'Maceta',icon:'🪴',type:'decor',price:20},{id:'lamp',name:'Lámpara',icon:'💡',type:'decor',price:30},{id:'bed',name:'Cama acogedora',icon:'🛏️',type:'decor',price:40},{id:'medicine',name:'Botiquín',icon:'🩹',type:'care',need:'health',value:100,price:0}];
export const worlds=[['forest','Bosque encantado','🌳','Biología',1],['city','Ciudad tecnológica','🏙️','Tecnología',3],['desert','Antiguo Egipto','🏜️','Historia',5],['space','Estación espacial','🚀','Física',7],['lab','Laboratorio secreto','🧪','Química',9],['ocean','Océano profundo','🐙','Biología',11],['math','Reino matemático','📐','Matemáticas',13],['languages','Mundo de los idiomas','🌍','Inglés',15],['museum','Museo infinito','🎨','Educación Plástica',17],['green','Ciudad sostenible','♻️','Economía',19],['digital','Mundo digital','💻','Digitalización',21],['invent','Tierra de los inventores','🛠️','Tecnología',23]].map(([id,name,icon,subject,level])=>({id,name,icon,subject,level}));
export const games=[['calc','Atrapa el resultado','🧮','Matemáticas','number'],['circuit','Conecta el circuito','💡','Tecnología','choice'],['chemical','Laboratorio químico','🧪','Química','match'],['geo','Viaje por el mundo','🌍','Geografía','choice'],['time','Máquina del tiempo','⏳','Historia','order'],['bridge','Constructor de puentes','🌉','Tecnología','choice'],['cipher','Descifra el mensaje','🔐','Digitalización','text'],['robot','Programa al robot','🤖','Inteligencia artificial','order'],['words','Palabras perdidas','🔤','Inglés','text'],['balance','Equilibra la balanza','⚖️','Física','number'],['animals','Clasifica animales','🐾','Biología','match'],['recycle','Recicla correctamente','♻️','Tecnología','match'],['news','Detective de noticias','📰','Digitalización','choice'],['market','Supermercado','🛒','Economía','number'],['memory','Memory científico','🧠','Biología','memory']].map(([id,name,icon,subject,type])=>({id,name,icon,subject,type}));
export const missions=[{id:'first',name:'Primer descubrimiento',kind:'discoveries',target:1,coins:12},{id:'five',name:'Pequeño explorador',kind:'discoveries',target:5,coins:25},{id:'hatch',name:'¡Bienvenido al mundo!',kind:'hatched',target:1,coins:20},{id:'care',name:'Cuidados con cariño',kind:'cares',target:5,coins:20},{id:'game',name:'Aprender jugando',kind:'games',target:3,coins:25},{id:'world',name:'Más allá de casa',kind:'worldVisits',target:2,coins:25},{id:'collection',name:'Una familia curiosa',kind:'hatched',target:3,coins:50}];


export const affinities=['Ciencia','Tecnología','Arte','Naturaleza','Exploración','Humanidades'];
export const affinityMap={'Matemáticas':'Ciencia','Física':'Ciencia','Química':'Ciencia','Tecnología':'Tecnología','Digitalización':'Tecnología','Inteligencia artificial':'Tecnología','Música':'Arte','Educación Plástica':'Arte','Biología':'Naturaleza','Geología':'Naturaleza','Educación Física':'Naturaleza','Geografía':'Exploración','Cultura general':'Exploración','Historia':'Humanidades','Lengua':'Humanidades','Inglés':'Humanidades','Francés':'Humanidades','Filosofía':'Humanidades','Economía':'Humanidades'};


items.push(...furniture.map(([id,name,icon,price])=>({id,name,icon,price,type:'decor'})),...clothing.map(([id,name,icon,price])=>({id,name,icon,price,type:'clothes'})));

games.push(...extraGames);
for(const kind of ["discoveries","cares","games","hatched"]){for(const target of [10,25,50,100,200])missions.push({id:`b13-${kind}-${target}`,name:`${({discoveries:"Descubre",cares:"Cuida",games:"Juega",hatched:"Incuba"})[kind]} ${target} veces`,kind,target,coins:Math.min(150,10+target)});}

items.push(...[
['pear','Pera','🍐','food',25,6],['banana','Plátano','🍌','food',30,8],['sandwich','Bocadillo','🥪','food',45,12],['soup','Sopa','🥣','food',50,14],['rice','Arroz','🍚','food',45,12],['berry','Frutos rojos','🍓','food',25,7],['milk','Vaso de leche','🥛','water',25,7],['waterjug','Jarra de agua','🚰','water',60,10],['kiteToy','Cometa de juguete','🪁','joy',40,12],['puzzleToy','Puzle de juguete','🧩','joy',45,12],['bubble','Burbujas','🫧','joy',25,6],['towel','Toalla','🧻','clean',30,7],['sponge','Esponja','🧽','clean',45,10]
].map(([id,name,icon,need,value,price])=>({id,name,icon,type:'care',need,value,price})));
// Long-term milestones without daily deadlines or loss.
for(const [kind,label,targets] of [['discoveries','Descubrimientos',[15,30,75,150,300,500,750,1000,1500,2000,3000,4000]],['cares','Cuidados',[15,30,75,150,300,500,750,1000]],['games','Minijuegos',[15,30,75,150,300,500,750,1000]],['hatched','Nacimientos',[5,15,30,60]],['worldVisits','Mundos visitados',[3,4,5,6,7,8,9,10,11,12]]])for(const target of targets)missions.push({id:`rc-${kind}-${target}`,name:`${target} ${label.toLowerCase()}`,kind,target,coins:Math.min(200,10+target)});

items.push(
  {id:'glasswater',name:'Vaso de agua',icon:'💧',type:'care',need:'water'},
  {id:'waterJug',name:'Jarra de agua',icon:'🏺',type:'care',need:'water'},
  {id:'playSet',name:'Juego de construcción',icon:'🧱',type:'care',need:'joy'},
  {id:'shortNap',name:'Pausa breve',icon:'⏸️',type:'care',need:'energy'},
  {id:'nap',name:'Siesta',icon:'💤',type:'care',need:'energy'},
  {id:'deepRest',name:'Descanso profundo',icon:'🌙',type:'care',need:'energy'},
  {id:'bandage',name:'Venda',icon:'🩹',type:'care',need:'health'},
  {id:'potion',name:'Poción',icon:'🧪',type:'care',need:'health'}
);
for(let i=items.length-1;i>=0;i--)if(items[i].type==='care'&&!careRules[items[i].id])items.splice(i,1);for(const i of items){if(careRules[i.id]){[i.value,i.price,i.tasks]=careRules[i.id];}else i.price=Math.max(i.type==='clothes'?50:150,i.price*3);}for(const m of missions)m.coins=Math.min(100,Math.max(5,Math.round(m.coins/3)));
worlds.push(...[
['orchard','Huerto de los saberes','🍎','Biología',5],['words','Valle de las palabras','✍️','Lengua',8],['rhythm','Isla de los ritmos','🎵','Música',12],['geometry','Templo de las formas','📐','Matemáticas',18],
['maps','Archipiélago de los mapas','🗺️','Geografía',25],['library','Biblioteca perdida','📚','Lengua',30],['energy','Central de energía','⚡','Física',36],['ecosystem','Reserva de los ecosistemas','🌱','Biología',40],
['citadel','Ciudadela histórica','🏰','Historia',45],['logicworld','Laberinto lógico','🧩','Filosofía',50],['chemworld','Cavernas moleculares','🧬','Química',55],['finance','Mercado de las ideas','📈','Economía',60],
['academy','Academia de ingeniería','🛠️','Tecnología',65],['artworld','Galería de las vanguardias','🎨','Educación Plástica',70],['philosophy','Ágora de filósofos','🏛️','Filosofía',75],['cosmos','Observatorio del cosmos','🔭','Física',82],['matworld','Dimensión matemática','♾️','Matemáticas',90],['finalworld','Santuario del conocimiento','👑','Cultura general',99]
].map(([id,name,icon,subject,level])=>({id,name,icon,subject,level})));
missions.push(...[1,3,5,10,15,21].map(target=>({id:'boss-win-'+target,name:'Vence a '+target+' guardianes distintos',kind:'bossWins',target,coins:target*12})));

for(const [kind,label,targets] of [['correct','Respuestas correctas',[25,50,100,250,500,1000,2500,5000,10000]],['concepts','Conceptos aprendidos',[5,10,25,50,100,200,500]],['bossWins','Guardianes vencidos',[25,30,40,50]],['expeditions','Expediciones completadas',[5,15,30,60,100,200,300,500]]])for(const target of targets)missions.push({id:'academy-'+kind+'-'+target,name:target+' '+label.toLowerCase(),kind,target,coins:Math.min(250,Math.max(5,Math.round(target/4)))});

games.push(...advancedGames);

for(const [kind,label,targets] of [['captures','Huevos salvajes encontrados',[1,3,5,10,15,20,25,30]],['raidWins','Guardianes vencidos por equipos',[1,3,5,10,20,30,50]]])for(const target of targets)missions.push({id:'mastery-'+kind+'-'+target,name:target+' '+label.toLowerCase(),kind,target,coins:Math.min(250,10*target)});

for(const target of [1,3,5,10,20,50,100])missions.push({id:'trial15-'+target,name:target+' pruebas de dominio superadas',kind:'trials',target,coins:Math.min(50,target*2)});

for(const target of [3,10,25,50,100,200,400])missions.push({id:'challenge16-'+target,name:target+' conceptos demostrados sin pistas',kind:'challengeConcepts',target,coins:Math.min(60,target*2)});
