import {damage,validTrainedBuild} from './duel-rules.js?v=potencia2';

export const ROUND_MS=10000, FEEDBACK_MS=4000, ROUND_COUNT=10, ROOM_MS=1200000;
export const roomLifetimeMs=room=>room?.protocol===3?ROOM_MS:600000;
export function duelTiming(room){
 if(!room)return {answerMs:ROUND_MS,feedbackMs:FEEDBACK_MS};
 return room.protocol===3
  ?{answerMs:Number.isInteger(room.answerSeconds)?1000*room.answerSeconds:20000,
    feedbackMs:Number.isInteger(room.feedbackSeconds)?1000*room.feedbackSeconds:5000}
  :{answerMs:6000,feedbackMs:0};
}
export function roundWindow(room){
 const {answerMs,feedbackMs}=duelTiming(room);
 const opens=room.protocol===3?ms(room.roundAt)+(room.processed?feedbackMs:0):ms(room.startedAt)+room.processed*answerMs;
 return {opens,deadline:opens+answerMs};
}
const ROOM_ID=/^[0-9a-f]{32}$/;
export function isDuelCode(value){return typeof value==='string'&&ROOM_ID.test(value);}
const ms=value=>value?.toMillis?.()??0;
const clamp=value=>Math.max(0,value);
const uniqueByJSON=items=>[...new Map(items.map(item=>[JSON.stringify(item),item])).values()];

