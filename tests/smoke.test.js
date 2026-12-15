import test from 'node:test';import assert from 'node:assert/strict';import * as R from '../js/evolution.js';import * as E from '../js/engine.js';import {content} from '../js/content.js';import {species} from '../js/species.js';
test('Banco y etapas',()=>{assert.equal(species.length,60);assert.ok(content.length>4303);assert.ok(content.every(E.validQuestion));for(const b of R.bands)assert.ok(content.filter(q=>R.allowed(q,b.min)).length>=10,b.name);assert.equal(new Set(content.map(q=>q.id)).size,content.length);});
test('Calendario y supervivencia',()=>{let s=E.fresh();E.setSchedule(s,'weekend',new Date(2026,11,4,12).getTime());let p={egg:false,needs:E.freshNeeds()};s.pets=[p];s.last=new Date(2026,11,4,12).getTime();E.tick(s,new Date(2026,11,7,12).getTime());assert.equal(p.needs.food,60);assert.equal(p.needs.water,50);assert.equal(p.needs.joy,70);});
test('Curva y puertas',()=>{assert.equal(R.xpCost(1),30);assert.equal(R.xpCost(99),40000);assert.equal(R.thresholds[100],662246);let p={egg:false,xp:R.thresholds[100],evolutions:[]};assert.equal(E.level(p),20);p.evolutions=[20,40,60,80,99];assert.equal(E.level(p),100);});
test('Las necesidades vacías bloquean la XP y su pérdida de vida se acumula', () => {
  const s = E.fresh();
  E.setSchedule(s, 'daily');
  const p = E.addEgg(s, 'nature');
  p.egg = false;
  p.needs = {food: 0, water: 0, joy: 25, energy: 100, health: 55};
  E.gain(s, p, 20, 0);
  assert.equal(p.xp, 0);
  R.consumeDay(p);
  assert.equal(p.needs.health, 30);
  R.consumeDay(p);
  assert.equal(p.needs.health, 0);
  assert.ok(p.hibernating);
  assert.equal(E.restore(p, 6, 10), false);
  assert.equal(E.restore(p, 7, 10), true);
  assert.deepEqual(p.needs, {health: 10, food: 35, water: 35, joy: 35, energy: 50});
  E.gain(s, p, 20, 0);
  assert.equal(p.xp, 0);
  Object.assign(p.needs, {food: 50, water: 50, joy: 50});
  E.gain(s, p, 20, 0);
  assert.equal(p.xp, 20);
});

