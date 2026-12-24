import {promoFor,normalizePromoCode} from './promos.js?v=feliz2027';
import {duelProfile} from './duel-profile.js?v=potencia2';
import {onlineGame} from './online.js?v=r158';
import {INCUBATION_TARGET} from './incubation.js';
import * as Q from './trials.js';
import * as W from './wildlife.js';
import * as A from './academy.js';
import * as M from './mastery.js';
import * as B from './battle.js';
import * as R from './evolution.js';
import {species,speciesFor} from './species.js';
import {VERSION,subjects,courses,families,stages,needs,actions,items,worlds,games,missions} from './catalog.js?v=curimon-room-objects-r182';import {content,gameContent} from './content.js';import * as E from './engine.js?v=curimon-room-objects-r182';import * as S from './storage.js';import {creatureArt,headgearThumbnail,roomObjectThumbnail,careItemThumbnail} from './art.js?v=curimon-room-objects-r182';import * as MG from './minigames.js?v=r150';import * as X from './exploration.js';import {palettes,roomThemes,canEquipPalette,buyPalette,ownsPalette,headgearIds,headgearSkin,decorZone,roomDecorCatalog,wearableCategories,wearableSlot} from './customization.js?v=curimon-room-objects-r182';import * as TP from './teacher-pack.js';
const $=s=>document.querySelector(s),app=$('#app'),modal=$('#modal'),body=$('#modal-body');const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const attr=esc;const btn=(a,t,id='',cls='')=>`<button type="button" ${a==='close'?'aria-label="Cerrar diálogo"':''} class="${cls}" data-act="${a}" data-id="${attr(id)}">${t}</button>`;const panel=(t,h)=>`<section class="panel"><h2>${t}</h2>${h}</section>`;const tile=(icon,title,desc,action)=>`<div class="tile"><div class="tile-art">${icon}</div><h3>${title}</h3><small>${desc}</small>${action||''}</div>`;const opt=(v,label,sel)=>`<option value="${attr(v)}" ${v===sel?'selected':''}>${esc(label)}</option>`;const subjectOptions=selected=>subjects.map(x=>opt(x,x,selected)).join('');let state,saveBlocked=false;try{state=(await S.load(E.normalize))||E.fresh();}catch{state=E.fresh();saveBlocked=true;}let mini=null,battle=null,trial=null;let missionFilter='current',missionOffset=0;let screen=saveBlocked?'settings':'welcome',welcomeSettings=false,current=null,search='',filter='',favorites=false,toastTimer,homeFact=null,goalShown=false;let shopType='care',shopPage=0,decorFilter='floor',accessoryFilter='hats',teacherSubject='Tecnología';
let selectedDuelPetId='',duelVisit=0;
const eligibleDuelPets=()=>state.pets.filter(pet=>!pet.egg&&!pet.reserve&&!pet.hibernating&&!pet.sleep&&pet.needs.health>0);
const duelPet=()=>{
 const available=eligibleDuelPets();
 return available.find(pet=>pet.id===selectedDuelPetId)||available.find(pet=>pet.id===state.active)||available[0];
};
const online = onlineGame({
  owner: () => state.onlineOwner,
  canLink: uid => !saveBlocked && (!state.onlineOwner || state.onlineOwner === uid),
  snapshot() {
    state.onlineDevice ||= crypto.randomUUID();
    return {device:state.onlineDevice,pets:state.pets.map(pet=>({
      id:pet.id,species:pet.species,name:pet.name,xp:Math.min(R.thresholds[100],Math.floor(pet.xp||0)),
      egg:pet.egg,hibernating:pet.hibernating,evolutions:pet.evolutions||[]
    }))};
  },
  async restore(uid, pets, reset) {
    for(const remote of pets){
      const local=state.pets.find(pet=>pet.id===remote.id);
      if(local){
        local.xp=Math.max(local.xp,remote.xp);
        local.egg=local.egg&&remote.egg;
        local.evolutions=[...new Set([...(local.evolutions||[]),...remote.evolutions])];
        continue;
      }
      const entry=species.find(row=>row.id===remote.species);
      if(!entry)continue;
      state.pets.push({...remote,family:entry.family,needs:E.freshNeeds(),knowledge:{},careProgress:{},gateAnswers:{},
        incubated:[],cracks:0,reserve:state.pets.length>0,world:'forest',sleep:false,clothes:null,decor:null});
      if(!state.active)state.active=remote.id;
      const restored=state.pets.at(-1);
      for(const key of Object.keys(restored.needs))restored.needs[key]=50;
      if(restored.hibernating)restored.needs.health=0;
    }
    if(reset){
      for(const pet of state.pets.filter(row=>!row.egg)){
        for(const key of Object.keys(pet.needs))pet.needs[key]=50;
        if(pet.hibernating)pet.needs.health=0;
      }
      state.last=Date.now();
    }
    state.onlineOwner=uid;
    state.onlineDevice ||= crypto.randomUUID();
    await S.save(state);
    show();
  },
  activePet:()=>duelPet()?.id||null,
  fighter:()=>{const pet=duelPet();return pet?{id:pet.id,build:duelProfile(pet.id,E.level(pet)).build,look:{species:pet.species,level:E.level(pet)}}:null;},
  duelName:look=>species.find(entry=>entry.id===look?.species)?.name||'Curimon',
  duelArt:look=>{
    const model=species.find(entry=>entry.id===look?.species);
    if(!model)return '';
    const n=Math.max(1,Math.min(100,Math.floor(Number(look.level)||1)));
    return petArt({id:'duel-'+model.id,name:model.name,species:model.id,family:model.family,egg:false,xp:R.thresholds[n],evolutions:R.gates.filter(g=>g<n),needs:E.freshNeeds()});
  },
  explanation:(question,correct)=>{
    const expected=question?.options?.[correct];
    if(!expected)return '';
    const match=content.find(q=>q.type==='choice'&&q.prompt===question.prompt&&q.options?.[q.answer]===expected&&question.options.every(option=>q.options.includes(option)));
    return match?.explanation||'';
  },

  history:()=>{const rows=state.onlineDuelHistory||[];return rows.slice(-10).reverse();},
  async award(id,result,coins){
    if(saveBlocked)throw Error('No se puede guardar el premio en este dispositivo.');
    state.onlineDuelHistory??=[];
    if(!state.onlineDuelHistory.some(row=>row.id===id)){
      state.onlineDuelHistory.push({id,result,coins});
      state.coins+=coins;
    }
    await S.save(state);
    $('#wallet').textContent='🪙 '+state.coins;
  }
});
let onlineReturn = 'welcome';
function onlinePage(){
  return '<h1>Cuenta y copia en línea</h1><section id="online-app" class="panel"></section>'
    +(onlineReturn==='welcome'&&state.onlineOwner?btn('welcomePlay',state.pets.length?'Continuar aventura':'Empezar aventura','','primary full'):'')
    +(onlineReturn==='duels'?'':btn('nav','Abrir Duelos','duels','full'))
    +btn('nav', 'Volver', onlineReturn, 'soft full');
}
function duelStatLine(values){return '<div class="duel-stat-line">'+[['attack','Ataque'],['defense','Defensa'],['life','Vida']].map(([key,label])=>'<div><b>'+values[key]+'</b><small>'+label+'</small></div>').join('')+'</div>';}
function duelProfileCard(pet){
 const profile=duelProfile(pet.id,E.level(pet));
 const note=profile.next?'Mejora un atributo al llegar al nivel '+profile.next+'.':'Entrenamiento máximo.';
 const points=Object.values(profile.trained).reduce((sum,n)=>sum+n,0);
 return '<div class="duel-profile-top"><div class="pet">'+petArt(pet)+'</div><div><h2>'+esc(pet.name)+'</h2><p>Nivel '+profile.level+'</p></div></div>'
  +duelStatLine(profile.trained)+'<p class="muted"><strong>'+points+' puntos de combate.</strong> Empiezas con 20 y ganas 1 cada 5 niveles. '+note+'</p>';
}
function duelsPage(){
 const creature=duelPet(), options=eligibleDuelPets();
 const selector=creature?'<label for="duel-pet-choice">Curimon para el próximo duelo</label><select id="duel-pet-choice">'
   +options.map(pet=>opt(pet.id,pet.name+' · Nivel '+E.level(pet),creature.id)).join('')+'</select>'
   +'<div id="duel-profile">'+duelProfileCard(creature)+'</div>'
   :'<h2>Prepara a tu Curimon</h2><p>Necesitas un Curimon nacido, despierto y en tu equipo activo.</p>'+btn('nav','Ver mis Curimon','creature','full');
 const history=(state.onlineDuelHistory||[]).slice(-8).reverse();
 return '<h1>Duelos</h1><section class="panel duel-roster">'+selector+'</section><section id="duel-online-app" class="panel" aria-label="Sala de duelo"></section>'
   +(history.length?panel('Últimos duelos','<ul class="wallet-list">'+history.map(row=>'<li><span>'+esc(row.result)+'</span><strong>+'+(Number(row.coins)||0)+' 🪙</strong></li>').join('')+'</ul>'):'');
}
function mountDuels(){
 online.mount($('#duel-online-app'),'duels',duelVisit);
 $('#duel-pet-choice')?.addEventListener('change',event=>{
  selectedDuelPetId=event.target.value;const pet=duelPet();if(pet)$('#duel-profile').innerHTML=duelProfileCard(pet);
 });
}
let missionAward = 0;
const missionAwardMessage = coins => '+' + coins.toLocaleString('es-ES') + ' monedas de misión abonadas';
const persist = ({collect=true}={}) => {
  if (saveBlocked) return Promise.resolve();
  let coins=0;
  if(collect){
    X.collectAll(state, E.pet(state));
    W.collectCaptures(state);
    coins=E.claimAll(state).reduce((total, reward) => total + reward.coins, 0);
  }
  $('#wallet').textContent = '🪙 ' + state.coins;
  if (coins && modal.open) {
    missionAward += coins;
    let message = body.querySelector('.mission-award');
    if (!message) {
      body.insertAdjacentHTML('beforeend', '<p class="info mission-award" role="status"></p>');
      message = body.querySelector('.mission-award');
    }
    message.textContent = missionAwardMessage(missionAward);
  } else if (coins) {
    toast(missionAwardMessage(coins));
  }
  return S.save(state).then(()=>online.changed()).catch(()=>toast('No se pudo guardar. Exporta una copia desde Ajustes.'));
};
const toast=t=>{const el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3200)};const p=()=>E.pet(state);const byItem=id=>items.find(x=>x.id===id);const meter=v=>`<div class="meter" role="progressbar" aria-label="Progreso" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(E.clamp(v))}"><span style="width:${E.clamp(v)}%"></span></div>`;
function petArt(a){const f=E.family(a),v=palettes[a.variant||0]||palettes[0];return creatureArt(a,{...f,color:v.color||f.color,accent:v.accent||f.accent},E.level(a),E.stage(a).name,'','',E.equippedWearables(a).map(id=>({id:headgearSkin(id),icon:byItem(id)?.icon||''})));}
function show(){if(!state)return;document.body.classList.remove('launching');const onWelcome=screen==='welcome'&&!saveBlocked;document.body.classList.toggle('welcome-screen',onWelcome);$('#nav').hidden=onWelcome||welcomeSettings;document.querySelector('header').hidden=onWelcome;$('#wallet').textContent=`🪙 ${state.coins}`;const navs=[['home','🏠','Inicio'],['creature','🐾','Mi Curimon'],['discover','🎮','Aprender y jugar'],['shop','🛍️','Tienda y mochila'],['duels','⚔️','Duelos']];$('#nav').innerHTML=navs.map(([id,i,t])=>`<button data-act="nav" data-id="${id}" ${(screen===id||({home:['eggs','pets','collection'],shop:['bag','customize'],discover:['subjectPlay','academy','reviewDue','encyclopedia','classroom','games','worlds','arena']}[id]||[]).includes(screen))?'aria-current="page"':''}><span>${i}</span>${t}</button>`).join('');const pages={welcome,online:onlinePage,duels:duelsPage,wallet:walletPage,home,creature,eggs,pets,discover,subjectPlay,more,reviewDue,customize,collection,classroom,bag,shop,worlds:worldPage,arena:arenaPage,academy:academyPage,games:gamePage,missions:missionPage,encyclopedia,settings,teacher,profile,progress};app.innerHTML=saveBlocked?panel('No se pudo abrir la partida','<p>Tu partida anterior sigue guardada. Descarga la copia de recuperación o importa una válida. No se guardarán cambios hasta que elijas.</p>'+btn('rescueSave','Descargar copia de recuperación','','primary full')+'<label>Importar copia válida</label><input id="import-save" type="file" accept=".json">'+btn('import','Restaurar copia','','full')+btn('newSave','Iniciar una partida nueva','','full')):(pages[screen]||home)();if(screen==='online'&&!saveBlocked)online.mount($('#online-app'));if(screen==='duels'&&!saveBlocked)mountDuels();if(!saveBlocked&&!onWelcome){const parent={subjectPlay:'discover',academy:'discover',reviewDue:'discover',encyclopedia:'discover',classroom:'discover',worlds:'games',arena:'games',wallet:'home',pets:'more',collection:'home',customize:'shop',missions:'more',progress:'more',settings:'more',teacher:'more',profile:'more',eggs:'home'}[screen];if(parent&&!welcomeSettings){const names={home:'Inicio',shop:'Tienda y mochila',discover:'Aprender y jugar',games:'Juegos',more:'Opciones'};app.insertAdjacentHTML('afterbegin','<div class="secondary-nav">'+btn('nav','← Volver a '+names[parent],parent,'soft')+'</div>');}for(const label of app.querySelectorAll('label:not([for])')){if(label.querySelector('input,select,textarea'))continue;const control=label.nextElementSibling;if(control?.matches('input,select,textarea')){control.id||='field-'+screen+'-'+Array.from(app.querySelectorAll('input,select,textarea')).indexOf(control);label.htmlFor=control.id;}}}}
function navigate(id){
 if(screen==='duels'&&id!=='duels'&&online.needsDuelStay()){
  open('¿Salir de Duelos?','<p>Tu duelo sigue en curso. Si te rindes, el rival gana y tú no recibes monedas.</p>'
   +btn('keepDueling','Continuar en el duelo','','primary full')+btn('resignNavigate','Rendirse y salir',id,'full'));
  return;
 }
 if(id==='duels'&&screen!=='duels')duelVisit++;if(id==='online'&&screen!=='online')onlineReturn=screen;if(id!=='settings'&&id!=='teacher')welcomeSettings=false;screen=id;search='';filter='';favorites=false;show();window.scrollTo(0,0);app.focus({preventScroll:true});}
