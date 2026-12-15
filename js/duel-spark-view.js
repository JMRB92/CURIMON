import {duelInvite,duelInviteCode,duelQR} from './duel-invite.js?v=sala-rapida';
import {isDuelCode,makeDuelClient,duelTiming,roomLifetimeMs,ROUND_COUNT} from './duel-spark.js?v=sala-rapida';

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const time=t=>t?.toMillis?.()??0;
const control=(key,label,attrs='')=>'<button type="button" class="full" data-duel="'+key+'"'+attrs+'>'+label+'</button>';
const confirmed=room=>Array.isArray(room?.history)?room.history:[];
const phaseAt=(room,now=Date.now())=>{
 if(!room?.guest||!room.startedAt||room.outcome)return 'lobby';
 const t=time(room.roundAt),i=room.processed;
 if(!t||!Number.isInteger(i)||i>=ROUND_COUNT)return 'settling';
 const {answerMs,feedbackMs}=duelTiming(room);
 const opens=t+(i>0?feedbackMs:0);
 return now<opens?(i>0?'feedback':'starting'):now<opens+answerMs?'answer':'settling';
};
const statusMark=(good,chosen)=>{
 if(good)return ' style="background:#e5f4e9;color:#175436;border:2px solid #43805b"';
 if(chosen)return ' style="background:#fde8e8;color:#7a2525;border:2px solid #b75a5a"';
 return '';
};