test('Nueva partida y huevo',()=>{let s=E.fresh();assert.equal(s.schema,2);E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');for(let i=0;i<5;i++){let q=E.pickIncubation(p);assert.equal(q.course,'Primaria');assert.equal(q.difficulty,1);E.record(s,q,true);E.reward(s,p,q,{kind:'egg'});assert.equal(p.egg,i<4);}assert.equal(E.level(p),1);assert.ok(E.pick(s).course.includes('Primaria'));assert.throws(()=>E.addEgg(s,'nature'));});

test('Migración 1.1 a 1.2 conserva nivel',()=>{let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.egg=false;p.xp=R.previousThresholds[50]+300;p.evolutions=[20,40];delete s.progressionVersion;let m=E.normalize(s);assert.equal(E.level(m.pets[0]),50);assert.equal(m.progressionVersion,2);assert.equal(E.normalize(JSON.parse(JSON.stringify(m))).pets[0].xp,m.pets[0].xp);});
test('Ampliación Bachillerato',()=>{assert.ok(content.length>=11590);assert.ok(content.filter(q=>q.course==='1.º Bachillerato').length>=2244);assert.ok(content.filter(q=>q.course==='2.º Bachillerato').length>=3085);assert.equal(new Set(content.map(q=>q.id)).size,content.length);});

import * as B from '../js/battle.js';import {worlds} from '../js/catalog.js';import {expeditions} from '../js/exploration.js';
test('Aventuras y arena',()=>{assert.equal(worlds.length,30);assert.equal(expeditions.length,500);assert.equal(B.bosses.length,50);let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.egg=false;p.xp=R.thresholds[3];let b=B.begin(s,p,'sprout');assert.ok(b);assert.equal(p.needs.energy,85);while(!b.done){let q=B.question(s,b,'attack');assert.ok(q);B.answer(s,b,q,true);}assert.ok(b.win&&b.rewarded);let coins=s.coins;b=B.begin(s,p,'sprout');while(!b.done){let q=B.question(s,b,'attack');B.answer(s,b,q,true);}assert.ok(b.win&&!b.rewarded);assert.equal(s.coins,coins);assert.equal(p.needs.health,100);});

test('Tramos nuevos y banco de sexto',()=>{assert.equal(R.band(0).courses[0],'6.º Primaria');assert.equal(R.band(15).courses[0],'6.º Primaria');assert.equal(R.band(16).courses[0],'1.º ESO');assert.ok(content.filter(q=>R.allowed(q,1)).length>=407);assert.ok(content.filter(q=>R.allowed(q,1)).every(q=>q.course==='6.º Primaria'));});
test('Premios automáticos sin duplicados',()=>{let s=E.fresh();E.setSchedule(s,'daily');s.stats.discoveries=5;let before=s.coins;assert.ok(E.claimAll(s).length>0);assert.ok(s.coins>before);assert.equal(E.claimAll(s).length,0);});

import * as M from '../js/mastery.js';import * as A from '../js/academy.js';import * as MG from '../js/minigames.js';import * as S from '../js/storage.js';import {games} from '../js/catalog.js';
test('Catálogo de modalidades',()=>{assert.equal(new Set(A.bachSubjects.map(x=>x.route)).size,6);assert.ok(A.coverage(content,'2.º Bachillerato').length>20);});
test('Dominio y premios de cuidado',()=>{let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.egg=false;p.needs.food=40;let q=E.pick(s);E.record(s,q,true);E.reward(s,p,q,{kind:'care',item:'apple'});assert.equal(p.needs.food,45);assert.equal(M.report(p).total,1);E.record(s,q,true);E.reward(s,p,q,{kind:'care',item:'apple'});assert.equal(p.needs.food,45);assert.equal(M.report(p).total,1);});
test('Las cinco puertas admiten evolución hasta 100',()=>{for(const l of R.gates){let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.egg=false;p.xp=R.thresholds[l+1];p.evolutions=R.gates.filter(x=>x<l);let turns=0;while(E.level(p)===l&&turns++<100){let q=E.pick(s,{exclude:p.gateAnswers?.[l]||[],gate:true});assert.ok(q);E.record(s,q,true);E.reward(s,p,q,{kind:'gate'});}assert.equal(E.level(p),l+1);}});
test('Guardado conserva versión más reciente',()=>{assert.equal(S.newest({schema:2,pets:[],last:1},{schema:2,pets:[],saveRevision:2}).saveRevision,2);});
test('Carga y habilidad especial',()=>{let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.egg=false;p.xp=R.thresholds[12];let b=B.begin(s,p,'a-beacon');assert.ok(b);for(let i=0;i<2;i++){let q=B.question(s,b,'heal');B.answer(s,b,q,true);}assert.equal(b.specialCharge,2);let q=B.question(s,b,'special');B.answer(s,b,q,true);assert.equal(b.specialCharge,0);assert.ok(b.enemy<b.enemyMax);});
test('60 minijuegos: 100 partidas por cada uno',()=>{assert.equal(games.length,60);for(const game of games)for(let i=0;i<100;i++){let g=MG.newGame(game.id,1+i);assert.ok(g);if(g.mode==='path'){const queue=[[g.start]],seen=new Set([g.start]);let route;while(queue.length){const path=queue.shift(),at=path.at(-1);if(at===g.goal){route=path;break;}for(let n=0;n<9;n++){const d=Math.abs(n-at);if(!seen.has(n)&&!g.blocks.includes(n)&&(d===3||(d===1&&Math.floor(n/3)===Math.floor(at/3)))){seen.add(n);queue.push([...path,n]);}}}assert.ok(route,'Laberinto sin solución');for(const j of route.slice(1))MG.choose(g,j);}else if(g.mode==='circuit-action'){g.closed=g.action!=='open';g.broken=false;}else if(g.mode==='circuit-number'){g.input=String(g.value);}else{g.revealed=true;for(const j of g.answer)MG.choose(g,j);}assert.ok(MG.correct(g),game.id);}});
test('Recompensas de minijuego por nivel',()=>{let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.egg=false;assert.equal(E.miniReward(s,p,'adv-derivative','Matemáticas'),false);p.xp=R.thresholds[5];assert.ok(E.miniReward(s,p,'adv-discount','Matemáticas'));assert.equal(E.miniReward(s,p,'adv-discount','Matemáticas'),false);});

import * as W from '../js/wildlife.js';import * as T from '../js/skills.js';import {depth} from '../js/depth-content.js';import {validateDepth} from './depth-oracle.js';
test('1520 problemas de aplicación comprobados independientemente',()=>{assert.equal(validateDepth(depth),1520);});
test('Mapa de ESO y optativas',()=>{assert.equal(A.esoSubjects.length,59);assert.ok(A.esoSubjects.some(x=>x.course==='3.º ESO'&&x.name.startsWith('Extremestiza')));});
test('Capturas gratuitas, reserva y combate de equipo',()=>{let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.egg=false;p.xp=R.thresholds[21];p.evolutions=[20];s.expeditions={'exp-forest-4':{claimed:true,answers:[]}};let coins=s.coins;let [ally]=W.collectCaptures(s);assert.ok(ally.egg&&ally.reserve);assert.equal(s.coins,coins);assert.equal(W.collectCaptures(s).length,0);E.activate(s,ally.id);ally.egg=false;ally.xp=R.thresholds[16];E.activate(s,p.id);let b=B.beginTeam(s,p,'sprout');assert.equal(b.team.length,2);assert.equal(p.needs.energy,85);assert.equal(ally.needs.energy,85);assert.ok(B.switchMember(s,b,1));while(!b.done){let q=B.question(s,b,'attack');assert.ok(q);assert.ok(B.answer(s,b,q,true));}assert.ok(b.win&&b.rewarded);assert.equal(s.stats.raidWins,1);assert.equal(E.normalize(JSON.parse(JSON.stringify(s))).captures.forest.pet,ally.id);});
test('24 habilidades y 50 guardianes vencibles',()=>{assert.equal(T.skills.length,24);for(const boss of B.bosses){let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.egg=false;p.xp=R.thresholds[boss.level];p.evolutions=R.gates.filter(x=>x<boss.level);let b=B.begin(s,p,boss.id);assert.ok(b);while(!b.done){let mode=B.enemyIntent(b)==='charge'?'guard':b.specialCharge>=2?'special':'attack';let q=B.question(s,b,mode);assert.ok(q);B.answer(s,b,q,true);}assert.ok(b.win,boss.id);}});
test('Selección de copia válida y bloqueo de corrupción',()=>{let s=E.fresh();E.setSchedule(s,'daily');E.addEgg(s,'nature');assert.equal(S.selectValidated({schema:2,pets:[],saveRevision:9},{...s,saveRevision:8},E.normalize).pets.length,1);assert.throws(()=>S.selectValidated({schema:2,pets:[]},{unparsedSave:'{mal'},E.normalize));assert.equal(S.recoveryData().length,2);});
test('28 días de calendario para cada modo',()=>{for(const mode of ['daily','school','weekend']){let t=new Date(2026,10,30,12).getTime(),s=E.fresh();E.setSchedule(s,mode,t);let p=E.addEgg(s,'nature');p.egg=false;s.last=t;let count=0;for(let i=1;i<=28;i++){let day=new Date(2026,10,30+i,12).getTime();E.tick(s,day);if(R.dayActive(s.settings,day)){count++;assert.equal(p.needs.food,80);assert.equal(p.needs.water,75);p.needs=E.freshNeeds();}}assert.equal(count,{daily:28,school:20,weekend:8}[mode]);}});

import * as Q from '../js/trials.js';import {newLibrary} from '../js/library15.js';import {validateLibrary} from './library-oracle.js';
test('1200 variantes de biblioteca verificadas',()=>assert.equal(validateLibrary(newLibrary),1200));
test('Pruebas de dominio en todos los cursos y bonus único diario',()=>{for(const l of [1,16,31,41,51,61,81,99]){let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.egg=false;p.xp=R.thresholds[l];p.evolutions=R.gates.filter(x=>x<l);let t=Q.begin(s,p);assert.equal(t.questions.length,5);assert.equal(new Set(t.questions.map(id=>M.conceptKey(content.find(q=>q.id===id)))).size,5);while(!t.done){const q=Q.next(s,t);assert.ok(Q.answer(s,t,q,true));assert.equal(Q.answer(s,t,q,true),false);}assert.equal(t.correct,5);assert.ok(t.rewarded);t=Q.begin(s,p);while(!t.done)Q.answer(s,t,Q.next(s,t),true);assert.equal(t.rewarded,false);assert.equal(E.normalize(JSON.parse(JSON.stringify(s))).trialBest[t.course],5);}});
test('Misiones de conceptos automáticas, diversas y sin duplicados',()=>{assert.ok(E.allMissions.length>=490);assert.equal(new Set(E.allMissions.map(m=>m.id)).size,E.allMissions.length);let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.egg=false;let goal=E.academicMissions.find(g=>g.kind==='academic'&&g.course==='6.º Primaria'&&g.target===3);const qs=content.filter(q=>R.allowed(q,1)&&q.subject===goal.key.split('|')[1]);let seen=new Set();for(const q of qs){if(seen.has(M.conceptKey(q)))continue;seen.add(M.conceptKey(q));E.record(s,q,true,p);if(seen.size===3)break;}assert.equal(E.missionRows(s).find(g=>g.id===goal.id).progress,3);assert.ok(E.claimAll(s).some(m=>m.id===goal.id));assert.equal(E.claim(s,goal.id),false);});

import {coverage15} from '../js/coverage15.js';
test('Cada materia catalogada tiene al menos contenido inicial',()=>{for(const b of R.bands){const rows=A.coverage(content,b.courses[0]);assert.ok(rows.length>0);for(const m of rows)assert.ok(m.count>0,m.course+' '+m.name);}});
test('120 variantes de Matemáticas A y B comprobadas',()=>{let n=0;for(const q of coverage15.filter(q=>q.type==='number')){let a=q.prompt.match(/\d+/g).map(Number),v;switch(q.template){case 'Matemáticas A|Finanzas':v=a[0]*(1-a[1]/100);break;case 'Matemáticas A|Estadística':v=(a[0]+a[1]+a[2])/3;break;case 'Matemáticas B|Ecuaciones':v=a[2]/a[0]-a[1];break;case 'Matemáticas B|Funciones':v=a[0]*a[2]**2+a[1];break;default:assert.fail(q.template);}assert.ok(Math.abs(v-q.answer)<1e-8,q.prompt);n++;}assert.equal(n,120);});

import {reasoning16} from '../js/reasoning16.js';import {data16} from '../js/data16.js';
test('Discovery: 148 preguntas originales, 22 con tablas y cuatro opciones distintas',()=>{assert.equal(reasoning16.length,126);assert.equal(data16.length,22);for(const q of [...reasoning16,...data16]){assert.ok(E.validQuestion(q));assert.equal(new Set(q.options).size,4);assert.ok(q.explanation.includes(q.options[q.answer]));}for(const q of data16)assert.ok(q.visual.rows.every(r=>r.length===q.visual.headers.length));});
test('Bonus de conocimiento único, sin errores previos y sin reiniciar la partida',()=>{for(const [l,bonus] of [[1,10],[16,20],[41,30],[61,60],[81,80]]){let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.egg=false;p.xp=R.thresholds[l];p.evolutions=R.gates.filter(x=>x<l);let q=E.pick(s,{challenge:true});let xp=p.xp;E.record(s,q,true,p);assert.match(E.reward(s,p,q,{kind:'challenge',firstAttempt:true}),/XP extra/);assert.equal(p.xp-xp,R.rewardFor(q).xp+bonus);xp=p.xp;E.reward(s,p,q,{kind:'challenge',firstAttempt:true});assert.equal(p.xp,xp);const saved=E.normalize(JSON.parse(JSON.stringify(s)));assert.equal(saved.challengeBonuses[M.conceptKey(q)],true);let variant=content.find(x=>x.id!==q.id&&M.conceptKey(x)===M.conceptKey(q));if(variant){xp=p.xp;E.record(s,variant,true,p);E.reward(s,p,variant,{kind:'challenge',firstAttempt:true});assert.equal(p.xp-xp,R.rewardFor(variant).xp);}}let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.egg=false;let q=E.pick(s,{challenge:true});E.record(s,q,false,p);E.record(s,q,true,p);E.reward(s,p,q,{kind:'challenge',firstAttempt:false});assert.equal(s.challengeBonuses?.[M.conceptKey(q)],undefined);});
test('Mochila: uso directo sin desperdicio y sin consumo en descanso',()=>{let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.egg=false;p.needs.food=40;s.inventory.sandwich=1;assert.equal(E.useStockForNeed(s,p,'food').id,'sandwich');assert.equal(p.needs.food,50);assert.equal(s.inventory.sandwich,0);p.needs.food=96;s.inventory.apple=1;assert.equal(E.useStockForNeed(s,p,'food'),null);assert.equal(s.inventory.apple,1);p.needs.food=20;s.settings.paused=true;assert.equal(E.useStockForNeed(s,p,'food'),null);assert.equal(s.inventory.apple,1);});
test('Práctica temática y preguntas de interpretación',()=>{let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.egg=false;let q=E.pick(s,{area:'Matemáticas',topic:'Estadística'});assert.equal(q.area,'Matemáticas');assert.equal(q.topic,'Estadística');assert.equal(q.course,'6.º Primaria');});

import * as X from '../js/exploration.js';
test('Expediciones y guardianes priorizan conceptos distintos',()=>{let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.egg=false;p.xp=R.thresholds[10];let e=X.expeditions.find(x=>x.world==='forest'&&!x.previous);let q1=X.nextQuestion(s,e);X.completeStep(s,e,q1);let q2=X.nextQuestion(s,e);assert.notEqual(M.conceptKey(q1),M.conceptKey(q2));X.completeStep(s,e,q2);assert.ok(X.collect(s,p,e));assert.equal(X.collect(s,p,e),false);let b=B.begin(s,p,'sprout');let seen=new Set();while(!b.done){let q=B.question(s,b,'attack');assert.ok(q);assert.ok(!seen.has(M.conceptKey(q)));seen.add(M.conceptKey(q));B.answer(s,b,q,true);}assert.ok(b.win);});

import {workshop17} from '../js/workshop17.js';import {creatureArt} from '../js/art.js';import {families,items} from '../js/catalog.js';
test('80 talleres originales: relaciones, secuencias y conceptos independientes',()=>{assert.equal(workshop17.length,80);assert.equal(workshop17.filter(q=>q.type==='match').length,54);assert.equal(workshop17.filter(q=>q.type==='order').length,26);assert.equal(new Set(workshop17.map(M.conceptKey)).size,80);for(const q of workshop17){assert.ok(E.validQuestion(q));assert.equal(new Set(q.options).size,q.options.length);if(q.type==='match')assert.equal(new Set(q.pairs).size,q.pairs.length);assert.equal(R.rewardFor(q).xp,(q.difficulty===2?10:20)+5);}});
test('160 pruebas de dominio variadas, con retos estructurados en todas las etapas',()=>{for(const l of [1,16,31,41,51,61,81,99])for(let i=0;i<20;i++){let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.egg=false;p.xp=R.thresholds[l];p.evolutions=R.gates.filter(x=>x<l);let t=Q.begin(s,p);const qs=t.questions.map(id=>content.find(q=>q.id===id));assert.ok(['match','order','multi'].includes(qs[0].type));assert.equal(new Set(qs.map(M.conceptKey)).size,5);assert.ok(qs.every(q=>R.allowed(q,l)));while(!t.done)assert.ok(Q.answer(s,t,Q.next(s,t),true));assert.equal(t.correct,5);assert.ok(t.rewarded);}});
test('360 formas válidas y doce siluetas familiares distintas',()=>{const forms=new Set(),base=new Set();for(const sp of species)for(const l of [1,21,41,61,81,100]){const f=families.find(x=>x.id===sp.family),p={egg:false,species:sp.id,family:sp.family,branch:'Ciencia',needs:E.freshNeeds()};let svg=creatureArt(p,f,l,'Forma');assert.ok(svg.startsWith('<svg'));assert.ok(!/undefined|NaN/.test(svg));forms.add(svg);if(l===1&&sp.shape===0)base.add(svg.match(/<path d="([^"]+)" transform="translate\(100 111\)/)?.[1]);}assert.equal(forms.size,360);assert.equal(base.size,12);assert.ok(!base.has(undefined));});
test('Reanudar exploración no consume energía y no permite viajar gratis a otro mundo',()=>{let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.egg=false;assert.ok(E.visit(s,p,'forest'));assert.equal(p.needs.energy,90);p.needs.energy=0;assert.ok(E.visit(s,p,'forest'));assert.equal(p.needs.energy,0);assert.equal(E.visit(s,p,'math'),false);let saved=E.normalize(JSON.parse(JSON.stringify(s)));assert.equal(saved.pets[0].id,p.id);assert.equal(saved.pets[0].needs.energy,0);});

