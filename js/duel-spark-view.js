import {duelInvite,duelInviteCode,duelQR} from './duel-invite.js?v=potencia2';
import {isDuelCode,makeDuelClient,ROUND_MS,ROOM_MS,ROUND_COUNT} from './duel-spark.js?v=potencia2';

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const time=t=>t?.toMillis?.()??0;
const control=(key,label)=>'<button type="button" class="full" data-duel="'+key+'">'+label+'</button>';

export function mountDuelFeature({f,db,auth,game}){
 const client=makeDuelClient({f,db,auth});
 let target,code='',room=null,deck=null,form='',busy=false,ticking=false,stop=null,revision=0,painted='',notice='',submitted=-1,awarded=false,cleaning=false,retryAt=0,remembered=false,closed=false;
 let qrLink='',qrMarkup='',hitSide='';
 const uid=client.uid();
 const selectInvite=()=>new URLSearchParams(location.hash.slice(1)).get('duelo')||'';
 const currentRound=()=>room?.startedAt?Math.min(ROUND_COUNT,Math.max(0,Math.floor((Date.now()-time(room.startedAt))/ROUND_MS))):0;
 const left=()=>Math.max(0,Math.ceil((time(room?.startedAt)+(currentRound()+1)*ROUND_MS-Date.now())/1000));
 const resultText=()=>{
  const host=room.host===uid,win=room.winner===(host?0:1),award=host?room.hostAward:room.guestAward;
  return (room.outcome==='draw'?'Empate':win?'Victoria':'Derrota')+' · '+award+' monedas';
 };
 function render(force=false){
  if(closed||!target?.isConnected)return;
  const stamp=JSON.stringify([code,room?.processed,currentRound(),room?.outcome,room?.guest,room?.hostAck,room?.guestAck,notice,busy,Boolean(deck),submitted,awarded,form]);
  if(!force&&stamp===painted){const clock=target.querySelector('[data-round-time]');if(clock)clock.textContent=left()+' s';return;}
  painted=stamp;
  const n=notice?'<p role="status">'+esc(notice)+'</p>':'';
  if(!room){
   const ready=!!game.activePet?.();
   target.innerHTML='<h2>⚔️ Duelos en línea</h2><p>Salas privadas, 10 preguntas y un minuto. Firebase valida los premios.</p>'+n+(busy?'<p>Conectando…</p>':ready?
    control('create','Crear sala')+'<label for="duel-code-input">Enlace de invitación</label><input id="duel-code-input" data-duel-code maxlength="512" value="'+esc(form)+'" autocomplete="off" placeholder="Pega el enlace o escanea el QR con tu cámara">'+control('join','Unirme a una sala')+control('resume','Retomar un duelo abierto')
    :'<p>Necesitas un Curimon nacido, despierto y en tu equipo para crear una sala.</p><button type="button" class="full" disabled>Crear sala</button>'+control('resume','Retomar un duelo abierto'));
   return;
  }
  if(room.outcome){
   target.innerHTML='<h2>Duelo terminado</h2><p><strong>'+esc(resultText())+'</strong></p>'+n+(busy?'':control('result','Comprobar y guardar premio'))+control('close','Volver');return;
  }
  if(!room.guest){
   const invite=duelInvite(code,location.href);
   if(qrLink!==invite){qrLink=invite;qrMarkup=duelQR(invite);}
   target.innerHTML='<h2>Esperando rival</h2><p>La otra persona puede escanear el QR con su cámara. El rival puede unirse durante los primeros 8 minutos; la sala caduca a los 10.</p>'
    +'<div class="duel-qr" role="img" aria-label="Código QR de la invitación privada">'+qrMarkup+'</div>'
    +n+control('copy','Copiar enlace privado')+control('cancel','Cerrar invitación');return;
  }
  const elapsed=Date.now()-time(room.startedAt),i=currentRound(),q=deck?.[i],host=room.host===uid;
  const own=host?room.hpHost:room.hpGuest,enemy=host?room.hpGuest:room.hpHost;
  const canAnswer=!!q&&elapsed>=i*ROUND_MS&&elapsed<(i+1)*ROUND_MS&&submitted!==i&&!busy;
  target.innerHTML='<h2>Duelo privado</h2><p class="duel-combat-life"><span class="'+(hitSide==='own'?'duel-hit':'')+'">Tu vida: <b>'+own+'</b></span> <span class="'+(hitSide==='other'?'duel-hit':'')+'">Rival: <b>'+enemy+'</b></span></p><p>Pregunta '+Math.min(10,i+1)+'/10 · <span data-round-time>'+left()+' s</span></p>'+n
   +(q?'<p><strong>'+esc(q.prompt)+'</strong></p>': '<p>Cargando preguntas…</p>')
   +(canAnswer?q.options.map((a,j)=>control('answer-'+j,esc(a))).join(''):submitted===i?'<p>Respuesta registrada</p>':q?'<p>Esperando la siguiente ronda…</p>':'')
   +control('abandon','Abandonar duelo');
  hitSide='';
 }
 function reset(){
  stop?.();stop=null;revision++;code='';room=null;deck=null;submitted=-1;awarded=false;cleaning=false;retryAt=0;busy=false;
 }
 async function start(id,initial=null){
  stop?.();const rev=++revision;code=id;room=initial;deck=null;submitted=-1;awarded=false;cleaning=false;retryAt=0;
  if(initial)deck=await client.deck(initial.deck).catch(()=>null);
  if(rev!==revision||closed)return;
  stop=client.watch(id,value=>{
   if(rev!==revision||closed)return;
   if(!value){const saved=awarded;reset();notice=saved?'Resultado guardado.':'La sala ya no está disponible.';render(true);return;}
   hitSide=room?.startedAt&&value.processed>room.processed
    ?(value.hpHost<room.hpHost?(value.host===uid?'own':'other'):
      value.hpGuest<room.hpGuest?(value.guest===uid?'own':'other'):''):'';
   room=value;render(true);void tick();
  },()=>{if(rev===revision){reset();notice='No se pudo acceder al duelo o la sala ha caducado.';render(true)}});
 }
 async function collect(){
  const rev=revision,id=code;
  const verified=await client.read(id);
  if(rev!==revision||closed||!verified?.outcome||game.owner?.()!==uid)return;
  const host=verified.host===uid;
  if(!host&&verified.guest!==uid)return;
  const alreadyAcknowledged=host?verified.hostAck:verified.guestAck;
  if(alreadyAcknowledged&&!awarded){awarded=true;notice='El resultado ya estaba confirmado.';}
  if(!awarded){
   const coins=host?verified.hostAward:verified.guestAward;
   const result=verified.outcome==='draw'?'Empate':verified.winner===(host?0:1)?'Victoria':'Derrota';
   await game.award('spark:'+id,result,coins);
   if(rev!==revision||closed)return;
   awarded=true;notice=coins?'Premio guardado en este dispositivo.':'Resultado guardado. No hay premio.';
  }
  if(!(host?verified.hostAck:verified.guestAck))await client.acknowledge(id,verified);
  if(verified.hostAck&&verified.guestAck&&!cleaning){cleaning=true;await client.cleanup(id,verified);}
 }
 async function tick(){
  if(closed||!target?.isConnected||!room||ticking||busy)return;
  if(Date.now()>time(room.createdAt)+ROOM_MS){const prior=room,id=code;reset();notice='La sala ha caducado.';render(true);void client.cleanup(id,prior).catch(()=>{});return;}
  render();
  if(Date.now()<retryAt)return;
  ticking=true;
  const rev=revision;
  try{
   if(room.outcome){
    if(!awarded||!(room.host===uid?room.hostAck:room.guestAck)||room.hostAck&&room.guestAck)await collect();
   }else if(!deck){
    const cards=await client.deck(room.deck);if(rev===revision){deck=cards;notice='';render(true);}
   }else if(room.startedAt&&Date.now()>=time(room.startedAt)+(room.processed+1)*ROUND_MS){
    await client.settle(code,room);
   }
  }catch{if(rev===revision){cleaning=false;retryAt=Date.now()+2500;notice='No se pudo comprobar el estado. Se reintentará con conexión.';render(true);}}
  finally{ticking=false;if(rev===revision)render();}
 }
 function change(e){
  if(e.target.matches('[data-duel-code]'))form=e.target.value.trim();
 }
 async function click(e){
  const button=e.target.closest('[data-duel]'),action=button?.dataset.duel;
  if(!action||busy)return;
  const selected=action.startsWith('answer-')?Number(action.slice(7)):null,round=currentRound();
  if(ticking&&selected===null)return;
  if(selected!==null&&room&&(!room.startedAt||room.outcome||submitted===round||round>=ROUND_COUNT))return;
  busy=true;notice='';render(true);
  try{
   if(action==='create'){
    if(!game.activePet?.())throw Error('Activa un Curimon antes de crear un duelo.');
    await start(await client.create(await game.prepareFighter()));
   }else if(action==='join'){
    if(!game.activePet?.())throw Error('Activa un Curimon antes de unirte.');
    const invited=duelInviteCode(form);
    if(!invited)throw Error('Pega el enlace privado completo o escanea su QR.');
    const joined=await client.join(invited,await game.prepareFighter());await start(invited,joined);
   }else if(action==='resume'){
    const id=await client.current();const available=id?await client.read(id).catch(()=>null):null;
    if(!available)throw Error('No tienes ninguna sala abierta.');
    await start(id,available);
   }else if(action==='copy'){
    await navigator.clipboard.writeText(duelInvite(code,location.href));notice='Enlace copiado.';
   }else if(action==='cancel'&&room&&!room.guest){
    await client.cleanup(code,room);reset();notice='Invitación cerrada.';
   }else if(action==='abandon'&&room?.guest){
    if(confirm('¿Abandonar el duelo? No ganarás monedas.'))await client.abandon(code,room);
   }else if(action==='result')await collect();
   else if(action==='close'){reset();}
   else if(selected!==null&&room){await client.answer(code,round,selected);submitted=round;}
  }catch(error){notice=error?.code==='permission-denied'?'Firebase no permitió esa acción. Comprueba que la sala sigue abierta, que tu Curimon está sincronizado y que las reglas de duelos están actualizadas.':error.message||'No se pudo completar esa acción.';}
  finally{busy=false;render(true);void tick();}
 }
 const interval=setInterval(()=>void tick(),250);
 return {mount(node){
  if(closed||!node||target===node)return;
  target=node;node.addEventListener('click',click);node.addEventListener('input',change);
  if(!remembered){const invite=selectInvite();if(isDuelCode(invite))form=invite;remembered=true;}
  render(true);
 },refresh(){render(true)},close(){closed=true;clearInterval(interval);reset();}};
}
