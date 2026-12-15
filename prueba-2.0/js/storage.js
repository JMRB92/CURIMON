// Same key and schema: 1.1 and 1.2 saves remain accessible.
const KEY='curimon2_preview_evolution_v2';let db;let lastRevision=0;let recovery=[];
function open(){return new Promise((resolve,reject)=>{if(!globalThis.indexedDB){reject(Error('IndexedDB no disponible'));return;}const r=indexedDB.open(KEY,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('save'))r.result.createObjectStore('save');};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('Guardado bloqueado por otra pestaña'));});}
function local(){try{const raw=localStorage.getItem(KEY);if(raw===null)return null;try{return JSON.parse(raw);}catch{return {unparsedSave:raw};}}catch{return null;}}
function valid(v){return v&&typeof v==='object'&&v.schema===2&&Array.isArray(v.pets);}
function stamp(v){return Number(v?.saveRevision)||Number(v?.last)||0;}
export function newest(a,b){return valid(a)&&valid(b)?stamp(a)>=stamp(b)?a:b:valid(a)?a:valid(b)?b:null;}
export function recoveryData(){return recovery;}
export function selectValidated(a,b,validate=v=>v){recovery=[a,b].filter(v=>v!=null).sort((a,b)=>stamp(b)-stamp(a));for(const candidate of recovery){try{if(!valid(candidate))continue;const result=validate(JSON.parse(JSON.stringify(candidate)));if(result){lastRevision=stamp(candidate);return result;}}catch{}}if(recovery.length)throw Error('Hay una partida local que no se pudo abrir. Descarga una copia antes de reiniciar.');return null;}
export async function load(validate){let fallback=local(),stored=null;try{db=await open();stored=await new Promise((resolve,reject)=>{const r=db.transaction('save').objectStore('save').get('game');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}catch{}return selectValidated(stored,fallback,validate);}
let queue=Promise.resolve();export function save(state){const copy=JSON.parse(JSON.stringify(state));copy.saveRevision=lastRevision=Math.max(Date.now(),lastRevision+1,stamp(copy)+1);queue=queue.catch(()=>{}).then(async()=>{let localOK=false,idbOK=false;try{localStorage.setItem(KEY,JSON.stringify(copy));localOK=true;}catch{}if(db){try{await new Promise((resolve,reject)=>{const t=db.transaction('save','readwrite');t.objectStore('save').put(copy,'game');t.oncomplete=resolve;t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error);});idbOK=true;}catch{}}if(!localOK&&!idbOK)throw Error('No se pudo guardar en el dispositivo');});return queue;}
export function download(data,name){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}

/* Preview only: in one IndexedDB transaction, record the redemption and credit the test save. */
export async function creditPreviewPromo(state,amount){
 if(state.previewPromoUsed)return false;
 if(!Number.isSafeInteger(amount)||amount<=0||!Number.isSafeInteger(state.coins)||state.coins>Number.MAX_SAFE_INTEGER-amount)throw Error('Saldo de pruebas no válido.');
 const copy=JSON.parse(JSON.stringify(state)),owner=state.onlineOwner;
 if(!owner)throw Error('Inicia sesión antes de canjear.');
 copy.coins+=amount;copy.previewPromoUsed=true;
 const operation=queue.catch(()=>{}).then(async()=>{
  if(!db)db=await open();
  return new Promise((resolve,reject)=>{
   const t=db.transaction('save','readwrite'),bag=t.objectStore('save');
   const claim=bag.get('preview-promo:temporary-million-v1');
   let granted=false;
   claim.onsuccess=()=>{
    if(claim.result)return;
    copy.saveRevision=lastRevision=Math.max(Date.now(),lastRevision+1,stamp(copy)+1);
    bag.put({owner,at:Date.now()},'preview-promo:temporary-million-v1');
    bag.put(copy,'game');
    granted=true;
   };
   t.oncomplete=()=>{
    if(granted){try{localStorage.setItem(KEY,JSON.stringify(copy));}catch{}}
    resolve(granted);
   };
   t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error||Error('Canje no guardado.'));
  });
 });
 queue=operation;
 return operation;
}