import {cases18} from '../js/cases18.js';
test('52 casos de selección múltiple: conjuntos exactos sin importar orden',()=>{assert.equal(cases18.length,52);assert.equal(new Set(cases18.map(M.conceptKey)).size,52);for(const q of cases18){assert.ok(E.validQuestion(q));assert.ok(E.answerCorrect(q,[...q.answer].reverse()));assert.equal(E.answerCorrect(q,[]),false);assert.equal(E.answerCorrect(q,[...q.answer,q.options.findIndex((_,i)=>!q.answer.includes(i))]),false);if(q.answer.length>1)assert.equal(E.answerCorrect(q,Array(q.answer.length).fill(q.answer[0])),false);assert.equal(E.validQuestion({...q,answer:[]}),false);}});
test('Repaso anterior registra dominio sin XP ni monedas y excluye cursos futuros',()=>{let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.egg=false;p.xp=R.thresholds[21];p.evolutions=[20];let q=cases18[0],future=cases18.find(q=>q.course==='2.º Bachillerato');E.record(s,q,true,p,true);assert.equal(M.report(p,'6.º Primaria').total,1);let xp=p.xp,cash=s.coins;E.reward(s,p,q,{kind:'review'});assert.equal(p.xp,xp);assert.equal(s.coins,cash);E.record(s,future,true,p,true);assert.equal(M.report(p,'2.º Bachillerato').total,0);s.learning[q.id].due=0;s.learning[future.id].due=0;assert.ok(E.dueReviews(s).some(x=>x.id===q.id));assert.ok(!E.dueReviews(s).some(x=>x.id===future.id));});
test('Reserva voluntaria y cinco roles de combate',()=>{let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.egg=false;p.xp=R.thresholds[21];p.evolutions=[20];let a=E.earnEgg(s,'nature-1','test');E.activate(s,a.id);a.egg=false;assert.ok(E.reservePet(s,a.id));assert.equal(E.pet(s).id,p.id);assert.equal(E.reservePet(s,p.id),false);E.activate(s,a.id);assert.ok(!a.reserve);const stats=[0,1,2,3,4].map(shape=>B.stats({...p,species:'nature-'+shape}));assert.equal(new Set(stats.map(x=>x.role)).size,5);assert.equal(stats[1].vitalidad,stats[0].vitalidad+1);assert.equal(stats[2].ataque,stats[0].ataque+1);assert.equal(stats[3].cura,stats[0].cura+1);assert.equal(B.begin(s,{...p,species:'nature-4',needs:E.freshNeeds()},'sprout').specialCharge,1);assert.equal(E.normalize(JSON.parse(JSON.stringify(s))).pets.length,2);});

