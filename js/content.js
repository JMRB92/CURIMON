import {reinforcement19} from './reinforcement19.js';
import {cases18} from './cases18.js';
import {workshop17} from './workshop17.js';
import {reasoning16} from './reasoning16.js';
import {data16} from './data16.js';
import {coverage15} from './coverage15.js';
import {newLibrary} from './library15.js';
import {assignArea} from './academy.js';
import {regional} from './regional-content.js';
import {depth} from './depth-content.js';
import {academyContent} from './academy-content.js';
import {sixth} from './sixth-content.js';
import {expansion} from './expansion-content.js';
import {bachillerato} from './bachillerato-content.js';
import {schoolContent} from './school-content.js';
import {curriculumSources} from './evolution.js';
import {expanded} from './expanded-content.js';
import {curriculum} from './curriculum.js';
// Contenido inicial ilustrativo. Ampliar por lotes, con revisión académica y referencias.
const q=(id,subject,fact,prompt,options,answer,explanation,source,extra={})=>({id,subject,fact,prompt,options,answer,explanation,source,difficulty:1,course:'1.º ESO',type:'choice',...extra});
export const content=[
q('bio01','Biología','Los pulpos tienen tres corazones. Dos bombean sangre hacia las branquias y uno al resto del cuerpo.','¿Cuántos corazones tiene un pulpo?',['Uno','Dos','Tres'],2,'Dos corazones sirven a las branquias y el tercero al resto del cuerpo.','Smithsonian Ocean / anatomía de cefalópodos'),
q('bio02','Biología','Las plantas utilizan luz, agua y dióxido de carbono para producir materia orgánica mediante la fotosíntesis.','¿Qué gas utilizan en la fotosíntesis?',['Oxígeno','Dióxido de carbono','Helio'],1,'El dióxido de carbono aporta carbono para formar azúcares.','Biología general'),
q('mat01','Matemáticas','El 20 % equivale a dividir una cantidad entre cinco.','¿Cuánto es el 20 % de 150?',[],30,'150 ÷ 5 = 30.','Aritmética',{type:'number'}),
q('mat02','Matemáticas','Un triángulo euclídeo tiene tres ángulos interiores cuya suma es 180°.','Dos ángulos miden 50° y 60°. ¿Cuánto mide el tercero?',[],70,'180 − 50 − 60 = 70°.','Geometría euclídea',{type:'number',difficulty:2}),
q('len01','Lengua','Las palabras esdrújulas llevan tilde siempre.','¿Cuál está escrita correctamente?',['Matematicas','Matemáticas','Matématicas'],1,'Matemáticas es esdrújula.','RAE / Ortografía'),
q('eng01','Inglés','En inglés, water significa agua.','Completa: I drink _____.',[],'water','Water significa agua.','Vocabulario básico',{type:'text'}),
q('geo01','Geografía','Portugal y España comparten la península ibérica.','¿Cuál es la capital de Portugal?',['Oporto','Lisboa','Coímbra'],1,'Lisboa es la capital de Portugal.','Geografía política'),
q('his01','Historia','La Edad Antigua precede a la Edad Media, que precede a la Edad Moderna.','Ordena de más antigua a más reciente.',['Edad Moderna','Edad Antigua','Edad Media'],[1,2,0],'Antigua → Media → Moderna.','Periodización histórica europea',{type:'order'}),
q('geo02','Geología','El magma que alcanza la superficie terrestre recibe el nombre de lava.','¿Cómo se llama el magma en la superficie?',['Lava','Granito','Arena'],0,'El magma en superficie se llama lava.','Geología general'),
q('phy01','Física','A una atmósfera de presión, el agua pura hierve aproximadamente a 100 °C.','¿A qué temperatura hierve en esas condiciones?',[],100,'El punto de ebullición depende de la presión.','Propiedades físicas del agua',{type:'number'}),
q('phy02','Física','En una balanza de brazos iguales, el equilibrio requiere igual masa a ambos lados.','Hay 3 kg a un lado. ¿Cuántos kg hacen falta al otro?',[],3,'Los brazos iguales requieren masas iguales.','Estática',{type:'number'}),
q('chem01','Química','H es el símbolo del hidrógeno y O el del oxígeno.','Relaciona símbolo y elemento.',['H','O'],[0,1],'H: hidrógeno; O: oxígeno.','Tabla periódica IUPAC',{type:'match',pairs:['Hidrógeno','Oxígeno']}),
q('tech01','Tecnología','Un circuito sencillo necesita un camino cerrado para que circule corriente.','¿Qué ocurre al abrir el interruptor de una lámpara?',['Se apaga','Brilla más','Nada cambia'],0,'Se interrumpe el camino de la corriente.','Electricidad básica'),
q('tech02','Tecnología','El triángulo es una figura muy utilizada para rigidizar estructuras articuladas.','¿Qué forma se usa para triangular una estructura?',['Círculo','Triángulo','Pentágono'],1,'La triangulación mejora la rigidez.','Estructuras'),
q('dig01','Digitalización','Una contraseña larga y única reduce el riesgo de reutilización de credenciales.','¿Es buena idea usar la misma contraseña en todas las webs?',['Verdadero','Falso'],1,'Usar claves diferentes limita el impacto de una filtración.','Buenas prácticas de seguridad',{type:'boolean'}),
q('dig02','Digitalización','En un cifrado César de desplazamiento +1, A se convierte en B.','Descifra BCD usando un desplazamiento de −1.',[],'abc','B→A, C→B, D→C.','Criptografía clásica',{type:'text'}),
q('dig03','Digitalización','Antes de compartir una noticia conviene comprobar su fuente y fecha.','¿Qué deberías hacer primero?',['Compartir sin leer','Comprobar la fuente','Creer cualquier captura'],1,'Verificar la procedencia evita difundir errores.','Alfabetización mediática'),
q('ai01','Inteligencia artificial','Un algoritmo es una secuencia ordenada de instrucciones.','Ordena los pasos para enseñar a un robot a recoger un objeto.',['Cerrar pinza','Acercar pinza','Localizar objeto'],[2,1,0],'Primero localizar, después acercar y finalmente agarrar.','Pensamiento computacional',{type:'order'}),
q('ef01','Educación Física','Durante el esfuerzo físico, la frecuencia cardíaca suele aumentar para satisfacer la demanda de oxígeno.','¿Qué suele ocurrir con el pulso durante el ejercicio?',['Aumenta','Se detiene','Siempre disminuye'],0,'El corazón bombea más sangre durante el esfuerzo.','Fisiología básica'),
q('mus01','Música','Una guitarra acústica produce sonido mediante cuerdas vibrantes.','¿A qué familia pertenece?',['Viento','Cuerda','Percusión'],1,'Sus cuerdas vibran para generar sonido.','Organología'),
q('art01','Educación Plástica','En el modelo RGB de luz, rojo y verde producen amarillo al mezclarse con intensidad adecuada.','¿Qué color resulta de mezclar luz roja y verde?',['Amarillo','Azul','Negro'],0,'RGB es un modelo aditivo de luz.','Teoría del color'),
q('eco01','Economía','El cambio de una compra es lo entregado menos el precio.','Pagas 10 € por algo que cuesta 6 €. ¿Qué cambio recibes?',[],4,'10 − 6 = 4 €.','Aritmética financiera',{type:'number'}),
q('fil01','Filosofía','Una afirmación no se vuelve verdadera únicamente porque muchas personas la crean.','¿La popularidad de una idea garantiza su verdad?',['Sí','No'],1,'Las afirmaciones deben examinarse con razones y evidencias.','Pensamiento crítico'),
q('gen01','Cultura general','Venus tarda más en girar sobre su eje que en completar una órbita alrededor del Sol.','¿Qué dura más en Venus?',['Su rotación sideral','Su órbita'],0,'Su rotación sideral dura aproximadamente 243 días terrestres; su órbita, 225.','NASA / Venus'),
q('bio03','Biología','Los mamíferos y las aves son grupos distintos de vertebrados.','Relaciona cada animal con su grupo.',['Delfín','Águila'],[0,1],'El delfín es mamífero y el águila es ave.','Zoología',{type:'match',pairs:['Mamífero','Ave']}),
q('tech03','Tecnología','En la recogida selectiva habitual en España, el contenedor azul se usa para papel y cartón y el verde para envases de vidrio.','Clasifica estos residuos.',['Caja de cartón','Botella de vidrio'],[0,1],'Cartón al azul; envase de vidrio al verde.','Recogida selectiva',{type:'match',pairs:['Azul','Verde']}),
q('bio04','Biología','Los animales se adaptan a distintos medios. Un pez, una abeja y una rana son ejemplos distintos.','Recuerda el orden de los tres animales.',['🐟','🐝','🐸'],[0,1,2],'Pez, abeja, rana.','Actividad de memoria',{type:'memory'}),
];
content.push(...curriculum);
export const gameContent={calc:'mat01',circuit:'tech01',chemical:'chem01',geo:'geo01',time:'his01',bridge:'tech02',cipher:'dig02',robot:'ai01',words:'eng01',balance:'phy02',animals:'bio03',recycle:'tech03',news:'dig03',market:'eco01',memory:'bio04'};