async function redeemPromo(rawCode){
 const code=normalizePromoCode(rawCode),promo=promoFor(code);
 if(!promo)throw Error('Código promocional no válido.');
 if(saveBlocked)throw Error('No se puede guardar la partida en este momento.');
 state.promoDevice ||= E.uid();state.promoPending=promo.id;await S.save(state);
 const result=await online.redeemPromo(code,state.promoDevice);
 if(result.alreadyClaimed){delete state.promoPending;await S.save(state);throw Error('Este código ya se ha canjeado en esta cuenta.');}
 state.promoClaims??={};const accounts=Array.isArray(state.promoClaims[promo.id])?state.promoClaims[promo.id]:[];
 if(accounts.includes(result.uid)){delete state.promoPending;await S.save(state);throw Error('Este código ya se ha canjeado.');}
 const previousCoins=state.coins,previousAccounts=[...accounts];state.coins+=promo.coins;state.promoClaims[promo.id]=[...accounts,result.uid];delete state.promoPending;
 try{await S.save(state);}catch(error){state.coins=previousCoins;state.promoClaims[promo.id]=previousAccounts;state.promoPending=promo.id;throw Error('El canje está confirmado, pero falta guardar las monedas. Vuelve a intentarlo en este dispositivo.');}
 await online.changed();close();$('#wallet').textContent='🪙 '+state.coins;toast('¡Código canjeado! +'+promo.coins+' CURICOINS.');show();
}
function promoDialog(){
 return '<p>Introduce tu código promocional para recibir CURICOINS.</p>'
  +'<form id="promo-form"><label for="promo-code">Código promocional</label>'
  +'<input id="promo-code" name="code" maxlength="32" autocomplete="off" placeholder="Introduce tu código" required>'
  +'<p id="promo-error" class="notice" role="alert" aria-live="assertive" hidden></p>'
  +'<button class="primary full" type="submit">Aceptar</button></form>'
  +btn('close','Cancelar','','soft full');
}
function walletPage(){
 const fmt=n=>Number(n).toLocaleString('es-ES');
 const coins=n=>'+'+fmt(n)+' 🪙';
 const row=(name,reward,desc)=>'<li><span><b>'+esc(name)+'</b><small>'+esc(desc)+'</small></span><strong>'+esc(reward)+'</strong></li>';
 const top=E.totalLevel(state),missions=E.missionRows(state).filter(m=>m.coins>0);
 const claimed=new Set(state.claimed);
 const groups=new Map();
 for(const m of missions){const category=m.course||'Generales';if(!groups.has(category))groups.set(category,[]);groups.get(category).push(m);}
 const goalRows=R.collectionRewards.map(m=>row('Alcanzar el nivel '+m.level,coins(m.coins),claimed.has('collection-level-'+m.level)?'Cobrado':'Por alcanzar · nivel más alto: '+top)).join('');
 const missionGroups=[...groups].map(([group,items],i)=>'<details'+(i===0?' open':'')+'><summary>'+esc(group)+' · '+items.filter(x=>x.claimed).length+'/'+items.length+'</summary><ul class="wallet-list">'+items.map(m=>row(m.name,coins(m.coins),m.claimed?'Cobrado':fmt(Math.min(m.progress,m.target))+'/'+fmt(m.target)+' de progreso')).join('')+'</ul></details>').join('');
 const mini=state.miniDaily?.day===R.dayKey(Date.now())?(state.miniDaily.ids?.length||0):0;
 const sources=[
  row('Subir de nivel',coins(E.LEVEL_COINS),'Por cada nivel nuevo de cada Curimon, desde el nivel 2. Sin premios retroactivos.'),
  row('Aprende, Retos y Repaso','+1 / +2 / +4 🪙','Por un acierto con recompensa de tu nivel. La misma pregunta no vuelve a pagar antes de 24 horas.'),
  row('Minijuegos',coins(3),'Por minijuego distinto premiado; máximo tres al día ('+Math.min(3,mini)+'/3 hoy).'),
  row('Completar expediciones','+5–85 🪙','Una vez por ruta, según la expedición.'),
  row('Arena local','+11–59 / +22–118 🪙','Primera victoria contra cada guardián: individual / equipo.'),
  row('Prueba de dominio',coins(5),'Extra por 4 de 5 aciertos como mínimo, una vez por curso y día, con las necesidades mínimas cubiertas.'),
  row('Duelo en línea','+10 / +2 🪙',(online.duelsEnabled?'':'Disponible cuando se activen los duelos. ')+'Victoria / empate. Derrota o abandono propio: 0. Si abandona tu rival, cobras según el daño que le causaste.')
 ].join('');
 return '<h1>Monedero y logros</h1>'+panel('Saldo: '+fmt(state.coins)+' CURICOINS','<p>Tu saldo se guarda en este dispositivo.</p>')
  +panel('Cómo ganar monedas','<ul class="wallet-list">'+sources+'</ul>')
  +panel('Logros de nivel de la colección','<ul class="wallet-list">'+goalRows+'</ul>')
  +panel('Misiones con premio · '+missions.filter(m=>m.claimed).length+'/'+missions.length,'<div class="wallet-groups">'+missionGroups+'</div>')
  ;
}
function welcome() {
  const active = p();
  const featured = state.pets.reduce((best, candidate) => {
    const candidateLevel = E.level(candidate);
    const bestLevel = E.level(best);
    return candidateLevel > bestLevel || (candidateLevel === bestLevel && candidate.id === active?.id)
      ? candidate : best;
  }, active || state.pets[0]);
  const hasAdventure = state.pets.length > 0;
  const model = featured || {family:'nature', egg:true, cracks:0};
  const title = featured && !featured.egg ? featured.name : featured ? 'Tu huevo' : 'Tu primera criatura';
  const level = E.level(model);
  const xp = model.egg ? null : E.xpProgress(model);
  const progress = xp
    ? '<span>Nivel ' + level + '</span>' + (level===100 ? '<small>Nivel máximo</small>'
      : '<div class="xp-line" aria-label="Experiencia del nivel">' + meter(xp.percent)
      + '<small>' + xp.current + '/' + xp.target + ' XP</small></div>')
    : featured ? '<small>' + model.cracks + '/' + INCUBATION_TARGET + ' aciertos de incubación</small>' : '';
  return '<section class="welcome" aria-labelledby="welcome-title">'
    + '<img class="welcome-landscape" src="assets/welcome-r151.webp" alt="" fetchpriority="high">'
    + '<div class="welcome-resume"><div class="pet">' + petArt(model) + '</div>'
    + '<div class="welcome-pet-info"><h1 id="welcome-title">' + esc(title) + '</h1>' + progress + '</div></div>'
    + '<div class="welcome-actions">'
    + (!hasAdventure&&!state.onlineOwner
      ? '<p class="welcome-choice">Elige cómo empezar. Tu correo de Google permite recuperar tus criaturas en otro dispositivo.</p>'
        + btn('nav','Entrar con Google','online','primary full') + btn('welcomePlay','Nueva aventura sin cuenta','','soft full')
      : btn('welcomePlay',hasAdventure?'Continuar aventura':'Nueva aventura','','primary full')
        + btn('nav',state.onlineOwner?'Cuenta y recuperación':'Vincular con Google','online','soft full'))
    + btn('welcomeSettings','⚙ Ajustes y copias','','full') + '</div></section>';
}

function evolutionMission(a) {
  const next = R.gates.find(gate => !a.evolutions?.includes(gate));
  if (next === undefined) return '';
  const count = R.gateCount(next);
  const ready = R.gateReady(a);
  const answered = a.gateAnswers?.[next]?.length || 0;
  return panel('Misión evolutiva · Nivel ' + next,
    '<p>' + count + ' aciertos de distintas materias y conceptos. Necesitas al menos 60 de vida.</p>'
    + (ready ? '<p>' + answered + '/' + count + ' aciertos · '
      + M.gateSubjects(a, next) + '/' + M.requiredSubjects(next) + ' materias · '
      + (a.gateTopics?.[next]?.length || 0) + '/' + M.gateTopicMinimum(next) + ' conceptos.</p>'
      + btn('gate', 'Continuar misión', '', 'primary full') : ''));
}
function home() {
  const count=new Set(state.pets.filter(pet=>!pet.egg).map(pet=>speciesFor(pet)?.id)).size;
  const collectionButton=btn('nav','📖 Colección de Curimon · '+count+'/'+species.length,'collection','soft full');
  if (!state.settings.configured || !state.pets.length) return collectionButton+creature();
  return '<h1>Mis criaturas</h1>'+collectionButton+'<div class="grid companion-grid">' + state.pets.map(a => {
    const active = a.id === state.active;
    const label = a.egg ? 'Huevo ' + E.family(a).name : a.name;
    const status = a.egg ? a.cracks + '/' + INCUBATION_TARGET + ' aciertos de incubación'
      : 'Nivel ' + E.level(a) + (a.hibernating ? ' · Necesita revivir' : a.reserve ? ' · En reserva' : '');
    return btn('selectPet', '<span class="pet">' + petArt(a) + '</span><strong>' + esc(label)
      + '</strong><small>' + esc(status) + '</small>' + (active ? '<small class="companion-active">En uso</small>' : ''),
    a.id, 'companion-card' + (active ? ' is-active' : ''));
  }).join('') + '</div>' + btn('nav', 'Conseguir un huevo', 'eggs', 'full')
    + btn('nav', 'Gestionar criaturas', 'pets', 'soft full');
}

function creature(){const a=p();if(!state.settings.configured)return panel('Elige tus días de juego',btn('nav','Configurar','settings','primary full'));if(!a)return panel('¡Tu aventura empieza aquí!','<p>Elige tu primer huevo gratis.</p>'+btn('nav','Elegir huevo','eggs','primary full'));let active=R.dayActive(state.settings,Date.now()),notice=active?'':'<p class="notice">Hoy es descanso. Puedes aprender sin obtener recompensas.</p>';if(a.egg)return '<section class="panel hero"><div class="speech">¡Ayúdame a salir del cascarón!</div><div class="pet">'+petArt(a)+'</div><h2>Huevo · Primaria</h2><p>'+a.cracks+'/'+INCUBATION_TARGET+' aciertos</p>'+meter(a.cracks/INCUBATION_TARGET*100)+notice+btn('hatch','Incubar','','primary full')+'</section>';let l=E.level(a),xp=E.xpProgress(a),spec=R.specialization(a);return '<section class="panel hero" data-world="'+attr(a.roomTheme||a.world)+'">'+roomStage(a)+'<div class="pet-title">'+esc(a.name)+' <button type="button" class="evolution-info" data-act="evolutionInfo" aria-label="Ver evoluciones" aria-haspopup="dialog">ⓘ</button></div><small>Nivel '+l+' · '+R.band(l).name+' · '+esc(a.specialization||spec.route)+'</small><div class="xp-line">'+meter(xp.percent)+'<small>'+(l===100?'Nivel máximo':xp.current+'/'+xp.target+' XP')+'</small></div>'+notice+(a.reserve?'<p class="notice">En reserva: activa esta criatura para cuidarla.</p>':'')+(a.hibernating?btn('recovery','Revivir a '+esc(a.name),'','primary full'):'')+btn('nav','Decorar habitación','customize','soft full')+ '</section><section class="panel stats"><h2>Necesidades</h2>'+needsWarning(a)+Object.entries(needs).map(([k,n])=>'<div class="stat" data-low="'+(a.needs[k]<25?'true':'false')+'"><span>'+n.icon+' '+n.name+'</span>'+meter(a.needs[k])+'<b>'+Math.round(a.needs[k])+'%</b></div>').join('')+'<div class="actions">'+actions.filter(x=>x.item||x.id==='sleep').map(x=>btn('care','<span class="emoji">'+x.icon+'</span>'+(x.id==='joy'?'Entretener':x.name),x.id)).join('')+(!a.hibernating?btn('care','<span class="emoji">🩹</span>Curar','health'):'')+'</div></section>';}
function needsWarning(a) {
  const low = R.needsBelowXpMinimum(a);
  if (a.hibernating || !low.length) return '';
  const labels = low.map(key => needs[key].name).join(', ');
  const minimum = R.xpNeedMinimum(E.level(a));
  const danger = R.emptyNeeds(a).length ? ' Las necesidades al 0 % provocan pérdida de vida en el próximo día activo.' : '';
  return '<p class="notice">Para ganar XP, sube al ' + minimum + ' %: ' + esc(labels) + '.' + danger + '</p>';
}
function eggs(){
  const next = R.collectionRewards.find(reward => !state.claimed.includes('collection-level-' + reward.level));
  const bonus = next ? '<p class="notice">Próximo premio de colección: '
    + next.coins.toLocaleString('es-ES') + ' monedas al alcanzar el nivel ' + next.level + ' por primera vez.</p>' : '';
  return `<h1>🥚 Elige un huevo</h1><p class="muted">12 familias, 60 especies. Las nuevas especies se desbloquean al subir de nivel.</p>${bonus}<div class="grid">${families.map(f=>`<div class="tile egg-card"><div class="pet">${petArt({family:f.id,egg:true,cracks:0})}</div><h3>Huevo ${esc(f.name)}</h3><small>${esc(f.rarity)} · ${state.pets.length?R.prices[f.rarity]+' CURICOINS':'Primer huevo común gratis'}</small>${E.eggAvailable(state,f.id)?btn('speciesMenu','Ver especies',f.id,'primary'):`<p class="pill">🔒 Nivel ${R.rarityLevels[f.rarity]} · ${R.prices[f.rarity]} monedas</p>`}</div>`).join('')}</div>`;}