export function duelAfterRound(room,correctHost,correctGuest,info){
 let hpHost=room.hpHost,hpGuest=room.hpGuest;
 const capped=(a,b)=>Math.min(damage(a,b),room.protocol===3?Math.ceil(b.life/3):Infinity);
 const damageToHost=correctGuest&&!correctHost?Math.min(hpHost,capped(room.guestBuild,room.hostBuild)):0;
 const damageToGuest=correctHost&&!correctGuest?Math.min(hpGuest,capped(room.hostBuild,room.guestBuild)):0;
 hpHost-=damageToHost;hpGuest-=damageToGuest;
 const processed=room.processed+1;
 let outcome='',winner=-1,hostAward=0,guestAward=0;
 if(hpHost===0||hpGuest===0){outcome='win';winner=hpGuest===0?0:1;hostAward=winner===0?10:0;guestAward=winner===1?10:0;}
 else if(processed===ROUND_COUNT){outcome='draw';hpHost=clamp(hpHost-1);hpGuest=clamp(hpGuest-1);hostAward=guestAward=2;}
 const change={processed,hpHost,hpGuest,outcome,winner,hostAward,guestAward};
 if(room.protocol===3){
  if(!info||!Number.isInteger(info.correct))throw Error('Falta el resultado de la ronda.');
  change.history=[...room.history,{round:room.processed,correct:info.correct,hostPick:info.hostPick??-1,guestPick:info.guestPick??-1,
   damageToHost,damageToGuest,hpHost,hpGuest}];
 }
 return change;
}
export function duelOutcomesForAnswers(room,host,guest){
 return uniqueByJSON([0,1,2,3].map(key=>duelAfterRound(room,host===key,guest===key,{correct:key,hostPick:host,guestPick:guest})));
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
 const validFighter=x=>!!x&&/^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$/.test(x.id)&&validTrainedBuild(x.build)&&typeof x.look?.species==='string'&&Number.isInteger(x.look?.level);
 const answerRef=(code,round,uid)=>f.doc(roomRef(code),'rounds','r'+round,'answers',uid);
 const read=async code=>{self();return (await f.getDocFromServer(roomRef(code))).data()??null;};
 const now=()=>Date.now();
 return {
  uid:self,read,
  async current(){
   const snap=await f.getDocFromServer(f.doc(db,'sparkDuelSlots',self()));
   const code=snap.data()?.code;return isDuelCode(code)?code:null;
  },
  async create(fighter){
   const uid=self();if(!validFighter(fighter))throw Error('El Curimon no tiene un perfil de combate válido.');
   const {build,id,look}=fighter;
   const code=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
   await this.deck(code[0]);
   await f.setDoc(f.doc(db,'sparkDuelEligibility',uid),{pet:id,build,validatedAt:f.serverTimestamp()});
   await f.setDoc(f.doc(db,'sparkDuelLooks',uid),{pet:id,build,look,validatedAt:f.serverTimestamp()});
   const stamp=f.serverTimestamp(),slotRef=f.doc(db,'sparkDuelSlots',uid);
   await f.setDoc(slotRef,{code,createdAt:stamp});
   const shellBuild={attack:8,defense:4,life:8};
   const room=roomRef(code);
   await f.setDoc(room,{host:uid,guest:'',createdAt:f.serverTimestamp(),startedAt:null,deck:code[0],
    hostBuild:shellBuild,guestBuild:null,processed:0,hpHost:shellBuild.life,hpGuest:0,outcome:'',winner:-1,leftBy:'',
    hostAward:0,guestAward:0,hostAck:false,guestAck:false});
   await f.updateDoc(room,{protocol:3,answerSeconds:ROUND_MS/1000,feedbackSeconds:FEEDBACK_MS/1000,
    joinedAt:null,roundAt:null,hostReady:false,guestReady:false,hostExit:false,guestExit:false,history:[],
    hostLook:look,guestLook:null,hostPet:id,guestPet:'',hostBuild:build,hpHost:build.life});
   return code;
  },
  async join(code,fighter){
   if(!validFighter(fighter))throw Error('El Curimon no tiene un perfil de combate válido.');
   const {build,id,look}=fighter;
   const uid=self(),slotRef=f.doc(db,'sparkDuelSlots',uid);
   const prior=(await f.getDocFromServer(slotRef)).data();
   if(isDuelCode(prior?.code)){
    const oldRoom=await read(prior.code).catch(()=>null);
    if(prior.code===code&&oldRoom?.guest===uid)return oldRoom;
    if(prior.code===code&&oldRoom?.host===uid)throw Error('Esta sala la creaste tú. La otra persona tiene que entrar con una cuenta de Google distinta.');
    if(prior.code!==code&&oldRoom&&!oldRoom.outcome&&now()<ms(oldRoom.createdAt)+roomLifetimeMs(oldRoom))
     throw Error('Ya tienes otra sala abierta. Usa «Retomar un duelo abierto» para volver a ella.');
   }
   const stamp=f.serverTimestamp();
   try{
    await f.setDoc(f.doc(db,'sparkDuelEligibility',uid),{pet:id,build,validatedAt:f.serverTimestamp()});
    await f.setDoc(f.doc(db,'sparkDuelLooks',uid),{pet:id,build,look,validatedAt:f.serverTimestamp()});
    await f.setDoc(slotRef,{code,createdAt:stamp});
    await f.updateDoc(roomRef(code),{guest:uid,guestPet:id,guestLook:look,guestBuild:build,hpGuest:build.life,joinedAt:f.serverTimestamp()});
   }catch(error){
    if(error.code!=='permission-denied')throw error;
    const existing=await read(code).catch(()=>null);
    if(existing?.guest===uid)return existing;
    const delay=10-Math.floor((now()-ms(prior?.createdAt))/1000);
    if(prior?.code&&delay>0)throw Error('Espera '+delay+' s antes de unirte a otra sala.');
    throw Error('No se puede entrar. Pide al anfitrión una invitación nueva y comprueba que usáis cuentas distintas.');
   }
   return read(code);
  },
  async ready(code){
   const uid=self(),ref=roomRef(code);
   await f.runTransaction(db,async tx=>{
    const room=(await tx.get(ref)).data();
    if(!room||room.protocol!==3||!room.guest||![room.host,room.guest].includes(uid))throw Error('Necesitas un rival antes de aceptar.');
    if(room.startedAt||room.outcome)return;
    const host=room.host===uid;
    if(host?room.hostReady:room.guestReady)return;
    const starts=host?room.guestReady:room.hostReady,stamp=f.serverTimestamp();
    tx.update(ref,{[host?'hostReady':'guestReady']:true,...(starts?{startedAt:stamp,roundAt:stamp}:{})});
   });
  },
  async readAnswer(code,round){
   if(!Number.isInteger(round)||round<0||round>=ROUND_COUNT)return null;
   return (await f.getDocFromServer(answerRef(code,round,self()))).data()?.option??null;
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
   if(room.outcome||round>=10||now()<roundWindow(room).deadline)return;
   const picks=await Promise.all([room.host,room.guest].map(uid=>f.getDocFromServer(answerRef(code,round,uid)).then(s=>s.data()?.option??null)));
   for(const candidate of duelOutcomesForAnswers(room,picks[0],picks[1])){
    try{await f.updateDoc(roomRef(code),room.protocol===3?{...candidate,roundAt:f.serverTimestamp()}:candidate);return;}
    catch(error){if(error.code!=='permission-denied')throw error;}
   }
   const newer=await read(code);
   if(newer&&(newer.processed>round||newer.outcome))return;
   throw Error('Resultado todavía pendiente.');
  },
  async abandon(code,room){await f.updateDoc(roomRef(code),duelAbandonment(room,self()));},
  async acknowledge(code,room){const uid=self();if(uid!==room.host&&uid!==room.guest)throw Error('No participas en el duelo.');await f.updateDoc(roomRef(code),{[uid===room.host?'hostAck':'guestAck']:true});},
  async exit(code,room){
   const uid=self();
   if(uid!==room.host&&uid!==room.guest)throw Error('No participas en el duelo.');
   if(room.protocol!==3)return;
   await f.updateDoc(roomRef(code),{[uid===room.host?'hostExit':'guestExit']:true});
  },
  async pruneCurrent(){
   const code=await this.current();
   if(!code)return;
   const room=await read(code).catch(()=>null);
   if(room&&room.protocol===3&&now()>=ms(room.createdAt)+roomLifetimeMs(room))await this.cleanup(code,room);
  },
  async cleanup(code,room){
   self();
   const batch=f.writeBatch(db);
   if(room.guest)for(const uid of [room.host,room.guest])for(let n=0;n<10;n++)batch.delete(answerRef(code,n,uid));
   batch.delete(roomRef(code));await batch.commit();
  },
 };
}