import {reinforcement19} from '../js/reinforcement19.js';import {motifPath} from '../js/art.js';
test('Refuerzo: 121 entradas de catálogo con al menos cinco conceptos',()=>{let n=0;assert.equal(reinforcement19.length,110);assert.equal(new Set(reinforcement19.map(M.conceptKey)).size,110);for(const b of R.bands){const pool=content.filter(q=>R.allowed(q,b.min));for(const name of new Set(A.catalog.filter(m=>m.course===b.courses[0]).map(m=>m.name))){assert.ok(new Set(pool.filter(q=>q.area===name).map(M.conceptKey)).size>=5,b.name+' '+name);n++;}}assert.equal(n,121);});
test('Cada especie conserva su emblema individual a través de seis formas',()=>{const motifs=new Set();for(const sp of species){const p={family:sp.family,species:sp.id,egg:false,needs:E.freshNeeds(),branch:'Ciencia'},f=families.find(x=>x.id===sp.family);motifs.add(motifPath(p));for(const l of [1,21,41,61,81,100])assert.ok(creatureArt(p,f,l,'Forma').includes('data-species-mark="'+sp.id+'"'));}assert.equal(motifs.size,60);assert.ok(!motifs.has(''));});

import {incubationQuestions,INCUBATION_TARGET} from '../js/incubation.js';
test('Incubación conserva dos grietas antiguas y no repite preguntas',()=>{let s=E.fresh();E.setSchedule(s,'daily');let p=E.addEgg(s,'nature');p.cracks=2;p.incubated=['old-1','old-2'];s=E.normalize(JSON.parse(JSON.stringify(s)));p=E.pet(s);assert.equal(p.cracks,2);assert.equal(INCUBATION_TARGET,5);assert.ok(incubationQuestions.length>=100);assert.equal(new Set(incubationQuestions.map(q=>q.id)).size,incubationQuestions.length);assert.ok(incubationQuestions.every(q=>E.validQuestion(q)&&q.course==='Primaria'&&q.type==='choice'&&q.difficulty===1));const q=E.pickIncubation(p);E.reward(s,p,q,{kind:'egg'});E.reward(s,p,q,{kind:'egg'});assert.equal(p.cracks,3);assert.notEqual(E.pickIncubation(p).id,q.id);for(let i=0;i<2;i++)E.reward(s,p,E.pickIncubation(p),{kind:'egg'});assert.equal(p.egg,false);assert.equal(E.level(p),1);assert.equal(s.stats.hatched,1);assert.equal(E.normalize(s).pets[0].cracks,5);});

 test('R121: límite evolutivo conserva XP histórico y anuncia recompensa efectiva',()=>{const s=E.fresh();E.setSchedule(s,'daily');const p=E.addEgg(s,'nature');p.egg=false;p.xp=R.thresholds[21];const q=E.pick(s);const coins=s.coins;E.record(s,q,true,p);assert.match(E.reward(s,p,q,{kind:'learn'}),/\+0 XP/);assert.equal(p.xp,R.thresholds[21]);assert.ok(s.coins>coins);p.xp=R.thresholds[22];const old=p.xp;E.gain(s,p,15,0);assert.equal(p.xp,old);assert.equal(E.level(p),20);});

