import {displayArea} from './academy.js';
import {INCUBATION_TARGET,incubationQuestions} from './incubation.js';
import * as G from './goals.js';
import * as M from './mastery.js';
import * as R from './evolution.js';
import {speciesFor,species} from './species.js';import {families,needs,items,stages,worlds,missions,subjects,courses,affinityMap,games} from './catalog.js';import {content} from './content.js';
import {PROMOTIONAL_CODES} from './promo-codes.js';
export const uid=()=>globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random().toString(36).slice(2)}`;
export const clamp=n=>Math.min(100,Math.max(0,Number(n)||0));export const freshNeeds=()=>Object.fromEntries(Object.keys(needs).map(k=>[k,100]));
export const fresh=()=>({schema:2,progressionVersion:2,profile:{name:'',course:'Cultura general',subjects:[],difficulty:1},settings:{mode:'daily',configured:false,paused:false,pending:null,days:[0,6],start:0,end:24,minutes:10},coins:0,pets:[],active:null,inventory:{},discoveries:{},learning:{},claimed:[],stats:{cares:0,games:0,worldVisits:0,hatched:0,discoveries:0},visited:[],teacher:{groups:[],questions:[],assignments:[],completed:[]},promoCodesRedeemed:[],last:Date.now(),sessionSeconds:0,day:new Date().toDateString()});
export const family=p=>families.find(x=>x.id===p.family)||families[0];export const pet=s=>s.pets.find(x=>x.id===s.active)||s.pets[0];export const level=R.cappedLevel;export const stage=p=>[...stages].reverse().find(x=>level(p)>=x.level)||stages[0];export const totalLevel=s=>Math.max(0,...s.pets.map(level));
export function addEgg(s,id,speciesId){const f=families.find(x=>x.id===id);const sp=species.find(x=>x.id===speciesId&&x.family===id)||species.find(x=>x.family===id);if(!f)throw Error('Familia desconocida');if(!s.settings.configured)throw Error('Elige primero tus días de juego.');if(s.pets.length&&!R.dayActive(s.settings,Date.now()))throw Error('Hoy es un día de descanso.');if(!eggAvailable(s,id))throw Error('Todavía no has desbloqueado este huevo.');if(!sp||totalLevel(s)<sp.level)throw Error('Especie todavía bloqueada');const cost=s.pets.length?R.prices[f.rarity]:0;if(s.coins<cost)throw Error('Necesitas '+cost+' CURICOINS.');s.coins-=cost;const p={reserve:s.pets.filter(x=>!x.reserve).length>=R.activeLimit(totalLevel(s)),hibernating:false,evolutions:[],gateAnswers:{},careProgress:{},recovery:[],id:uid(),family:id,species:sp.id,name:sp.name,egg:true,cracks:0,xp:0,needs:freshNeeds(),knowledge:{},clothes:null,decor:null,world:'forest',sleep:false};s.pets.push(p);activate(s,p.id);return p;}
export function gain(s,p,xp,coins,subject){if(!R.dayActive(s.settings,Date.now())||!p||p.egg||p.reserve||p.hibernating)return '';const before=level(p);const nextGate=R.gates.find(g=>!p.evolutions?.includes(g))??99;const limit=R.thresholds[nextGate+1];const current=Math.max(0,Number(p.xp)||0);p.xp=Math.max(current,Math.min(limit,current+(R.needsBelowXpMinimum(p).length?0:Math.max(0,Number(xp)||0))));if(subject)p.knowledge[subject]=(p.knowledge[subject]||0)+1;s.coins+=Math.max(0,Number(coins)||0);return level(p)>before?'¡Nivel '+level(p)+'!':'';}
export function discover(s,q){const d=s.discoveries[q.id]??={at:Date.now(),favorite:false,counted:false};if(R.dayActive(s.settings,Date.now())&&!d.counted){d.counted=true;s.stats.discoveries++;}}
export function record(s,q,correct,actor=pet(s),review=false){const r=s.learning[q.id]||{attempts:0,correct:0,streak:0,due:0};r.attempts++;r.updated=Date.now();if(correct){r.correct++;r.streak++;r.due=Date.now()+86400000*Math.min(30,2**Math.min(5,r.streak-1));}else{r.streak=0;r.due=Date.now();}s.learning[q.id]=r;if(correct&&R.dayActive(s.settings,Date.now())){const a=actor;if(a&&!a.egg&&!a.reserve&&!a.hibernating&&(review?R.canReview(q,level(a)):R.allowed(q,level(a)))){if(M.note(s,a,q,true,review))s.stats.concepts=Object.values(s.pets).reduce((n,p)=>n+M.report(p).total,0);if(!r.countedCorrect){s.stats.correct=(s.stats.correct||0)+1;r.countedCorrect=true;}}}}
export const academicMissions=G.createGoals(content);
export const allMissions=[...missions,...academicMissions];
const missionMap=new Map(allMissions.map(m=>[m.id,m]));
export const missionRows=s=>{const counts=G.academicCounts(s),claimed=new Set(s.claimed);return allMissions.map(m=>({...m,progress:G.goalProgress(s,m,counts),claimed:claimed.has(m.id)}));};
export const bank=s=>s.teacher.questions.length?[...content,...s.teacher.questions]:content;
export function pick(s,{subject,type,exclude=[],care=false,item=null,area=null,gate=false,actor=null,challenge=false,topic=null,excludeConcepts=[]}={}){const p=actor||pet(s),l=level(p),excluded=new Set(exclude),concepts=new Set(excludeConcepts);let pool=bank(s).filter(q=>R.allowed(q,l)&&!excluded.has(q.id)&&!concepts.has(M.conceptKey(q))&&(!subject||q.subject===subject)&&(!type||q.type===type)&&(!area||displayArea(q)===area||q.area===area)&&(!topic||q.topic===topic)&&(!challenge||['choice','boolean','number','text','order','match','multi'].includes(q.type)));if(!pool.length)return undefined;if(gate){const records=p?.gateTopics?.[l]||[];const unused=pool.filter(q=>!records.some(r=>r.key===M.conceptKey(q)));if(unused.length)pool=unused;const subjectsUsed=new Set(records.map(r=>r.subject));const other=pool.filter(q=>!subjectsUsed.has(q.subject));if(other.length&&subjectsUsed.size<M.requiredSubjects(l))pool=other;}if(challenge){const fresh=pool.filter(q=>!s.challengeBonuses?.[M.conceptKey(q)]&&(!s.learning[q.id]?.lastReward||Date.now()-s.learning[q.id].lastReward>=86400000));if(fresh.length)pool=fresh;}if(item){const day=R.dayKey(Date.now());pool=pool.filter(q=>s.learning[q.id]?.careAttemptDay!==day&&s.learning[q.id]?.careRewards?.[item]!==day);if(!pool.length)return undefined;const tier=R.careDifficulty(item);if(tier){const distance=Math.min(...pool.map(q=>Math.abs((q.difficulty||1)-tier)));pool=pool.filter(q=>Math.abs((q.difficulty||1)-tier)===distance);}}let eligible=pool.filter(q=>!s.learning[q.id]?.lastReward||Date.now()-s.learning[q.id].lastReward>=86400000);if(eligible.length)pool=eligible;if(!subject&&!area){const groupOf=gate?q=>q.subject:displayArea;const groups=[...new Set(pool.map(groupOf))];const chosen=groups[Math.floor(Math.random()*groups.length)];pool=pool.filter(q=>groupOf(q)===chosen);}const now=Date.now(),desired=M.desiredDifficulty(s,p);const preferred=pool.filter(q=>!s.learning[q.id]||s.learning[q.id].due<=now);if(preferred.length)pool=preferred;const grouped=new Map(),day=R.dayKey(now);for(const q of pool){const key=M.conceptKey(q),t=s.learning[q.id],history=p?.academic?.[key];let score=M.questionScore(q,t,now)+Math.abs((q.difficulty||1)-desired)*1.3+(history?.last===day?2:0)+Math.min(2,history?.correct||0)*.35;const prev=grouped.get(key);if(!prev||score<prev.score||score===prev.score&&Math.random()<.5)grouped.set(key,{q,score});}let bestScore=Infinity;for(const v of grouped.values())bestScore=Math.min(bestScore,v.score);const best=[...grouped.values()].filter(v=>v.score<=bestScore+.7);return best[Math.floor(Math.random()*best.length)]?.q;}
export function reward(s,p,q,context){discover(s,q);const r=s.learning[q.id]||(s.learning[q.id]={attempts:1,correct:1,streak:1,due:Date.now()});if(!R.dayActive(s.settings,Date.now()))return 'Visita de descanso: aprendizaje sin recompensas.';if(!p||p.reserve)return 'Activa una criatura para obtener recompensas.';if(context.kind==='egg'&&p.egg){p.incubated??=[];if(p.incubated.includes(q.id)||!incubationQuestions.some(x=>x.id===q.id))return 'Elige otra actividad.';p.incubated.push(q.id);p.cracks++;if(p.cracks>=INCUBATION_TARGET){p.egg=false;p.xp=0;s.stats.hatched++;return '¡Ha nacido '+p.name+'!';}return 'Huevo: '+p.cracks+'/'+INCUBATION_TARGET+' aciertos';}if(p.egg)return 'Incuba primero el huevo.';if(p.hibernating)return 'Aprueba el examen para revivir a tu criatura.';if(context.kind==='gate'){if(!R.gateReady(p)||p.needs.health<60)return 'Necesitas experiencia y al menos 60 de vida.';let l=level(p);p.gateAnswers??={};let a=p.gateAnswers[l]??=[];if(!a.includes(q.id)&&R.allowed(q,l)){a.push(q.id);M.gateRecord(p,l,q);}if(a.length>=R.gateCount(l)&&M.gatesSatisfied(p,l)){p.evolutions??=[];p.evolutions.push(l);let spec=R.specialization(p);p.branch=spec.route;p.specialization=spec.subject;return '¡Evolución desbloqueada! Nivel '+level(p);}return 'Misión evolutiva '+a.length+'/'+R.gateCount(l)+' · '+M.gateSubjects(p,l)+'/'+M.requiredSubjects(l)+' materias · '+(p.gateTopics?.[l]||[]).length+'/'+M.gateTopicMinimum(l)+' conceptos';}if(!R.allowed(q,level(p)))return context.kind==='review'&&R.canReview(q,level(p))?'Repaso de un curso anterior registrado. No concede XP ni monedas.':'Práctica de otro nivel: sin recompensa.';let eligible=!r.lastReward||Date.now()-r.lastReward>=86400000;let v=R.rewardFor(q);let msg='Repaso sin XP ni monedas.';if(eligible){r.lastReward=Date.now();const coins=['learn','challenge','review'].includes(context.kind)?v.coins:0;let bonus=0;if(context.kind==='challenge'&&context.firstAttempt===true&&!R.needsBelowXpMinimum(p).length){s.challengeBonuses??={};const key=M.conceptKey(q);if(!s.challengeBonuses[key]){const l=level(p);bonus=l>=81?80:l>=61?60:l>=41?30:l>=16?20:10;s.challengeBonuses[key]=true;s.stats.challengeConcepts=Object.keys(s.challengeBonuses).length;}}const beforeXP=p.xp,beforeCoins=s.coins;const levelMsg=gain(s,p,v.xp+bonus,coins,q.subject);const earnedXP=p.xp-beforeXP,earnedCoins=s.coins-beforeCoins;msg='+'+earnedXP+' XP'+(earnedCoins?' · +'+earnedCoins+' CURICOINS':'')+(bonus&&earnedXP>=v.xp+bonus?' · '+bonus+' XP extra por concepto demostrado sin pistas.':'')+(R.needsBelowXpMinimum(p).length?' · Sube alimentación, hidratación y felicidad al '+R.xpNeedMinimum(level(p))+' % para ganar XP.':earnedXP<v.xp+bonus?' · Límite de evolución alcanzado.':'')+(levelMsg?' '+levelMsg:'');}if(context.kind==='care'){let i=items.find(x=>x.id===context.item);if(!i||!R.careRules[i.id])return msg;p.careProgress??={};let key=i.id;let a=p.careProgress[key]??=[];r.careRewards??={};const day=R.dayKey(Date.now());if(r.careRewards[key]===day)return msg+' · Ya has utilizado este reto para este recurso hoy.';if(!a.includes(q.id)){r.careRewards[key]=day;a.push(q.id);if(a.length>=i.tasks){s.inventory[key]=(s.inventory[key]||0)+1;p.careProgress[key]=[];context.earned=true;const before=p.needs[i.need];const used=useItem(s,p,key);msg=(used?i.name+' aplicado: +'+(p.needs[i.need]-before)+' de '+needs[i.need].name.toLowerCase()+'. ':i.name+' guardado en la mochila. ')+msg;}else msg=i.name+': '+a.length+'/'+i.tasks+' aciertos. '+msg;}}if(context.kind==='assignment'&&!s.teacher.completed.includes(context.id))s.teacher.completed.push(context.id);return msg;}
export function useItem(s,p,id){const i=items.find(x=>x.id===id);if(!p||p.egg||p.reserve||!i||!(s.inventory[id]>0))return false;if(i.type==='care'){if(!R.dayActive(s.settings,Date.now())||p.hibernating||p.needs[i.need]>=100)return false;p.needs[i.need]=clamp(p.needs[i.need]+i.value);s.inventory[id]--;s.stats.cares++;}else if(i.type==='clothes')p.clothes=id;else if(i.type==='decor'){p.decor=id;p.roomItems??=[];if(!p.roomItems.includes(id)){if(p.roomItems.length>=3)p.roomItems.shift();p.roomItems.push(id);}}return true;}
export function buy(s,id){const i=items.find(x=>x.id===id);if(!i||s.coins<i.price||!R.dayActive(s.settings,Date.now()))return false;if(i.type!=='care'&&s.inventory[id])return false;if(id==='medicine'&&s.inventory[id])return false;s.coins-=i.price;s.inventory[id]=(s.inventory[id]||0)+1;return true;}
export function claim(s,id){const m=missionMap.get(id);if(!R.dayActive(s.settings,Date.now())||!m||s.claimed.includes(id)||G.goalProgress(s,m)<m.target)return false;s.claimed.push(id);s.coins+=m.coins;return true;}
export function visit(s,p,id){const w=worlds.find(x=>x.id===id);if(!p||p.egg||p.reserve||p.hibernating||!w||level(p)<w.level||!R.dayActive(s.settings,Date.now()))return false;if(p.world===id&&s.visited.includes(id))return true;if(p.needs.energy<10)return false;p.needs.energy-=10;p.world=id;if(!s.visited.includes(id)){s.visited.push(id);s.stats.worldVisits=s.visited.length;}return true;}
function permitted(t,settings){const d=new Date(t);if(settings.mode==='holiday'||settings.mode==='session')return false;if(settings.mode==='weekend'&&![0,6].includes(d.getDay()))return false;if(settings.mode==='school'&&![1,2,3,4,5].includes(d.getDay()))return false;if(settings.mode==='custom'&&!settings.days.includes(d.getDay()))return false;return d.getHours()>=settings.start&&d.getHours()<settings.end;}
export function tick(s,now=Date.now()){R.advanceCalendar(s,now);return s;}
// A care question is a single scored attempt, shared by all care menus.
export function answerCare(s,p,q,value,item){
  if(!p||p!==pet(s)||p.egg||p.reserve||p.hibernating||!R.dayActive(s.settings,Date.now())
    ||!R.careRules[item]||!R.allowed(q,level(p)))return null;
  const day=R.dayKey(Date.now()),previous=s.learning[q.id];
  if(previous?.careAttemptDay===day||previous?.careRewards?.[item]===day||p.careProgress?.[item]?.includes(q.id))return null;
  const correct=answerCorrect(q,value);
  record(s,q,correct,p);
  s.learning[q.id].careAttemptDay=day;
  const context={kind:'care',item};
  return {correct,reward:correct?reward(s,p,q,context):'',earned:!!context.earned};
}

export function restore(p, correct, total) {
  if (!p || p.egg || p.reserve || !p.hibernating || total !== R.revivalLength(level(p))
    || !Number.isInteger(correct) || correct > total || correct < R.revivalPassing(total)) return false;
  p.hibernating = false;
  p.sleep = false;
  p.recovery = [];
  p.needs = {health: 10, food: 35, water: 35, joy: 35, energy: 50};
  return true;
}

export function redeemPromoCode(s,input,now=Date.now(),codes=PROMOTIONAL_CODES){
  if(!s||typeof input!=='string')return {ok:false,message:'Introduce un código promocional.'};
  const code=input.trim().toUpperCase().replace(/\\s+/g,'');
  if(!code||code.length>40)return {ok:false,message:'Introduce un código válido.'};
  const promo=Object.prototype.hasOwnProperty.call(codes,code)?codes[code]:null;
  if(!promo)return {ok:false,message:'El código no existe o ya no está disponible.'};
  s.promoCodesRedeemed=Array.isArray(s.promoCodesRedeemed)?s.promoCodesRedeemed:[];
  if(s.promoCodesRedeemed.some(entry=>(typeof entry==='string'?entry:entry?.code)===code))
    return {ok:false,message:'Este código ya se ha canjeado en esta partida.'};
  const starts=promo.startsAt?Date.parse(promo.startsAt):null;
  const ends=promo.endsAt?Date.parse(promo.endsAt):null;
  if((starts!==null&&(!Number.isFinite(starts)||now<starts))||(ends!==null&&(!Number.isFinite(ends)||now>ends)))
    return {ok:false,message:'Este código todavía no está activo o ha caducado.'};
  const reward=promo.reward||{};
  const coins=Number(reward.coins||0);
  const grants=Array.isArray(reward.items)?reward.items:[];
  if(!Number.isSafeInteger(coins)||coins<0||coins>1000000000||!grants.every(grant=>
    grant&&typeof grant.id==='string'&&items.some(item=>item.id===grant.id)&&
    Number.isSafeInteger(grant.quantity)&&grant.quantity>0&&grant.quantity<=1000))
    return {ok:false,message:'La recompensa de este código no es válida.'};
  const grouped=new Map();
  for(const grant of grants)grouped.set(grant.id,(grouped.get(grant.id)||0)+grant.quantity);
  if([...grouped.values()].some(quantity=>!Number.isSafeInteger(quantity)||quantity>1000))
    return {ok:false,message:'La cantidad de objetos de este código no es válida.'};
  s.coins+=coins;
  for(const [id,quantity] of grouped)s.inventory[id]=(Number(s.inventory[id])||0)+quantity;
  const grantedItems=[...grouped].map(([id,quantity])=>({id,quantity}));
  s.promoCodesRedeemed.push({code,redeemedAt:now,reward:{coins,items:grantedItems}});
  const parts=[];
  if(coins)parts.push('+'+coins.toLocaleString('es-ES')+' monedas');
  for(const grant of grantedItems){const item=items.find(entry=>entry.id===grant.id);parts.push(grant.quantity+' × '+item.name);}
  return {ok:true,code,message:'¡Código '+code+' canjeado! '+(parts.join(' · ')||'Recompensa desbloqueada')+'.',reward:{coins,items:grantedItems}};
}

export function normalize(raw){if(!raw||raw.schema!==2||!Array.isArray(raw.pets)||!raw.profile||!raw.settings||!raw.teacher||!raw.stats||!raw.inventory||!raw.learning||!raw.discoveries)throw Error('Copia no compatible');const object=v=>v&&typeof v==='object'&&!Array.isArray(v);for(const key of ['profile','settings','teacher','stats','inventory','learning','discoveries'])if(!object(raw[key]))throw Error('Copia no compatible');const base=fresh();const s={...base,...raw,profile:{...base.profile,...raw.profile},settings:{...base.settings,...raw.settings},stats:{...base.stats,...raw.stats},teacher:{...base.teacher,...raw.teacher}};s.promoCodesRedeemed=Array.isArray(s.promoCodesRedeemed)?s.promoCodesRedeemed.filter(entry=>typeof entry==='string'||entry&&typeof entry.code==='string'&&Number.isFinite(entry.redeemedAt)):[];if(!Array.isArray(s.profile.subjects)||!Array.isArray(s.settings.days)||!Array.isArray(s.teacher.questions)||!Array.isArray(s.teacher.groups)||!Array.isArray(s.teacher.assignments)||!Array.isArray(s.teacher.completed)||!Array.isArray(s.claimed)||!Array.isArray(s.visited))throw Error('Copia incompleta');if(!s.pets.every(p=>p&&families.some(f=>f.id===p.family)&&typeof p.id==='string'&&typeof p.name==='string'&&p.needs&&p.knowledge&&typeof p.knowledge==='object'&&!Array.isArray(p.knowledge)))throw Error('Criaturas no válidas');if(new Set(s.pets.map(p=>p.id)).size!==s.pets.length)throw Error('IDs duplicados');if(!s.teacher.questions.every(validQuestion))throw Error('Actividades no válidas');if(!s.pets.some(p=>p.id===s.active))s.active=s.pets[0]?.id||null;s.coins=Math.max(0,Math.floor(Number.isFinite(Number(s.coins))?Number(s.coins):0));for(const key of ['inventory','learning','discoveries'])for(const id of ['__proto__','constructor','prototype'])delete s[key][id];s.settings.configured=Boolean(s.settings.configured);s.settings.paused=Boolean(s.settings.paused);s.profile.subjects=s.profile.subjects.filter(x=>subjects.includes(x));if(!courses.includes(s.profile.course))s.profile.course='Cultura general';s.profile.difficulty=Math.max(1,Math.min(3,Number(s.profile.difficulty)||1));if(!['daily','weekend','school'].includes(s.settings.mode))s.settings.mode='daily';s.settings.days=s.settings.days.filter(x=>Number.isInteger(x)&&x>=0&&x<=6);s.settings.start=Math.max(0,Math.min(23,Number(s.settings.start)||0));s.settings.end=Math.max(s.settings.start+1,Math.min(24,Number(s.settings.end)||24));for(const [id,n] of Object.entries(s.inventory))s.inventory[id]=Number.isFinite(Number(n))?Math.max(0,Math.floor(Number(n))):0;for(const [id,r] of Object.entries(s.learning))if(!object(r)||!Number.isFinite(r.attempts)||!Number.isFinite(r.correct)||!Number.isFinite(r.streak)||!Number.isFinite(r.due))delete s.learning[id];for(const [id,r] of Object.entries(s.discoveries))if(!object(r))delete s.discoveries[id];for(const p of s.pets){p.xp=Math.max(0,Number(p.xp)||0);p.cracks=Math.max(0,Math.min(p.egg?INCUBATION_TARGET:Math.max(INCUBATION_TARGET,Number(p.cracks)||0),Math.floor(Number(p.cracks)||0)));p.incubated=Array.isArray(p.incubated)?p.incubated:[];p.species=speciesFor(p).id;for(const k of Object.keys(needs))p.needs[k]=clamp(p.needs[k]);if(!p.egg&&(p.hibernating||!p.needs.health)){p.hibernating=true;p.needs.health=0;}}if(raw.progressionVersion!==2){for(const p of s.pets)R.migrateProgress(p);s.progressionVersion=2;}s.last=Number.isFinite(raw.last)?raw.last:Date.now();s.challengeBonuses=object(s.challengeBonuses)?s.challengeBonuses:{};s.stats.challengeConcepts=Object.keys(s.challengeBonuses).length;for(const p of s.pets){p.academic??={};p.gateTopics??={};for(const [l,ids] of Object.entries(p.gateAnswers||{})){const map=new Set(ids);for(const q of bank(s))if(map.has(q.id))M.gateRecord(p,Number(l),q);}}return s;}
export function validQuestion(q){return q&&typeof q.id==='string'&&!['__proto__','constructor','prototype'].includes(q.id)&&q.id.length<=200&&subjects.includes(q.subject)&&typeof q.fact==='string'&&typeof q.prompt==='string'&&typeof q.explanation==='string'&&typeof q.source==='string'&&['choice','boolean','number','text','order','match','memory','multi'].includes(q.type)&&Array.isArray(q.options)&&q.options.every(x=>typeof x==='string')&&(q.type==='number'?Number.isFinite(q.answer):q.type==='text'?typeof q.answer==='string':['choice','boolean'].includes(q.type)?Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length:Array.isArray(q.answer)&&(q.type==='multi'?q.answer.length>0&&q.answer.length<q.options.length:q.answer.length===q.options.length)&&q.answer.every(a=>Number.isInteger(a)&&a>=0&&a<q.options.length)&&new Set(q.answer).size===q.answer.length&&(q.type!=='match'||Array.isArray(q.pairs)&&q.pairs.length===q.options.length&&q.pairs.every(x=>typeof x==='string')));}

export function affinity(p){const totals={};for(const [s,n] of Object.entries(p?.knowledge||{})){const k=affinityMap[s]||'Exploración';totals[k]=(totals[k]||0)+n;}return Object.entries(totals).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))[0]?.[0]||'Exploración';}
export function xpProgress(p){const l=level(p),lo=R.thresholds[l]||0,hi=R.thresholds[l+1]||lo;return {level:l,current:Math.min(hi-lo,Math.max(0,(p?.xp||0)-lo)),target:hi-lo,percent:l>=100?100:hi===lo?0:clamp(((p?.xp||0)-lo)/(hi-lo)*100)};}
export function eggAvailable(s,id){const f=families.find(x=>x.id===id);if(!f)return false;return !s.pets.length?f.rarity==='Común':totalLevel(s)>=R.rarityLevels[f.rarity]&&s.coins>=R.prices[f.rarity];}


export function mastery(s,subject){const entries=bank(s).filter(q=>q.subject===subject).map(q=>s.learning[q.id]).filter(Boolean);const attempts=entries.reduce((n,r)=>n+r.attempts,0),correct=entries.reduce((n,r)=>n+r.correct,0);return {attempts,correct,accuracy:attempts?correct/attempts:0,mastered:entries.filter(r=>r.streak>=3).length,due:entries.filter(r=>r.due<=Date.now()).length};}
export function dueReviews(s){const l=level(pet(s)),due=bank(s).filter(q=>R.canReview(q,l)&&s.learning[q.id]&&s.learning[q.id].due<=Date.now()).sort((a,b)=>s.learning[a.id].due-s.learning[b.id].due),seen=new Set();return due.filter(q=>{const key=M.conceptKey(q);if(seen.has(key))return false;seen.add(key);return true;});}


export function setSchedule(s,mode,now=Date.now()){if(!R.MODES.some(x=>x[0]===mode))return false;tick(s,now);if(!s.settings.configured){s.settings.mode=mode;s.settings.configured=true;s.settings.pending=null;}else if(mode!==s.settings.mode){s.settings.pending={mode,at:R.nextMonday(now)};}else s.settings.pending=null;return true;}
export function activate(s,id){let p=s.pets.find(x=>x.id===id);if(!p)return false;if(p.reserve){let a=s.pets.find(x=>!x.reserve&&x.id===s.active)||s.pets.find(x=>!x.reserve);if(s.pets.filter(x=>!x.reserve).length>=R.activeLimit(totalLevel(s))&&a)a.reserve=true;p.reserve=false;}s.active=id;return true;}

export function miniReward(s,p,id,subject){const game=games.find(g=>g.id===id);if(!game||level(p)<(game.minLevel||1))return false;if(!p||p.egg||p.reserve||p.hibernating||!R.dayActive(s.settings,Date.now()))return false;let k=R.dayKey(Date.now());s.miniDaily??={};if(s.miniDaily.day!==k)s.miniDaily={day:k,ids:[]};if(s.miniDaily.ids.includes(id)||s.miniDaily.ids.length>=3)return false;s.miniDaily.ids.push(id);s.stats.games++;const academic=bank(s).some(q=>R.allowed(q,level(p))&&q.subject===subject);gain(s,p,academic?15:0,3,academic?subject:null);p.needs.joy=clamp(p.needs.joy+30);return true;}

export function claimAll(s) {
  if (!R.dayActive(s.settings, Date.now())) return [];
  const rewards = [];
  for (const mission of missionRows(s)) {
    if (!mission.claimed && mission.progress >= mission.target) {
      s.claimed.push(mission.id);
      s.coins += mission.coins;
      rewards.push({id: mission.id, coins: mission.coins});
    }
  }
  const highest = totalLevel(s);
  for (const {level, coins} of R.collectionRewards) {
    const id = 'collection-level-' + level;
    if (highest < level || s.claimed.includes(id)) continue;
    s.claimed.push(id);
    s.coins += coins;
    rewards.push({id, coins});
  }
  return rewards;
}


export function earnEgg(s,speciesId,origin){const sp=species.find(x=>x.id===speciesId);if(!sp||!s.settings.configured||!R.dayActive(s.settings,Date.now()))return null;const p={id:uid(),family:sp.family,species:sp.id,name:sp.name,egg:true,cracks:0,xp:0,needs:freshNeeds(),knowledge:{},clothes:null,decor:null,world:'forest',sleep:false,reserve:true,hibernating:false,evolutions:[],gateAnswers:{},careProgress:{},recovery:[],origin};s.pets.push(p);return p;}

export function useStockForNeed(s,p,need){if(!p||p.egg||p.reserve||p.hibernating||!R.dayActive(s.settings,Date.now()))return null;const missing=100-p.needs[need];const choices=items.filter(i=>i.type==='care'&&i.need===need&&i.value<=missing&&s.inventory[i.id]>0).sort((a,b)=>b.value-a.value);const best=choices[0];return best&&useItem(s,p,best.id)?best:null;}

export function reservePet(s,id){const p=s.pets.find(x=>x.id===id);if(!p||p.reserve||s.pets.filter(x=>!x.reserve).length<=1)return false;p.reserve=true;if(s.active===id)s.active=s.pets.find(x=>!x.reserve).id;return true;}
export function answerCorrect(q,value){if(q.type==='number'){const v=String(value).trim().replace(',','.');return v!==''&&Number.isFinite(Number(v))&&Math.abs(Number(v)-q.answer)<1e-8;}if(q.type==='text'){const norm=s=>String(s).trim().toLowerCase().normalize('NFC');return norm(value)===norm(q.answer);}if(q.type==='multi')return Array.isArray(value)&&value.length===q.answer.length&&new Set(value).size===value.length&&value.every(v=>q.answer.includes(v));if(Array.isArray(q.answer))return Array.isArray(value)&&value.length===q.answer.length&&value.every((v,i)=>v===q.answer[i]);return Number(value)===q.answer;}

export function pickIncubation(p){if(!p?.egg)return null;const used=new Set(p.incubated||[]),pool=incubationQuestions.filter(q=>!used.has(q.id));return pool[Math.floor(Math.random()*pool.length)]||null;}
