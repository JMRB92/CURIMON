// Banco Bachillerato 1.2: plantillas verificables y fichas conceptuales originales.
export const bachillerato=[];
let id=0;
function add(year,subject,area,topic,fact,prompt,answer,options=[],explanation='',difficulty=3){bachillerato.push({id:'bach12-'+(++id),course:year+'.º Bachillerato',stage:'Bachillerato',subject,area,topic,fact,prompt,answer,options,explanation:explanation||fact,type:options.length?'choice':'number',difficulty,source:'RD 243/2022 · orientación curricular; elaboración propia',review:'pending'});}
const num=(y,s,a,t,f,p,v,e)=>add(y,s,a,t,f,p,v,[],e);
for(let n=1;n<=40;n++){
let a=n+2,b=n%8+2,c=n%5+1;
num(1,'Matemáticas','Matemáticas I','Polinomios','El producto de dos raíces de x²−Sx+P=0 es P.','Si las raíces son '+a+' y '+b+', calcula el término independiente del polinomio mónico.',a*b,a+' × '+b+' = '+a*b);
num(1,'Matemáticas','Matemáticas I','Geometría analítica','La pendiente es la diferencia de ordenadas dividida entre la diferencia de abscisas.','Calcula la pendiente entre (0,'+a+') y ('+b+','+(a+b*c)+').',c,'Δy/Δx = '+b*c+'/'+b+' = '+c);
num(1,'Matemáticas','Matemáticas I','Probabilidad','La probabilidad de un suceso equiprobable es casos favorables entre casos posibles.','Una urna tiene '+a+' bolas rojas y '+b+' azules. Da la probabilidad de sacar roja como número decimal.',a/(a+b),'P = '+a+'/'+(a+b)+' (se acepta aproximación a ocho decimales).');
num(1,'Física','Física y Química','Cinemática','En MRUA, v=v₀+at.','Un móvil parte a '+a+' m/s y acelera '+b+' m/s² durante '+c+' s. Calcula v final (m/s).',a+b*c,a+' + '+b+' × '+c+' = '+(a+b*c));
num(1,'Física','Física y Química','Dinámica','F=ma para masa constante.','Una fuerza neta de '+a*b+' N actúa sobre '+b+' kg. Calcula la aceleración (m/s²).',a,'a=F/m='+a*b+'/'+b+'='+a);
num(1,'Física','Física y Química','Energía','La energía cinética es mv²/2.','Calcula la energía cinética en J de una masa de '+2*b+' kg a '+a+' m/s.',b*a*a,'Ec= '+2*b+' × '+a+'² / 2 = '+b*a*a);
num(1,'Química','Física y Química','Estequiometría','La cantidad de sustancia es n=m/M.','Una muestra tiene '+a*b+' g y masa molar '+b+' g/mol. ¿Cuántos mol contiene?',a,'n='+a*b+'/'+b+'='+a);
num(1,'Química','Física y Química','Disoluciones','La molaridad es moles por litro.','Disolvemos '+a*b+' mol hasta un volumen final de '+b+' L. Calcula la molaridad (mol/L).',a,'c=n/V='+a*b+'/'+b+'='+a);
num(1,'Tecnología','Tecnología e Ingeniería I','Mecanismos','En engranajes exteriores, los módulos de las velocidades angulares son inversamente proporcionales a los dientes.','Una rueda de '+10*b+' dientes gira a '+10*a+' rpm. La conducida tiene '+20*b+' dientes. ¿A cuántas rpm gira (módulo)?',5*a,'n₂=n₁·z₁/z₂='+5*a);
num(1,'Tecnología','Tecnología e Ingeniería I','Energía eléctrica','E=P·t.','Un motor de '+a+' W funciona '+b+' s. ¿Qué energía consume en J?',a*b,'E='+a+' × '+b+'='+a*b);
num(1,'Economía','Economía','Costes y beneficios','Beneficio = ingresos − costes.','Se venden '+a+' productos a '+(b+10)+' € cada uno. Los costes totales son '+a*b+' €. Calcula el beneficio (€).',10*a,'B='+a+'×'+(b+10)+'−'+a*b+'='+10*a);
num(1,'Economía','Economía','Interés simple','El interés simple es capital por tipo por tiempo.','Se depositan '+100*a+' € al '+b+' % anual simple durante '+c+' años. Calcula el interés (€).',a*b*c,'I='+100*a+'×'+b+'/100×'+c+'='+a*b*c);
num(2,'Matemáticas','Matemáticas II','Derivadas','La derivada de ax³+bx es 3ax²+b.','Para f(x)='+b+'x³+'+c+'x, calcula f′('+a+').',3*b*a*a+c,'f′=3·'+b+'·'+a+'²+'+c+' = '+(3*b*a*a+c));
num(2,'Matemáticas','Matemáticas II','Integrales','La integral de kx entre 0 y b es kb²/2.','Calcula la integral definida de '+2*b+'x entre 0 y '+a+'.',b*a*a,'['+b+'x²] de 0 a '+a+' = '+b*a*a);
num(2,'Matemáticas','Matemáticas II','Matrices','El determinante 2×2 es ad−bc.','Calcula det[['+a+','+b+'],['+c+','+(b+2)+']].',a*(b+2)-b*c,a+'×'+(b+2)+'−'+b+'×'+c+'='+(a*(b+2)-b*c));
num(2,'Matemáticas','Matemáticas Aplicadas a las CCSS II','Probabilidad','Para sucesos independientes, P(A∩B)=P(A)P(B).','P(A)='+a+'/100 y P(B)='+b+'/10. Expresa P(A∩B) en porcentaje.',a*b/10,'100 × '+a+'/100 × '+b+'/10 = '+a*b/10+' %');
num(2,'Física','Física','Ondas','v=λf.','Una onda tiene frecuencia '+a+' Hz y longitud de onda '+b+' m. Calcula la velocidad (m/s).',a*b,'v='+a+' × '+b+'='+a*b);
num(2,'Física','Física','Campo eléctrico','La fuerza sobre una carga en un campo uniforme cumple F=qE.','Una carga de '+a+' μC está en un campo de '+b*1000+' N/C. Calcula el módulo de F en mN.',a*b,'F='+a+'×10⁻⁶×'+b*1000+' N = '+a*b+' mN');
num(2,'Física','Física','Óptica','La potencia de una lente delgada es P=1/f, con f en metros.','Una lente convergente tiene distancia focal '+100/b+' cm. ¿Cuál es su potencia en dioptrías?',b,'P=1/('+1/b+')='+b);
num(2,'Química','Química','Equilibrio ácido-base','Para disoluciones ideales, pH=−log₁₀[H⁺].','Si [H⁺]=10⁻'+b+' mol/L, calcula pH.',b,'−log₁₀(10⁻'+b+')='+b);
num(2,'Química','Química','Cinética','Para una reacción de primer orden, velocidad = k[A].','Si k='+b+' s⁻¹ y [A]='+a+' mol/L, calcula la velocidad en mol/(L·s).',a*b,'v='+b+'×'+a+'='+a*b);
num(2,'Tecnología','Tecnología e Ingeniería II','Circuitos','En una resistencia óhmica, P=I²R.','Una resistencia de '+a+' Ω conduce '+b+' A. Calcula la potencia en W.',a*b*b,'P='+b+'²×'+a+'='+a*b*b);
num(2,'Tecnología','Tecnología e Ingeniería II','Control','El error de seguimiento es referencia menos salida.','La referencia es '+(a+b)+' unidades y la salida '+a+'. Calcula el error.',b,(a+b)+'−'+a+'='+b);
num(2,'Economía','Empresa y Diseño de Modelos de Negocio','Umbral de rentabilidad','El umbral de rentabilidad es costes fijos entre margen unitario.','Los costes fijos son '+a*b*10+' €, el precio '+(b+5)+' € y el coste variable 5 €. Calcula las unidades de equilibrio.',a*10,'Q='+a*b*10+'/'+b+'='+a*10);
num(2,'Economía','Empresa y Diseño de Modelos de Negocio','Productividad','Productividad = producción / recurso empleado.','Se fabrican '+a*b+' unidades en '+b+' horas. Calcula las unidades por hora.',a,'P='+a*b+'/'+b+'='+a);
}
const rows=[
[1,'Lengua','Lengua Castellana y Literatura I','Comunicación','Un texto argumentativo defiende una tesis mediante razones.','¿Qué elemento apoya la tesis?','Argumento','Rima','Acotación'],
[1,'Lengua','Lengua Castellana y Literatura I','Gramática','Una subordinada sustantiva puede funcionar como sujeto.','En «Me alegra que vengas», ¿qué función cumple «que vengas»?','Sujeto','Complemento directo','Vocativo'],
[1,'Lengua','Lengua Castellana y Literatura I','Literatura','El Cantar de mio Cid es un poema épico medieval.','¿A qué género pertenece?','Épica','Lírica renacentista','Teatro barroco'],
[1,'Lengua','Lengua Castellana y Literatura I','Literatura','El Lazarillo de Tormes presenta un protagonista de origen humilde.','¿Con qué género se relaciona?','Picaresca','Épica clásica','Tragedia griega'],
[1,'Inglés','Lengua Extranjera I','Gramática','The present perfect connects past events to the present.','Choose: I ___ this film already.','have seen','saw yesterday','seeing'],
[1,'Inglés','Lengua Extranjera I','Gramática','The second conditional describes hypothetical situations.','If I had time, I ___ travel.','would','will','am'],
[1,'Inglés','Lengua Extranjera I','Comunicación','However signals contrast.','Which connector expresses contrast?','However','Therefore','Moreover'],
[1,'Filosofía','Filosofía','Argumentación','Una falacia ad hominem ataca a la persona en vez del argumento.','¿Qué caracteriza esta falacia?','Atacar al interlocutor','Aportar evidencia','Definir términos'],
[1,'Filosofía','Filosofía','Epistemología','El empirismo destaca la experiencia sensible como fuente de conocimiento.','¿Qué fuente destaca el empirismo?','Experiencia','Autoridad política','Azar'],
[1,'Filosofía','Filosofía','Ética','La ética normativa estudia criterios para evaluar acciones.','¿Cuál es una pregunta ética normativa?','¿Qué deberíamos hacer?','¿Cuánto mide una mesa?','¿Cuál es el punto de fusión?'],
[1,'Historia','Historia del Mundo Contemporáneo','Revoluciones','La Revolución francesa comenzó en 1789.','¿En qué siglo comenzó?','XVIII','XVII','XX'],
[1,'Historia','Historia del Mundo Contemporáneo','Industrialización','La industrialización británica se apoyó en carbón y máquinas de vapor.','¿Qué tecnología se asocia a sus primeras fábricas?','Máquina de vapor','Microprocesador','Panel fotovoltaico'],
[1,'Historia','Historia del Mundo Contemporáneo','Orden mundial','La ONU se fundó en 1945 tras la Segunda Guerra Mundial.','¿Qué organismo se fundó entonces?','ONU','Sociedad de Naciones','OTAN'],
[1,'Biología','Biología, Geología y Ciencias Ambientales','Biomoléculas','Las enzimas aceleran reacciones sin consumirse de forma neta.','¿Qué función cumplen las enzimas?','Catálisis','Almacenamiento exclusivo de información','Transporte de luz'],
[1,'Biología','Biología, Geología y Ciencias Ambientales','Ecología','Los productores incorporan materia inorgánica a redes tróficas mediante autotrofía.','¿Qué organismo suele actuar como productor?','Alga fotosintética','Lobo','Hongo saprófito'],
[1,'Geología','Biología, Geología y Ciencias Ambientales','Tectónica','En límites divergentes se separan placas.','¿Dónde se genera corteza oceánica nueva?','Dorsales oceánicas','Fosas de subducción','Fallas transformantes'],
[1,'Educación Plástica','Dibujo Técnico I','Geometría','Las proyecciones ortogonales se realizan perpendicularmente al plano.','¿Qué relación tiene el rayo proyectante con el plano?','Perpendicular','Paralela','Tangente'],
[1,'Educación Plástica','Cultura Audiovisual','Lenguaje audiovisual','Un plano general sitúa al personaje en su entorno.','¿Qué plano muestra mejor el entorno?','Plano general','Primerísimo primer plano','Plano detalle'],
[1,'Música','Análisis Musical I','Lenguaje musical','Un compás 3/4 contiene tres tiempos de negra.','¿Cuántos tiempos de negra tiene?','Tres','Cuatro','Dos'],
[1,'Educación Física','Educación Física','Salud','El entrenamiento progresivo incrementa la carga gradualmente.','¿Qué principio ayuda a adaptar el organismo?','Progresión','Inmovilidad','Sobrecarga brusca'],
[1,'Digitalización','Competencia digital','Seguridad','La autenticación multifactor añade un segundo factor independiente.','¿Qué reduce el riesgo si se filtra la contraseña?','Segundo factor','Reutilizar contraseñas','Desactivar alertas'],
[1,'Inteligencia artificial','Inteligencia Artificial','Aprendizaje automático','Los datos de prueba se reservan para evaluar la generalización.','¿Qué conjunto no debe emplearse para ajustar el modelo?','Prueba','Entrenamiento','Validación para seleccionar hiperparámetros'],
[2,'Lengua','Lengua Castellana y Literatura II','Literatura','La Generación del 27 integró tradición y vanguardia.','¿Qué poeta pertenece a este grupo?','Federico García Lorca','Gonzalo de Berceo','Garcilaso de la Vega'],
[2,'Lengua','Lengua Castellana y Literatura II','Literatura','La novela tremendista representa ambientes duros y violencia social.','¿Qué obra de Camilo José Cela suele asociarse al tremendismo?','La familia de Pascual Duarte','La Celestina','El Quijote'],
[2,'Lengua','Lengua Castellana y Literatura II','Gramática','En «Se venden pisos», el verbo concuerda con el sujeto paciente.','¿Qué construcción es?','Pasiva refleja','Impersonal meteorológica','Vocativo'],
[2,'Inglés','Lengua Extranjera II','Gramática','Reported speech often shifts tense after a past reporting verb.','She said: “I am tired.” Choose the standard reported version.','She said she was tired.','She said I am tired.','She said she tired.'],
[2,'Inglés','Lengua Extranjera II','Gramática','The third conditional refers to an unreal past situation.','If I had studied, I ___ passed.','would have','will have','would'],
[2,'Filosofía','Historia de la Filosofía','Filosofía antigua','Platón distinguió el mundo sensible de las Ideas.','¿A qué filósofo se atribuye esta distinción?','Platón','Hume','Nietzsche'],
[2,'Filosofía','Historia de la Filosofía','Filosofía moderna','Kant estudió los límites y condiciones del conocimiento.','¿Qué obra es de Kant?','Crítica de la razón pura','República','Leviatán'],
[2,'Historia','Historia de España','Constitucionalismo','La Constitución de Cádiz se promulgó en 1812.','¿Qué constitución recibió el sobrenombre de La Pepa?','La de 1812','La de 1978','La de 1931'],
[2,'Historia','Historia de España','Siglo XX','La Segunda República española se proclamó en 1931.','¿En qué año se proclamó?','1931','1873','1978'],
[2,'Geografía','Geografía','Demografía','El saldo migratorio es inmigración menos emigración.','¿Qué indica un saldo migratorio positivo?','Más entradas que salidas','Más salidas que entradas','Más defunciones que nacimientos'],
[2,'Geografía','Geografía','Climatología','El clima mediterráneo suele tener sequía estival.','¿En qué estación es característica la sequía?','Verano','Invierno','Primavera'],
[2,'Biología','Biología','Genética','En ADN, adenina se aparea con timina.','¿Con qué base se aparea A en ADN?','Timina','Uracilo','Guanina'],
[2,'Biología','Biología','Metabolismo','El ciclo de Krebs en células eucariotas ocurre principalmente en la matriz mitocondrial.','¿Dónde tiene lugar?','Matriz mitocondrial','Núcleo','Lisosoma'],
[2,'Biología','Biología','Inmunología','Los linfocitos B pueden diferenciarse en células plasmáticas productoras de anticuerpos.','¿Qué células producen anticuerpos en gran cantidad?','Células plasmáticas','Eritrocitos','Osteocitos'],
[2,'Geología','Geología y Ciencias Ambientales','Rocas','El metamorfismo transforma rocas sin fusión completa.','¿Qué roca puede originarse por metamorfismo de caliza?','Mármol','Basalto','Obsidiana'],
[2,'Educación Plástica','Historia del Arte','Arte clásico','El Partenón es un templo griego de orden predominantemente dórico.','¿A qué civilización pertenece?','Griega','Romana medieval','Egipcia'],
[2,'Educación Plástica','Dibujo Técnico II','Sistemas de representación','Una sección representa la intersección de un objeto con un plano.','¿Qué permite visualizar una sección?','Geometría del corte','Solo el color','Solo el peso'],
[2,'Educación Plástica','Fundamentos Artísticos','Arte moderno','El cubismo representa formas desde múltiples perspectivas.','¿Qué movimiento se relaciona con Picasso y Braque?','Cubismo','Románico','Neoclasicismo'],
[2,'Música','Análisis Musical II','Formas musicales','La fuga desarrolla un tema mediante entradas contrapuntísticas.','¿Qué técnica es característica?','Imitación contrapuntística','Monodia sin acompañamiento','Ausencia de motivo'],
[2,'Economía','Empresa y Diseño de Modelos de Negocio','Financiación','El patrimonio neto es activo menos pasivo.','¿Qué representa el patrimonio neto?','Recursos propios netos','Toda la deuda','Ventas anuales'],
[2,'Tecnología','Tecnología e Ingeniería II','Automatización','Un sistema en lazo cerrado utiliza realimentación.','¿Qué distingue al lazo cerrado?','Mide la salida para corregir','No observa la salida','Carece de referencia']
];
for(const [y,s,a,t,f,p,correct,w1,w2] of rows){let opts=[correct,w1,w2];let k=id%3;[opts[0],opts[k]]=[opts[k],opts[0]];add(y,s,a,t,f,p,k,opts,f,2);}