test('R122: cruce ABO alternativo conserva respuesta e identificador',()=>{const q=content.find(q=>q.id==='intensive-eso4-bio-c-212');assert.equal(q.answer,50);assert.match(q.prompt,/IᴬIᴮ.*IᴮIᴮ/);assert.equal(q.type,'number');});

test('R123: nivel independiente por criatura, premios únicos y descanso',()=>{const s=E.fresh();E.setSchedule(s,'daily');const a=E.addEgg(s,'nature');a.egg=false;a.xp=R.thresholds[21];a.evolutions=[20];s.coins=1000;const b=E.addEgg(s,'nature');b.egg=false;assert.equal(E.level(a),21);assert.equal(E.level(b),1);assert.equal(E.totalLevel(s),21);E.activate(s,b.id);const q=E.pick(s);assert.ok(R.allowed(q,1));const xp=b.xp;const cash=s.coins;E.record(s,q,true,b);E.reward(s,b,q,{kind:'learn'});assert.equal(b.xp-xp,R.rewardFor(q).xp);assert.equal(s.coins-cash,R.rewardFor(q).coins);const earned=b.xp,paid=s.coins;E.reward(s,b,q,{kind:'learn'});assert.equal(b.xp,earned);assert.equal(s.coins,paid);s.settings.paused=true;E.gain(s,b,100,100);assert.equal(b.xp,earned);assert.equal(s.coins,paid);assert.equal(E.level(a),21);});