function speciesMenu(id){const f=families.find(x=>x.id===id);if(!f)return;open('Familia '+esc(f.name),`<div class="grid">${species.filter(x=>x.family===id).map(x=>`<div class="tile egg-card"><div class="pet">${petArt({family:id,species:x.id,egg:false,xp:0,needs:E.freshNeeds()})}</div><h3>${esc(x.name)}</h3>${E.eggAvailable(state,id)&&E.totalLevel(state)>=x.level?btn('speciesEgg','Elegir huevo',x.id,'primary'):`<small>🔒 Nivel ${x.level}</small>`}</div>`).join('')}</div>`);}
function pets(){return `<div class="row"><h1>Mis criaturas</h1><p>${state.pets.filter(x=>!x.reserve).length}/${R.activeLimit(E.totalLevel(state))} activas</p>${btn('nav','+ Huevo','eggs','primary')}</div><div class="grid">${state.pets.map(a=>`<div class="tile"><div class="pet" style="width:100%;height:100px">${petArt(a)}</div><h3>${esc(a.egg?'Huevo '+E.family(a).name:a.name)}</h3><small>${a.egg?`${a.cracks}/${INCUBATION_TARGET} aciertos`:`Nivel ${E.level(a)} · ${E.stage(a).name}`}${a.origin?' · Salvaje':''}</small>${btn('selectPet',a.id===state.active?'Ver criatura':a.reserve?'Activar desde reserva':'Seleccionar',a.id,a.id===state.active?'soft':'')}${!a.reserve&&state.pets.filter(x=>!x.reserve).length>1?btn('reservePet','Dejar en reserva',a.id,'soft'):''}${!a.egg?btn('creatureCard','Ficha y evoluciones',a.id,'soft')+btn('rename','Cambiar nombre',a.id):''}</div>`).join('')}</div>${!state.pets.length?'<p class="empty">Todavía no tienes huevos.</p>':''}`;}
let selectedPlayArea = '';

function playAreas() {
  const active = p();
  const areas = new Map();
  if (!active || active.egg) return areas;
  const level = E.level(active);
  for (const q of E.bank(state)) {
    if (!R.allowed(q, level)) continue;
    const name = A.displayArea(q);
    if (!areas.has(name)) areas.set(name, {subjects: new Set(), games: []});
    areas.get(name).subjects.add(q.subject);
  }
  for (const game of games) {
    if ((game.minLevel || 1) > level) continue;
    const matches = [...areas].filter(([, area]) => area.subjects.has(game.subject));
    const exact = areas.get(game.subject);
    if (exact) exact.games.push(game);
    else for (const [, area] of matches) area.games.push(game);
  }
  return areas;
}

const playSubjectStyles = [
  [/matemát|estadíst/, '🔢', 'plum'],
  [/medio natural|biolog|geolog|ecolog|ambiental|ciencias generales/, '🌿', 'green'],
  [/artíst|plástic|dibujo|diseño|volumen|audiovisual|escénic/, '🎨', 'rose'],
  [/física y química|química|^física$/, '🧪', 'blue'],
  [/educación física|actividad física|deporte/, '🏃', 'amber'],
  [/extranjera|inglés|francés|latín|griego/, '🌍', 'blue'],
  [/lengua|literatura/, '📖', 'rose'],
  [/historia|geograf|clásica|unión europea|extremestiza/, '🧭', 'amber'],
  [/música|musical|coro/, '🎵', 'plum'],
  [/tecnolog|digital|ingenier|inteligencia artificial/, '💡', 'blue'],
  [/econom|emprend|empresa/, '📊', 'green'],
  [/valores|filosof|psicolog|orientación/, '🤝', 'amber']
];

function playSubjectStyle(name) {
  const match = playSubjectStyles.find(([pattern]) => pattern.test(name.toLowerCase()));
  return match ? match.slice(1) : ['📚', 'green'];
}

function playCharacter(active) {
  const level = E.level(active);
  const xp = E.xpProgress(active);
  return '<section class="play-character" aria-label="Criatura activa"><div class="pet" aria-hidden="true">'
    + petArt(active) + '</div><div class="play-character-info"><strong>' + esc(active.name)
    + '</strong><span>Nivel ' + level + ' · ' + Number(active.xp || 0).toLocaleString('es-ES') + ' XP acumulada</span>'
    + (level === 100 ? '<small>Nivel máximo</small>' : '<div class="xp-line" aria-label="Experiencia del nivel">'
      + meter(xp.percent) + '<small>' + xp.current + '/' + xp.target + ' XP</small></div><small>'
      + (xp.current >= xp.target ? 'Completa la misión evolutiva para subir de nivel.'
        : 'Faltan ' + (xp.target - xp.current).toLocaleString('es-ES') + ' XP para el nivel ' + (level + 1))
      + '</small>') + '</div></section>';
}

function discover() {
  const active = p();
  if (!active || active.egg) return '<h1>Aprender y jugar</h1><p>Incuba una criatura para abrir sus materias.</p>'
    + btn('nav', 'Ir a Mi Curimon', 'creature', 'primary full');
  const areas = [...playAreas().keys()].sort((a, b) => a.localeCompare(b, 'es'));
  return '<h1>Aprender y jugar</h1>' + playCharacter(active)
    + needsWarning(active) + '<div class="grid play-subject-grid">' + areas.map(area => {
      const [icon, color] = playSubjectStyle(area);
      return btn('playArea', '<span class="play-subject-icon" aria-hidden="true">' + icon
        + '</span><span>' + esc(area) + '</span>', area, 'full subject-card play-subject-' + color);
    }).join('') + '</div>'
    + '<details class="panel"><summary>Más actividades</summary>'
    + btn('nav', 'Academia y temas', 'academy', 'full')
    + btn('nav', 'Repasar', 'reviewDue', 'full')
    + btn('fact', 'Descubrir una curiosidad', '', 'full')
    + btn('nav', 'Enciclopedia', 'encyclopedia', 'full')
    + btn('nav', 'Misiones de clase', 'classroom', 'full')
    + btn('nav', 'Explorar mundos', 'worlds', 'full')
    + btn('nav', 'Entrar en la arena', 'arena', 'full') + '</details>';
}

function subjectPlay() {
  const area = playAreas().get(selectedPlayArea);
  if (!area) return discover();
  return '<h1>' + esc(selectedPlayArea) + '</h1>' + playCharacter(p()) + needsWarning(p())
    + btn('playQuestion', 'Responder preguntas', selectedPlayArea, 'primary full')
    + (area.games.length ? '<h2>Jugar</h2><div class="grid">' + area.games.map(game =>
      btn('game', esc(game.icon + ' ' + game.name), game.id, 'full')).join('') + '</div>' : '');
}

function more() {
  const sections = [
    ['Criaturas', [['pets', 'Mis criaturas'], ['collection', 'Colección'], ['customize', 'Personalizar']]],
    ['Misiones y progreso', [['missions', 'Misiones'], ['progress', 'Mi progreso'], ['games', 'Catálogo de minijuegos']]],
    ['Ajustes', [['settings', 'Días de juego y ajustes'], ['profile', 'Perfil'], ['teacher', 'Profesorado']]]
  ];
  return '<h1>Más</h1>'+btn('nav','Cuenta y copia en línea','online','full')+btn('promo','Código promocional','','full') + sections.map(([title, links]) =>
    '<details class="panel"><summary>' + title + '</summary>'
    + links.map(([id, label]) => btn('nav', label, id, 'full')).join('')
    + '</details>'
  ).join('');
}

function choiceBtn(action,label,id,selected){
 return btn(action,label,id,selected?'primary is-selected':'soft').replace('<button ','<button aria-pressed="'+Boolean(selected)+'" ');
}
function roomStage(creature){
 const floorItems=E.roomDecorations(creature,'floor').map(byItem).filter(Boolean);
 const rug=floorItems.find(item=>item.id==='rug');
 const floorProps=floorItems.filter(item=>item.id!=='rug');
 const zone=(key,label,items)=>'<div class="room-display-zone room-display-'+key+'" data-prop-count="'+items.length+'" aria-label="'+label+'">'
  +items.map(item=>'<span class="room-display-prop" data-room-prop="'+attr(item.id)+'" role="img" aria-label="'+attr(item.name)+'">'+roomObjectThumbnail(item.id)+'</span>').join('')+'</div>';
 return '<div class="room-stage">'+zone('ceiling','Decoración de techo',E.roomDecorations(creature,'ceiling').map(byItem).filter(Boolean))
  +zone('wall','Decoración de pared',E.roomDecorations(creature,'wall').map(byItem).filter(Boolean))
  +(rug?'<div class="room-rug" data-room-prop="rug" role="img" aria-label="Alfombra bajo el Curimon">'+roomObjectThumbnail('rug')+'</div>':'')
  +zone('floor','Decoración de suelo',floorProps)
  +'<div class="pet spark room-character">'+petArt(creature)+'</div></div>';
}
const inventoryCategories=[['care','Cuidados'],['clothes','Complementos'],['decor','Habitación'],['colors','Colores']];
function inventoryTabs(){
 return '<h1>Tienda y mochila</h1><div class="shop-tabs" aria-label="Tienda y mochila">'
  +choiceBtn('nav','Tienda','shop',screen==='shop')+choiceBtn('nav','Mochila','bag',screen==='bag')+'</div>'
  +'<div class="shop-tabs inventory-categories" aria-label="Categorías">'
  +inventoryCategories.map(([id,label])=>choiceBtn('shopType',label,id,shopType===id)).join('')+'</div>';
}
function zoneTabs(){
 return '<div class="shop-tabs" aria-label="Lugar de la decoración">'
  +choiceBtn('decorFilter','Suelo','floor',decorFilter==='floor')
  +choiceBtn('decorFilter','Pared','wall',decorFilter==='wall')
  +choiceBtn('decorFilter','Techo','ceiling',decorFilter==='ceiling')+'</div>';
}
function accessoryTabs(){
 return '<div class="shop-tabs wardrobe-categories" aria-label="Tipos de complementos">'
  +wearableCategories.map(([id,label])=>choiceBtn('accessoryFilter',label,id,accessoryFilter===id)).join('')+'</div>'
  +'<p class="muted">Puedes combinar un complemento de cada tipo en el mismo Curimon.</p>';
}
const headgearOrder=id=>{const n=headgearIds.indexOf(id);return n<0?99:n;};
function equipmentBadge(creature,verb='Lo lleva'){
 if(!creature)return '';
 return '<div class="object-wearer"><div class="object-wearer-pet" aria-hidden="true">'+petArt(creature)
  +'</div><div><small>'+verb+'</small><b>'+esc(creature.name)+'</b></div></div>';
}
function accessoryIcon(item){
 const svg=item.type==='decor'?roomObjectThumbnail(item.id):item.type==='care'?careItemThumbnail(item.id):headgearThumbnail(headgearSkin(item.id));
 return svg?'<span class="item-art" aria-hidden="true">'+svg+'</span>':'<span class="item-art item-art-missing" role="img" aria-label="Ilustración pendiente">Ilustración pendiente</span>';
}
function wardrobeControl(item,actionLabel='Equipar'){
 const isDecor=item.type==='decor';
 const wearer=isDecor?E.decorOwner(state,item.id):E.wearableOwner(state,item.id);
 return wearer?equipmentBadge(wearer,isDecor?'Colocado en':'Lo lleva')
  +btn(isDecor?'takeDecor':'takeWearable','Quitar',item.id,'full')
  :'<p class="muted">En la mochila</p>'+btn('pickWearer',isDecor?'Colocar':actionLabel,item.id,'full');
}
function pickWearer(id){
 const item=byItem(id),isDecor=item?.type==='decor';
 if(!item||!['clothes','decor'].includes(item.type)||!(state.inventory[id]>0)
    ||(isDecor?E.decorOwner(state,id):E.wearableOwner(state,id)))return;
 const zone=isDecor?decorZone(id):null;
 const born=state.pets.filter(pet=>!pet.egg);
 const available=born.filter(pet=>!isDecor||E.roomDecorations(pet,zone).length<2);
 const verb=isDecor?'Colocar':'Equipar';
 if(!available.length){
  const reason=born.length?'No queda sitio en esa zona. Quita un adorno para liberar un hueco.':'Necesitas que nazca un Curimon primero.';
  open(verb+' '+esc(item.name),'<p>'+reason+'</p>'+btn('close','Entendido'));return;
 }
 open(verb+' '+esc(item.name),
  '<label for="wearable-pet">'+(isDecor?'¿En qué habitación?':'¿Qué Curimon lo llevará?')+'</label><select id="wearable-pet">'
  +available.map(pet=>opt(pet.id,pet.name+(isDecor?' · '+E.roomDecorations(pet,zone).length+'/2 ocupados':''),available.some(row=>row.id===p()?.id)?p().id:available[0].id)).join('')+'</select>'
  +'<p class="muted">'+(isDecor?'Solo puede estar colocado en una habitación. Hay dos huecos en esta zona.':'Cada accesorio lo puede llevar un solo Curimon. Si ya lleva otro del mismo tipo, se guardará en la mochila. El resto sigue puesto.')+'</p>'
  +btn(isDecor?'placeDecor':'equipWearable','Confirmar',id,'primary full')+btn('close','Cancelar','','full'));
}
function paletteShelf(onlyOwned=false){
 const current=p(), creature=current&&!current.egg?current:null;
 const lv=creature?E.level(creature):E.totalLevel(state);
 return '<div class="grid">'+palettes.map((color,id)=>{
  const available=color.price?ownsPalette(state,id):canEquipPalette(state,lv,id);
  if(onlyOwned&&!available)return '';
  const isSelected=!!creature&&(creature.variant||0)===id;
  const wearers=state.pets.filter(pet=>!pet.egg&&(pet.variant||0)===id);
  const action=available&&creature?choiceBtn('variant',isSelected?'Seleccionado':'Elegir',id,isSelected)
   :available?'<small>Incuba un huevo para usar este color.</small>'
   :color.price&&creature?btn('buyVariant','Comprar · '+color.price+' 🪙',id,'full'):'';
  const desc=color.price?(available?'En propiedad':color.price+' CURICOINS'):'Gratis · Nivel '+(1+id*2);
  return tile('🎨',color.name,desc,wearers.map(pet=>equipmentBadge(pet,'Lo usa')).join('')+action);
 }).join('')+'</div>';
}
function inventoryItems(onlyOwned=false){
 if(shopType==='colors')return paletteShelf(onlyOwned);
 const filtered=items.filter(i=>i.type===shopType&&(shopType!=='clothes'||wearableSlot(i.id)===accessoryFilter)&&(!onlyOwned||state.inventory[i.id]>0)
   &&(i.type!=='decor'||(decorZone(i.id)===decorFilter&&(onlyOwned||roomDecorCatalog[decorFilter].includes(i.id)||state.inventory[i.id]>0))));
 if(shopType==='clothes')filtered.sort((a,b)=>headgearOrder(a.id)-headgearOrder(b.id));
 if(shopType==='decor')filtered.sort((a,b)=>{
  const order=id=>{const n=roomDecorCatalog[decorFilter].indexOf(id);return n<0?99:n;};
  return order(a.id)-order(b.id);
 });
 const page=onlyOwned?filtered:filtered.slice(shopPage*24,shopPage*24+24);
 const cards=page.map(i=>{
  const owned=state.inventory[i.id]>0;
  let desc=owned&&i.type!=='care'?'Ya lo tienes':onlyOwned?(i.type==='care'?'Cantidad: '+state.inventory[i.id]:'En propiedad'):(i.price?i.price+' 🪙':'Gratis');
  if(i.type==='care'&&!onlyOwned)desc+=' · +'+i.value+' '+({food:'Alimentación',water:'Hidratación',joy:'Felicidad',energy:'Energía',health:'Vida'}[i.need]||'Cuidado');
  const action=i.type!=='care'&&owned?wardrobeControl(i,onlyOwned?'Equipar':'Usar'):onlyOwned?btn('use','Usar',i.id,'full'):btn('buy','Comprar',i.id,'full');
  return tile(accessoryIcon(i),i.name,desc,action);
 }).join('');
 const pages=onlyOwned?'':'<div class="split">'+(shopPage>0?btn('shopPage','Anterior',shopPage-1):'<span></span>')
  +((shopPage+1)*24<filtered.length?btn('shopPage','Siguiente',shopPage+1):'<span></span>')+'</div>';
 return (shopType==='clothes'?accessoryTabs():shopType==='decor'?zoneTabs()+'<p class="muted">Cada habitación tiene dos huecos en el techo y dos en el suelo.</p>':'')
  +(cards?'<div class="grid">'+cards+'</div>':'<p class="empty">Todavía no tienes objetos en esta categoría.</p>')+pages;
}
function bag(){return inventoryTabs()+inventoryItems(true)+panel('Tu habitación',btn('nav','Cambiar el fondo y ver la decoración','customize','full'));}
function shop(){return inventoryTabs()+'<p class="muted">Los complementos y adornos se compran una vez. Los objetos de cuidado se gastan al usarlos.</p>'+inventoryItems();}
function worldPage(){return `<h1>Explorar mundos</h1>${btn('nav','⚔️ Arena de guardianes','arena','primary full')}<div class="grid">${worlds.map(w=>tile(w.icon,w.name,`${w.subject} · Nivel ${w.level}`,E.level(p())>=w.level?btn('world',p()?.world===w.id&&state.visited.includes(w.id)?'Continuar · 0 energía':'Explorar · 10 energía',w.id,'primary'):`<p class="pill">🔒 Nivel ${w.level}</p>`)).join('')}</div>`;}
function gamePage(){const l=E.level(p()),unlocked=games.filter(g=>l>=(g.minLevel||1)),locked=games.filter(g=>l<(g.minLevel||1));const card=g=>tile(g.icon,esc(g.name),esc(g.subject)+(g.minLevel?' · Nivel '+g.minLevel:''),l>=(g.minLevel||1)?btn('game','Jugar',g.id,'primary'):'<small>🔒 Necesitas nivel '+(g.minLevel||1)+'</small>');return '<h1>Juegos</h1>'+(p()&&!p().egg?needsWarning(p()):'')+'<details class="panel"><summary>Expediciones y combates</summary>'+btn('nav','Explorar mundos','worlds','full')+btn('nav','Entrar en la arena','arena','full')+'</details><h2>Minijuegos</h2><div class="grid">'+unlocked.map(card).join('')+'</div>'+(locked.length?'<details><summary>Próximos desbloqueos ('+locked.length+')</summary><div class="grid">'+locked.map(card).join('')+'</div></details>':'');}
function encyclopedia(){const rows=E.bank(state).filter(q=>state.discoveries[q.id]&&(!filter||q.subject===filter)&&(!favorites||state.discoveries[q.id].favorite)&&(!search||`${q.fact} ${q.subject}`.toLowerCase().includes(search.toLowerCase())));return `<h1>Mi enciclopedia</h1><p>${state.stats.discoveries} descubrimientos</p><section class="panel"><label for="find">Buscar</label><input id="find" value="${attr(search)}" placeholder="Ej. planetas"><label>Materia</label><select id="filter"><option value="">Todas</option>${subjectOptions(filter)}</select><label><input type="checkbox" id="favorites" ${favorites?'checked':''}> Solo favoritos</label>${btn('search','Aplicar filtros','','full')}</section>${rows.map(q=>panel(esc(q.subject),`<p>${esc(q.fact)}</p><small>${esc(q.source)}</small><p>${btn('favorite',state.discoveries[q.id].favorite?'★ Favorito':'☆ Guardar',q.id)} ${btn('review','Repasar',q.id)}</p>`)).join('')||'<p class="empty">No hay descubrimientos con estos filtros.</p>'}`;}
const primaryProgressCourses = Array.from({length: 6}, (_, i) => (i + 1) + '.º Primaria');
const progressCourses = [...primaryProgressCourses, ...R.schoolYears.slice(1)];
const bachOptatives = {
  '1.º Bachillerato': ['Segunda Lengua Extranjera', 'Inteligencia Artificial'],
  '2.º Bachillerato': ['Segunda Lengua Extranjera', 'Psicología', 'Actividad Física y Salud', 'Ecología y Sostenibilidad Ambiental']
};

