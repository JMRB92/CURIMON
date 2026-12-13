import {advancedVariants} from './advanced-games.js';
// No external dependencies. Untimed, deterministic correctness; randomized presentation.
import {extraVariants} from './extra-games.js';
const mix=a=>a.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const range=n=>Array.from({length:n},(_,i)=>i);
const select=(prompt,options,answer,explanation)=>({mode:'select',prompt,options,answer:[answer],explanation});
const sequence=(prompt,options,answer,explanation)=>({mode:'sequence',prompt,options,answer,explanation});
const multi=(prompt,options,answer,explanation)=>({mode:'multi',prompt,options,answer,explanation});
const num=()=>2+Math.floor(Math.random()*9);
// Integer-valued electrical challenges with varying topology and target.
const circuitQuestion=(level=23)=>{
  const r=num(), i=num(), t=num(), k=level<16?0:level<23?1+Math.floor(Math.random()*2):level<40?1+Math.floor(Math.random()*5):1+Math.floor(Math.random()*7);
  const a=2*r,v=4*r*i;
  const number=(prompt,value,unit,why)=>select(prompt,[value,value+r,value*2+1].map(x=>x+' '+unit),0,why);
  switch(k){
    case 0:return multi('Selecciona los elementos necesarios para encender una lámpara en un circuito cerrado.',['Pila','Cable conductor','Lámpara','Piedra','Esponja'],[0,1,2],'Una fuente, un camino conductor cerrado y una carga permiten circular corriente.');
    case 1:return number('Dos resistencias de '+r+' Ω y '+3*r+' Ω están en serie. ¿Cuál es la resistencia equivalente?',4*r,'Ω','En serie: R = '+r+' + '+3*r+' = '+4*r+' Ω.');
    case 2:return number('Dos resistencias iguales de '+a+' Ω están en paralelo. ¿Cuál es la resistencia equivalente?',r,'Ω','Dos resistencias iguales en paralelo equivalen a la mitad: '+a+' / 2 = '+r+' Ω.');
    case 3:return number('Una resistencia de '+r+' Ω está en serie con dos resistencias de '+a+' Ω en paralelo. Calcula la resistencia total.',2*r,'Ω','El paralelo equivale a '+r+' Ω; al sumar la resistencia en serie resultan '+2*r+' Ω.');
    case 4:return number('Una resistencia de '+4*r+' Ω se conecta a '+v+' V. ¿Qué intensidad circula?',i,'A','I = V / R = '+v+' / '+4*r+' = '+i+' A.');
    case 5:return number('Por una resistencia de '+r+' Ω circulan '+i+' A. ¿Qué tensión hay entre sus extremos?',r*i,'V','V = R · I = '+r+' × '+i+' = '+r*i+' V.');
    case 6:return number('Un receptor funciona a '+v+' V y consume '+i+' A. ¿Qué potencia tiene?',v*i,'W','P = V · I = '+v+' × '+i+' = '+v*i+' W.');
    default:return number('Una lámpara de '+r+' W funciona durante '+t+' horas. ¿Cuánta energía consume?',r*t,'Wh','E = P · t = '+r+' × '+t+' = '+r*t+' Wh.');
  }
};
const circuitQuiz=(level=23)=>{
 const q=circuitQuestion(level);
 const values=(q.prompt.match(/\d+\s*Ω/g)||[]).map(x=>parseInt(x,10));
 const topology=q.prompt.includes('en serie con')?'mixed':q.prompt.includes('en paralelo')?'parallel':q.prompt.includes('en serie')?'series':'single';
 return {...q,circuit:{topology,values,voltage:q.prompt.match(/\d+\s*V\b/)?.[0]||'',load:q.prompt.includes('lámpara')?'lamp':'resistor'},closed:false};
};
const pick=rows=>rows[Math.floor(Math.random()*rows.length)];
const variants={
calc:()=>{const a=num(),b=num(),ans=a*b;return select(`Atrapa el resultado: ${a} × ${b}`, [String(ans-2),String(ans),String(ans+1),String(ans+12)],1,`${a} × ${b} = ${ans}.`);},
circuit:circuitQuiz,
chemical:()=>{const [formula,atoms,wrong]=pick([['H₂O',['H₁','H₂','O'],'Na'],['CO₂',['C','O₁','O₂'],'N'],['NH₃',['N','H₁','H₂','H₃'],'Cl'],['CH₄',['C','H₁','H₂','H₃','H₄'],'O']]);return multi('Selecciona los átomos de '+formula+'.',[...atoms,wrong],range(atoms.length),formula+' contiene '+atoms.join(', ')+'.');},
geo:()=>{const rows=[['Italia','Roma'],['Francia','París'],['Portugal','Lisboa'],['Grecia','Atenas'],['Alemania','Berlín'],['Noruega','Oslo'],['Japón','Tokio'],['Canadá','Ottawa'],['Egipto','El Cairo'],['Argentina','Buenos Aires']];const [country,capital]=pick(rows);return select('¿Cuál es la capital de '+country+'?',[capital,...mix(rows.filter(x=>x[0]!==country)).slice(0,3).map(x=>x[1])],0,capital+' es la capital de '+country+'.');},
time:()=>{const events=[['Caída del Imperio romano de Occidente',476],['Llegada de Colón a América',1492],['Revolución francesa',1789],['Inicio de la Primera Guerra Mundial',1914],['Fin de la Segunda Guerra Mundial',1945],['Primer satélite artificial',1957],['Llegada a la Luna',1969],['Caída del Muro de Berlín',1989]];const rows=mix(events).slice(0,4);return sequence('Ordena los acontecimientos del más antiguo al más reciente.',rows.map(x=>x[0]),range(rows.length).sort((a,b)=>rows[a][1]-rows[b][1]),[...rows].sort((a,b)=>a[1]-b[1]).map(x=>x.join(' · ')).join(' → '));},
bridge:()=>{const [a,b,c,d,e]=mix(['A','B','C','D','E']);return multi('Elige las barras que cierran el triángulo entre '+[a,b,c].join(', ')+'.',[a+'—'+b,b+'—'+c,c+'—'+a,a+'—'+d,b+'—'+e],[0,1,2],'Las tres barras deben unir los tres vértices sin dejar huecos.');},
cipher:()=>{const words=['SOL','MAR','LUZ','PAN'];const w=words[Math.floor(Math.random()*words.length)];const coded=[...w].map(c=>String.fromCharCode(65+(c.charCodeAt(0)-64)%26)).join('');return sequence(`César +1: ${coded}. Retrocede una letra para descifrar.`,[...w,'X','Q'],[0,1,2],`La palabra es ${w}.`);},
robot:()=>{const blocks=pick([[2,6],[1,7],[3,5],[2,4],[4,6],[1,6]]);return {mode:'path',prompt:'Lleva el robot hasta la estrella sin pisar las rocas.',options:range(9).map(i=>i===0?'🤖':i===8?'⭐':blocks.includes(i)?'🪨':'▫️'),answer:[],explanation:'Planifica una ruta por casillas vecinas libres.',start:0,goal:8,blocks};},
words:()=>{const [word,meaning]=pick([['WATER','agua'],['HOUSE','casa'],['LIGHT','luz'],['PLANT','planta'],['BIRD','pájaro'],['CLOUD','nube']]);return sequence('Ordena las letras para escribir en inglés: '+meaning+'.',[...word],range(word.length),word+' significa '+meaning+'.');},
balance:()=>{const a=num();return select(`⚖️ Una balanza de brazos iguales tiene ${a} kg a la izquierda. Equilibra el otro lado.`,[`${a+1} kg`,`${a} kg`,`${a*2} kg`],1,'Con brazos iguales, las masas deben ser iguales.');},
animals:()=>{const [group,yes,no]=pick([['mamíferos',['Delfín','Murciélago','Elefante'],['Rana','Águila']],['aves',['Águila','Pingüino','Gorrión'],['Ballena','Lagarto']],['reptiles',['Tortuga','Cocodrilo','Lagarto'],['Sapo','Perro']],['anfibios',['Rana','Sapo','Salamandra'],['Serpiente','Paloma']]]);return multi('Selecciona los '+group+'.',[...yes,...no],[0,1,2],yes.join(', ')+' pertenecen a los '+group+'.');},
recycle:()=>{const [bin,yes,no]=pick([['azul',['Caja de cartón limpia','Periódico','Folio'],['Botella de vidrio','Lata']],['amarillo',['Lata de bebida','Botella de plástico','Brik de leche'],['Periódico','Tarro de vidrio']],['verde',['Botella de vidrio','Tarro de vidrio','Frasco de vidrio'],['Vaso de cerámica','Caja de cartón']]]);return multi('Selecciona los residuos del contenedor '+bin+'.',[...yes,...no],[0,1,2],yes.join(', ')+' van al contenedor '+bin+'.');},
news:()=>multi('Antes de compartir una noticia, selecciona las verificaciones útiles.',['Comprobar autor y fuente','Leer solo el titular','Comprobar la fecha','Contrastar con otras fuentes','Compartir por tener muchos likes'],[0,2,3],'Fuente, fecha y contraste permiten evaluar la información.'),
market:()=>{const a=num(),b=num(),total=a+b;return select(`🛒 Compras por ${a} € y ${b} €. ¿Cuánto pagas?`,[`${total+1} €`,`${total} €`,`${total-1} €`],1,`${a}+${b}=${total} €.`);},
memory:()=>{const icons=mix(['🐟','🐝','🐸','🦋','🐢']);return {mode:'memory',prompt:'Memoriza la secuencia de tres animales.',options:icons,answer:[0,1,2],explanation:'La práctica de recuperación ayuda a recordar información.'};}
};
export function newGame(id,level=23){const make=variants[id]||extraVariants[id]||advancedVariants[id];if(!make)return null;const g=make(level);return {...g,id,selected:[],position:g.start??0,steps:0,revealed:false,done:false,error:'',display:g.mode==='path'?range(g.options.length):mix(range(g.options.length))};}
export function choose(g,i){if(g.done||!Number.isInteger(i)||i<0||i>=g.options.length||(g.mode==='memory'&&!g.revealed))return;if(g.mode==='path'){const d=Math.abs(i-g.position);const adjacent=d===3||(d===1&&Math.floor(i/3)===Math.floor(g.position/3));if(!adjacent||g.blocks.includes(i)){g.error='Escoge una casilla vecina libre.';return;}g.position=i;g.steps++;g.error='';return;}if(g.mode==='select')g.selected=[i];else if(g.mode==='multi'){g.selected=g.selected.includes(i)?g.selected.filter(x=>x!==i):[...g.selected,i];}else if(!g.selected.includes(i)&&g.selected.length<g.answer.length)g.selected.push(i);g.error='';}
export function correct(g){if(g.mode==='path')return g.position===g.goal;if(g.id==='fraction')return g.selected.length===g.answer.length;const a=g.mode==='multi'?[...g.selected].sort((a,b)=>a-b):g.selected,b=g.mode==='multi'?[...g.answer].sort((a,b)=>a-b):g.answer;return a.length===b.length&&a.every((x,i)=>x===b[i]);}
