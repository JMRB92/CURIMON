// CURIMON storage contract: this database belongs only to CURIMON production.
// The identity record is stored in the existing object store; no database deletion,
// renaming or destructive schema migration is performed.
const KEY='curimon_evolution_v2';
const APP_ID='CURIMON';
const ENVIRONMENT='production';
const IDENTITY_KEY='__curimon_storage_identity__';
let db;
let lastRevision=0;
let recovery=[];
let readyForWrites=false;
let recoveryBlocked=false;
let queue=Promise.resolve();

function assertStorageScope(){
  if(typeof location==='undefined')return;
  if(location.hostname==='jmrb92.github.io'&&location.pathname!=='/CURIMON'&&!location.pathname.startsWith('/CURIMON/')){
    throw Error('CURIMON ha bloqueado el almacenamiento: la ruta no corresponde a esta aplicación.');
  }
}
function valid(v){return !!(v&&typeof v==='object'&&v.schema===2&&Array.isArray(v.pets));}
function stamp(v){return Number(v?.saveRevision)||Number(v?.last)||0;}
export function newest(a,b){return valid(a)&&valid(b)?stamp(a)>=stamp(b)?a:b:valid(a)?a:valid(b)?b:null;}
export function recoveryData(){return recovery;}
export function selectValidated(a,b,validate=v=>v){
  recovery=[a,b].filter(v=>v!=null).sort((x,y)=>stamp(y)-stamp(x));
  recoveryBlocked=false;
  for(const candidate of recovery){
    if(!valid(candidate)){recoveryBlocked=true;continue;}
    try{
      const result=validate(JSON.parse(JSON.stringify(candidate)));
      if(result){lastRevision=stamp(candidate);return result;}
      recoveryBlocked=true;
    }catch{recoveryBlocked=true;}
  }
  if(recovery.length)throw Error('Hay guardados existentes que no se han podido validar. Se conservan sin modificar; exporta las copias antes de continuar.');
  return null;
}
function transactionDone(tx){
  return new Promise((resolve,reject)=>{
    tx.oncomplete=()=>resolve();
    tx.onabort=()=>reject(tx.error||Error('Transacción cancelada'));
    tx.onerror=()=>{};
  });
}
async function verifyIdentity(connection){
  if(!connection.objectStoreNames.contains('save'))throw Error('La base de datos no contiene el almacén esperado de CURIMON.');
  if(connection.objectStoreNames.length!==1)throw Error('La base de datos contiene almacenes inesperados. Se bloquea cualquier escritura.');
  const read=connection.transaction('save','readonly');
  const store=read.objectStore('save');
  const identityRequest=store.get(IDENTITY_KEY);
  const keysRequest=store.getAllKeys();
  const gameRequest=store.get('game');
  await transactionDone(read);
  const identity=identityRequest.result;
  const keys=keysRequest.result||[];
  const game=gameRequest.result??null;
  if(identity&&(identity.app!==APP_ID||identity.environment!==ENVIRONMENT||identity.database!==KEY)){
    throw Error('La base de datos pertenece a otra aplicación o entorno. CURIMON no la modificará.');
  }
  if(keys.some(key=>key!=='game'&&key!==IDENTITY_KEY)){
    throw Error('La base de datos contiene claves desconocidas. CURIMON no la modificará.');
  }
  if(game!==null&&!valid(game)){
    throw Error('El guardado IndexedDB no tiene el esquema esperado. Se conserva sin modificar.');
  }
  if(!identity){
    const write=connection.transaction('save','readwrite');
    const target=write.objectStore('save');
    const currentIdentity=target.get(IDENTITY_KEY);
    currentIdentity.onsuccess=()=>{
      const found=currentIdentity.result;
      if(found&&(found.app!==APP_ID||found.environment!==ENVIRONMENT||found.database!==KEY)){
        write.abort();
        return;
      }
      target.put({app:APP_ID,environment:ENVIRONMENT,database:KEY,identityVersion:1},IDENTITY_KEY);
    };
    await transactionDone(write);
  }
  return game;
}
function open(){
  return new Promise((resolve,reject)=>{
    assertStorageScope();
    if(!globalThis.indexedDB){resolve(null);return;}
    const request=indexedDB.open(KEY,1);
    request.onupgradeneeded=()=>{
      const database=request.result;
      if(!database.objectStoreNames.contains('save'))database.createObjectStore('save');
    };
    request.onerror=()=>reject(request.error||Error('No se pudo abrir IndexedDB.'));
    request.onblocked=()=>reject(Error('La apertura de CURIMON está bloqueada por otra pestaña.'));
    request.onsuccess=async()=>{
      const connection=request.result;
      connection.onversionchange=()=>connection.close();
      try{
        const stored=await verifyIdentity(connection);
        resolve({connection,stored});
      }catch(error){connection.close();reject(error);}
    };
  });
}
function local(){
  try{
    const raw=localStorage.getItem(KEY);
    if(raw===null)return null;
    try{return JSON.parse(raw);}catch{return {unparsedSave:raw};}
  }catch{return null;}
}
export async function load(validate){
  assertStorageScope();
  recovery=[];
  const fallback=local();
  if(!globalThis.indexedDB){
    const selected=selectValidated(null,fallback,validate);
    readyForWrites=true;
    return selected;
  }
  // An IndexedDB error is fatal for this load. Never silently fall back to an older
  // localStorage mirror and then overwrite the inaccessible primary database.
  const opened=await open();
  db=opened?.connection||null;
  const stored=opened?.stored??null;
  const selected=selectValidated(stored,fallback,validate);
  if(recoveryBlocked)throw Error('Se encontró una copia incompatible o no validada. Se bloquean los guardados para evitar sobrescribirla.');
  readyForWrites=true;
  return selected;
}
export function save(state){
  assertStorageScope();
  if(!readyForWrites)return Promise.reject(Error('Guardado bloqueado: CURIMON no ha validado primero su almacenamiento.'));
  const copy=JSON.parse(JSON.stringify(state));
  if(!valid(copy))return Promise.reject(Error('Guardado rechazado: el estado no pertenece al esquema de CURIMON.'));
  copy.saveRevision=lastRevision=Math.max(Date.now(),lastRevision+1,stamp(copy)+1);
  queue=queue.catch(()=>{}).then(async()=>{
    if(db){
      // Check ownership before touching the local mirror. The write transaction repeats
      // the check to guard against a database change between the two transactions.
      const check=db.transaction('save','readonly');
      const markerRequest=check.objectStore('save').get(IDENTITY_KEY);
      await transactionDone(check);
      const marker=markerRequest.result;
      if(!marker||marker.app!==APP_ID||marker.environment!==ENVIRONMENT||marker.database!==KEY){
        throw Error('La base de datos ya no pertenece a CURIMON. No se ha modificado la copia local.');
      }
    }
    // localStorage is a recovery mirror. If the primary write later fails, this newer
    // valid copy remains available; load will compare revisions instead of losing it.
    let mirrorError=null;
    try{localStorage.setItem(KEY,JSON.stringify(copy));}catch(error){mirrorError=error;}
    if(db){
      const tx=db.transaction('save','readwrite');
      const store=tx.objectStore('save');
      const identity=store.get(IDENTITY_KEY);
      identity.onsuccess=()=>{
        const marker=identity.result;
        if(!marker||marker.app!==APP_ID||marker.environment!==ENVIRONMENT||marker.database!==KEY){tx.abort();return;}
        store.put(copy,'game');
      };
      await transactionDone(tx);
    }else if(mirrorError){
      throw Error('No se pudo guardar en el dispositivo.');
    }
  });
  return queue;
}
export function download(data,name){
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