function progressArea(question) {
  if (primaryProgressCourses.includes(question.course) && question.course !== '6.º Primaria') {
    return A.assignArea({...question, course: '6.º Primaria'});
  }
  return A.displayArea(question);
}

function progress() {
  const groups = new Map(progressCourses.map(course => [course, new Map()]));
  for (const course of progressCourses) {
    const subjects = groups.get(course);
    const primary = primaryProgressCourses.includes(course);
    const curriculum = A.catalog.filter(row => row.course === (primary ? '6.º Primaria' : course));
    for (const {name, route} of curriculum) {
      if (primary && course !== '6.º Primaria' && name === 'Educación en Valores Cívicos y Éticos') continue;
      if (!subjects.has(name)) subjects.set(name, {name, route: primary ? 'Áreas' : route, questions: []});
    }
    for (const name of bachOptatives[course] || []) {
      subjects.set(name, {name, route: 'Optativas', questions: []});
    }
    subjects.set('Religión', {name: 'Religión', route: 'Oferta voluntaria', questions: []});
  }
  for (const question of content) {
    if (question.retiredForProgression) continue;
    const subjects = groups.get(question.course);
    if (!subjects) continue;
    const name = progressArea(question);
    if (!subjects.has(name)) subjects.set(name, {name, route: 'Práctica complementaria', questions: []});
    subjects.get(name).questions.push(question);
  }
  const stages = [['Primaria', primaryProgressCourses], ['ESO', progressCourses.slice(6, 10)], ['Bachillerato', progressCourses.slice(10)]];
  const rows = stages.map(([stage, stageCourses]) => '<h2>' + stage + '</h2>' + stageCourses.map(course => {
    const subjects = [...groups.get(course).values()];
    const byRoute = new Map();
    for (const subject of subjects) {
      if (!byRoute.has(subject.route)) byRoute.set(subject.route, []);
      byRoute.get(subject.route).push(subject);
    }
    const total = subjects.reduce((sum, subject) => sum + subject.questions.length, 0);
    return '<details class="panel"><summary>' + esc(course) + ' · ' + total + ' preguntas</summary>'
      + [...byRoute].map(([route, rows]) => '<h3>' + esc(route) + '</h3>' + rows.map(({name, questions}) => {
        const answered = questions.filter(q => state.learning[q.id]?.attempts > 0).length;
        return '<div class="list-item"><strong>' + esc(name) + '</strong> · ' + answered + '/' + questions.length
          + (questions.length ? btn('progressQuestions', 'Ver preguntas', JSON.stringify([course, name, 0]), 'soft') : '') + '</div>';
      }).join('')).join('') + '</details>';
  }).join('')).join('');
  return '<h1>Mi progreso</h1><p>Preguntas respondidas / disponibles</p>' + rows
    + '<details class="panel"><summary>Tu aventura</summary><p>Nivel máximo: ' + E.totalLevel(state)
    + ' · Nacimientos: ' + state.stats.hatched + ' · Descubrimientos: ' + state.stats.discoveries
    + ' · Juegos: ' + state.stats.games + ' · Cuidados: ' + state.stats.cares + '</p></details>';
}

function progressQuestions(id) {
  const [course, name, page] = JSON.parse(id);
  const rows = content.filter(q => !q.retiredForProgression && q.course === course && progressArea(q) === name);
  const size = 25;
  const first = page * size;
  const pageButton = (label, index) => btn('progressQuestions', label, JSON.stringify([course, name, index]), 'soft');
  open(esc(name), '<p>' + esc(course) + ' · ' + (first + 1) + '–' + Math.min(first + size, rows.length) + ' de ' + rows.length + '</p>'
    + '<ol start="' + (first + 1) + '">' + rows.slice(first, first + size).map(q =>
      '<li>' + esc(q.prompt) + (state.learning[q.id]?.attempts > 0 ? ' ✓' : '') + '</li>').join('') + '</ol>'
    + '<div class="split">' + (page > 0 ? pageButton('Anterior', page - 1) : '<span></span>')
    + (first + size < rows.length ? pageButton('Siguiente', page + 1) : '') + '</div>');
  modal.scrollTop = 0;
}

function settings(){const x=state.settings;return (welcomeSettings?btn('welcomeBack','← Volver a la bienvenida','','full'):'')+'<h1>'+(x.configured?'Ajustes':'¿Cuándo vas a jugar?')+'</h1>'+panel('Días de cuidado','<form id="settings-form"><label>Elige tus días activos</label><select name="mode">'+R.MODES.map(([v,t])=>opt(v,t,x.pending?.mode||x.mode)).join('')+'</select><p class="info">En días activos se consumen recursos y ganas XP. En descanso puedes practicar sin recompensas. Los cambios se aplican el próximo lunes.</p>'+(x.pending?'<p>Cambio previsto: '+esc(x.pending.at)+'</p>':'')+'<button class="primary full" type="submit">Guardar</button></form>')+(x.configured?panel('Pausa y copias',btn('pause',x.paused?'Reanudar':'Activar vacaciones','','full')+'<p>'+btn('export','Exportar copia','','full')+'</p><label>Importar copia de Evolution</label><input id="import-save" type="file" accept=".json"><p>'+btn('import','Restaurar copia','','full')+'</p>')+panel('Docentes',btn('nav','Modo docente local','teacher','full')):'')+(welcomeSettings&&!x.configured?panel('Recuperar partida','<label for="import-save">Importar una copia de CURIMON</label><input id="import-save" type="file" accept=".json">'+btn('import','Restaurar copia','','full')):'')+'<p class="muted">CURIMON '+VERSION+' · Sin cuentas ni pagos.</p>'+(welcomeSettings?'':btn('welcomeBack','Volver al menú inicial','','full'));}
function profile(){return `<h1>Mi perfil</h1>${panel('Personalizar aprendizaje',`<form id="profile-form"><label>Apodo (opcional)</label><input name="name" maxlength="30" value="${attr(state.profile.name)}"><label>Curso</label><select name="course">${courses.map(c=>opt(c,c,state.profile.course)).join('')}</select><label>Dificultad orientativa</label><select name="difficulty">${[[1,'Inicial'],[2,'Intermedia'],[3,'Avanzada']].map(([n,t])=>opt(n,t,state.profile.difficulty)).join('')}</select><fieldset><legend>Materias preferidas (opcional)</legend>${subjects.map(s=>`<label><input type="checkbox" name="subject" value="${attr(s)}" ${state.profile.subjects.includes(s)?'checked':''}> ${esc(s)}</label>`).join('')}</fieldset><button type="submit" class="primary full">Guardar perfil</button></form>`)}`;}
function teacher(){const t=state.teacher;return `<h1>Modo docente</h1><div class="notice">Modo local: organiza grupos y actividades en este dispositivo. No hay cuentas, alumnado remoto ni sincronización. No introduzcas datos identificativos de menores.</div>${panel('Grupos',`<form id="group-form"><label>Nombre del grupo</label><input name="name" required maxlength="60" placeholder="Ej. 3.º ESO A"><button class="primary full" type="submit">Crear grupo</button></form>${t.groups.map(g=>`<p>${esc(g.name)} · Código local: <strong>${esc(g.code)}</strong> ${btn('exportClass','Exportar paquete',g.id)}</p>`).join('')}`)}${panel('Editor de actividades',`<form id="question-form"><label>Materia</label><select name="subject">${subjectOptions('Tecnología')}</select><label>Curiosidad / información previa</label><textarea name="fact" required maxlength="500"></textarea><label>Pregunta</label><input name="prompt" required maxlength="250"><label>Respuesta correcta</label><input name="correct" required><label>Respuesta incorrecta 1</label><input name="wrong1" required><label>Respuesta incorrecta 2</label><input name="wrong2" required><label>Explicación</label><textarea name="explanation" required></textarea><label>Fuente</label><input name="source" required><button class="primary full" type="submit">Añadir actividad</button></form><p>${t.questions.length} actividades propias</p><label>Importar banco de preguntas JSON</label><input type="file" id="import-bank" accept=".json,application/json"><p>${btn('importBank','Importar actividades','','full')}</p>`)}${panel('Misiones docentes',t.groups.length?`<form id="assignment-form"><label>Grupo</label><select name="group">${t.groups.map(g=>opt(g.id,g.name)).join('')}</select><label>Título</label><input name="name" required><label>Materia de la actividad</label><select id="teacher-subject">${subjectOptions(teacherSubject)}</select><label>Actividad</label><select name="question">${E.bank(state).filter(q=>q.subject===teacherSubject).map(q=>opt(q.id,q.prompt)).join('')}</select><button class="primary full" type="submit">Crear misión local</button></form>${t.assignments.map(a=>`<div class="list-item"><strong>${esc(a.name)}</strong><p>${t.completed.includes(a.id)?'✓ Completada en este dispositivo':btn('assignment','Realizar misión',a.id)}</p></div>`).join('')}`:'<p>Crea primero un grupo.</p>')}${panel('Informes de clase',`<p>Importa informes anónimos entregados por el alumnado. El número de archivos no equivale a alumnos únicos.</p><input type="file" id="class-report" accept=".json,application/json">${btn('importClassReport','Importar informe','','full')}${t.groups.map(g=>`<p>${esc(g.name)}: ${(t.reports||[]).filter(r=>r.code===g.code).length} informes recibidos</p>`).join('')}${btn('exportClassSummary','Exportar resumen','','full')}`)}${panel('Exportar',btn('exportBank','Banco propio JSON','','full')+`<p>${btn('exportReport','Informe de aprendizaje local','','full')}</p>`+btn('exportAssignments','Misiones locales JSON','','full'))}`;}
let dialogOrigin=null;function open(title,html){if(!modal.open)dialogOrigin=document.activeElement;body.innerHTML=`<div class="row"><h2 id="modal-title">${title}</h2>${btn('close','✕','','icon')}</div>${html}${missionAward?'<p class="info mission-award" role="status">'+esc(missionAwardMessage(missionAward))+'</p>':''}`;if(!modal.open){modal.showModal();document.body.classList.add('dialog-open');body.querySelector('h2')?.setAttribute('tabindex','-1');body.querySelector('h2')?.focus();}}function close(){current=null;trial=null;modal.classList.remove('battle-question');document.body.classList.remove('dialog-open');if(modal.open)modal.close();}
function nextXpQuestion(context,exclude=[]){
 if(context.kind==='review')return E.dueReviews(state).find(q=>!exclude.includes(q.id)&&!E.xpQuestionMissed(state,q));
 return E.pick(state,{...context.selection,exclude,xpQuiz:true,challenge:context.kind==='challenge'});
}
function start(q,context={kind:'learn'}){
 if(q&&E.isXpQuiz(context.kind)&&E.xpQuestionMissed(state,q))q=nextXpQuestion(context,[q.id]);
 if(!q){toast('No hay otras preguntas disponibles.');return;}if(!state.settings.configured){navigate('settings');return;}if(!E.isXpQuiz(context.kind)&&context.kind!=='care'){if(!['trial','battle','gate','revival'].includes(context.kind))E.discover(state,q);persist();}current={q,context,done:false,order:[],revealed:false,attempts:0,multi:[],optionOrder:shuffled(q.options.map((_,i)=>i)),pairOrder:shuffled(q.options.map((_,i)=>i)),petId:p()?.id};renderChallenge();}