test('R125: análisis teatral específico sin alternativas de género solapadas',()=>{const ids=["intensive-bach1-scene-q-147","intensive-bach1-scene-q-151","intensive-bach1-scene-q-155","intensive-bach1-scene-q-167","intensive-bach1-scene-q-171","intensive-bach1-scene-q-175","intensive-bach1-scene-q-179","intensive-bach1-scene-q-183","intensive-bach1-scene-q-187","intensive-bach1-scene-q-191","intensive-bach1-scene-q-195","intensive-bach1-scene-q-203","intensive-bach1-scene-q-207","intensive-bach1-scene-q-211","intensive-bach1-scene-q-219","intensive-bach1-scene-q-223","intensive-bach1-scene-q-239"];const rows=ids.map(id=>content.find(q=>q.id===id));assert.ok(rows.every(q=>q&&E.validQuestion(q)&&q.explanation.length>100&&!q.prompt.includes('modalidad describe mejor')));assert.equal(new Set(rows.map(q=>q.prompt)).size,17);});

test('Examen de reanimación en los cinco tramos sin cambiar el progreso', () => {
  for (const [level, length, passing] of [[1,10,7],[21,15,11],[41,20,14],[61,25,18],[81,30,21]]) {
    const s = E.fresh();
    E.setSchedule(s, 'daily');
    const p = E.addEgg(s, 'nature');
    p.egg = false;
    p.xp = R.thresholds[level];
    p.hibernating = true;
    p.needs.health = 0;
    p.evolutions = R.gates.filter(g => g < level);
    for (const count of [passing - 1, passing]) {
      const exam = Q.beginRevival(s, p);
      assert.equal(exam.questions.length, length);
      assert.equal(new Set(exam.questions).size, length);
      for (let index = 0; index < length; index++) {
        const question = Q.next(s, exam);
        assert.ok(R.allowed(question, level));
        assert.ok(Q.answerRevival(s, exam, question, index < count));
      }
      assert.equal(exam.revived, count === passing);
    }
    assert.equal(p.needs.health, 10);
    assert.equal(p.xp, R.thresholds[level]);
    assert.deepEqual(s.learning, {});
  }
});

