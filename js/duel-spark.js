import {damage,validTrainedBuild} from './duel-rules.js?v=potencia2';

export const ROUND_MS=6000, ROUND_COUNT=10, ROOM_MS=600000;
const ROOM_ID=/^[0-9a-f]{32}$/;
export function isDuelCode(value){return typeof value==='string'&&ROOM_ID.test(value);}
const ms=value=>value?.toMillis?.()??0;
const clamp=value=>Math.max(0,value);
const uniqueByJSON=items=>[...new Map(items.map(item=>[JSON.stringify(item),item])).values()];

export function duelAfterRound(room,correctHost,correctGuest){
 let hpHost=room.hpHost,hpGuest=room.hpGuest;
 if(correctHost&&!correctGuest)hpGuest=clamp(hpGuest-damage(room.hostBuild,room.guestBuild));
 if(correctGuest&&!correctHost)hpHost=clamp(hpHost-damage(room.guestBuild,room.hostBuild));
 const processed=room.processed+1;
 let outcome='',winner=-1,hostAward=0,guestAward=0;
 if(hpHost===0||hpGuest===0){outcome='win';winner=hpGuest===0?0:1;hostAward=winner===0?10:0;guestAward=winner===1?10:0;}
 else if(processed===ROUND_COUNT){outcome='draw';hpHost=clamp(hpHost-1);hpGuest=clamp(hpGuest-1);hostAward=guestAward=2;}
 return {processed,hpHost,hpGuest,outcome,winner,hostAward,guestAward};
}
export function duelOutcomesForAnswers(room,host,guest){
 return uniqueByJSON([0,1,2,3].map(key=>duelAfterRound(room,host===key,guest===key)));
}
export function duelAbandonment(room,uid){
 if(uid!==room.host&&uid!==room.guest)throw Error('No participas en el duelo.');
 const first=uid===room.host;
 const loss=first?room.hostBuild.life-room.hpHost:room.guestBuild.life-room.hpGuest;
 const life=first?room.hostBuild.life:room.guestBuild.life;
 const reward=Math.floor(10*loss/life);
 return {leftBy:uid,outcome:'abandon',winner:first?1:0,hostAward:first?0:reward,guestAward:first?reward:0};
}
export function makeDuelClient({f,db,auth}){
 const self=()=>{const uid=auth.currentUser?.uid;if(!uid)throw Error('Inicia sesión con Google.');return uid;};
 const roomRef=code=>{if(!isDuelCode(code))throw Error('Enlace privado no válido.');return f.doc(db,'sparkDuelRooms',code);};
 const validFighter=x=>!!x&&/^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$/.test(x.id)&&validTrainedBuild(x.build);
 const answerRef=(code,round,uid)=>f.doc(roomRef(code),'rounds','r'+round,'answers',uid);
 const read=async code=>{self();return (await f.getDocFromServer(roomRef(code))).data()??null;};
 const now=()=>Date.now();
 return {
  uid:self,read,
  async current(){const snap=await f.getDocFromServer(f.doc(db,'sparkDuelSlots',self()));const code=snap.data()?.code;return isDuelCode(code)?code:null;},
  async create(fighter){
   const uid=self();if(!validFighter(fighter))throw Error('El Curimon no tiene un perfil de combate válido.');
   const {build,id}=fighter;
   const code=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
   await this.deck(code[0]);
   const stamp=f.serverTimestamp(),batch=f.writeBatch(db);
   batch.set(roomRef(code),{host:uid,guest:'',createdAt:stamp,startedAt:null,deck:code[0],
    hostPet:id,guestPet:'',hostBuild:build,guestBuild:null,processed:0,hpHost:build.life,hpGuest:0,outcome:'',winner:-1,leftBy:'',
    hostAward:0,guestAward:0,hostAck:false,guestAck:false});
   batch.set(f.doc(db,'sparkDuelSlots',uid),{code,createdAt:stamp});
   await batch.commit();return code;
  },
  async join(code,fighter){
   if(!validFighter(fighter))throw Error('El Curimon no tiene un perfil de combate válido.');
   const {build,id}=fighter;
   const uid=self(),stamp=f.serverTimestamp(),batch=f.writeBatch(db);
   batch.update(roomRef(code),{guest:uid,guestPet:id,guestBuild:build,hpGuest:build.life,startedAt:stamp});
   batch.set(f.doc(db,'sparkDuelSlots',uid),{code,createdAt:stamp});
   await batch.commit();return read(code);
  },
  watch(code,update,fail){self();return f.onSnapshot(roomRef(code),{includeMetadataChanges:true},snap=>{if(!snap.metadata.hasPendingWrites)update(snap.data()??null);},fail);},
  async deck(id){
   self();
   if(!/^[a-f0-9]$/.test(id))throw Error('Baraja no válida.');
   const deck=(await f.getDocFromServer(f.doc(db,'sparkDuelDecks',id))).data()?.questions;
   if(!Array.isArray(deck)||deck.length!==10||deck.some(q=>!q?.prompt||q.options?.length!==4))throw Error('La baraja en línea todavía no está preparada.');
   return deck;
  },
  async answer(code,round,option){
   if(!Number.isInteger(round)||round<0||round>=10||!Number.isInteger(option)||option<0||option>3)throw Error('Respuesta inválida.');
   await f.setDoc(answerRef(code,round,self()),{option});
  },
  async settle(code,room){
   const round=room.processed;
   if(room.outcome||round>=10||now()<ms(room.startedAt)+(round+1)*ROUND_MS)return;
   const picks=await Promise.all([room.host,room.guest].map(uid=>f.getDocFromServer(answerRef(code,round,uid)).then(s=>s.data()?.option??null)));
   for(const candidate of duelOutcomesForAnswers(room,picks[0],picks[1])){
    try{await f.updateDoc(roomRef(code),candidate);return;}
    catch(error){if(error.code!=='permission-denied')throw error;}
   }
   const newer=await read(code);
   if(newer&&(newer.processed>round||newer.outcome))return;
   throw Error('Resultado todavía pendiente.');
  },
  async abandon(code,room){await f.updateDoc(roomRef(code),duelAbandonment(room,self()));},
  async acknowledge(code,room){const uid=self();if(uid!==room.host&&uid!==room.guest)throw Error('No participas en el duelo.');await f.updateDoc(roomRef(code),{[uid===room.host?'hostAck':'guestAck']:true});},
  async cleanup(code,room){
   self();
   const batch=f.writeBatch(db);
   if(room.guest)for(const uid of [room.host,room.guest])for(let n=0;n<10;n++)batch.delete(answerRef(code,n,uid));
   batch.delete(roomRef(code));await batch.commit();
  },
 };
}