function renderChallenge(){const c=current,q=c.q;let controls='';if(['choice','boolean'].includes(q.type)){controls=c.optionOrder.map(i=>btn('answer',esc(q.options[i]),i,`choice ${c.selected===i?(c.done?'correct':'wrong'):''}`)).join('');}else if(q.type==='multi'){controls='<p class="muted">Marca todas las respuestas correctas y comprueba.</p>'+c.optionOrder.map(i=>'<button type="button" class="choice multi-choice" data-act="multiToggle" data-id="'+i+'" aria-pressed="'+c.multi.includes(i)+'">'+(c.multi.includes(i)?'☑ ':'☐ ')+esc(q.options[i])+'</button>').join('')+btn('multiCheck','Comprobar ('+c.multi.length+')','','primary full');}else if(['text','number'].includes(q.type)){controls=`<form id="answer-form"><label for="response">Tu respuesta</label><input id="response" name="response" required ${q.type==='number'?'inputmode="decimal"':''}><button class="primary full" type="submit">Comprobar</button></form>`;}else if(q.type==='match'){controls=`<form id="match-form">${q.options.map((o,i)=>`<label for="pair-${i}">${esc(o)}</label><select id="pair-${i}" name="pair" required><option value="">Selecciona…</option>${c.pairOrder.map(j=>opt(j,q.pairs[j])).join('')}</select>`).join('')}<button class="primary full" type="submit">Comprobar</button></form>`;}else if(q.type==='order'||q.type==='memory'){if(q.type==='memory'&&!c.revealed)controls=`<div class="info" style="font-size:2rem;text-align:center">${q.options.map(esc).join(' · ')}</div>${btn('reveal','Ya lo he memorizado','','primary full')}`;else{const order=c.optionOrder;controls=`<p class="info">${c.order.map(i=>esc(q.options[i])).join(' → ')||'Pulsa en el orden correcto'}</p>${order.filter(i=>!c.order.includes(i)).map(i=>btn('order',esc(q.options[i]),i,'choice')).join('')}${btn('clearOrder','Empezar de nuevo')}${c.order.length===q.options.length?btn('checkOrder','Comprobar','','primary full'):''}`;}}if(c.done&&c.context.kind==='trial')controls='<div class="info"><strong>'+(c.trialCorrect?'¡Correcto!':'Respuesta incorrecta')+'</strong><p>'+esc(q.explanation)+'</p>'+answerDetails(q)+'</div>'+btn('trialNext',trial.done?'Ver resultado':'Siguiente reto','','primary full');else if(c.done&&c.context.kind==='care'&&c.careCorrect===false)controls='<div class="notice"><strong>Respuesta incorrecta. No has ganado puntos ni recuperación.</strong><p>'+esc(q.explanation)+'</p>'+answerDetails(q)+'</div>'+btn('challengeCare','Otra pregunta',c.context.item,'primary full')+btn('finish','Terminar por ahora','','full');else if(c.done&&c.xpCorrect===false)controls='<div class="notice"><strong>Respuesta incorrecta. No has ganado XP ni monedas.</strong><p>'+esc(q.explanation)+'</p>'+answerDetails(q)+'</div>'+btn('xpNext','Otra pregunta','','primary full')+btn('finish','Terminar por ahora','','full');else if(c.done)controls=`<div class="info"><strong>¡Bien hecho!</strong><p>${esc(q.explanation)}</p>${answerDetails(q)}<p>${esc(c.reward||'')}</p></div>${c.context.kind==='expedition'?btn('worldReturn','Volver a la expedición',X.expeditions.find(e=>e.id===c.context.id)?.world,'full'):c.context.kind==='egg'&&p()?.egg&&R.dayActive(state.settings,Date.now())&&!p().reserve?btn('hatchNext','Siguiente pregunta','','primary full'):c.context.kind==='care'&&!c.context.earned?btn('challengeCare','Siguiente reto',c.context.item,'primary full')+btn('finish','Terminar por ahora','','full'):btn('finish',c.context.kind==='egg'?(p()?.egg?'Volver al huevo':'Conocer a mi criatura'):'Continuar','','full')}`;modal.classList.toggle('battle-question',c.context.kind==='battle');open(c.context.kind==='revival'?'Examen para revivir':c.context.kind==='egg'?'🥚 Incubación':c.context.kind==='care'?'🎁 Consigue un recurso':c.context.kind==='game'?'🎮 Minijuego':'💡 Descubrimiento',`<span class="pill">${esc(q.subject)}</span>${c.context.kind==='egg'?'<p class="notice">'+(c.done?'Aciertos: '+(p()?.cracks||0)+'/'+INCUBATION_TARGET:'Pregunta '+Math.min(INCUBATION_TARGET,(p()?.cracks||0)+1)+' de '+INCUBATION_TARGET)+' · Primaria</p>'+meter((p()?.cracks||0)/INCUBATION_TARGET*100):c.context.kind==='revival'?'<p class="notice">Pregunta '+(trial.answers.length+1)+' de '+trial.questions.length+' · Sin pistas</p>':c.context.kind==='review'?'<p class="notice">Repaso sin pistas · '+esc(q.course)+'</p>':c.context.kind==='challenge'||c.context.kind==='gate'?'<p class="notice">'+(c.context.kind==='gate'?'Misión de evolución':'Reto sin pistas: bonus por primer acierto en un concepto nuevo')+'</p>':c.context.kind==='trial'?'<p class="notice">Prueba sin pistas · '+(c.done?trial.answers.length:trial.answers.length+1)+'/5</p>':c.context.kind==='battle'?'<p class="notice">Reto de combate: responde sin pistas.</p>':`<div class="info"><strong>¿Sabías que…?</strong><p>${esc(q.fact)}</p></div>`}${questionVisual(q.visual)}<h3>${esc(q.prompt)}</h3>${controls}${!c.done&&c.error?`<div class="notice">${esc(c.error)}<p>${esc(q.explanation)}</p>${answerDetails(q)}</div>`:''}${c.context.kind==='revival'?'':'<small>Referencia orientativa: '+esc(q.source)+'</small>'}`);}
function check(value){const c=current;if(!c||c.done)return;const q=c.q;if(c.context.kind==='care'){const result=E.answerCare(state,state.pets.find(a=>a.id===c.petId),q,value,c.context.item);if(!result){close();toast('Este reto ya no está disponible. Elige otra pregunta.');return;}c.done=true;c.careCorrect=result.correct;c.reward=result.reward;c.context.earned=result.earned;if(result.correct)homeFact=null;persist({collect:result.correct});renderChallenge();return;}if(E.isXpQuiz(c.context.kind)){const result=E.answerXpQuestion(state,state.pets.find(a=>a.id===c.petId),q,value,c.context.kind);if(!result){close();toast('Ya fallaste esta pregunta hoy. Elige otra.');return;}c.done=true;c.xpCorrect=result.correct;c.reward=result.reward;homeFact=null;persist({collect:result.correct});renderChallenge();return;}const ok=E.answerCorrect(q,value);c.attempts++;c.context.firstAttempt=c.attempts===1;if(c.context.kind==='revival'){if(!Q.answerRevival(state,trial,q,ok))return;persist();revivalNext();return;}if(['challenge','trial','battle','gate','review'].includes(c.context.kind))E.discover(state,q);if(c.context.kind==='trial'){if(!Q.answer(state,trial,q,ok))return;c.done=true;c.trialCorrect=ok;persist();renderChallenge();return;}E.record(state,q,ok,c.context.kind==='battle'?B.actor(state,battle):p(),c.context.kind==='review');if(c.context.kind==='battle'){B.answer(state,battle,q,ok);current=null;persist();renderBattle(q.explanation,q);return;}if(ok){c.done=true;const wasAllowed=R.allowed(q,E.level(p()));c.reward=E.reward(state,state.pets.find(a=>a.id===c.petId),q,c.context);if(c.context.kind==='expedition'&&R.dayActive(state.settings,Date.now())&&p()&&!p().hibernating&&!p().reserve&&wasAllowed){const e=X.expeditions.find(x=>x.id===c.context.id);if(e){X.completeStep(state,e,q);if(X.collect(state,p(),e))c.reward+=' · Expedición completada: +'+e.xp+' XP y +'+e.coins+' CURICOINS.';}}homeFact=null;}else{c.error='¡Casi! Lee la explicación y vuelve a intentarlo.';c.order=[];c.multi=[];}persist();renderChallenge();$('#wallet').textContent=`🪙 ${state.coins}`;}
function care(id) {
  const active = p();
  if (id === 'learn') return start(homeFact || E.pick(state));
  if (id === 'explore') return navigate('worlds');
  if (!active || active.egg) return toast('Primero incuba un huevo.');
  if (active.reserve) return toast('Activa esta criatura desde Criaturas.');
  if (active.hibernating) return toast('Primero aprueba el examen para revivir.');
  if (!R.dayActive(state.settings, Date.now())) return toast('Hoy es descanso; puedes aprender sin recompensas.');
  const need = id === 'sleep' ? 'energy' : id;
  const options = items.filter(item => item.type === 'care' && item.need === need).sort((a, b) => a.value - b.value);
  const tiers = ['', 'Fácil', 'Media', 'Difícil'];
  const cards = options.map(item => {
    const stock = state.inventory[item.id] || 0;
    const count = active.careProgress?.[item.id]?.length || 0;
    const effect = '+' + item.value + ' de ' + needs[need].name.toLowerCase();
    return panel(item.icon + ' ' + esc(item.name),
      '<p><strong>' + esc(effect) + '</strong> · ' + count + '/' + item.tasks + ' aciertos'
      + ' · ' + tiers[R.careDifficulty(item.id)] + '</p>'
      + (stock ? btn('useCare', 'Usar (' + stock + ' en mochila)', item.id, 'primary full') : '')
      + btn('challengeCare', count ? 'Continuar retos' : 'Conseguir aprendiendo', item.id, stock ? 'full' : 'primary full'));
  }).join('');
  const notes = need === 'health'
    ? '<p>La vida se recupera hasta el 100 %. Arena: mínimo 40 %. Evolución: mínimo 60 %. Con 0 %, tendrás que aprobar el examen para revivir.</p>' : '';
  open((need === 'health' ? 'Curar a ' : 'Cuidar a ') + esc(active.name), '<p>Solo cuentan los aciertos. Si fallas, podrás probar con otra pregunta.</p>' + notes + cards);
}

