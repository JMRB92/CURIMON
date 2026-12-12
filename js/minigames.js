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
const circuitQuiz=()=>{
  const r=num(), i=num(), t=num(), k=Math.floor(Math.random()*8);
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
const variants={
calc:()=>{const a=num(),b=num(),ans=a*b;return select(`Atrapa el resultado: ${a} × ${b}`, [String(ans-2),String(ans),String(ans+1),String(ans+12)],1,`${a} × ${b} = ${ans}.`);},
circuit:circuitQuiz,
chemical:()=>multi('Selecciona los dos hidrógenos y el oxígeno de una molécula de agua.',['H₁','O','H₂','Na'],[0,2,1],'H₂O contiene dos hidrógenos y un oxígeno; el orden de los dos H es intercambiable en la molécula.'),
geo:()=>select('Viaja a la capital de Italia.',['🇫🇷 París','🇮🇹 Roma','🇵🇹 Lisboa','🇬🇷 Atenas'],1,'Roma es la capital italiana.'),
time:()=>sequence('Ordena los acontecimientos de más antiguo a más reciente.',['Llegada del ser humano a la Luna (1969)','Invención de la imprenta europea (siglo XV)','Inicio de la Primera Guerra Mundial (1914)','Caída del Imperio romano de Occidente (476)'],[3,1,2,0],'476 → siglo XV → 1914 → 1969.'),
bridge:()=>multi('Elige las barras que cierran un triángulo entre A, B y C.',['A—B','B—C','C—A','A—D','B—E'],[0,1,2],'Tres lados unidos forman un triángulo rígido ideal.'),
cipher:()=>{const words=['SOL','MAR','LUZ','PAN'];const w=words[Math.floor(Math.random()*words.length)];const coded=[...w].map(c=>String.fromCharCode(65+(c.charCodeAt(0)-64)%26)).join('');return sequence(`César +1: ${coded}. Retrocede una letra para descifrar.`,[...w,'X','Q'],[0,1,2],`La palabra es ${w}.`);},
robot:()=>({mode:'path',prompt:'Lleva al robot hasta la estrella sin pisar las rocas.',options:['🤖','▫️','🪨','▫️','▫️','▫️','🪨','▫️','⭐'],answer:[],explanation:'Planificar una ruta es construir un algoritmo de movimientos.',start:0,goal:8,blocks:[2,6]}),
words:()=>sequence('Ordena las letras para escribir WATER (agua).',['T','A','W','R','E'],[2,1,0,4,3],'Water significa agua.'),
balance:()=>{const a=num();return select(`⚖️ Una balanza de brazos iguales tiene ${a} kg a la izquierda. Equilibra el otro lado.`,[`${a+1} kg`,`${a} kg`,`${a*2} kg`],1,'Con brazos iguales, las masas deben ser iguales.');},
animals:()=>multi('Selecciona todos los mamíferos.',['🐬 Delfín','🐸 Rana','🦇 Murciélago','🦅 Águila','🐘 Elefante'],[0,2,4],'Delfines, murciélagos y elefantes son mamíferos.'),
recycle:()=>multi('Selecciona los residuos de papel y cartón para el contenedor azul.',['📦 Caja','🍾 Botella de vidrio','📰 Periódico','🥫 Lata','📄 Folio'],[0,2,4],'Papel y cartón limpios se depositan habitualmente en el azul.'),
news:()=>multi('Antes de compartir una noticia, selecciona las verificaciones útiles.',['Comprobar autor y fuente','Leer solo el titular','Comprobar la fecha','Contrastar con otras fuentes','Compartir por tener muchos likes'],[0,2,3],'Fuente, fecha y contraste permiten evaluar la información.'),
market:()=>{const a=num(),b=num(),total=a+b;return select(`🛒 Compras por ${a} € y ${b} €. ¿Cuánto pagas?`,[`${total+1} €`,`${total} €`,`${total-1} €`],1,`${a}+${b}=${total} €.`);},
memory:()=>{const icons=mix(['🐟','🐝','🐸','🦋','🐢']);return {mode:'memory',prompt:'Memoriza la secuencia de tres animales.',options:icons,answer:[0,1,2],explanation:'La práctica de recuperación ayuda a recordar información.'};}
};
export function newGame(id){const make=variants[id]||extraVariants[id]||advancedVariants[id];if(!make)return null;const g=make();return {...g,id,selected:[],position:g.start??0,steps:0,revealed:false,done:false,error:'',display:g.mode==='path'?range(g.options.length):mix(range(g.options.length))};}
export function choose(g,i){if(g.done||!Number.isInteger(i)||i<0||i>=g.options.length||(g.mode==='memory'&&!g.revealed))return;if(g.mode==='path'){const d=Math.abs(i-g.position);const adjacent=d===3||(d===1&&Math.floor(i/3)===Math.floor(g.position/3));if(!adjacent||g.blocks.includes(i)){g.error='Escoge una casilla vecina libre.';return;}g.position=i;g.steps++;g.error='';return;}if(g.mode==='select')g.selected=[i];else if(g.mode==='multi'){g.selected=g.selected.includes(i)?g.selected.filter(x=>x!==i):[...g.selected,i];}else if(!g.selected.includes(i)&&g.selected.length<g.answer.length)g.selected.push(i);g.error='';}
export function correct(g){if(g.mode==='path')return g.position===g.goal;if(g.id==='fraction')return g.selected.length===g.answer.length;const a=g.mode==='multi'?[...g.selected].sort((a,b)=>a-b):g.selected,b=g.mode==='multi'?[...g.answer].sort((a,b)=>a-b):g.answer;return a.length===b.length&&a.every((x,i)=>x===b[i]);}