test('La XP exige el mínimo de cada tramo en las tres necesidades', () => {
  for (const [level, minimum] of [[1,50],[20,50],[21,55],[40,55],[41,60],[60,60],[61,65],[80,65],[81,70],[100,70]]) {
    assert.equal(R.xpNeedMinimum(level), minimum);
    for (const key of ['food', 'water', 'joy']) {
      const pet = {egg: false, xp: R.thresholds[level], evolutions: R.gates.filter(g => g < level),
        needs: {health: 10, food: minimum, water: minimum, joy: minimum, energy: 0}};
      assert.deepEqual(R.needsBelowXpMinimum(pet), []);
      pet.needs[key]--;
      assert.deepEqual(R.needsBelowXpMinimum(pet), [key]);
    }
  }
});

test('Los cinco cuidados aplican +5, +10 y +20 tras 1, 2 y 4 aciertos', () => {
  for (const need of ['food','water','joy','energy','health']) {
    const s = E.fresh();
    E.setSchedule(s, 'daily');
    const p = E.addEgg(s, 'nature');
    p.egg = false;
    p.needs[need] = 1;
    let total = 1;
    const careItems = items.filter(item => item.need === need).sort((a,b) => a.value-b.value);
    assert.deepEqual(careItems.map(item => [item.value,item.tasks]), [[5,1],[10,2],[20,4]]);
    for (const [index, item] of careItems.entries()) {
      for (let i = 0; i < item.tasks; i++) {
        const q = E.pick(s, {care:true,item:item.id,exclude:p.careProgress?.[item.id]||[]});
        assert.equal(q.difficulty, index+1);
        const context = {kind:'care',item:item.id};
        const message = E.reward(s,p,q,context);
        assert.equal(Boolean(context.earned), i === item.tasks - 1);
        if (context.earned) assert.ok(message.includes('aplicado: +' + item.value));
        assert.equal(p.needs[need],total+(context.earned?item.value:0));
      }
      total += item.value;
    }
    assert.equal(p.needs[need],36);
  }
});

test('La colección se financia jugando, con hitos moderados y sin repetir premios', () => {
  const s = E.fresh();
  E.setSchedule(s, 'daily');
  const first = E.addEgg(s, 'nature');
  first.egg = false;
  const wanted = species.filter(entry => entry.id !== first.species);
  const collectionCost = wanted.reduce((sum, entry) =>
    sum + R.prices[families.find(family => family.id === entry.family).rarity], 0);
  const milestoneCoins = R.collectionRewards.reduce((sum, reward) => sum + reward.coins, 0);
  assert.equal(collectionCost, 12270);
  assert.equal(milestoneCoins, 950);
  assert.ok(milestoneCoins < collectionCost / 10);

  // Simulate a deliberately lean income (1 coin per 50 XP of activity versus
  // 1/5, 2/10 or 4/20 on an eligible correct academic question).
  while (E.level(first) < 100) {
    if (R.gateReady(first)) first.evolutions.push(E.level(first));
    else E.gain(s, first, 50, 1);
  }
  assert.ok(s.coins >= collectionCost);
  assert.equal(E.claimAll(s).filter(reward => reward.id.startsWith('collection-level-')).length, 5);
  assert.equal(E.claimAll(s).length, 0);
  for (const entry of wanted) assert.equal(E.addEgg(s, entry.family, entry.id).species, entry.id);
  assert.equal(new Set(s.pets.map(pet => pet.species)).size, 60);
  const before = s.coins;
  assert.ok(E.buy(s, 'leaf'));
  assert.ok(E.buy(s, 'plant'));
  const paid = items.filter(item => ['leaf','plant'].includes(item.id)).reduce((sum,item) => sum+item.price,0);
  assert.equal(s.coins, before-paid);
  const loaded = E.normalize(JSON.parse(JSON.stringify(s)));
  assert.equal(loaded.coins, before-paid);
  assert.equal(loaded.inventory.leaf, 1);
  assert.equal(loaded.inventory.plant, 1);
  assert.equal(E.claimAll(loaded).length, 0);
  assert.equal(E.buy(loaded, 'leaf'), false);
  assert.equal(loaded.coins, before-paid);
});