function readFile(id){const f=$(id)?.files?.[0];if(!f)throw Error('Selecciona un archivo.');if(f.size>10000000)throw Error('Archivo demasiado grande.');return f.text().then(JSON.parse);}
async function act(a,id){if(saveBlocked&&!['rescueSave','newSave','import'].includes(a))return;switch(a){case'welcomePlay':welcomeSettings=false;navigate(!state.settings.configured?'settings':state.pets.length?'home':'eggs');return;case'welcomeSettings':welcomeSettings=true;navigate('settings');return;case'welcomeBack':welcomeSettings=false;navigate('welcome');return;case'shareApp':{const shareUrl=new URL('./',window.location.href).href;const shareData={title:'CURIMON',text:'¡Descubre CURIMON! Aprende, juega y cuida tus criaturas.',url:shareUrl};if(typeof navigator.share==='function'){try{await navigator.share(shareData);toast('¡Gracias por compartir CURIMON!');}catch(error){if(error?.name==='AbortError')return;if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(shareUrl);toast('Enlace de CURIMON copiado');}else window.prompt('Copia el enlace de CURIMON:',shareUrl);}return;}if(navigator.clipboard?.writeText){try{await navigator.clipboard.writeText(shareUrl);toast('Enlace de CURIMON copiado');}catch{window.prompt('Copia el enlace de CURIMON:',shareUrl);}}else window.prompt('Copia el enlace de CURIMON:',shareUrl);return;}case'missionFilter':missionFilter=id;missionOffset=0;break;case'missionPage':missionOffset=Math.max(0,Number(id)||0);break;case'trialBegin':trial=Q.begin(state,p());if(!trial)return toast('Necesitas una criatura nacida y cinco conceptos distintos.');trialNext();return;case'trialNext':trialNext();return;case'trialExit':trial=null;close();navigate('academy');return;case'rescueSave':S.download(S.recoveryData(),'curimon-recuperacion.json');return;case'newSave':if(!confirm('¿Iniciar una nueva partida? Descarga antes la copia de recuperación.'))return;saveBlocked=false;state=E.fresh();homeFact=null;navigate('settings');break;case'nav':close();navigate(id);return;case'promo':open('Código promocional',promoDialog());$('#promo-code')?.focus();return;case'teamBoss':battle=B.beginTeam(state,p(),id);if(!battle)return toast('Necesitas dos criaturas activas y preparadas.');persist();renderBattle();return;case'teamSwitch':if(B.switchMember(state,battle,Number(id)))renderBattle();return;case'boss':battle=B.begin(state,p(),id);if(!battle)return toast('Necesitas una criatura activa, nivel, vida y 15 de energía.');persist();renderBattle();return;case'battleAction':{let q=B.question(state,battle,id);if(!q)return toast('No hay retos disponibles o el combate ha terminado.');start(q,{kind:'battle'});return;}case'battleExit':battle=null;close();navigate('arena');return;case'close':close();show();return;case'speciesMenu':speciesMenu(id);return;case'speciesEgg':{if(!state.settings.configured){close();navigate('settings');return;}const sp=species.find(x=>x.id===id);if(!sp)return;E.addEgg(state,sp.family,sp.id);close();navigate('creature');break;}case'egg':E.addEgg(state,id);navigate('creature');break;case'reservePet':if(!E.reservePet(state,id))return toast('Mantén al menos una criatura activa.');homeFact=null;break;case'selectPet':{if(!E.activate(state,id))return toast('No puedes activar más criaturas ahora.');homeFact=null;navigate('creature');break;}case'playArea':if(playAreas().has(id)){selectedPlayArea=id;navigate('subjectPlay');}return;case'playQuestion':if(playAreas().has(id))start(E.pick(state,{area:id,challenge:true,xpQuiz:true}),{kind:'challenge',selection:{area:id}});return;case'creatureCard':creatureCard(id);return;case'evolutionInfo':creatureCard(p()?.id,true);return;case'rename':{const x=state.pets.find(x=>x.id===id);if(!x)return;open('Cambiar nombre',`<form id="rename-form"><input type="hidden" name="id" value="${attr(id)}"><label>Nombre</label><input name="name" maxlength="24" required value="${attr(x.name)}"><button type="submit" class="primary full">Guardar</button></form>`);return;}case'hatch':if(p()?.egg)start(E.pickIncubation(p()),{kind:'egg'});return;case'hatchNext':if(current?.done&&current.context.kind==='egg'&&p()?.egg&&R.dayActive(state.settings,Date.now())&&!p().reserve)start(E.pickIncubation(p()),{kind:'egg'});return;case'challenge':start(E.pick(state,{challenge:true,excludeConcepts:homeFact?[M.conceptKey(homeFact)]:[]})||E.pick(state,{challenge:true}),{kind:'challenge'});return;case'topic':{const [area,topic]=JSON.parse(id);start(E.pick(state,{area,topic,xpQuiz:true}),{kind:'learn',selection:{area,topic}});return;}case'fact':start(homeFact||E.pick(state));return;case'newfact':if(homeFact)E.discover(state,homeFact);homeFact=E.pick(state,{exclude:homeFact?[homeFact.id]:[]});break;case'subject':start(E.pick(state,{subject:id,xpQuiz:true}),{kind:'learn',selection:{subject:id}});return;case'academicArea':start(E.pick(state,{area:id,xpQuiz:true}),{kind:'learn',selection:{area:id}});return;case'care':care(id);break;case'xpNext':if(current?.done&&current.xpCorrect===false){const context=current.context;start(nextXpQuestion(context,[current.q.id]),context);}return;case'challengeCare':start(E.pick(state,{exclude:p()?.careProgress?.[id]||[],care:true,item:id}),{kind:'care',item:id});return;case'useCare':toast(E.useItem(state,p(),id)?'¡Cuidados recuperados!':'No puedes utilizar este recurso ahora.');close();break;case'goGames':close();navigate('games');return;case'recovery':{if(!p()?.hibernating)return;const total=R.revivalLength(E.level(p()));open('Revivir a '+esc(p().name),'<p>'+total+' preguntas. Necesitas '+R.revivalPassing(total)+' aciertos. Verás el resultado al terminar.</p>'+btn('revivalBegin','Empezar examen','','primary full'));return;}case'revivalBegin':trial=Q.beginRevival(state,p());if(!trial)return toast('No hay suficientes preguntas para el examen.');revivalNext();return;case'gate':if(!R.gateReady(p()))return;if(p().needs.health<60)return toast('Necesitas al menos 60 de vida.');start(E.pick(state,{exclude:p().gateAnswers?.[E.level(p())]||[],care:true,gate:true}),{kind:'gate'});return;case'pause':E.tick(state);state.settings.paused=!state.settings.paused;toast(state.settings.paused?'Vacaciones activadas':'Cuidados reanudados');break;case'variant':{const a=p(),n=Number(id);if(!a||a.egg||!canEquipPalette(state,E.level(a),n))return;a.variant=n;break;}case'buyVariant':{const a=p(),n=Number(id);if(!a||a.egg)return;if(!buyPalette(state,n))return toast('No puedes comprar ese color ahora.');a.variant=n;toast('Color comprado');break;}case'roomTheme':{const a=p(),t=roomThemes.find(t=>t.id===id);if(a&&!a.egg){if(id==='original')delete a.roomTheme;else if(t&&E.level(a)>=t.level)a.roomTheme=t.id;}break;}case'undress':if(E.equippedWearables(p()).includes(id))E.unequipWearable(state,id);break;
 case'keepDueling':close();return;
 case'resignNavigate':{
  const action=body.querySelector('[data-act="resignNavigate"]');if(action?.disabled)return;
  if(action)action.disabled=true;
  try{await online.resignDuel();close();navigate(id);}
  catch{toast('No se pudo registrar la rendición. Sigues en el duelo.');if(action?.isConnected)action.disabled=false;}
  return;
 }
 case'decorFilter':if(['floor','ceiling'].includes(id)){decorFilter=id;shopPage=0;}break;
 case'pickWearer':pickWearer(id);return;
 case'placeDecor':{const chosen=$('#wearable-pet')?.value;if(!E.placeDecor(state,id,chosen))return toast('No se pudo colocar: revisa los huecos libres.');close();toast('Adorno colocado');break;}
 case'takeDecor':if(E.removeDecor(state,id))toast('Adorno devuelto a la mochila');break;
 case'equipWearable':{const chosen=$('#wearable-pet')?.value;if(!E.equipWearable(state,id,chosen))return toast('No se pudo equipar. Comprueba que no lo lleva otro Curimon.');close();toast('Accesorio equipado');break;}
 case'takeWearable':if(E.unequipWearable(state,id))toast('Accesorio guardado en la mochila');break;case'shopType':shopType=id;shopPage=0;break;case'accessoryFilter':if(wearableCategories.some(([slot])=>slot===id)){accessoryFilter=id;shopPage=0;}break;case'shopPage':shopPage=Math.max(0,Number(id)||0);break;case'buy':{const item=byItem(id);if(!item){toast('Este objeto ya no está disponible.');break;}if(item.type!=='care'&&state.inventory[id]>0){toast('Ya lo tienes. Puedes usarlo desde la tienda o la mochila.');break;}if(state.coins<item.price){toast('No tienes monedas suficientes.');break;}if(state.settings.paused){toast('No puedes comprar mientras la partida está en pausa.');break;}if(!R.dayActive(state.settings,Date.now())){toast('La tienda no está disponible según el calendario de esta partida.');break;}toast(E.buy(state,id)?'Objeto conseguido':'No se pudo completar la compra.');break;}case'use':if(['clothes','decor'].includes(byItem(id)?.type)){pickWearer(id);return;}toast(E.useItem(state,p(),id)?'¡Objeto utilizado!':'Necesitas una criatura nacida y el objeto');break;case'world':if(!R.dayActive(state.settings,Date.now()))return toast('Exploraciones disponibles en días activos.');if(E.visit(state,p(),id)){const w=worlds.find(x=>x.id===id);openWorld(w.id);persist();return;}toast('Necesitas energía, nivel y una criatura activa.');break;case'expedition':{const e=X.expeditions.find(x=>x.id===id);if(!e||!X.available(state,e)||p()?.world!==e.world||!R.dayActive(state.settings,Date.now())||p()?.hibernating||p()?.reserve)return;const x=X.expeditionState(state,id);if(x.claimed||x.answers.length>=e.target)return;start(X.nextQuestion(state,e),{kind:'expedition',id});return;}case'expClaim':{const e=X.expeditions.find(x=>x.id===id);if(!e||!X.available(state,e)||p()?.world!==e.world||!R.dayActive(state.settings,Date.now())||p()?.hibernating||p()?.reserve)return;const x=X.expeditionState(state,id);if(x.claimed||x.answers.length<e.target)return;X.collect(state,p(),e);persist();openWorld(e.world);return;}case'worldReturn':openWorld(id);return;case'game':if(E.level(p())<(games.find(g=>g.id===id)?.minLevel||1))return toast('Necesitas subir de nivel.');startMiniGame(id);return;case'miniWire':if(mini?.action==='repair'&&!mini.done){mini.broken=!mini.broken;mini.error='';renderMini();}return;case'miniSwitch':if(mini?.circuit&&!mini.done){mini.closed=!mini.closed;mini.error='';renderMini();}return;case'miniPick':if(mini){MG.choose(mini,Number(id));renderMini();}return;case'miniReveal':if(mini){mini.revealed=true;renderMini();}return;case'miniReset':if(mini&&!mini.done){mini.selected=[];if(mini.circuit){mini.closed=Boolean(mini.initiallyClosed);mini.broken=mini.action==='repair';}mini.input='';if(mini.mode==='memory')mini.revealed=false;mini.position=mini.start??0;mini.steps=0;mini.error='';renderMini();}return;case'miniCheck':if(mini&&!mini.done){if(MG.correct(mini)){mini.done=true;const g=games.find(x=>x.id===mini.id);state.miniRecords??={};state.miniRecords[mini.id]=(state.miniRecords[mini.id]||0)+1;mini.rewarded=E.miniReward(state,p(),mini.id,g?.subject);persist();$('#wallet').textContent=`🪙 ${state.coins}`;}else mini.error='Todavía no. Prueba otra vez.';renderMini();}return;case'miniAgain':if(mini)startMiniGame(mini.id);return;case'claim':if(E.claim(state,id))toast('¡Recompensa recogida!');break;case'favorite':if(state.discoveries[id])state.discoveries[id].favorite=!state.discoveries[id].favorite;break;case'review':{const q=E.dueReviews(state).find(q=>q.id===id);if(q)start(q,{kind:'review'});return;}case'search':search=$('#find').value;filter=$('#filter').value;favorites=$('#favorites').checked;show();return;case'multiToggle':if(current&&!current.done&&current.q.type==='multi'){const i=Number(id);if(Number.isInteger(i)&&i>=0&&i<current.q.options.length){current.multi=current.multi.includes(i)?current.multi.filter(x=>x!==i):[...current.multi,i];renderChallenge();}}return;case'multiCheck':if(current?.q.type==='multi'&&current.multi.length)check(current.multi);return;case'answer':if(current){current.selected=Number(id);check(Number(id));}return;case'order':if(current&&!current.order.includes(Number(id))){current.order.push(Number(id));renderChallenge();}return;case'clearOrder':if(current){current.order=[];renderChallenge();}return;case'checkOrder':if(current)check(current.order);return;case'reveal':if(current){current.revealed=true;renderChallenge();}return;case'finish':close();show();return;case'rewardUse':if(current?.done&&current.careCorrect===true&&current.context.kind==='care'){const used=E.useItem(state,state.pets.find(x=>x.id===current.petId),current.context.item);close();toast(used?'¡Recurso utilizado!':'Guardado en tu mochila.');}break;case'export':S.download(state,'curimon-copia.json');return;case'import':{const raw=await readFile('#import-save');if(raw?.previewPromoUsed===true)throw Error('Esta copia pertenece a una partida con monedas de prueba. No se puede importar a la definitiva.');const imported=E.normalize(raw);if(!imported.teacher.questions.every(E.validQuestion))throw Error('Banco de actividades no válido');if(!confirm('¿Sustituir la partida local por esta copia?'))return;state=imported;saveBlocked=false;homeFact=null;navigate(state.pets.length?'home':'eggs');toast('Copia restaurada');break;}case'importBank':{const qs=await readFile('#import-bank');if(!Array.isArray(qs)||!qs.every(E.validQuestion))throw Error('Formato de actividades no válido');const ids=new Set(E.bank(state).map(x=>x.id));let n=0;for(const q of qs){if(!ids.has(q.id)){state.teacher.questions.push(q);ids.add(q.id);n++;}}toast(`${n} actividades importadas`);break;}case'exportClass':S.download(TP.makePack(state,id),'curimon-paquete-clase.json');return;case'importClass':{const n=TP.importPack(state,await readFile('#class-pack'));toast(`${n} misiones incorporadas`);break;}case'exportClassReport':S.download(TP.classReport(state,id),'curimon-informe-clase.json');return;case'importClassReport':TP.aggregateReport(state,await readFile('#class-report'));toast('Informe incorporado');break;case'exportClassSummary':S.download(state.teacher.reports||[],'curimon-resumen-clase.json');return;case'classMission':{const a=(state.teacher.imported||[]).find(x=>x.id===id);if(a&&!state.teacher.completed.includes(id))start(E.bank(state).find(q=>q.id===a.question),{kind:'assignment',id});return;}case'exportBank':S.download(state.teacher.questions,'curimon-banco-docente.json');return;case'exportReport':S.download({course:state.profile.course,stats:state.stats,learning:state.learning,discoveries:state.discoveries,completed:state.teacher.completed},'curimon-informe-local.json');return;case'exportAssignments':S.download({groups:state.teacher.groups,assignments:state.teacher.assignments,questions:state.teacher.questions},'curimon-misiones-locales.json');return;case'assignment':{const x=state.teacher.assignments.find(a=>a.id===id);if(x&&!state.teacher.completed.includes(id))start(E.bank(state).find(q=>q.id===x.question),{kind:'assignment',id});return;}default:return;}persist();if(!modal.open)show();}