content.push(...expanded);

import {rcContent} from './rc-content.js';
content.push(...rcContent);

content.push(...schoolContent);const prompts=new Set(content.map(q=>q.course+'|'+q.prompt));for(const q of [...bachillerato,...expansion]){const key=q.course+'|'+q.prompt;if(!prompts.has(key)){content.push(q);prompts.add(key);}}for(const q of content){q.stage??=q.course.includes('Bach')?'Bachillerato':q.course.includes('ESO')?'ESO':q.course.includes('Primaria')?'Primaria':q.course==='Infantil'?'Infantil':'Complementario';q.area??=q.subject;q.curricularReference=curriculumSources[q.stage]||[];q.review??='pending';}
for(const q of content)if(q.course==='6.º Primaria')q.retiredForProgression=true;content.push(...sixth);

{const keys=new Set(content.map(q=>q.course+'|'+q.prompt));for(const q of academyContent){const key=q.course+'|'+q.prompt;if(!keys.has(key)){q.stage=q.course.includes('Bach')?'Bachillerato':'ESO';q.curricularReference=curriculumSources[q.stage]||[];content.push(q);keys.add(key);}}}

{const keys=new Set(content.map(q=>q.course+'|'+q.prompt));for(const q of depth){const key=q.course+'|'+q.prompt;if(!keys.has(key)){q.stage=q.course.includes('Bach')?'Bachillerato':'Primaria';q.curricularReference=curriculumSources[q.stage]||[];content.push(q);keys.add(key);}}}

