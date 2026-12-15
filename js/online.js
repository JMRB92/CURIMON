import {promoFor} from './promos.js';
import {onlineConfig as cfg} from './online-config.js?v=potencia2';
import {gates,thresholds} from './evolution.js';
import {mountDuelFeature} from './duel-spark-view.js?v=r158';

const sdk='https://www.gstatic.com/firebasejs/11.10.0/';
const validId=/^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$/;
const maxPets=180;
const withTimeout=(promise,ms,message)=>{let timer;return Promise.race([Promise.resolve(promise),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error(message)),ms);})]).finally(()=>clearTimeout(timer));};
const safe=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
export function cleanPet(p){
 const id=String(p?.id||''),species=String(p?.species||'');
 if(!validId.test(id)||!species||species.length>80)throw Error('Identificador de criatura inválido.');
 const xp=Math.min(thresholds[100],Math.max(0,Math.floor(Number(p.xp)||0)));
 return {id,species,name:String(p.name||'Curimon').trim().slice(0,24)||'Curimon',xp,egg:p.egg===true,
  hibernating:p.hibernating===true,evolutions:gates.filter(g=>Array.isArray(p.evolutions)&&p.evolutions.includes(g)&&xp>=thresholds[g+1])};
}
export function mergePet(old,next){
 const newer=cleanPet(next);if(!old)return newer;
 const prior=cleanPet(old);
 if(prior.id!==newer.id||prior.species!==newer.species)throw Error('La criatura guardada no coincide.');
 return {...newer,xp:Math.max(prior.xp,newer.xp),egg:prior.egg&&newer.egg,
  evolutions:gates.filter(g=>prior.evolutions.includes(g)||newer.evolutions.includes(g))};
}
const key=p=>JSON.stringify(cleanPet(p));