document.addEventListener('click',async ev=>{const el=ev.target.closest('[data-act]');if(!el)return;ev.preventDefault();try{if(el.dataset.act==='progressQuestions')progressQuestions(el.dataset.id);else await act(el.dataset.act,el.dataset.id);}catch(e){toast(e.message||'No se pudo completar la acción.');}});
document.addEventListener('change',ev=>{if(ev.target.id==='teacher-subject'){teacherSubject=ev.target.value;const select=document.querySelector('[name=question]');if(select)select.innerHTML=E.bank(state).filter(q=>q.subject===teacherSubject).map(q=>opt(q.id,q.prompt)).join('');}});
document.addEventListener('submit',ev=>{ev.preventDefault();const f=ev.target,d=new FormData(f);try{switch(f.id){case'promo-form':{const status=f.querySelector('#promo-error'),submit=f.querySelector('[type="submit"]');if(status){status.hidden=true;status.textContent='';}if(submit)submit.disabled=true;void redeemPromo(d.get('code')).catch(error=>{if(status){status.textContent=error.message||'No se pudo canjear el código.';status.hidden=false;$('#promo-code')?.focus();}else toast(error.message||'No se pudo canjear el código.');}).finally(()=>{if(submit?.isConnected)submit.disabled=false;});return;}case'mini-number-form':if(mini?.mode==='circuit-number'){mini.input=String(d.get('value'));void act('miniCheck');}return;case'answer-form':check(d.get('response'));return;case'match-form':check(d.getAll('pair').map(Number));return;case'rename-form':{const x=state.pets.find(x=>x.id===d.get('id'));if(x)x.name=String(d.get('name')).trim().slice(0,24)||x.name;close();break;}case'settings-form':{let first=!state.settings.configured;E.setSchedule(state,d.get('mode'));if(first&&!welcomeSettings)navigate('eggs');toast('Calendario guardado');break;}case'profile-form':state.profile={name:String(d.get('name')).trim(),course:d.get('course'),difficulty:Number(d.get('difficulty')),subjects:d.getAll('subject')};homeFact=null;toast('Perfil guardado');break;case'group-form':state.teacher.groups.push({id:E.uid(),name:String(d.get('name')).trim(),code:E.uid().replace(/-/g,'').slice(0,8).toUpperCase()});toast('Grupo local creado');break;case'question-form':{const options=[d.get('correct'),d.get('wrong1'),d.get('wrong2')].map(x=>String(x).trim());if(new Set(options).size!==3||options.some(x=>!x))throw Error('Escribe tres respuestas diferentes.');const answer=Math.floor(Math.random()*3);[options[0],options[answer]]=[options[answer],options[0]];state.teacher.questions.push({id:E.uid(),subject:d.get('subject'),fact:d.get('fact'),prompt:d.get('prompt'),options,answer,explanation:d.get('explanation'),source:d.get('source'),difficulty:1,course:state.profile.course,type:'choice'});toast('Actividad añadida');break;}case'assignment-form':state.teacher.assignments.push({id:E.uid(),group:d.get('group'),name:d.get('name'),question:d.get('question')});toast('Misión creada');break;default:return;}persist();show();}catch(e){toast(e.message);}});
modal.addEventListener('cancel',ev=>{if(modal.classList.contains('battle-question'))ev.preventDefault();});modal.addEventListener('close',()=>{if(!modal.open){modal.classList.remove('battle-question');document.body.classList.remove('dialog-open');current=null;mini=null;trial=null;missionAward=0;show();if(dialogOrigin?.isConnected)dialogOrigin.focus();else app.focus({preventScroll:true});dialogOrigin=null}});E.tick(state);persist();if(!saveBlocked&&online.duelsEnabled&&/^#duelo=[a-f0-9]{32}$/.test(location.hash)){screen='duels'}show();online.init();window.addEventListener('beforeunload',event=>{if(screen==='duels'&&online.needsDuelStay()){event.preventDefault();event.returnValue='';}});window.addEventListener('hashchange',()=>{if(!saveBlocked&&online.duelsEnabled&&/^#duelo=[a-f0-9]{32}$/.test(location.hash))navigate('duels')});let lastDay=state.day;setInterval(()=>{if(document.hidden)return;E.tick(state,Date.now(),true);if(lastDay!==state.day){goalShown=false;lastDay=state.day;}persist();if((screen==='home'||screen==='creature')&&!modal.open)show();},60000);document.addEventListener('visibilitychange',()=>{E.tick(state,Date.now(),document.hidden);persist();if(!document.hidden&&!modal.open&&screen!=='welcome')show()});window.addEventListener('pagehide',()=>persist());if('serviceWorker'in navigator&&location.protocol!=='file:'){
  const hadController=Boolean(navigator.serviceWorker.controller);
  let refreshing=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if(hadController&&!refreshing){refreshing=true;location.reload();}
  });
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(async registration=>{
    await registration.update().catch(()=>{});
    const checkUpdate=()=>{if(!document.hidden)registration.update().catch(()=>{});};
    document.addEventListener('visibilitychange',checkUpdate);
    window.addEventListener('focus',checkUpdate);
    if(new URLSearchParams(location.search).has('actualizar')) await registration.update();
  }).catch(()=>{});
}

function startMiniGame(id) {
  const saved = state.circuitRound;
  const round = Number.isSafeInteger(saved) && saved >= 0 ? saved : 0;
  mini = MG.newGame(id, E.level(p()), round);
  if (!mini) return;
  if (id === 'circuit') {
    state.circuitRound = (round + 1) % 1000000;
    persist();
  }
  renderMini();
}

function circuitGraphic(g){
 const c=g.circuit;if(!c)return '';
 const live=g.closed&&!g.broken;
 const leftWire=g.broken?'M25 35V80 M25 104V145H138':'M25 35V145H138';
 const wire='fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"';
 const resistor=(x,y,n)=>'<rect x="'+x+'" y="'+(y-8)+'" width="46" height="16" fill="var(--panel, #fff)" stroke="currentColor" stroke-width="2"/><text x="'+(x+23)+'" y="'+(y-14)+'" text-anchor="middle" fill="currentColor" font-size="12">'+(n===undefined?'R':n+' Ω')+'</text>';
 let top='';
 if(c.topology==='series')top='<path '+wire+' d="M25 35H70 M116 35H180 M226 35H295"/>'+resistor(70,35,c.values[0])+resistor(180,35,c.values[1]);
 else if(c.topology==='parallel'||c.topology==='mixed'){
 const mixed=c.topology==='mixed',x=mixed?145:75;
 top='<path '+wire+' d="M25 35H'+(mixed?55:x)+(mixed?' M101 35H'+x:'')+' M'+x+' 35V90 H200 M246 90H295 V35 H246 M200 35H'+x+'"/>';
 if(mixed)top+=resistor(55,35,c.values[0]);
 top+=resistor(200,35,c.values[mixed?1:0])+resistor(200,90,c.values[mixed?1:0]);
 }else top='<path '+wire+' d="M25 35H137 M183 35H295"/>'+(c.load==='lamp'?'<circle cx="160" cy="35" r="23" fill="'+(live?'#facc15':'none')+'" stroke="currentColor" stroke-width="2"/><path '+wire+' d="M145 20L175 50 M175 20L145 50"/>':resistor(137,35,c.values[0]));
 return '<div class="info"><svg role="img" aria-label="Esquema de circuito '+c.topology+'" viewBox="0 0 320 166" style="width:100%;max-height:210px;color:inherit"><g '+wire+'><path d="'+leftWire+' M166 145H220 M260 145H295V35"/><path d="M138 130V160 M166 137V153"/><path d="M220 145L260 '+(g.closed?145:126)+'"/><circle cx="220" cy="145" r="3"/><circle cx="260" cy="145" r="3"/></g>'+top+'<text x="152" y="125" text-anchor="middle" fill="currentColor" font-size="12">'+esc(c.voltage||'Fuente')+'</text></svg><p>'+ (g.broken?'Cable suelto: no circula corriente.':live?'Circuito cerrado: hay camino conductor.':'Circuito abierto: no circula corriente.')+'</p>'+(!g.done?(g.action==='repair'?btn('miniWire',g.broken?'Reconectar cable':'Soltar cable','','full'):btn('miniSwitch',g.closed?'Abrir interruptor':'Cerrar interruptor','','full')):'')+'</div>';
}
function renderMini(){const g=mini;if(!g)return;const game=games.find(x=>x.id===g.id);let html=`<p>${esc(g.prompt)}</p>`+circuitGraphic(g);if(g.done)html+=`<div class="info"><strong>¡Lo has conseguido!</strong><p>${esc(g.explanation)}</p><p>${g.rewarded?'+3 CURICOINS · +30 felicidad · XP según etapa':'Práctica sin recompensa adicional'}</p></div>${btn('miniAgain','Otra partida','','primary full')}${btn('close','Terminar','','full')}`;else if(g.mode==='memory'&&!g.revealed)html+=`<div class="mini-memory">${g.answer.map(i=>esc(g.options[i])).join(' ')}</div>${btn('miniReveal','Ya lo recuerdo','','primary full')}`;else{if(g.mode==='circuit-number')html+='<form id="mini-number-form"><label for="mini-value">Resultado ('+esc(g.unit)+')</label><input id="mini-value" name="value" inputmode="decimal" required value="'+attr(g.input||'')+'"><button class="primary full" type="submit">Comprobar</button></form>';else if(g.mode==='path')html+=`<div class="mini-board">${g.options.map((x,i)=>btn('miniPick',i===g.position?'🤖':g.blocks.includes(i)?'🪨':i===g.goal?'⭐':'▫️',i,'mini-cell')).join('')}</div><p>Pasos: ${g.steps}</p>`;else if(g.mode!=='circuit-action'){if(['sequence','memory'].includes(g.mode))html+=`<p class="info">${g.selected.map(i=>esc(g.options[i])).join(' → ')||'Tu secuencia aparecerá aquí'}</p>`;html+=`<div class="mini-options">${g.display.map(i=>btn('miniPick',esc(g.options[i]),i,g.selected.includes(i)?'selected':'')).join('')}</div>`;}html+=`<div class="split">${btn('miniReset','Reiniciar')}${g.mode==='circuit-number'?'':btn('miniCheck','Comprobar','','primary')}</div>${g.error?`<p class="notice">${esc(g.error)} ${esc(g.explanation)}</p>`:''}`;}open(`${game?.icon||'🎮'} ${esc(game?.name||'Minijuego')}`,html);}


function openWorld(id){const w=worlds.find(x=>x.id===id);if(!w)return;current=null;const list=X.expeditions.filter(e=>e.world===id),done=list.filter(e=>state.expeditions?.[e.id]?.claimed),next=list.find(e=>!state.expeditions?.[e.id]?.claimed&&X.available(state,e));const row=e=>{const x=X.expeditionState(state,e.id),n=x.answers.length;return panel(esc(e.name),'<p>'+esc(e.intro)+'</p><p>'+n+'/'+e.target+' retos · +'+e.xp+' XP · '+e.coins+' monedas</p>'+meter(n/e.target*100)+(x.claimed?'<small>✓ Completada</small>':n>=e.target?'<small>Premio automático pendiente de día activo</small>':btn('expedition','Continuar expedición',e.id,'primary full')));};let html='<div class="world-banner" data-world="'+attr(id)+'">'+w.icon+'</div><p><strong>'+done.length+'/'+list.length+' expediciones completadas</strong></p>'+meter(done.length/list.length*100)+'<p class="info">'+(state.captures?.[id]?'✓ Huevo salvaje conseguido':'Completa la cuarta expedición para conseguir un huevo salvaje automáticamente.')+'</p>'+(next?row(next):'<p class="info">¡Has completado todas las expediciones de este mundo!</p>');if(done.length)html+='<details><summary>Completadas ('+done.length+')</summary>'+done.map(e=>'<p class="route-row">✓ '+esc(e.name)+'</p>').join('')+'</details>';const locked=list.filter(e=>!state.expeditions?.[e.id]?.claimed&&e.id!==next?.id);if(locked.length)html+='<details><summary>Próximas expediciones ('+locked.length+')</summary>'+locked.map(e=>'<p class="route-row">🔒 '+esc(e.name)+'</p>').join('')+'</details>';open(w.icon+' '+esc(w.name),html);}


function reviewDue(){const due=E.dueReviews(state);return `<h1>Recordar a tu ritmo</h1><p class="muted">Sin obligación. Estas actividades pueden ayudarte a consolidar lo que ya descubriste.</p>${due.length?due.slice(0,25).map(q=>panel(esc(q.subject),`<p>${esc(q.course)} · ${esc(q.topic||q.subject)}</p>${btn('review','Recordar',q.id,'full')}`)).join(''):'<p class="empty">¡Por ahora no tienes repasos pendientes! Puedes descansar o descubrir algo nuevo.</p>'}${btn('nav','Volver a Descubrir','discover','full')}`;}


function customize(){
 const a=p();if(!a||a.egg)return panel('Personalización','<p>Primero incuba un huevo.</p>');
 const backgrounds=choiceBtn('roomTheme','Fondo original','original',!a.roomTheme)+roomThemes.map(t=>{
  const selected=a.roomTheme===t.id;
  return E.level(a)>=t.level?choiceBtn('roomTheme',esc(t.name),t.id,selected)
   :'<button type="button" disabled>'+esc(t.name)+' · Nivel '+t.level+'</button>';
 }).join('');
 return '<h1>Tu habitación</h1><div class="panel hero" data-world="'+attr(a.roomTheme||a.world)+'">'+roomStage(a)+'</div>'
  +panel('Fondo de la habitación','<p>Solo cambia el paisaje que ves detrás del Curimon. No cambia dónde juega ni sus estadísticas.</p><div class="shop-tabs">'+backgrounds+'</div>')
  +panel('Decora tu habitación','<p>Dos adornos en el techo y dos en el suelo. Colócalos desde la mochila.</p>'+btn('nav','Abrir mochila','bag','full'));
}

function collection(){
 const owned=new Map(state.pets.filter(pet=>!pet.egg).map(pet=>[speciesFor(pet)?.id,pet]));
 return '<h1>Colección de Curimon</h1><p>'+owned.size+'/'+species.length+' especies en tu colección</p>'
  +families.map((f,index)=>{
   const rows=species.filter(x=>x.family===f.id);
   return '<details class="panel"'+(!index?' open':'')+'><summary>'+esc(f.name)+' · '+rows.filter(x=>owned.has(x.id)).length+'/'+rows.length+'</summary><div class="grid">'
    +rows.map(x=>{
     const creature=owned.get(x.id);
     return '<div class="tile collection-specimen'+(creature?' is-owned':'')+'"><div class="pet">'
      +petArt(creature||{id:'collection-'+x.id,name:x.name,family:f.id,species:x.id,egg:false,xp:0,evolutions:[],needs:E.freshNeeds()})
      +'</div><h3>'+esc(x.name)+'</h3><small>'+ (creature?'Lo tienes · Nivel '+E.level(creature):'Aún no lo tienes')+'</small></div>';
    }).join('')+'</div></details>';
  }).join('');
}

