import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {initializeTestEnvironment,assertFails,assertSucceeds} from '@firebase/rules-unit-testing';
import {collection,doc,getDocFromServer,getDocsFromServer,limit,query,setDoc,writeBatch,runTransaction,updateDoc,deleteDoc,serverTimestamp,Timestamp} from 'firebase/firestore';
import {duelAfterRound,duelAbandonment,makeDuelClient} from '../js/duel-spark.js';
import * as fireSDK from 'firebase/firestore';

const endpoint=process.env.FIRESTORE_EMULATOR_HOST||'127.0.0.1:8983';
if(!/^127\.0\.0\.1:[0-9]+$/.test(endpoint))throw Error('Esta prueba solo funciona con el emulador local.');
const env=await initializeTestEnvironment({projectId:'demo-curimon',firestore:{
 host:'127.0.0.1',port:Number(endpoint.split(':')[1]),rules:await fs.readFile(new URL('../firestore.spark.rules',import.meta.url),'utf8')
}});
const google={email_verified:true,firebase:{sign_in_provider:'google.com',identities:{}}};
const a=env.authenticatedContext('alice',google).firestore(),b=env.authenticatedContext('bob',google).firestore();
const third=env.authenticatedContext('guest',google).firestore(),guest=env.unauthenticatedContext().firestore();
const otherProvider=env.authenticatedContext('alice',{...google,firebase:{sign_in_provider:'password'}}).firestore();
const pet={id:'p-test',species:'rio',name:'Curimon de prueba',xp:950,egg:false,hibernating:false,evolutions:[]};
const build={attack:8,defense:4,life:8},code='a'.repeat(32);
const room=(db,id=code)=>doc(db,'sparkDuelRooms',id);
const slot=(db,uid)=>doc(db,'sparkDuelSlots',uid);
const response=(db,round,uid,id=code)=>doc(room(db,id),'rounds','r'+round,'answers',uid);
const base={host:'alice',guest:'',startedAt:null,deck:'a',hostBuild:build,guestBuild:null,processed:0,
 hpHost:8,hpGuest:0,outcome:'',winner:-1,leftBy:'',hostAward:0,guestAward:0,hostAck:false,guestAck:false};