export function mountDuelFeature({f,db,auth,game}){
 const client=makeDuelClient({f,db,auth});
 const withTimeout=(promise,ms=12000)=>{let timer;return Promise.race([Promise.resolve(promise),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Firebase no ha respondido. La partida local sigue disponible; puedes reintentar.')),ms);})]).finally(()=>clearTimeout(timer));};
 const timedMethods=new Set(['read','acknowledge','exit','cleanup','abandon','deck','readAnswer','settle','answer','create','join','current','ready']);
 client=new Proxy(client,{get(target,key){const value=target[key];if(!timedMethods.has(key)||typeof value!=='function')return value;return (...args)=>withTimeout(Promise.resolve().then(()=>value.apply(target,args)));}});
 const uid=client.uid();
 let target,code='',room=null,deck=null,form='',busy=false,ticking=false,stop=null,revision=0,painted='',notice='',awarded=false,retryAt=0,closed=false,lastInvite='',detectedInvite='',busyAction='';
 let qrLink='',qrMarkup='',hitSide='',selectedRound=-1,selectedOption=-1,checkedRound=-1,expired=false,collecting=null;
 let answerWrite=0,confirmedRound=-1,confirmedOption=-1,confirmedSeq=0;
 const selectInvite=()=>new URLSearchParams(location.hash.slice(1)).get('duelo')||'';
 function syncInvite(){
  if(room||busy)return;
  const invite=selectInvite();
  if(!isDuelCode(invite)||invite===lastInvite)return;
  lastInvite=invite;detectedInvite=invite;form=invite;notice='';
 }
 const currentRound=()=>Number.isInteger(room?.processed)?room.processed:0;
 const hostSide=()=>room?.host===uid;
 const isExpired=r=>time(r?.createdAt)>0&&Date.now()>=time(r.createdAt)+roomLifetimeMs(r);
 const needsStay=()=>!closed&&!expired&&!!room?.guest&&!room.outcome&&!isExpired(room)
  &&(room.host===uid||room.guest===uid);
 const ownAck=r=>r.host===uid?r.hostAck:r.guestAck;
 const ownExit=r=>r.host===uid?r.hostExit:r.guestExit;
 const pickText=(q,i)=>Number.isInteger(i)&&i>=0&&i<q?.options?.length?q.options[i]:'Sin respuesta';
 const clockValue=(mode)=>{
  const t=time(room?.roundAt);
  const {answerMs,feedbackMs}=duelTiming(room);
  const opens=t+(currentRound()>0?feedbackMs:0);
  const end=mode==='answer'?opens+answerMs:opens;
  return Math.max(0,Math.ceil((end-Date.now())/1000))+' s';
 };
 const resultText=()=>{
  const host=hostSide(),win=room.winner===(host?0:1),award=host?room.hostAward:room.guestAward;
  return (room.outcome==='draw'?'Empate':win?'Victoria':'Derrota')+' · '+award+' monedas';
 };
 function lastPick(){
  if(!code||!room)return;
  // This remembers only what the client saw a successful write for; Firestore decides scoring.
  try{
   const saved=JSON.parse(sessionStorage.getItem('curimon.duel.pick.'+uid)||'null');
   if(saved?.code===code&&saved.round===currentRound()&&Number.isInteger(saved.option)&&saved.option>=0&&saved.option<4){
    selectedRound=saved.round;selectedOption=saved.option;
   }
  }catch{}
 }
 function rememberPick(id,round,option,makeCurrent=true){
  confirmedRound=round;confirmedOption=option;
  if(makeCurrent){selectedRound=round;selectedOption=option;}
  try{sessionStorage.setItem('curimon.duel.pick.'+uid,JSON.stringify({code:id,round,option}));}catch{}
 }
 function roundDetails(row,index,full=false,show=false){
  const q=deck?.[index],host=hostSide();
  const you=host?row.hostPick:row.guestPick,rival=host?row.guestPick:row.hostPick;
  const taken=host?row.damageToHost:row.damageToGuest,done=host?row.damageToGuest:row.damageToHost;
  const own=host?row.hpHost:row.hpGuest,enemy=host?row.hpGuest:row.hpHost;
  const correct=q?pickText(q,row.correct):'No disponible';
  const status=you<0||!Number.isInteger(you)?'Sin respuesta':you===row.correct?'Correcta':'Incorrecta';
  let explanation='';
  try{explanation=q?game.explanation?.(q,row.correct)||'':'';}catch{}
  const details='<p><b>Correcta:</b> '+esc(correct)+'</p>'
   +(explanation?'<p>'+esc(explanation)+'</p>':'')
   +'<p><b>Tu respuesta:</b> '+esc(pickText(q,you))+' · <b>Rival:</b> '+esc(pickText(q,rival))+'</p>'
   +'<p><b>Daño que hiciste:</b> '+esc(done)+' · <b>Daño recibido:</b> '+esc(taken)
   +' · <b>Vida:</b> '+esc(own)+' / '+esc(enemy)+'</p>';
  if(full)return '<li><details'+(show?' open':'')+'><summary>Pregunta '+(index+1)+' · '+esc(status)+'</summary>'
   +(q?'<p><b>'+esc(q.prompt)+'</b></p>':'')+details+'</details></li>';
  return (q?'<p><strong>'+esc(q.prompt)+'</strong></p><ol aria-label="Corrección de la ronda">'
   +q.options.map((a,j)=>'<li'+statusMark(j===row.correct,j===you)+'>'+esc(a)
    +(j===row.correct?' · Correcta':'')+(j===you?' · Tu respuesta':'')+'</li>').join('')+'</ol>':'')+details;
 }
 function summaryTotals(rows){
  const host=hostSide(),mine=host?'hostPick':'guestPick',rival=host?'guestPick':'hostPick';
  const damage=host?'damageToGuest':'damageToHost',received=host?'damageToHost':'damageToGuest';
  const count=pick=>rows.filter(r=>r[pick]===r.correct).length;
  const total=key=>rows.reduce((n,r)=>n+Math.max(0,Number(r[key])||0),0);
  return '<p><b>Aciertos:</b> '+count(mine)+' tuyos y '+count(rival)+' del rival. <b>Daño infligido:</b> '+total(damage)+' · <b>Recibido:</b> '+total(received)+'</p>';
 }
 function life(row=null){
  const host=hostSide();
  const panel=(side,label,isOwn)=>{
   const build=room[side+'Build']||{},look=room[side+'Look'];
   const max=Number.isFinite(build.life)&&build.life>0?build.life:0;
   const hp=Math.min(max,Math.max(0,Number(room[side==='host'?'hpHost':'hpGuest'])||0));
   const ratio=max?hp/max:0;
   const color=ratio>=1?'#287347':ratio>.5?'#946600':'#9d2534';
   const mark=isOwn?'own':'other',damage=Number(row?.[side==='host'?'damageToHost':'damageToGuest'])||0;
   let art='',name='Curimon';
   try{if(look){art=game.duelArt?.(look)||'';name=game.duelName?.(look)||name;}}catch{}
   return '<div class="duel-fighter'+(hitSide===mark?' duel-hit':'')+'" style="min-width:0;padding:.4rem;border:1px solid #d5dfd9;border-radius:.65rem">'
    +'<b>'+label+': '+esc(name)+'</b>'
    +(art?'<div class="duel-fighter-art" aria-hidden="true" style="overflow:hidden">'+art+'</div>':'')
    +'<p style="margin:.2em 0;overflow-wrap:anywhere">Ataque <b>'+esc(build.attack??'—')+'</b> · Defensa <b>'+esc(build.defense??'—')+'</b></p>'
    +'<p style="margin:.2em 0;color:'+color+'"><b>Vida: '+hp+'/'+max+'</b>'
    +(damage>0?' <strong style="color:#9d2534" aria-label="'+damage+' puntos de daño">−'+damage+'</strong>':'')+'</p>'
    +'<div style="background:#e5ebe8;border-radius:.4em;overflow:hidden;height:.55em" role="progressbar" aria-label="'+(isOwn?'Tu vida':'Vida del rival')+'" aria-valuemin="0" aria-valuemax="'+max+'" aria-valuenow="'+hp+'">'
    +'<span style="display:block;width:'+(ratio*100)+'%;height:100%;background:'+color+'"></span></div></div>';
  };
  return '<div class="duel-combat-life" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem">'
   +panel(host?'host':'guest','Tú',true)+panel(host?'guest':'host','Rival',false)+'</div>';
 }
 function render(force=false){
  if(closed||!target?.isConnected)return;
  syncInvite();
  const round=currentRound(),phase=phaseAt(room);
  const stamp=JSON.stringify([code,round,phase,room?.outcome,room?.guest,room?.hostReady,room?.guestReady,room?.hostAck,room?.guestAck,room?.hostExit,room?.guestExit,notice,busy,busyAction,form,detectedInvite,Boolean(deck),selectedRound,selectedOption,awarded,expired]);
  if(!force&&stamp===painted){
   const clock=target.querySelector('[data-round-time]');if(clock)clock.textContent=clockValue(phase);return;
  }
  painted=stamp;
  const n=notice?'<p role="status">'+esc(notice)+'</p>':'';
  const disabled=busy?' disabled':'';
  if(!room){
   const ready=!!game.activePet?.();
   const recognized=detectedInvite&&form===detectedInvite&&!notice?
    '<p role="status">Invitación detectada. '+(ready?'Pulsa «Unirme a una sala».':'Elige un Curimon para poder unirte.')+'</p>':'';
   const connecting=busyAction==='join'?'Uniéndote a la sala…':'Conectando…';
   target.innerHTML='<h2>⚔️ Duelos en línea</h2><p>Salas privadas, hasta '+ROUND_COUNT+' preguntas. Las salas nuevas tienen 10 segundos para responder y 4 para revisar. Firebase valida los premios.</p>'+n+recognized+(busy?'<p role="status">'+connecting+'</p>':ready?
    control('create','Crear sala')+'<label for="duel-code-input">Enlace de invitación</label><input id="duel-code-input" data-duel-code maxlength="512" value="'+esc(form)+'" autocomplete="off" placeholder="Pega el enlace o escanea el QR con tu cámara">'+control('join','Unirme a una sala')+control('resume','Retomar un duelo abierto')
    :'<p>Necesitas un Curimon nacido, despierto y en tu equipo para crear una sala o unirte.</p><button type="button" class="full" disabled>Crear sala</button>'+control('resume','Retomar un duelo abierto'));
   return;
  }
  if(room.outcome){
   const rows=confirmed(room);
   target.innerHTML='<h2>Duelo terminado</h2><p><strong>'+esc(resultText())+'</strong></p>'+life(rows.at(-1))+n
    + (room.outcome==='draw'?'<p>Al agotarse las preguntas, ambos pierden 1 punto adicional de vida.</p>':'')
    +(rows.length?'<h3>Resumen por pregunta</h3>'+summaryTotals(rows)+'<ol>'+rows.map((h,i)=>roundDetails(h,i,true,i===rows.length-1)).join('')+'</ol>':'<p>No se cerró ninguna pregunta en este duelo.</p>')
    +(!ownAck(room)&&!expired?control('result','Comprobar y guardar premio',disabled):'')
    +control('exit',expired?'Volver a Duelos':'Salir de la sala',disabled);
   return;
  }
  if(expired){target.innerHTML='<h2>Sala caducada</h2><p>La sala se cierra al caducar. Puedes crear una nueva.</p>'+control('exit','Volver a Duelos');return;}
  if(room.protocol!==3){
   target.innerHTML='<h2>Sala de una versión anterior</h2><p>Cierra esta invitación y crea otra para jugar con las rondas nuevas.</p>'
    +(!room.guest?control('cancel','Cerrar invitación',disabled):control('return','Volver a Duelos'));return;
  }
  if(!room.guest){
   const invite=duelInvite(code,location.href);
   if(qrLink!==invite){qrLink=invite;qrMarkup=duelQR(invite);}
   target.innerHTML='<h2>Esperando rival</h2><p>Comparte el enlace o deja que la otra persona escanee el QR. Debe unirse antes de que caduque la sala y mientras quede tiempo para jugar el duelo.</p>'
    +'<div class="duel-qr" role="img" aria-label="Código QR de la invitación privada">'+qrMarkup+'</div>'
    +n+control('copy','Copiar enlace privado',disabled)+control('cancel','Cerrar invitación',disabled);return;
  }
  if(!room.startedAt){
   const host=hostSide(),own=host?room.hostReady:room.guestReady,enemy=host?room.guestReady:room.hostReady;
   target.innerHTML='<h2>Preparados para el duelo</h2><p>El duelo empieza cuando los dos pulséis «Listo».</p>'+life()
    +'<p>Tu estado: <b>'+(own?'Listo':'Sin confirmar')+'</b> · Rival: <b>'+(enemy?'Listo':'Sin confirmar')+'</b></p>'+n
    +control('ready',own?'Esperando al rival…':'Listo',own||busy?' disabled':'')+control('abandon','Abandonar duelo',disabled);return;
  }
  const q=deck?.[round];
  if(phase==='feedback'){
   const rows=confirmed(room),last=rows.at(-1);
   target.innerHTML='<h2>Corrección · Pregunta '+round+'/'+ROUND_COUNT+'</h2>'+life(last)+n
    +'<p>Siguiente pregunta en <span data-round-time>'+clockValue(phase)+'</span>.</p>'
    +(last?roundDetails(last,rows.length-1):'')+control('abandon','Abandonar duelo',disabled);hitSide='';return;
  }
  if(phase==='starting'||phase==='settling'){
   target.innerHTML='<h2>Duelo privado</h2>'+life()+n
    +(phase==='starting'?'<p>Primera pregunta en <span data-round-time>'+clockValue(phase)+'</span>.</p>':'<p role="status">Comprobando las respuestas…</p>')
    +control('abandon','Abandonar duelo',disabled);return;
  }
  const chosen=selectedRound===round?selectedOption:-1;
  target.innerHTML='<div class="duel-question-overlay" role="dialog" aria-modal="true" aria-labelledby="duel-question-title"><section class="duel-question-window"><h2 id="duel-question-title">⚔️ Duelo privado</h2>'+life()+'<p class="duel-question-clock">Pregunta '+(round+1)+'/'+ROUND_COUNT+' · <span data-round-time>'+clockValue(phase)+'</span></p>'+n
   +(q?'<p class="duel-question-prompt"><strong>'+esc(q.prompt)+'</strong></p>':'<p>Cargando preguntas…</p>')
   +(q?q.options.map((a,j)=>control('answer-'+j,esc(a)+(j===chosen?' · Seleccionada':''),
    ' aria-pressed="'+(j===chosen)+'"'+statusMark(j===chosen,false)+disabled)).join(''):'')
   +(chosen>=0?'<p>Puedes cambiar tu elección hasta que se acabe el tiempo.</p>':'')
   +control('abandon','Abandonar duelo',disabled)+'</section></div>';
  hitSide='';
 }
 function reset(){
  stop?.();stop=null;revision++;code='';room=null;deck=null;awarded=false;retryAt=0;busy=false;
  selectedRound=-1;selectedOption=-1;checkedRound=-1;expired=false;answerWrite=0;confirmedRound=-1;confirmedOption=-1;confirmedSeq=0;
 }
 async function start(id,initial=null){
  stop?.();const rev=++revision;code=id;room=initial;deck=null;awarded=false;retryAt=0;
  selectedRound=-1;selectedOption=-1;checkedRound=-1;expired=false;answerWrite=0;confirmedRound=-1;confirmedOption=-1;confirmedSeq=0;lastPick();
  stop=client.watch(id,value=>{
   if(rev!==revision||closed)return;
   if(!value){const saved=awarded;reset();notice=saved?'Resultado guardado.':'La sala ya no está disponible.';render(true);return;}
   hitSide=room?.startedAt&&value.processed>room.processed
    ?(value.hpHost<room.hpHost?(value.host===uid?'own':'other'):
      value.hpGuest<room.hpGuest?(value.guest===uid?'own':'other'):''):'';
   room=value;lastPick();render(true);void tick();
  },()=>{if(rev===revision){if(room)expired=true;else reset();notice='No se pudo acceder al duelo o la sala ha caducado.';render(true)}});
 }
 async function collectOnce(){
  const rev=revision,id=code;
  const verified=await client.read(id);
  if(rev!==revision||closed||!verified?.outcome||game.owner?.()!==uid)return false;
  const host=verified.host===uid;
  if(!host&&verified.guest!==uid)return false;
  if(ownAck(verified)&&!awarded){awarded=true;notice='El resultado ya estaba confirmado.';}
  if(!awarded){
   const coins=host?verified.hostAward:verified.guestAward;
   const result=verified.outcome==='draw'?'Empate':verified.winner===(host?0:1)?'Victoria':'Derrota';
   await game.award('spark:'+id,result,coins);
   if(rev!==revision||closed)return false;
   awarded=true;notice=coins?'Premio guardado en este dispositivo.':'Resultado guardado. No hay premio.';
  }
  if(!ownAck(verified))await client.acknowledge(id,verified);
  return true;
 }
 function collect(){
  if(collecting?.rev===revision)return collecting.promise;
  const rev=revision,promise=collectOnce().finally(()=>{if(collecting?.rev===rev)collecting=null;});
  collecting={rev,promise};return promise;
 }
 async function leave({requireReceipt=false}={}){
  if(expired&&!requireReceipt){reset();notice='Sala caducada.';return;}
  const rev=revision,id=code;
  if(!await collect()||revision!==rev||closed)throw Error('Todavía no se pudo guardar el resultado. Vuelve a intentarlo.');
  const saved=await client.read(id);
  if(revision!==rev||closed)return;
  if(saved&&!ownExit(saved))await client.exit(id,saved);
  if(revision!==rev||closed)return;
  const latest=await client.read(id).catch(()=>null);
  if(latest?.hostExit&&latest?.guestExit)await client.cleanup(id,latest).catch(()=>{});
  if(revision===rev){reset();notice=latest&&!(latest.hostExit&&latest.guestExit)?'Has salido. El rival todavía puede revisar su resultado.':'Has salido de la sala. Resultado guardado.';}
 }
 async function resignAndExit(){
  if(!needsStay())return;
  if(busy)throw Error('Espera a que termine la acción en curso.');
  const rev=revision,id=code;
  busy=true;busyAction='abandon';notice='';render(true);
  try{
   const fresh=await client.read(id);
   if(revision!==rev||!fresh||closed)throw Error('Ya no se pudo abrir la sala para registrar la rendición.');
   if(!fresh.outcome)await client.abandon(id,fresh);
   const finished=await client.read(id);
   if(revision!==rev||!finished?.outcome||closed)throw Error('La rendición aún no está confirmada. Inténtalo otra vez.');
   room=finished;await leave({requireReceipt:true});
  }catch(error){
   if(revision===rev&&!closed)notice=error?.message||'No se pudo registrar la rendición.';
   throw error;
  }finally{busy=false;busyAction='';render(true);void tick();}
 }
 async function tick(){
  if(closed||!target?.isConnected||!room)return;
  if(!expired&&!busy&&isExpired(room)){
   const lasted=room,id=code;
   expired=true;stop?.();stop=null;notice='La sala ha caducado.';render(true);
   // Leave the last screen mounted; an expired room no longer waits for both players.
   const receipt=lasted.outcome&&!ownAck(lasted)?collect().catch(()=>false):Promise.resolve(true);
   void receipt.then(()=>client.cleanup(id,lasted)).catch(()=>{});
  }
  render();
  if(expired||room.protocol!==3||ticking||busy||Date.now()<retryAt)return;
  ticking=true;
  const rev=revision;
  try{
   if(!deck&&(room.guest||room.outcome)){
    const cards=await client.deck(room.deck);if(rev===revision){deck=cards;render(true);}
   }else if(room.outcome){
    if(!awarded||!ownAck(room))await collect();
   }else if(phaseAt(room)==='answer'&&client.readAnswer&&checkedRound!==currentRound()){
    const i=currentRound(),prior=selectedOption,lock=selectedRound;
    checkedRound=i;
    const option=await client.readAnswer(code,i).catch(()=>null);
    if(rev===revision&&currentRound()===i&&selectedOption===prior&&selectedRound===lock&&Number.isInteger(option)&&option>=0&&option<4){rememberPick(code,i,option);render(true);}
   }else if(room.startedAt&&phaseAt(room)==='settling'&&currentRound()<ROUND_COUNT){
    await client.settle(code,room);
    if(rev===revision)retryAt=Date.now()+500;
   }
  }catch{if(rev===revision){retryAt=Date.now()+2500;notice='No se pudo comprobar el estado. Se reintentará con conexión.';render(true);}}
  finally{ticking=false;if(rev===revision)render();}
 }
 function change(e){
  if(e.target.matches('[data-duel-code]'))form=e.target.value.trim();
 }
 async function click(e){
  const button=e.target.closest('[data-duel]'),action=button?.dataset.duel;
  if(!action||busy)return;
  const selected=action.startsWith('answer-')?Number(action.slice(7)):null,round=currentRound();
  if(room&&ticking&&selected===null&&!['exit','result','abandon','ready'].includes(action))return;
  if(selected!==null&&(!room||expired||phaseAt(room)!=='answer'||round>=ROUND_COUNT||(selectedRound===round&&selectedOption===selected)))return;
  const rev=revision,id=code;
  if(selected!==null){
   const seq=++answerWrite;
   selectedRound=round;selectedOption=selected;notice='';render(true);
   target?.querySelector('[data-duel="answer-'+selected+'"]')?.focus({preventScroll:true});
   try{
    await client.answer(id,round,selected);
    if(rev===revision&&round===currentRound()&&seq>confirmedSeq){
     confirmedSeq=seq;
     rememberPick(id,round,selected,seq===answerWrite);
    }
   }catch{
    if(rev===revision&&currentRound()===round&&seq===answerWrite){
     selectedOption=confirmedRound===round?confirmedOption:-1;
     selectedRound=selectedOption>=0?round:-1;
     notice='No se pudo guardar ese cambio. Solo cuenta la última respuesta confirmada.';
    }
   }finally{if(rev===revision){render(true);void tick();}}
   return;
  }
  busy=true;busyAction=action;notice='';render(true);
  try{
   if(action==='create'){
    if(!game.activePet?.())throw Error('Activa un Curimon antes de crear un duelo.');
    await start(await client.create(await game.prepareFighter()));
   }else if(action==='join'){
    const invited=duelInviteCode(form);
    if(!invited)throw Error('Para unirte, pega un enlace de invitación válido o escanea el QR del anfitrión.');
    if(!game.activePet?.())throw Error('Elige un Curimon nacido y despierto antes de unirte.');
    const joined=await client.join(invited,await game.prepareFighter());await start(invited,joined);
   }else if(action==='resume'){
    const existing=await client.current();const available=existing?await client.read(existing).catch(()=>null):null;
    if(!available)throw Error('No tienes ninguna sala abierta.');
    await start(existing,available);
   }else if(action==='copy'){
    await navigator.clipboard.writeText(duelInvite(code,location.href));notice='Enlace copiado.';
   }else if(action==='cancel'&&room&&!room.guest){
    await client.cleanup(code,room);reset();notice='Invitación cerrada.';
   }else if(action==='ready'&&room?.guest&&!room.startedAt&&!expired){
    await client.ready(code);
   }else if(action==='abandon'&&room?.guest&&!room.outcome&&!expired){
    if(confirm('¿Abandonar el duelo? No ganarás monedas.'))await client.abandon(code,room);
   }else if(action==='result')await collect();
   else if(action==='exit')await leave();
   else if(action==='return')reset();
  }catch(error){notice=error?.code==='permission-denied'?'Firebase no permitió esa acción. Comprueba que sigues dentro del plazo y que las reglas de duelos están actualizadas.':error.message||'No se pudo completar esa acción.';}
  finally{
   busy=false;busyAction='';render(true);
   void tick();
  }
 }
 const interval=setInterval(()=>void tick(),250);
 const hashChanged=()=>{if(!room)render(true);};
 window.addEventListener('hashchange',hashChanged);
 const detach=()=>{target?.removeEventListener('click',click);target?.removeEventListener('input',change);};
 return {mount(node){
  if(closed||!node)return;
  if(target!==node){detach();target=node;node.addEventListener('click',click);node.addEventListener('input',change);if(!room)void client.pruneCurrent().catch(()=>{});}
  render(true);
 },refresh(){render(true)},needsStay,resignAndExit,close(){closed=true;window.removeEventListener('hashchange',hashChanged);detach();clearInterval(interval);reset();}};
}