function classroom(){const a=state.teacher.imported||[];const codes=[...new Set(a.map(x=>x.code))];return `<h1>Misiones de clase</h1><p class="muted">Importa el archivo del profesor. No necesitas una cuenta ni dar tu nombre.</p>${panel('Importar paquete','<input type="file" id="class-pack" accept=".json,application/json">'+btn('importClass','Incorporar misiones','','primary full'))}${a.map(x=>panel(esc(x.name),`<small>${esc(x.title)}</small><p>${state.teacher.completed.includes(x.id)?'✓ Completada':btn('classMission','Jugar',x.id,'primary full')}</p>`)).join('')}${codes.map(c=>btn('exportClassReport','Exportar progreso de '+esc(c),c,'full')).join('')}`;}


function arenaPage(){let a=p(),l=E.level(a);return '<h1>⚔️ Arena</h1>'+(online.duelsEnabled?btn('nav','Duelo en línea','online','full'):'')+'<p class="muted">Supera retos para atacar, defenderte o recuperarte. No se pierde vida real. Primer triunfo: premio único. Entrada: 15 de energía.</p>'+B.bosses.map(b=>panel(b.icon+' '+esc(b.name),'<p>Nivel '+b.level+' · '+b.xp+' XP · '+b.coins+' CURICOINS '+(state.bossWins?.[b.id]?' · ✓ Vencido':'')+'</p>'+(l>=b.level?btn('boss','Combatir',b.id,'primary full')+(B.eligibleTeam(state,a,b).length>=2?btn('teamBoss','Combate por equipos',b.id,'full'):''):'<small>🔒 Bloqueado</small>'))).join('');}
function renderBattle(explanation='',answered=null){if(!battle)return;modal.classList.remove('battle-question');let b=B.bosses.find(x=>x.id===battle.id),a=B.actor(state,battle);let html='<div class="battle-affinity">'+esc(B.stats(a).afinidad)+' · '+esc(B.stats(a).especialidad)+'</div><div class="battle-stage"><div class="battle-side"><div class="battle-portrait pet">'+petArt(a)+'</div><strong>'+esc(a?.name||'CURIMON')+'</strong><small>Vida de combate '+battle.hp+'/'+battle.maxHp+'</small>'+meter(100*battle.hp/battle.maxHp)+'</div><div class="battle-vs" aria-hidden="true">VS</div><div class="battle-side enemy"><div class="battle-portrait guardian" aria-hidden="true">'+b.icon+'</div><strong>'+esc(b.name)+'</strong><small>Vida rival '+battle.enemy+'/'+battle.enemyMax+'</small>'+meter(100*battle.enemy/battle.enemyMax)+'</div></div><p class="info">'+esc(battle.log)+'</p>'+(explanation?'<p>'+esc(explanation)+'</p>'+answerDetails(answered):'');if(battle.team)html+='<div class="team-roster">'+battle.team.map((m,i)=>{const a=state.pets.find(p=>p.id===m.id);return '<div><small>'+esc(a?.name||'Criatura')+' · '+m.hp+'/'+m.maxHp+'</small>'+(!battle.done&&i!==battle.member&&m.hp>0?btn('teamSwitch','Relevo',i,'soft'):'')+'</div>';}).join('')+'</div>';if(!battle.done)html+=(B.enemyIntent(battle)==='charge'?'<p class="notice">⚠️ El guardián prepara una carga. Defender puede bloquearla.</p>':'')+'<p>Turno '+(battle.round+1)+'/25</p><div class="actions">'+btn('battleAction','⚔️ Atacar','attack','primary')+btn('battleAction','🛡️ Defender','guard')+btn('battleAction','💚 Curar','heal')+(battle.specialCharge>=2?btn('battleAction','✨ '+B.specialSkill(state,battle).name,'special','primary'):'<small>Especial: '+(battle.specialCharge||0)+'/2</small>')+'</div>';html+=btn('battleExit',battle.done?'Terminar':'Abandonar','','full');open(battle.done?(battle.win?'¡Victoria!':'Fin del combate'):'Arena',html);}

function bankOverview(){const bank=E.bank(state);return '<details class="panel"><summary>📊 Banco de preguntas por curso y materia</summary><p class="muted">Actividades disponibles, sin contar las retiradas de la progresión.</p>'+R.schoolYears.map(course=>{const pool=bank.filter(q=>q.course===course&&!q.retiredForProgression),counts=new Map(A.coverage(bank,course).map(m=>[m.name,m.count]));for(const q of pool){const area=A.displayArea(q);if(!counts.has(area))counts.set(area,pool.filter(x=>A.displayArea(x)===area).length);}return '<details><summary>'+esc(course)+' · '+pool.length+' preguntas</summary>'+[...counts].sort((a,b)=>a[0].localeCompare(b[0],'es')).map(([name,n])=>'<div class="list-item"><div class="row"><strong>'+esc(name)+'</strong><span>'+n+'</span></div></div>').join('')+'</details>';}).join('')+'</details>';}
function academyPage(){const a=p(),l=E.level(a),course=R.band(l).courses[0],pool=E.bank(state).filter(q=>R.allowed(q,l)),rows=A.coverage(E.bank(state),course);let html='<h1>Academia</h1><p>'+esc(course)+' · '+new Set(pool.map(M.conceptKey)).size+' conceptos · '+pool.length+' actividades</p>'+bankOverview();const r=M.report(a,course);if(a&&!a.egg)html+=panel('Reto sin pistas','<p>Demuestra un concepto nuevo a la primera y gana experiencia extra.</p>'+btn('challenge','Resolver reto','','primary full'))+panel('Prueba de dominio','<p>Cinco conceptos distintos, sin pistas. El resultado y las recompensas se registran automáticamente.</p><p>Mejor resultado: '+(state.trialBest?.[course]||0)+'/5</p>'+btn('trialBegin','Empezar prueba','','primary full'));html+=panel('Tu dominio','<p>'+r.total+' conceptos trabajados · '+r.mastered+' consolidados en días distintos.</p><p>'+r.subjects+' materias trabajadas.</p>');if(rows.length){const unique=[...new Map(rows.map(x=>[x.name,x])).values()];html+=unique.map(m=>panel(esc(m.name),'<p>'+new Set(pool.filter(q=>A.displayArea(q)===m.name).map(M.conceptKey)).size+' conceptos · '+m.count+' actividades</p>'+(m.count?btn('academicArea','Practicar',m.name,'primary full')+'<details class="topic-list"><summary>Elegir tema</summary>'+[...new Set(pool.filter(q=>A.displayArea(q)===m.name&&q.topic).map(q=>q.topic))].sort((a,b)=>a.localeCompare(b)).map(t=>btn('topic',esc(t),JSON.stringify([m.name,t]),'soft')).join('')+'</details>':'<small>Contenido pendiente de ampliar</small>'))).join('');}else{html+=panel('Materias',Array.from(new Set(pool.map(q=>q.subject))).map(s=>btn('subject',esc(s),s)).join(' '));}const extras=pool.filter(q=>!rows.some(m=>m.name===A.displayArea(q)));if(rows.length&&extras.length)html+=panel('Práctica complementaria',Array.from(new Set(extras.map(q=>A.displayArea(q)))).map(a=>btn('academicArea',esc(a),a)).join(' '));return html+'<p class="muted">Clasificación preliminar. Las actividades no equivalen a una certificación curricular.</p>';}

function missionPage(){const course=R.band(E.level(p())).courses[0],all=E.missionRows(state);let rows=all.filter(m=>missionFilter==='done'?m.claimed:missionFilter==='all'?!m.claimed:!m.claimed&&(!m.course||m.course===course));rows.sort((a,b)=>b.progress/b.target-a.progress/a.target||a.target-b.target||a.name.localeCompare(b.name));missionOffset=Math.min(missionOffset,Math.max(0,Math.floor((rows.length-1)/18)*18));return '<h1>Misiones</h1><p>'+all.filter(m=>m.claimed).length+' de '+all.length+' completadas. Premios automáticos.</p><div class="split">'+btn('missionFilter','Mi curso','current',missionFilter==='current'?'primary':'soft')+btn('missionFilter','Todas','all',missionFilter==='all'?'primary':'soft')+btn('missionFilter','Completadas','done',missionFilter==='done'?'primary':'soft')+'</div>'+rows.slice(missionOffset,missionOffset+18).map(m=>panel(esc(m.name),'<p>'+Math.min(m.progress,m.target)+'/'+m.target+' · '+m.coins+' 🪙</p>'+meter(100*m.progress/m.target)+(m.claimed?'<small>✓ Recompensa abonada</small>':''))).join('')+(rows.length===0?'<p class="empty">No hay misiones en esta selección.</p>':'<div class="split">'+(missionOffset>0?btn('missionPage','Anterior',missionOffset-18):'')+'<small>'+ (missionOffset+1)+'–'+Math.min(rows.length,missionOffset+18)+' de '+rows.length+'</small>'+(missionOffset+18<rows.length?btn('missionPage','Siguiente',missionOffset+18):'')+'</div>');}
function revivalNext() {
  const question = Q.next(state, trial);
  if (question) {
    start(question, {kind: 'revival'});
    return;
  }
  if (!trial?.done) return;
  current = null;
  open('Resultado del examen', '<p><strong>' + trial.correct + '/' + trial.questions.length + ' aciertos</strong></p>'
    + (trial.revived
      ? '<p>¡' + esc(p().name) + ' ha revivido con un 10 % de vida!</p>' + btn('close', 'Volver a mi criatura', '', 'primary full')
      : '<p>Necesitas ' + R.revivalPassing(trial.questions.length) + ' aciertos para revivir.</p>' + btn('revivalBegin', 'Intentar otro examen', '', 'primary full')));
}
function trialNext(){const q=Q.next(state,trial);if(!q){if(trial?.done)renderTrialEnd();return;}start(q,{kind:'trial'});}
function renderTrialEnd(){current=null;open('Resultado de la prueba','<p class="info"><strong>'+trial.correct+'/5 aciertos</strong></p><p>'+(trial.rewarded?'Premio automático: +'+trial.bonus+' XP y 5 CURICOINS.':trial.correct>=4?'Prueba superada. El premio adicional de este curso ya se ha abonado hoy o estás en descanso.':'Repasa las explicaciones y vuelve a practicar cuando quieras.')+'</p>'+btn('trialExit','Volver a Academia','','primary full'));}

function questionVisual(v){if(!v||typeof v.caption!=='string'||!Array.isArray(v.headers)||v.headers.length<2||v.headers.length>6||!Array.isArray(v.rows)||v.rows.length<1||v.rows.length>12||!v.rows.every(r=>Array.isArray(r)&&r.length===v.headers.length))return '';return '<div class="question-data"><table><caption>'+esc(v.caption)+'</caption><thead><tr>'+v.headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+v.rows.map(r=>'<tr>'+r.map((x,i)=>i===0?'<th scope="row">'+esc(x)+'</th>':'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';}

function shuffled(values){const a=[...values];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function creatureCard(id,evolutionOnly=false){const a=state.pets.find(x=>x.id===id);if(!a||a.egg)return;const base=E.family(a),v=palettes[a.variant||0]||palettes[0],f={...base,color:v.color||base.color,accent:v.accent||base.accent},sp=speciesFor(a),l=E.level(a),spec=R.specialization(a),route=a.branch||spec.route,st=B.stats(a);const next=stages.find(x=>x.level>l);const preview=stages.filter(x=>x.level>0).map(x=>{const unlocked=x.level<=l;const model={...a,egg:false,branch:route};return '<div class="form-preview '+(unlocked?'unlocked':'locked')+'"><div class="pet">'+creatureArt(model,f,x.level,x.name)+'</div><strong>'+esc(x.name)+'</strong><small>'+(unlocked?'✓ Nivel ':'🔒 Nivel ')+x.level+'</small></div>';}).join('');const tree=panel('Árbol evolutivo','<p>'+(next?'Próxima forma: '+esc(next.name)+' (nivel '+next.level+'). Las formas futuras muestran tu afinidad actual; puede cambiar en cada evolución.':'¡Forma definitiva alcanzada!')+'</p><div class="form-grid">'+preview+'</div>');
if(evolutionOnly){open('Evoluciones de '+esc(a.name),tree+evolutionMission(a));return;}
open('Ficha · '+esc(a.name),'<div class="creature-summary"><div class="pet">'+petArt(a)+'</div><div><h3>'+esc(sp.name)+'</h3><p>'+esc(f.name)+' · '+esc(f.rarity)+'</p><p>Nivel '+l+' · '+esc(E.stage(a).name)+'</p><small>' +esc(route)+' · '+esc(a.specialization||spec.subject)+'</small></div></div>' +panel('Combate','<p>Rol: '+esc(st.role)+(sp.shape===2?' · ataque mejorado a partir del nivel 21':sp.shape===1?' · +1 vida de combate':sp.shape===3?' · +1 cura':sp.shape===4?' · empieza con una carga especial':'')+'</p><div class="creature-stats"><span>❤️ Vida '+st.vitalidad+'</span><span>⚔️ Ataque '+st.ataque+'</span><span>🛡️ Defensa '+st.defensa+'</span><span>💚 Cura '+st.cura+'</span></div>')+tree+btn('close','Volver a mis criaturas','','full'));}

function answerDetails(q){if(!q||!Array.isArray(q.answer))return '';if(q.type==='multi')return '<div class="answer-details"><strong>Respuestas correctas</strong><ul>'+q.answer.map(i=>'<li>'+esc(q.options[i])+'</li>').join('')+'</ul></div>';if(q.type==='match')return '<div class="answer-details"><strong>Relaciones correctas</strong><dl>'+q.options.map((o,i)=>'<dt>'+esc(o)+'</dt><dd>'+esc(q.pairs[q.answer[i]])+'</dd>').join('')+'</dl></div>';if(q.type==='order'||q.type==='memory')return '<div class="answer-details"><strong>Orden correcto</strong><ol>'+q.answer.map(i=>'<li>'+esc(q.options[i])+'</li>').join('')+'</ol></div>';return '';}