export function onlineGame(game){
 const enabled=cfg.enabled===true&&!!cfg.projectId;
 let duel=null;
 const counted=new Set(), registering=new Set();
 let shownCount=-1;
 const updateCount=n=>{
  if(!Number.isSafeInteger(n)||n<0||n<shownCount)return;
  shownCount=n;
  const label=document.getElementById('registered-player-count');
  if(label){
   label.textContent=n.toLocaleString('es-ES')+(n===1?' jugador registrado':' jugadores registrados');
   label.hidden=false;
  }
 };
 async function readCount(){
  if(!enabled||!navigator.onLine)return;
  const host=cfg.emulator?'http://127.0.0.1:8080':'https://firestore.googleapis.com';
  const endpoint=host+'/v1/projects/'+encodeURIComponent(cfg.projectId)+'/databases/(default)/documents/curimonPublic/playerCount'
   +(cfg.emulator?'':'?key='+encodeURIComponent(cfg.firebase.apiKey));
  try{
   const response=await fetch(endpoint,{cache:'no-store',signal:AbortSignal.timeout(6000)});
   if(response.status===404){updateCount(0);return}
   if(!response.ok)return;
   const body=await response.json(), value=body?.fields?.count?.integerValue;
   if(typeof value==='string'&&/^\d+$/.test(value))updateCount(Number(value));
  }catch{/* The footer is optional; offline play never depends on it. */}
 }
 async function registerPlayer(s,current,token){
  const uid=current.uid;
  if(cfg.countRegistration===false||!current.emailVerified||counted.has(uid)||registering.has(uid))return;
  registering.add(uid);
  const marker=s.f.doc(s.db,'curimonPlayerRegistrations',uid);
  const counter=s.f.doc(s.db,'curimonPublic','playerCount');
  try{
   const value=await s.f.runTransaction(s.db,async tx=>{
    const membership=await tx.get(marker);
    if(token!==epoch||user?.uid!==uid)throw Error('Cuenta cambiada.');
    if(membership.exists())return;
    const previous=await tx.get(counter);
    if(token!==epoch||user?.uid!==uid)throw Error('Cuenta cambiada.');
    const total=previous.exists()?previous.data().count:0;
    if(!Number.isSafeInteger(total)||total<0||total>=Number.MAX_SAFE_INTEGER)throw Error('Contador no válido.');
    tx.set(marker,{registeredAt:s.f.serverTimestamp()});
    tx.set(counter,{count:total+1});
    return total+1;
   });
   counted.add(uid);
   if(value!==undefined)updateCount(value);
   else void readCount();
  }catch{/* Older rules or a network failure must not block synchronization. */}
  finally{registering.delete(uid)}
 }

 let authReadyResolve;const authReady=new Promise(resolve=>{authReadyResolve=resolve;});
 let connection,service,user,node,mode='account',busy=false,signing=false,syncing=false,ready=false,dirty=false,saving,epoch=0,message='',saved=new Map();
 let duelVisit=-1,duelSync=null,duelSyncedVisit=-1,duelSyncedEpoch=-1,duelSyncFailed=false;
 const duelFront=()=>mode==='duels'&&node?.isConnected;
 const duelReady=()=>navigator.onLine&&ready&&!!user&&duelSyncedVisit===duelVisit&&duelSyncedEpoch===epoch;
 const lockedDuelActions='<button type="button" class="full" disabled>Crear sala</button><button type="button" class="full" disabled>Unirme a una sala</button>';
 function syncDuel(){
  if(!duelFront()||!enabled||!cfg.duelsEnabled||!navigator.onLine||!service||!user||busy||duelSync||duelReady())return;
  const token=epoch,visit=duelVisit,current=user,s=service;
  const same=()=>duelFront()&&token===epoch&&visit===duelVisit;
  const task={token,visit};duelSync=task;duelSyncFailed=false;render();
  void (async()=>{
   try{
    if(!(await pull(s,current,token,{manual:true}))||!same()||!navigator.onLine)return;
    const valid=await flush();
    if(same()&&valid!==false&&navigator.onLine&&ready){duelSyncedVisit=visit;duelSyncedEpoch=token;}
   }finally{
    if(duelSync===task)duelSync=null;
    if(same()){duelSyncFailed=!duelReady();render();}
    else if(duelFront())syncDuel();
   }
  })().catch(()=>{});
 }
 const btn=(id,label)=>'<button type="button" class="full" data-spark="'+id+'">'+label+'</button>';
 function render(){
  if(!node?.isConnected)return;
  if(mode==='duels'){
   if(!enabled||!cfg.duelsEnabled){
    node.innerHTML='<h2>Jugar con un amigo</h2><p>Los duelos con premio están en pruebas. Tu partida local no se mueve.</p><a class="duel-preview-link" href="./prueba-2.0/">Abrir la versión de pruebas</a>';
   }else if(!navigator.onLine){
    node.innerHTML='<h2>Sin conexión</h2><p>Puedes ver tus Curimon sin internet. Cuando vuelva la conexión, se sincronizarán automáticamente.</p>'+lockedDuelActions;
   }else if(busy||signing||syncing||duelSync){
    node.innerHTML='<p role="status">Sincronizando antes del duelo…</p>'+lockedDuelActions;
   }else if(!user||!service){
    node.innerHTML='<h2>Jugar con un amigo</h2><p>Entra con Google para crear o unirte a una sala privada.</p>'
     +lockedDuelActions+(service?btn('login','Entrar con Google'):btn('retry','Conectar'))
     +(message?'<p role="status">'+safe(message)+'</p>':'');
   }else if(!duelReady()){
    node.innerHTML='<p role="status">'+(duelSyncFailed?'No se pudo sincronizar para jugar. Tu partida local sigue intacta.':'Preparando la sincronización del duelo…')+'</p>'
     +lockedDuelActions+(duelSyncFailed?btn('duelRetry','Reintentar sincronización'):'');
   }else{
    duel??=mountDuelFeature({...service,game:{...game,prepareFighter:async()=>{
     if(!game.fighter?.())throw Error('Elige un Curimon activo y despierto.');
     const who=user?.uid, token=epoch;
     if(!who||!duelReady())throw Error('Necesitas una sincronización correcta para jugar.');
     if(saving)await saving;
     if(await flush()===false||!duelReady()||token!==epoch||user?.uid!==who)throw Error('No se pudo guardar la XP de tu Curimon. Sincroniza y vuelve a intentar.');
     const fighter=game.fighter?.();
     if(!fighter)throw Error('Elige un Curimon activo y despierto.');
     return fighter;
    }}});duel.mount(node);duel.refresh();
   }
   return;
  }
  if(!enabled){node.innerHTML='<p>La copia en línea está en pruebas. Puedes seguir jugando sin conexión.</p>';return}
  if(busy||signing||syncing){node.innerHTML='<p role="status">'+(syncing?'Sincronizando criaturas y XP…':'Conectando…')+'</p>';return}
  const info='<p role="status">'+safe(message)+'</p>';
  node.innerHTML=(user?'<p>'+safe(user.email)+'</p>'+(ready?'<p>La cuenta conserva criaturas y XP; monedas e historial se quedan aquí.</p>':'<p>Falta conectar con la copia en línea. Tu partida local sigue intacta.</p>')+btn('sync','Sincronizar ahora')+info+btn('logout','Cerrar sesión'):'<p>Vincula tu partida a Google para recuperarla en otro dispositivo. Puedes jugar sin cuenta.</p>'+(service?btn('login','Entrar con Google'):btn('retry','Conectar'))+info);
 }
 const pets=(s,uid)=>s.f.collection(s.db,'curimonAccounts',uid,'pets');
 async function pull(s,current,token,{manual=false}={}){
  if(!game.canLink(current.uid)){message='Esta partida está vinculada a otra cuenta. Exporta una copia antes de cambiarla.';await s.a.signOut(s.auth);return}
  if(!navigator.onLine){message='Sin conexión. No se ha modificado la partida.';render();return}
  ready=false;busy=true;render();
  try{
   if(saving)await saving;
   const q=s.f.query(pets(s,current.uid),s.f.limit(maxPets+1));
   const docs=await withTimeout(s.f.getDocsFromServer(q),12000,'La conexión ha tardado demasiado. La partida local sigue disponible.');
   if(docs.size>maxPets)throw Error('La colección supera el límite de recuperación.');
   if(token!==epoch||user?.uid!==current.uid)return;
   const raw=docs.docs.map(d=>cleanPet(d.data()));
   saved=new Map(raw.map(p=>[p.id,key(p)]));
   await game.restore(current.uid,raw,game.owner()!==current.uid);
   if(token!==epoch||user?.uid!==current.uid)return;
   ready=true;dirty=true;message='';void registerPlayer(s,current,token);
   return true;
  }catch(error){message=error?.message||'No se pudo recuperar la copia. Tu partida local sigue disponible.'}
  finally{if(token===epoch){busy=false;render();if(!manual){void flush();if(duelFront())syncDuel();}}}
 }
 async function connect(){
  if(!enabled)return;
  if(connection)return connection;
  connection=withTimeout(Promise.all(['app','auth','firestore'].map(n=>withTimeout(import(sdk+'firebase-'+n+'.js'),10000,'Firebase no ha respondido. Puedes seguir jugando sin conexión.'))),12000,'Firebase no ha respondido. Puedes seguir jugando sin conexión.').then(async([app,a,f])=>{
   const instance=app.initializeApp(cfg.firebase,'curimon-spark');const auth=a.getAuth(instance),db=f.getFirestore(instance);
   if(cfg.emulator){a.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});f.connectFirestoreEmulator(db,'127.0.0.1',8080)}
   await withTimeout(a.setPersistence(auth,a.browserLocalPersistence),10000,'La autenticación ha tardado demasiado.');
   service={a,f,auth,db};
   a.onAuthStateChanged(auth,current=>{
    if(user?.uid!==current?.uid){duel?.close();duel=null;}
    const token=++epoch;user=current;authReadyResolve(current);ready=false;busy=false;saved=new Map();
    if(current&&duelFront())syncDuel();
    else if(current)void pull(service,current,token).catch(()=>{message='No se pudo comprobar la cuenta.';render()});
    else render();
   });
   render();
  }).catch(()=>{connection=null;service=null;message='No se pudo conectar. Puedes seguir jugando sin conexión.';render()});
  return connection;
 }
 function flush(){
  if(saving||!service||!dirty||!ready||!user||busy||!navigator.onLine)return saving;
  const owner=user.uid, token=epoch, s=service;dirty=false;
  let all;
  try{all=game.snapshot().pets.map(cleanPet)}catch{message='No se pudo copiar alguna criatura. La partida local sigue guardada.';render();return false}
  if(new Set([...saved.keys(),...all.map(p=>p.id)]).size>maxPets){message='La colección supera el límite de copia en línea. La partida local sigue guardada.';render();return false}
  const pending=all.filter(p=>saved.get(p.id)!==key(p));
  if(!pending.length)return;
  saving=withTimeout(s.f.runTransaction(s.db,async tx=>{
   const refs=pending.map(p=>s.f.doc(pets(s,owner),p.id));
   const docs=await Promise.all(refs.map(ref=>tx.get(ref)));
   if(epoch!==token||user?.uid!==owner)throw Error('Cuenta cambiada.');
   for(let i=0;i<refs.length;i++){const old=docs[i].data(),next=mergePet(old,pending[i]);if(!old||key(old)!==key(next))tx.set(refs[i],next)}
  }),12000,'La sincronización tardó demasiado. Tu partida local sigue guardada.').then(()=>{if(epoch===token){for(const p of pending)saved.set(p.id,key(p));message='Copia en línea actualizada.';render();return true}return false}).catch(()=>{if(epoch===token){dirty=true;message='La copia en línea sigue pendiente. La partida local está guardada.';render()}return false}).finally(()=>{saving=null});
  return saving;
 }
 function changed(){if(enabled)dirty=true}
 async function click(e){
  const action=e.target.closest('[data-spark]')?.dataset.spark;if(!action||busy||signing||syncing)return;
  if(action==='retry'){void connect();return}
  if(action==='duelRetry'){syncDuel();return}
  if(!service)return;
  try{
   if(action==='login'){
    signing=true;render();
    const provider=new service.a.GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});
    await service.a.signInWithPopup(service.auth,provider);
   }
   if(action==='sync'&&user){
    const token=epoch;
    syncing=true;render();
    if(await pull(service,user,token,{manual:true})&&token===epoch){
     if(!navigator.onLine)message='Se ha perdido la conexión. Tu partida local sigue guardada.';
     else{
      const result=await flush();
      if(token===epoch&&result===undefined)message=game.snapshot().pets.length
       ?'Tu copia en línea ya está al día.'
       :'Aún no tienes ningún Curimon para copiar. Empieza tu aventura para conseguir el primero.';
     }
    }
   }
   if(action==='logout'){const pending=flush();if(pending)await pending;await service.a.signOut(service.auth);message='Sesión cerrada. La partida se conserva en este dispositivo.'}
  }catch{message=action==='sync'?'No se pudo sincronizar. Tu partida local sigue guardada.':'No se pudo completar la acción. Comprueba la conexión y permite las ventanas emergentes.'}
  finally{signing=false;syncing=false;render()}
 }
 async function redeemPromo(rawCode,device){
  const code=String(rawCode||'').trim().toUpperCase(),promo=promoFor(code);
  if(!promo)throw Error('Código promocional no válido.');
  if(!device||typeof device!=='string'||device.length>80)throw Error('Identificador de dispositivo no válido.');
  if(!service)await connect();
  if(!service)throw Error('No se pudo conectar con Firebase. Tu partida local sigue disponible.');
  const current=user||await withTimeout(authReady,10000,'La cuenta aún se está comprobando. Inténtalo de nuevo.');
  if(!current)throw Error('Vincula primero una cuenta Google desde «Cuenta y copia en línea».');
  const owner=current.uid,token=epoch,s=service,ref=s.f.doc(s.db,'curimonAccounts',owner,'promoClaims',promo.id);
  const outcome=await withTimeout(s.f.runTransaction(s.db,async tx=>{
   const existing=await tx.get(ref);
   if(token!==epoch||user?.uid!==owner)throw Error('La cuenta ha cambiado. Vuelve a intentarlo.');
   if(existing.exists())return existing.data()?.device===device?'recovered':'used';
   tx.set(ref,{code,coins:promo.coins,device,claimedAt:s.f.serverTimestamp()});
   return 'granted';
  }),12000,'No se ha podido confirmar el canje. La solicitud se puede recuperar sin duplicar monedas.');
  return {uid:owner,granted:outcome==='granted',recovered:outcome==='recovered',alreadyClaimed:outcome==='used'};
 }
 function mount(next,nextMode='account',visit=-1){
  if(!next||node===next)return;
  node=next;mode=nextMode;
  if(mode==='duels'&&duelVisit!==visit){duelVisit=visit;duelSyncedVisit=-1;duelSyncFailed=false;}
  node.addEventListener('click',click);render();
  if(enabled&&(mode==='account'||cfg.duelsEnabled)){if(duelFront()&&service&&user)syncDuel();else void connect();}
 }
 if(enabled){
  setInterval(()=>{if(!document.hidden)void flush()},15000);
  window.addEventListener('offline',()=>{duelSyncedVisit=-1;if(duelFront())render()});
  window.addEventListener('online',()=>{void readCount();if(duelFront()){render();if(service&&user)syncDuel();else void connect();return;}if(ready&&service&&user)void registerPlayer(service,user,epoch);if(!service&&!game.owner()&&!node?.isConnected)return;if(service&&user&&!ready&&!busy)void pull(service,user,epoch);else{void connect();void flush()}});
 }
 return {duelsEnabled:enabled&&cfg.duelsEnabled===true,mount,changed,redeemPromo,needsDuelStay:()=>duel?.needsStay()===true,resignDuel:async()=>{if(!duel?.needsStay())return;await duel.resignAndExit();},init:()=>{void readCount();if(enabled&&game.owner())void connect()}};
}