test('El refuerzo visual empieza en nivel 41 y distingue las cuatro formas superiores', () => {
  for (const entry of species) {
    const family = families.find(row => row.id === entry.family);
    const pet = {family: entry.family, species: entry.id, needs: E.freshNeeds()};
    for (const level of [1, 21, 41, 61, 81, 100]) {
      const sprite = creatureArt(pet, family, level, 'Forma');
      assert.ok(sprite.includes('data-species-mark="' + entry.id + '"'));
      if (level < 41) assert.ok(!sprite.includes('data-evolved-tier'));
      else assert.ok(sprite.includes('data-evolved-tier="' + level + '"'));
    }
  }
});

test('Electricidad alterna interruptores, reparación y secuencias desde el nivel inicial', () => {
  const games = Array.from({length:12}, (_, round) => MG.newGame('circuit', 1, round));
  assert.equal(new Set(games.map(game => game.prompt)).size, 12);
  assert.equal(MG.newGame('circuit',1,12).prompt, games[0].prompt);
  assert.deepEqual(games.slice(0,3).map(g=>g.mode),['circuit-action','circuit-action','sequence']);
  for (const game of games) {
    assert.equal(MG.correct(game),false,game.prompt);
    if(game.mode==='circuit-action'){
      game.closed=game.action!=='open';
      game.broken=false;
    }else{
      for (const index of game.answer) MG.choose(game,index);
    }
    assert.ok(MG.correct(game),game.prompt);
  }
  for (const [level,count] of [[16,2],[23,5],[40,7]]) {
    for(let round=12;round<12+count;round++){
      const game=MG.newGame('circuit',level,round);
      assert.equal(game.mode,'circuit-number');
      assert.equal(game.options.length,0);
      assert.equal(MG.correct(game),false);
      game.input=String(game.value);
      assert.ok(MG.correct(game));
    }
  }
});

test('Los fallos no dan recuperación, experiencia, monedas ni progreso en los cinco cuidados',()=>{
  for(const need of ['food','water','joy','energy','health']){
    for(const item of items.filter(x=>x.type==='care'&&x.need===need)){
      const s=E.fresh();E.setSchedule(s,'daily');const p=E.addEgg(s,'nature');p.egg=false;p.needs[need]=40;
      const snapshot=()=>JSON.stringify([p.needs,p.careProgress,p.xp,s.coins,s.inventory,s.stats,s.discoveries]);
      const before=snapshot();
      const q=E.pick(s,{care:true,item:item.id});
      const wrong=Array.isArray(q.answer)?[]:q.type==='text'?'Respuesta deliberadamente incorrecta':Number(q.answer)+100000;
      assert.deepEqual(E.answerCare(s,p,q,wrong,item.id),{correct:false,reward:'',earned:false});
      assert.equal(snapshot(),before);
      assert.equal(s.learning[q.id].attempts,1);
      const restored=E.normalize(JSON.parse(JSON.stringify(s)));
      assert.equal(E.answerCare(s,p,q,q.answer,item.id),null);
      assert.equal(E.answerCare(restored,E.pet(restored),q,q.answer,item.id),null);
      assert.notEqual(E.pick(s,{care:true,item:item.id})?.id,q.id);
      for(let i=0;i<item.tasks;i++){
        const next=E.pick(s,{care:true,item:item.id,exclude:p.careProgress[item.id]||[]});
        const result=E.answerCare(s,p,next,next.answer,item.id);
        assert.equal(result.correct,true);
        assert.equal(result.earned,i===item.tasks-1);
        assert.equal(p.needs[need],40+(result.earned?item.value:0));
        assert.equal(E.answerCare(s,p,next,next.answer,item.id),null);
      }
    }
  }
});

test('Aprendizaje, retos y repaso no premian fallos ni repetir la respuesta revelada el mismo día',()=>{
  for(const kind of ['learn','challenge','review']){
    const s=E.fresh();E.setSchedule(s,'daily');const p=E.addEgg(s,'nature');p.egg=false;
    const q=E.pick(s,{xpQuiz:true,challenge:kind==='challenge'});
    const wrong=Array.isArray(q.answer)?[]:q.type==='text'?'Respuesta deliberadamente incorrecta':Number(q.answer)+100000;
    const snapshot=()=>JSON.stringify([p.xp,s.coins,s.stats,s.discoveries,p.knowledge,p.needs]);
    const before=snapshot();
    assert.deepEqual(E.answerXpQuestion(s,p,q,wrong,kind),{correct:false,reward:''});
    assert.equal(snapshot(),before);
    assert.ok(E.xpQuestionMissed(s,q));
    for(const mode of ['learn','challenge','review'])assert.equal(E.answerXpQuestion(s,p,q,q.answer,mode),null);
    const restored=E.normalize(JSON.parse(JSON.stringify(s)));
    assert.equal(E.answerXpQuestion(restored,E.pet(restored),q,q.answer,kind),null);
    const next=E.pick(s,{xpQuiz:true,challenge:kind==='challenge'});
    assert.notEqual(next.id,q.id);
    assert.equal(E.answerXpQuestion(s,p,next,next.answer,kind).correct,true);
    assert.ok(p.xp>0&&s.coins>0);
  }
});