async function allocate(db,uid,id=code,join=false){
 await setDoc(slot(db,uid),{code:id,createdAt:serverTimestamp()});
 if(join)return updateDoc(room(db,id),{guest:uid,startedAt:serverTimestamp(),guestBuild:build,hpGuest:8});
 return setDoc(room(db,id),{...base,host:uid,deck:id[0],createdAt:serverTimestamp()});
}
async function seedState(id,{elapsed,createdAgo=elapsed+4000,...rest}){
 await env.withSecurityRulesDisabled(async context=>{
  const db=context.firestore(),ts=Date.now();
  await setDoc(room(db,id),{...base,guest:'bob',guestBuild:build,hpGuest:8,
   createdAt:Timestamp.fromMillis(ts-createdAgo),startedAt:Timestamp.fromMillis(ts-elapsed),...rest});
 });
}
try{
 await env.clearFirestore();
 const countRef=db=>doc(db,'curimonPublic','playerCount');
 const playerRef=(db,uid)=>doc(db,'curimonPlayerRegistrations',uid);
 const register=(db,uid)=>runTransaction(db,async tx=>{
  if((await tx.get(playerRef(db,uid))).exists())return;
  const before=await tx.get(countRef(db));
  tx.set(playerRef(db,uid),{registeredAt:serverTimestamp()});
  tx.set(countRef(db),{count:(before.data()?.count||0)+1});
 });
 const paired=(db,uid,count)=>{
  const batch=writeBatch(db);
  batch.set(playerRef(db,uid),{registeredAt:serverTimestamp()});
  batch.set(countRef(db),{count});
  return batch.commit();
 };
 assert.equal((await assertSucceeds(getDocFromServer(countRef(guest)))).exists(),false);
 await assertFails(setDoc(countRef(a),{count:1}));
 await assertFails(setDoc(playerRef(a,'alice'),{registeredAt:serverTimestamp()}));
 await assertFails(paired(otherProvider,'alice',1));
 await assertFails(paired(a,'bob',1));
 await assertSucceeds(register(a,'alice'));
 await assertSucceeds(register(a,'alice'));
 assert.equal((await getDocFromServer(countRef(guest))).data().count,1);
 await assertFails(paired(a,'alice',2));
 await assertFails(paired(b,'bob',3));
 await assertFails(getDocFromServer(playerRef(b,'alice')));
 await assertFails(getDocsFromServer(collection(guest,'curimonPublic')));
 await assertFails(deleteDoc(countRef(a)));
 await assertSucceeds(register(b,'bob'));
 assert.equal((await getDocFromServer(countRef(guest))).data().count,2);
 console.log('Firestore: total público, un incremento por cuenta verificada y marcas privadas.');


 const petRef=db=>doc(db,'curimonAccounts','alice','pets','p-test');
 await assertSucceeds(setDoc(petRef(a),pet));
 const a2=env.authenticatedContext('alice',google).firestore();
 assert.equal((await assertSucceeds(getDocFromServer(petRef(a2)))).data().xp,950);
 await assertSucceeds(getDocsFromServer(query(collection(a2,'curimonAccounts','alice','pets'),limit(181))));
 for(const denied of [b,guest,otherProvider])await assertFails(getDocFromServer(petRef(denied)));
 await assertFails(setDoc(petRef(a),{...pet,xp:50}));
 await assertFails(setDoc(petRef(a),{...pet,email:'nunca-en-firestore@example.test'}));
 console.log('Firestore: cuenta propia recupera y otras cuentas no tienen acceso.');

 const promoData={code:'CURIMON2.0',coins:500,device:'emulator-device',claimedAt:serverTimestamp()};
 async function expectPermissionDenied(operation,label){
  try{await operation;}catch(error){
   assert.equal(error.code,'permission-denied',label+': se esperaba permission-denied; recibido '+error.code+' '+error.message);
   assert.doesNotMatch(error.message,/maximum of 1000 expressions/i,label+': agotamiento del presupuesto de reglas');
   return;
  }
  assert.fail(label+': la operación debería haberse rechazado');
 }
 const promoRef=db=>doc(db,'curimonAccounts','alice','promoClaims','CURIMON2_0');
 await assertSucceeds(setDoc(promoRef(a),promoData));
 assert.equal((await assertSucceeds(getDocFromServer(promoRef(a)))).data().coins,500);
 await expectPermissionDenied(getDocFromServer(promoRef(b)),'lectura de promo ajena');
 await expectPermissionDenied(getDocsFromServer(collection(a,'curimonAccounts','alice','promoClaims')),'listado de promociones');
 await expectPermissionDenied(updateDoc(promoRef(a),{coins:999}),'modificación de promo');
 await expectPermissionDenied(deleteDoc(promoRef(a)),'borrado de promo');
 const promoCases=[
  ['promo-id','OTHER',{...promoData}],
  ['promo-code','CURIMON2_0',{...promoData,code:'CURIMON1.0'}],
  ['promo-coins','CURIMON2_0',{...promoData,coins:499}],
  ['promo-device-empty','CURIMON2_0',{...promoData,device:''}],
  ['promo-device-long','CURIMON2_0',{...promoData,device:'x'.repeat(81)}],
  ['promo-time','CURIMON2_0',{...promoData,claimedAt:Timestamp.fromMillis(Date.now()-10000)}]
 ];
 for(const [uid,id,data] of promoCases){
  const db=env.authenticatedContext(uid,google).firestore();
  await expectPermissionDenied(setDoc(doc(db,'curimonAccounts',uid,'promoClaims',id),data),'alta promo inválida '+uid);
 }
 const promoOtherProvider=env.authenticatedContext('promo-provider',{...google,firebase:{sign_in_provider:'password'}}).firestore();
 await expectPermissionDenied(setDoc(doc(promoOtherProvider,'curimonAccounts','promo-provider','promoClaims','CURIMON2_0'),promoData),'promo sin Google verificado');
 console.log('Firestore: promoClaims valida código, importe, dispositivo, timestamp y privacidad; rechazos permission-denied.');
 const t=env.authenticatedContext('trainingPlayer',google).firestore();
 const u=env.authenticatedContext('rivalPlayer',google).firestore();
 const makePet=(db,uid,id,xp,evolutions=[])=>setDoc(doc(db,'curimonAccounts',uid,'pets',id),{...pet,id,xp,evolutions});
 const type21={attack:9,defense:4,life:8},type40={attack:16,defense:11,life:13};
 await makePet(t,'trainingPlayer','rank5',166);
 await expectPermissionDenied(setDoc(doc(t,'sparkDuelEligibility','trainingPlayer'),{
  pet:'rank5',build:type40,validatedAt:serverTimestamp()
 }),'elegibilidad sin XP ni evoluciones');
 await expectPermissionDenied(setDoc(doc(t,'sparkDuelLooks','trainingPlayer'),{
  pet:'rank5',build:type21,look:{species:'otra-especie',level:1},validatedAt:serverTimestamp()
 }),'aspecto de criatura falsificado');
 await expectPermissionDenied(getDocFromServer(doc(t,'sparkDuelEligibility','rivalPlayer')),'lectura de elegibilidad ajena');
 await expectPermissionDenied(getDocFromServer(doc(t,'sparkDuelLooks','rivalPlayer')),'lectura de aspecto ajeno');
 await makePet(t,'trainingPlayer','blocked',662246,[20,40,60,80]);
 await makePet(t,'trainingPlayer','rank100',662246,[20,40,60,80,99]);
 await makePet(u,'rivalPlayer','rival1',0);
 await env.withSecurityRulesDisabled(async context=>{
  const db=context.firestore();
  for(const id of '0123456789abcdef'){
   await setDoc(doc(db,'sparkDuelDecks',id),{questions:Array.from({length:10},(_,i)=>({prompt:'Prueba '+i,options:['A','B','C','D']}))});
   await setDoc(doc(db,'sparkDuelKeys',id),{keys:Array(10).fill(0)});
  }
 });
 await expectPermissionDenied(setDoc(doc(t,'sparkDuelEligibility','trainingPlayer'),{
  pet:'blocked',build:type40,validatedAt:serverTimestamp()
 }),'progreso sin todas las evoluciones');
 await assertSucceeds(setDoc(doc(t,'sparkDuelEligibility','trainingPlayer'),{
  pet:'rank100',build:type40,validatedAt:serverTimestamp()
 }));
 await assertSucceeds(setDoc(doc(t,'sparkDuelLooks','trainingPlayer'),{
  pet:'rank100',build:type40,look:{species:pet.species,level:100},validatedAt:serverTimestamp()
 }));
 assert.equal((await assertSucceeds(getDocFromServer(doc(t,'sparkDuelEligibility','trainingPlayer')))).data().pet,'rank100');
 assert.equal((await assertSucceeds(getDocFromServer(doc(t,'sparkDuelLooks','trainingPlayer')))).data().look.level,100);

 // Aislamiento de start(): crea únicamente la sala shell con el esquema mínimo.
 const shellCode='b'.repeat(32),shellBuild={attack:8,defense:4,life:8};
 await assertSucceeds(setDoc(slot(t,'trainingPlayer'),{code:shellCode,createdAt:serverTimestamp()}));
 await assertSucceeds(setDoc(room(t,shellCode),{
  ...base,host:'trainingPlayer',deck:'b',hostBuild:shellBuild,createdAt:serverTimestamp()
 }));
 const shell=(await assertSucceeds(getDocFromServer(room(t,shellCode)))).data();
 assert.equal(shell.protocol,undefined);
 assert.equal(shell.host,'trainingPlayer');

 // Aislamiento de upgradeToV3(): requiere las dos validaciones privadas y recientes.
 await assertSucceeds(updateDoc(room(t,shellCode),{
  protocol:3,answerSeconds:10,feedbackSeconds:4,joinedAt:null,roundAt:null,
  hostReady:false,guestReady:false,hostExit:false,guestExit:false,history:[],
  hostLook:{species:pet.species,level:100},guestLook:null,
  hostPet:'rank100',guestPet:'',hostBuild:type40,hpHost:type40.life
 }));
 const upgraded=(await assertSucceeds(getDocFromServer(room(t,shellCode)))).data();
 assert.equal(upgraded.protocol,3);
 assert.equal(upgraded.hostPet,'rank100');
 assert.equal(upgraded.hostBuild.attack+upgraded.hostBuild.defense+upgraded.hostBuild.life,40);
 console.log('Firestore: start() shell y upgradeToV3() se validan por separado; elegibilidad y aspecto privados.');
 const readyA=env.authenticatedContext('ready-a',google).firestore(), readyB=env.authenticatedContext('ready-b',google).firestore();
 const clientA=makeDuelClient({f:fireSDK,db:readyA,auth:{currentUser:{uid:'ready-a'}}});
 const clientB=makeDuelClient({f:fireSDK,db:readyB,auth:{currentUser:{uid:'ready-b'}}});
 await makePet(readyA,'ready-a','colossus',662246,[20,40,60,80,99]);
 await makePet(readyB,'ready-b','rookie',0);
 await env.withSecurityRulesDisabled(async context=>{
  for(const id of '0123456789abcdef'){
   await setDoc(doc(context.firestore(),'sparkDuelDecks',id),{questions:Array.from({length:10},(_,i)=>({prompt:'Prueba '+i,options:['A','B','C','D']}))});
   await setDoc(doc(context.firestore(),'sparkDuelKeys',id),{keys:Array(10).fill(0)});
  }
 });
 const agreed=await clientA.create({id:'colossus',build:{attack:29,defense:2,life:9},look:{species:pet.species,level:100}});
 assert.equal((await assertSucceeds(getDocFromServer(doc(readyA,'sparkDuelEligibility','ready-a')))).data().pet,'colossus');
 assert.equal((await assertSucceeds(getDocFromServer(doc(readyA,'sparkDuelLooks','ready-a')))).data().look.level,100);
 await expectPermissionDenied(getDocFromServer(doc(readyB,'sparkDuelEligibility','ready-a')),'lectura de elegibilidad rival');
 await expectPermissionDenied(getDocFromServer(doc(readyB,'sparkDuelLooks','ready-a')),'lectura de aspecto rival');
 await clientB.join(agreed,{id:'rookie',build:{attack:9,defense:6,life:5},look:{species:pet.species,level:1}});
 const rejoined=await clientB.join(agreed,{id:'rookie',build:{attack:9,defense:6,life:5},look:{species:pet.species,level:1}});
 assert.equal(rejoined.guest,'ready-b');
 await assert.rejects(clientA.join(agreed,{id:'colossus',build:{attack:29,defense:2,life:9},look:{species:pet.species,level:100}}),/cuenta de Google distinta/);
 assert.equal((await clientA.read(agreed)).startedAt,null);
 await assertFails(clientA.answer(agreed,0,0));
 await clientA.ready(agreed);
 const waiting=await clientA.read(agreed);
 assert.equal(waiting.hostReady,true);
 assert.equal(waiting.guestReady,false);
 assert.equal(waiting.startedAt,null);
 await assertFails(clientB.answer(agreed,0,1));
 await Promise.all([clientA.ready(agreed),clientB.ready(agreed)]);
 const started=await clientA.read(agreed);
 assert.ok(started.startedAt&&started.hostReady&&started.guestReady);
 const seedRoundAt=elapsed=>env.withSecurityRulesDisabled(context=>
  updateDoc(room(context.firestore(),agreed),{roundAt:Timestamp.fromMillis(Date.now()-elapsed)}));
 assert.equal(started.answerSeconds,10);
 assert.equal(started.feedbackSeconds,4);
 const worn=[3,1,0];
 for(let round=0;round<3;round++){
  if(round){
   await assertFails(clientA.answer(agreed,round,0));
   await seedRoundAt(6000);
  }
  await clientA.answer(agreed,round,1);
  await clientA.answer(agreed,round,0);
  assert.equal(await clientA.readAnswer(agreed,round),0);
  await clientB.answer(agreed,round,1);
  await assertFails(getDocFromServer(response(readyB,round,'ready-a',agreed)));
  await assertFails(updateDoc(response(readyB,round,'ready-a',agreed),{option:3}));
  await seedRoundAt(round?18500:14500);
  await assertFails(clientA.answer(agreed,round,2));
  await clientA.settle(agreed,await clientA.read(agreed));
  const settled=await clientB.read(agreed);
  assert.equal(settled.processed,round+1);
  assert.equal(settled.hpGuest,worn[round]);
  assert.deepEqual(settled.history[round],{round,correct:0,hostPick:0,guestPick:1,damageToHost:0,damageToGuest:round===2?1:2,hpHost:9,hpGuest:worn[round]});
  await assertFails(updateDoc(room(readyB,agreed),{history:[]}));
  assert.equal(settled.outcome,round===2?'win':'');
 }
 const finalRoom=await clientA.read(agreed);
 assert.equal(finalRoom.hostAward,10);
 assert.equal(finalRoom.guestAward,0);
 await assertFails(clientA.exit(agreed,finalRoom));
 await clientA.acknowledge(agreed,finalRoom);
 await clientA.exit(agreed,await clientA.read(agreed));
 await assertFails(clientA.cleanup(agreed,await clientA.read(agreed)));
 await env.withSecurityRulesDisabled(context=>updateDoc(room(context.firestore(),agreed),{createdAt:Timestamp.fromMillis(Date.now()-920000)}));
 const late=await clientB.read(agreed);
 assert.equal(late.history.length,3);
 assert.equal(late.hostExit,true);
 await clientB.acknowledge(agreed,late);
 await clientB.exit(agreed,await clientB.read(agreed));
 await clientB.cleanup(agreed,await clientB.read(agreed));
 await assertFails(getDocFromServer(room(readyB,agreed)));
 const past='ad'.repeat(16);
 await env.withSecurityRulesDisabled(context=>setDoc(room(context.firestore(),past),{
  ...finalRoom,createdAt:Timestamp.fromMillis(Date.now()-1210000),hostExit:false,guestExit:false
 }));
 await clientB.cleanup(past,await clientB.read(past));
 await assertFails(getDocFromServer(room(readyB,past)));

 console.log('Firestore v3: consentimiento mutuo, respuesta mutable, seguimiento de tres rondas y resumen conservado hasta ambas salidas.');



 await env.withSecurityRulesDisabled(async context=>{
  const db=context.firestore();
  const questions=Array.from({length:10},(_,i)=>({prompt:'Prueba '+i,options:['A','B','C','D']}));
  await setDoc(doc(db,'sparkDuelDecks','a'),{questions});
  await setDoc(doc(db,'sparkDuelKeys','a'),{keys:Array(10).fill(0)});
 });
 await assertFails(getDocFromServer(doc(a,'sparkDuelKeys','a')));
 await assertFails(setDoc(doc(a,'sparkDuelKeys','a'),{keys:Array(10).fill(1)}));
 await assertSucceeds(getDocFromServer(doc(a,'sparkDuelDecks','a')));
 await assertSucceeds(allocate(a,'alice'));
 await assertFails(allocate(a,'alice','ab'.repeat(16)));
 await assertFails(getDocFromServer(room(third)));
 await assertFails(getDocFromServer(room(b)));
 await assertFails(getDocsFromServer(collection(third,'sparkDuelRooms')));
 await assertSucceeds(allocate(b,'bob',code,true));
 await assertFails(allocate(third,'guest',code,true));
 const opened=(await getDocFromServer(room(a))).data();
 await assertFails(setDoc(response(a,1,'alice'),{option:0}));
 await assertFails(setDoc(response(a,0,'bob'),{option:0}));
 await assertSucceeds(setDoc(response(a,0,'alice'),{option:0}));
 await assertFails(updateDoc(response(a,0,'alice'),{option:1}));
 await assertSucceeds(setDoc(response(b,0,'bob'),{option:1}));
 await assertFails(getDocFromServer(response(b,0,'alice')));
 await assertFails(updateDoc(room(a),duelAfterRound(opened,true,false)));
 await seedState(code,{elapsed:19000});
 await getDocFromServer(room(b));
 await assertSucceeds(getDocFromServer(response(b,0,'alice')));
 let current=(await getDocFromServer(room(a))).data();
 await assertFails(updateDoc(room(a),duelAfterRound(current,false,true)));
 await assertSucceeds(updateDoc(room(a),duelAfterRound(current,true,false)));
 const hit=(await getDocFromServer(room(a))).data();
 assert.equal(hit.hpGuest,5);
 assert.equal(hit.processed,1);
 assert.equal(hit.hostAward,0);
 console.log('Firestore: invitación no enumerable, reloj y respuestas privadas; daño validado.');

 await seedState(code,{elapsed:61000,processed:9,hpGuest:2});
 await env.withSecurityRulesDisabled(ctx=>setDoc(response(ctx.firestore(),9,'alice'),{option:0}));
 current=(await getDocFromServer(room(a))).data();
 const win=duelAfterRound(current,true,false);
 await assertFails(updateDoc(room(b),{...win,hostAward:0,guestAward:10}));
 await assertSucceeds(updateDoc(room(a),win));
 assert.equal((await getDocFromServer(room(b))).data().hostAward,10);
 await assertFails(updateDoc(room(b),{hostAck:true}));
 await assertSucceeds(updateDoc(room(a),{hostAck:true}));
 await assertFails(deleteDoc(room(a)));
 await assertSucceeds(updateDoc(room(b),{guestAck:true}));
 const cleanup=writeBatch(a);
 for(const uid of ['alice','bob'])for(let n=0;n<10;n++)cleanup.delete(response(a,n,uid));
 cleanup.delete(room(a));
 await assertSucceeds(cleanup.commit());

 const drawId='ac'.repeat(16);
 await seedState(drawId,{elapsed:61000,processed:9});
 current=(await getDocFromServer(room(a,drawId))).data();
 await assertSucceeds(updateDoc(room(a,drawId),duelAfterRound(current,false,false)));
 const draw=(await getDocFromServer(room(a,drawId))).data();
 assert.deepEqual([draw.hpHost,draw.hpGuest,draw.hostAward,draw.guestAward],[7,7,2,2]);

 const abandonId='ad'.repeat(16);
 await seedState(abandonId,{elapsed:1000,processed:0,hpGuest:4});
 current=(await getDocFromServer(room(b,abandonId))).data();
 await assertSucceeds(updateDoc(room(b,abandonId),duelAbandonment(current,'bob')));
 assert.equal((await getDocFromServer(room(a,abandonId))).data().hostAward,5);

 const expired='ae'.repeat(16);
 await seedState(expired,{elapsed:605000});
 await assertFails(getDocFromServer(room(a,expired)));
 await assertSucceeds(deleteDoc(room(a,expired)));
 console.log('Firestore: premios 10/0, 2/2 y abandono proporcional; doble confirmación, borrado y caducidad.');
}finally{await env.cleanup();}