{const keys=new Set(content.map(q=>q.course+'|'+q.prompt));for(const q of regional){const key=q.course+'|'+q.prompt;if(!keys.has(key)){content.push(q);keys.add(key);}}for(const q of content){q.area=assignArea(q);q.curricularReference=curriculumSources[q.stage]||[];}}

{const keys=new Set(content.map(q=>q.course+'|'+q.prompt));for(const q of newLibrary){const key=q.course+'|'+q.prompt;if(!keys.has(key)){q.stage=q.course.includes('Bach')?'Bachillerato':'Primaria';q.area=assignArea(q);q.curricularReference=curriculumSources[q.stage]||[];content.push(q);keys.add(key);}}}

{const keys=new Set(content.map(q=>q.course+'|'+q.prompt));for(const q of coverage15){const key=q.course+'|'+q.prompt;if(!keys.has(key)){q.stage=q.course.includes('Bach')?'Bachillerato':q.course.includes('ESO')?'ESO':'Primaria';q.area=assignArea(q);q.curricularReference=curriculumSources[q.stage]||[];content.push(q);keys.add(key);}}}

{const keys=new Set(content.map(q=>q.course+'|'+q.prompt));for(const q of [...reasoning16,...data16]){const key=q.course+'|'+q.prompt;if(!keys.has(key)){q.stage=q.course.includes('Bach')?'Bachillerato':q.course.includes('ESO')?'ESO':'Primaria';q.area=assignArea(q);q.curricularReference=curriculumSources[q.stage]||[];content.push(q);keys.add(key);}}}

{const keys=new Set(content.map(q=>q.course+'|'+q.prompt));for(const q of workshop17){const key=q.course+'|'+q.prompt;if(!keys.has(key)){q.stage=q.course.includes('Bach')?'Bachillerato':q.course.includes('ESO')?'ESO':'Primaria';q.area=assignArea(q);q.curricularReference=curriculumSources[q.stage]||[];content.push(q);keys.add(key);}}}

{const keys=new Set(content.map(q=>q.course+'|'+q.prompt));for(const q of cases18){const key=q.course+'|'+q.prompt;if(!keys.has(key)){q.stage=q.course.includes('Bach')?'Bachillerato':q.course.includes('ESO')?'ESO':'Primaria';q.area=assignArea(q);q.curricularReference=curriculumSources[q.stage]||[];content.push(q);keys.add(key);}}}

{const keys=new Set(content.map(q=>q.course+'|'+q.prompt));for(const q of reinforcement19){const key=q.course+'|'+q.prompt;if(!keys.has(key)){q.stage=q.course.includes('Bach')?'Bachillerato':q.course.includes('ESO')?'ESO':'Primaria';q.area=assignArea(q);q.curricularReference=curriculumSources[q.stage]||[];content.push(q);keys.add(key);}}}
