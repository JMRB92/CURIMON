import {onlineConfig} from './online-config.js';
import {validBuild} from './duel-rules.js';

const sdk='https://www.gstatic.com/firebasejs/11.10.0/';
const region='europe-west1';
const number=(value,min,max)=>Math.min(max,Math.max(min,Number(value)||0));
const safe=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const button=(action,label)=>'<button type="button" class="full" data-online="'+action+'">'+label+'</button>';

export function onlineGame(game) {
  let connection, user, syncing=false, ready=false, dirty=false, saving=null;
  let element, email='', message='', room=null, code='', stopWatching, timer, tickPending=false, collecting=false;
  let submitted=false, answerPending=false, resetOnLogin=false, lastSaved='', acknowledged='';
  let resendAfter=0, resendTimer;
  const enabled=Boolean(onlineConfig?.enabled&&onlineConfig.projectId);

  async function connect(){
    if(!enabled)return null;
    if(connection)return connection;
    connection=Promise.all(['app','auth','functions','firestore'].map(name=>import(sdk+'firebase-'+name+'.js')))
      .then(async ([appSdk,authSdk,functionsSdk,firestoreSdk])=>{
        const app=appSdk.initializeApp(onlineConfig.firebase||onlineConfig,'curimon-online');
        const auth=authSdk.getAuth(app), functions=functionsSdk.getFunctions(app,region), db=firestoreSdk.getFirestore(app);
        if(onlineConfig.emulator){
          authSdk.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});
          functionsSdk.connectFunctionsEmulator(functions,'127.0.0.1',5001);
          firestoreSdk.connectFirestoreEmulator(db,'127.0.0.1',8080);
        }
        await authSdk.setPersistence(auth,authSdk.browserLocalPersistence);
        const call=(name,data)=>functionsSdk.httpsCallable(functions,name)(data).then(result=>result.data);
        authSdk.onAuthStateChanged(auth,async current=>{
          user=current;
          ready=false;
          if(current){
            try{
              syncing=true;
              if(!game.canLink(current.uid)) {
                message='Esta partida está vinculada a otro correo. Haz una copia antes de cambiar de cuenta.';
                await authSdk.signOut(auth);
              }else{
                const alreadyLinked=game.owner()===current.uid;
                if(alreadyLinked)await call('creatures',{kind:'save',...game.snapshot()});
                const {pets}=await call('creatures',{kind:'load'});
                await game.restore(current.uid,pets,resetOnLogin||!alreadyLinked);
                resetOnLogin=false;
                ready=true;
                const baseline=game.snapshot();
                await call('creatures',{kind:'save',baseline:true,...baseline});
                lastSaved=JSON.stringify(baseline);
                const remembered=localStorage.getItem('curimon-duel:'+current.uid);
                if(remembered)watch(remembered,firestoreSdk,db);
              }
            }catch(error){ready=false;message=error.message||'La sincronización quedó pendiente.';}
            finally{syncing=false;}
          }else{
            stopRoom(false);
          }
          render();
        });
        return {auth,authSdk,call,firestoreSdk,db};
      }).catch(error=>{connection=null;throw error;});
    return connection;
  }

  function flush() {
    if(!dirty||!ready||!user||syncing||!navigator.onLine)return saving||Promise.resolve();
    if(saving)return saving;
    dirty=false;
    const snapshot=game.snapshot(), flag=JSON.stringify(snapshot);
    if(flag===lastSaved)return Promise.resolve();
    const owner=user.uid;
    saving=(async()=>{
      try{
        const service=await connect();
        if(user?.uid!==owner)return;
        await service.call('creatures',{kind:'save',...snapshot});
        lastSaved=flag;
      }catch{dirty=true;}
    })().finally(()=>{saving=null;});
    return saving;
  }

  function changed(){
    if(!enabled)return;
    dirty=true;
    void flush();
  }

  function stopRoom(forget=true){
    if(forget&&user)localStorage.removeItem('curimon-duel:'+user.uid);
    stopWatching?.();
    stopWatching=null;
    clearInterval(timer);
    timer=null;
    code='';
    room=null;
    submitted=false;
  }

  function watch(id,firestoreSdk,db){
    stopRoom();
    code=id;
    localStorage.setItem('curimon-duel:'+user.uid,id);
    stopWatching=firestoreSdk.onSnapshot(firestoreSdk.doc(db,'duelViews',id),snapshot=>{
      if(!snapshot.exists()){
        if(room?.status==='finished')return;
        stopRoom();
        message='La sala se ha cerrado.';
      }else{
        const previous=room?.round;
        room=snapshot.data();
        if(previous!==room.round)submitted=false;
        if(room.status==='finished')void collect();
      }
      render();
    },()=>{
      if(room?.status==='finished')return;
      stopRoom();
      message='La sala ya no está disponible.';
      render();
    });
    timer=setInterval(updateClock,250);
    render();
  }

  async function duel(kind,extra={}){
    const service=await connect();
    return service.call('duel',{kind,code,...extra});
  }

  function updateClock(){
    if(room?.status!=='playing'||!code)return;
    const remaining=Math.max(0,Math.ceil((room.endsAt-Date.now())/1000));
    const clock=element?.querySelector('[data-clock]');
    if(clock)clock.textContent=remaining+' s';
    if(Date.now()>=Math.min(room.endsAt,room.roundEndsAt)&&!tickPending){
      tickPending=true;
      void duel('tick').catch(()=>{}).finally(()=>{tickPending=false;});
    }
  }

  async function collect(){
    if(collecting||!user||!code||acknowledged===code+':'+room.expiresAt)return;
    const index=room.memberIds.indexOf(user.uid);
    if(index<0)return;
    collecting=true;
    try{
      const result=room.outcome==='draw'?'Empate':room.winner===user.uid?'Victoria':'Derrota';
      await game.award(code+':'+room.expiresAt,result,room.coins[index]);
      await duel('ack');
      acknowledged=code+':'+room.expiresAt;
      message='';
    }catch{message='Resultado pendiente de guardar. Vuelve a abrir la sala con conexión.';}
    finally{collecting=false;render();}
  }

  function render(){
    if(!element?.isConnected)return;
    const status='<p role="status">'+safe(message)+'</p>';
  const hit = room?.hit;
  const fighters = room?.hp.length ? '<div class="grid">'+room.players.map((player,i)=>
    '<div class="panel'+(hit?.defender===i&&(room.status==='finished'||hit.round===room.round-1)?' duel-hit':'')+'">'
    +safe(player.name)+'<br><strong>'+room.hp[i]+'/'+player.build.life+' Vida</strong></div>').join('')+'</div>' : '';

    if(!enabled){
      element.innerHTML='<p>El acceso en línea está pendiente de configurar. Puedes seguir jugando en este dispositivo.</p>';
      return;
    }
    if(!user){
      element.innerHTML=status+(email
        ? '<form data-online-form="verify"><p>Código enviado a '+safe(email)+'.</p><label>Código de seis caracteres<input name="code" maxlength="6" minlength="6" autocomplete="one-time-code" required></label><button class="primary full">Entrar</button></form>'+ '<p>Puedes pedir otro código cuando pasen 10 minutos.</p><button type="button" class="full" data-online="resend-code"'
          + (Date.now()<resendAfter?' disabled':'') + '>Pedir otro código</button>'+button('change-email','Cambiar correo')
        : '<form data-online-form="email"><label>Tu correo<input type="email" name="email" autocomplete="email" required></label><button class="primary full">Enviar código</button></form>');
      return;
    }
    if(!ready){
      element.innerHTML=status+'<p>'+ (syncing?'Cargando tus criaturas…':'Guardado en línea pendiente.')+'</p>'+button('sign-out','Cerrar sesión');
      return;
    }
    if(!room){
      const history=game.history(), build=game.build();
      element.innerHTML=status+'<p>Sesión iniciada. Tu colección se sincroniza al jugar.</p>'
        + '<form data-online-form="room"><h2>Duelo en línea</h2><p>Reparte 20 puntos antes de jugar.</p>'
        + '<div class="grid"><label>Ataque<input name="attack" type="number" min="5" max="9" value="'+build.attack+'" required></label>'
        + '<label>Defensa<input name="defense" type="number" min="2" max="6" value="'+build.defense+'" required></label>'
        + '<label>Vida<input name="life" type="number" min="5" max="13" value="'+build.life+'" required></label></div>'
        + '<label>Código para unirte<input name="room" maxlength="6" placeholder="Solo si te invitan"></label>'
        + '<div class="split"><button name="mode" value="create" class="primary">Crear sala</button><button name="mode" value="join">Unirme</button></div></form>'
        + (history.length?'<details class="panel"><summary>Historial de este dispositivo</summary><ul>'+history.map(row=>'<li>'+safe(row.result)+' · '+row.coins+' monedas</li>').join('')+'</ul></details>':'')
        + button('sign-out','Cerrar sesión');
      return;
    }
    if(room.status==='waiting'){
      element.innerHTML=status+'<div class="panel"><h2>Sala '+safe(code)+'</h2><p>Comparte este código con tu rival.</p>'
        + room.players.map(p=>'<p>'+safe(p.name)+' · Nivel '+p.level+(p.ready?' · Listo':'')+'</p>').join('')
        + button('copy','Copiar código')+button('ready','Estoy listo')+button('leave','Cerrar sala')+'</div>';
      return;
    }
    if(room.status==='finished'){
      const index=room.memberIds.indexOf(user.uid);
      element.innerHTML=status+'<div class="panel"><h2>'+ (room.outcome==='draw'?'Empate':room.winner===user.uid?'Victoria':'Derrota')
        + '</h2>'+fighters+'<p>'+ (room.coins[index]||0)+' monedas</p>'
        + (collecting?'<p>Guardando resultado…</p>':message?button('retry-award','Guardar resultado')+button('done','Volver a la arena')
          :button('done','Volver a la arena'))+'</div>';
      return;
    }
    const index=room.memberIds.indexOf(user.uid);
    element.innerHTML=status+'<div class="panel"><div class="row"><strong>Pregunta '+(room.round+1)+' de 10</strong><strong data-clock>'
      +number(Math.ceil((room.endsAt-Date.now())/1000),0,60)+' s</strong></div>'
      +fighters
      +(hit?.round===room.round-1?'<p role="status">'+safe(room.players[hit.defender].name)+' pierde '+hit.points+' de vida.</p>':'')
      +'<h3>'+safe(room.question?.prompt)+'</h3>'
      +(submitted||room.submitted[index]?'<p>Respuesta enviada. Esperando el resultado.</p>'
        :room.question.options.map((option,i)=>button('answer-'+i,safe(option))).join(''))
      +button('leave','Abandonar')+'</div>';
  }

  async function sendCode(service, candidate){
    await service.call('requestCode',{email:candidate});
    email=candidate;
    resendAfter=Date.now()+600000;
    message='';
    clearTimeout(resendTimer);
    resendTimer=setTimeout(()=>{
      const retry=element?.querySelector('[data-online="resend-code"]');
      if(retry)retry.disabled=false;
    },600000);
  }

  async function submit(event){
    const form=event.target.closest('[data-online-form]');
    if(!form||!element.contains(form))return;
    event.preventDefault();
    event.stopPropagation();
    if(form.dataset.busy)return;
    form.dataset.busy='1';
    const fields=new FormData(form);
    try{
      const service=await connect();
      if(form.dataset.onlineForm==='email'){
        const candidate=String(fields.get('email')).trim();
        await sendCode(service,candidate);
      }else if(form.dataset.onlineForm==='verify'){
        const {token}=await service.call('verifyCode',{email,code:String(fields.get('code'))});
        resetOnLogin=true;
        await service.authSdk.signInWithCustomToken(service.auth,token);
        email='';
        message='';
      }else{
        const petId=game.activePet(), build={attack:Number(fields.get('attack')),defense:Number(fields.get('defense')),life:Number(fields.get('life'))};
        if(!petId||!validBuild(build))throw Error('Selecciona una criatura y reparte exactamente 20 puntos.');
        if(saving)await saving;
        await service.call('creatures',{kind:'save',...game.snapshot()});
        const kind=event.submitter?.value==='join'?'join':'create';
        const opened=await service.call('duel',{kind,code:fields.get('room'),petId,build});
        watch(opened.code,service.firestoreSdk,service.db);
        message='';
      }
    }catch(error){message=error.message||'No se pudo completar la acción.';}
    finally{delete form.dataset.busy;render();}
  }

  async function click(event){
    const action=event.target.closest('[data-online]')?.dataset.online;
    if(!action)return;
    try{
      if(action==='change-email'){email='';message='';}
      else if(action==='resend-code'){
        if(!email||Date.now()<resendAfter)return;
        await sendCode(await connect(),email);
      }
      else if(action==='sign-out'){
        const service=await connect();
        if(saving)await saving;
        await service.authSdk.signOut(service.auth);
      }else if(action==='copy'){
        await navigator.clipboard.writeText(code);
        message='Código copiado.';
      }else if(action==='retry-award'){
        await collect();
      }else if(action==='done'&&!collecting){
        stopRoom();
      }else if(action==='ready'||action==='leave'){
        if(action==='leave'&&room.status==='playing'&&!confirm('¿Abandonar este duelo?'))return;
        const result=await duel(action);
        if(result.closed)stopRoom();
      }else if(action.startsWith('answer-')&&!submitted&&!answerPending){
        answerPending=true;
        const round=room.round;
        try{
          await duel('answer',{round,option:Number(action.slice(7))});
          if(room?.round===round)submitted=true;
        }finally{answerPending=false;}
      }
    }catch(error){message=error.message||'No se pudo completar la acción.';}
    render();
  }

  function mount(node){
    if(!node||element===node)return;
    element=node;
    node.addEventListener('submit',submit);
    node.addEventListener('click',click);
    render();
    if(enabled)void connect().catch(error=>{message=error.message;render();});
  }

  if(enabled)setInterval(()=>{if(dirty)void flush();},5000);
  window.addEventListener('online',()=>{changed();if(enabled)void connect().catch(()=>{});});
  return {mount,changed,init:()=>{if(enabled)void connect().catch(()=>{});}};
}
