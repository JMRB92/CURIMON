import {randomInt, createHmac, timingSafeEqual} from 'node:crypto';
import {initializeApp} from 'firebase-admin/app';
import {getAuth} from 'firebase-admin/auth';
import {getFirestore} from 'firebase-admin/firestore';
import {defineSecret,defineString} from 'firebase-functions/params';
import {onCall,HttpsError} from 'firebase-functions/v2/https';
import {onSchedule} from 'firebase-functions/v2/scheduler';
import {content} from './game/content.js';
import {species} from './game/species.js';
import {allowed,cappedLevel,gates,thresholds} from './game/evolution.js';
import {validBuild,roomLifetime,duelDuration,questionDuration,maxQuestions,advance,finish} from './game/duel-rules.js';

initializeApp();
const db=getFirestore();
const region='europe-west1';
const otpKey=defineSecret('CURIMON_OTP_KEY');
const mailKey=defineSecret('CURIMON_MAIL_KEY');
const sender=defineString('CURIMON_MAIL_FROM');
const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const codeLifetime=10*60*1000;
const code = count => Array.from({length:count},()=>alphabet[randomInt(alphabet.length)]).join('');
const hash = value => createHmac('sha256',otpKey.value()).update(value).digest('hex');
const problem = (kind,message) => { throw new HttpsError(kind,message); };
const uidOf = req => req.auth?.uid || problem('unauthenticated','Accede con tu correo.');
const emailOf = data => {
  const email=String(data?.email||'').trim().toLowerCase();
  if(email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))problem('invalid-argument','Escribe un correo válido.');
  return email;
};
const collection = (type,id)=>db.collection(type).doc(id);

export const requestCode=onCall({region,secrets:[otpKey,mailKey]},async req=>{
  const email=emailOf(req.data), token=code(6), now=Date.now();
  const otp=collection('loginChallenges',hash(email));
  const limit=collection('loginLimits',hash('ip:'+req.rawRequest.ip));
  await db.runTransaction(async tx=>{
    const [existing,ip]=await Promise.all([tx.get(otp),tx.get(limit)]);
    const old=ip.data(), active=old?.expiresAt>now;
    if(existing.data()?.nextSend>now){
      const seconds=Math.ceil((existing.data().nextSend-now)/1000);
      throw new HttpsError('resource-exhausted','Solo puedes pedir un código para este correo cada 10 minutos.',{retryAfterSeconds:seconds});
    }
    if(active&&old.count>=10)problem('resource-exhausted','Se han realizado demasiadas solicitudes. Inténtalo más tarde.');
    tx.set(limit,{count:active?old.count+1:1,expiresAt:active?old.expiresAt:now+600000});
    const expiresAt=now+codeLifetime;
    tx.set(otp,{digest:hash(email+':'+token),expiresAt,nextSend:expiresAt,attempts:0});
  });
  const result=await fetch('https://api.resend.com/emails',{
    method:'POST',headers:{Authorization:'Bearer '+mailKey.value(),'Content-Type':'application/json'},
    body:JSON.stringify({from:sender.value(),to:[email],subject:'Tu código de CURIMON',text:'Código de acceso: '+token+'. Caduca en 10 minutos. Si no lo has pedido, ignora el mensaje.'}),
    signal:AbortSignal.timeout(10000)
  }).catch(()=>null);
  if(!result?.ok)problem('unavailable','No se ha podido enviar el correo. Inténtalo más tarde.');
  return {sent:true};
});

export const verifyCode=onCall({region,secrets:[otpKey]},async req=>{
  const email=emailOf(req.data), token=String(req.data?.code||'').trim().toUpperCase();
  if(token.length!==6||![...token].every(letter=>alphabet.includes(letter)))problem('invalid-argument','Escribe los seis caracteres del correo.');
  const ref=collection('loginChallenges',hash(email));
  const valid=await db.runTransaction(async tx=>{
    const data=(await tx.get(ref)).data();
    if(!data?.digest||data.expiresAt<=Date.now()||data.attempts>=5)return false;
    const matches=timingSafeEqual(Buffer.from(data.digest,'hex'),Buffer.from(hash(email+':'+token),'hex'));
    if(matches)tx.set(ref,{expiresAt:data.expiresAt,nextSend:data.nextSend});
    else tx.update(ref,{attempts:data.attempts+1});
    return matches;
  });
  if(!valid)problem('permission-denied','Código incorrecto, agotado o caducado.');
  const auth=getAuth();
  const user=await auth.getUserByEmail(email).catch(async error=>{
    if(error.code!=='auth/user-not-found')throw error;
    return auth.createUser({email,emailVerified:true}).catch(error=>{
      if(error.code!=='auth/email-already-exists')throw error;
      return auth.getUserByEmail(email);
    });
  });
  if(user.disabled)problem('permission-denied','Esta cuenta está desactivada.');
  return {token:await auth.createCustomToken(user.uid)};
});

const speciesMap=new Map(species.map(item=>[item.id,item]));
const validId = id => typeof id==='string' && /^[a-zA-Z0-9][\w-]{0,79}$/.test(id);
function validatePet(raw) {
  if(!validId(raw?.id)||!speciesMap.has(raw.species)||!Number.isInteger(raw.xp)||raw.xp<0
    ||raw.xp>thresholds[100]||typeof raw.name!=='string'||!raw.name.trim()||raw.name.length>24
    ||!Array.isArray(raw.evolutions))problem('invalid-argument','La criatura no es válida.');
  return {id:raw.id,species:raw.species,name:raw.name.trim(),xp:raw.xp,
    egg:raw.egg===true,hibernating:raw.hibernating===true,
    evolutions:gates.filter(g=>raw.evolutions.includes(g)&&raw.xp>=thresholds[g+1])};
}

export const creatures=onCall({region},async req=>{
  const uid=uidOf(req), ref=collection('players',uid), data=req.data||{};
  if(data.kind==='load')return {pets:(await ref.get()).data()?.pets||[]};
  if(data.kind!=='save'||!validId(data.device)||!Array.isArray(data.pets)||data.pets.length>180)problem('invalid-argument','Solicitud de partida no válida.');
  const incoming=data.pets.map(validatePet);
  const marker=ref.collection('devices').doc(data.device);
  return db.runTransaction(async tx=>{
    const [snapshot,device]=await Promise.all([tx.get(ref),tx.get(marker)]);
    const map=new Map((snapshot.data()?.pets||[]).map(p=>[p.id,p]));
    const observed=device.data()?.observed||{};
    for(const pet of incoming){
      const current=map.get(pet.id);
      if(current&&current.species!==pet.species)problem('invalid-argument','La especie no coincide.');
      const prior=Object.hasOwn(observed,pet.id)?observed[pet.id]:null;
      // First sync establishes a baseline. Subsequent requests credit new XP exactly once.
      const xp=!current?pet.xp:prior===null||data.baseline===true?Math.max(current.xp,pet.xp)
        :Math.min(thresholds[100],current.xp+Math.max(0,pet.xp-prior));
      map.set(pet.id,{...pet,xp,egg:current?.egg===false?false:pet.egg,
        evolutions:gates.filter(g=>pet.evolutions.includes(g)||current?.evolutions.includes(g))});
      Object.defineProperty(observed,pet.id,{value:Math.max(prior??0,pet.xp),enumerable:true,writable:true,configurable:true});
    }
    const pets=[...map.values()];
    if(pets.length>180)problem('resource-exhausted','La colección supera el límite de sincronización.');
    tx.set(ref,{pets});
    tx.set(marker,{observed});
    return {pets};
  });
});

const questionPools=new Map();
function makeQuestions(level){
  const pool=questionPools.get(level)||content.filter(q=>allowed(q,level)&&q.type==='choice'&&!q.visual
    &&q.prompt.length<=150&&Array.isArray(q.options)&&q.options.length>=2&&q.options.length<=4
    &&q.options.every(option=>typeof option==='string'&&option.length<=65)
    &&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);
  questionPools.set(level,pool);
  const picked=new Set(), questions=[];
  while(questions.length<maxQuestions&&picked.size<pool.length){
    const q=pool[randomInt(pool.length)];
    if(picked.has(q.id))continue;
    picked.add(q.id);
    questions.push({prompt:q.prompt,options:q.options,answer:q.answer});
  }
  return questions;
}

function view(room){
  const q=room.questions?.[room.round];
  return {status:room.status,memberIds:room.players.map(p=>p.uid),
    players:room.players.map(({uid,name,species,level,build,ready})=>({uid,name,species,level,build,ready})),
    expiresAt:room.expiresAt,endsAt:room.endsAt||null,roundEndsAt:room.roundEndsAt||null,
    round:room.round||0,hp:room.hp||[],hit:room.hit||null,
    submitted:(room.answers||[]).map(answer=>answer!==null),
    question:room.status==='playing'&&q?{prompt:q.prompt,options:q.options}:null,
    outcome:room.outcome||null,winner:room.winner||null,coins:room.coins||[]};
}

export const duel=onCall({region},async req=>{
  const uid=uidOf(req), data=req.data||{}, now=Date.now();
  let player;
  if(['create','join'].includes(data.kind)){
    if(!validBuild(data.build))problem('invalid-argument','Reparte 20 puntos antes de jugar.');
    const saved=(await collection('players',uid).get()).data()?.pets||[];
    const pet=saved.find(item=>item.id===data.petId);
    if(!pet||pet.egg||pet.hibernating)problem('failed-precondition','Necesitas una criatura activa sincronizada.');
    player={uid,name:pet.name,species:pet.species,level:cappedLevel(pet),build:data.build,ready:false};
  }
  const id=data.kind==='create'?code(6):String(data.code||'').trim().toUpperCase();
  if(id.length!==6||![...id].every(letter=>alphabet.includes(letter)))problem('invalid-argument','Código de sala no válido.');
  const ref=collection('duels',id), publicRef=collection('duelViews',id);
  return db.runTransaction(async tx=>{
    let room=(await tx.get(ref)).data();
    if(data.kind==='create'){
      if(room)problem('already-exists','Intenta crear otra sala.');
      room={players:[player],status:'waiting',expiresAt:now+roomLifetime,acks:[]};
    }else{
      if(!room||now>=room.expiresAt)problem('not-found','La sala ha caducado o ya se cerró.');
      const index=room.players.findIndex(p=>p.uid===uid);
      if(data.kind==='join'){
        if(index<0){
          if(room.status!=='waiting'||room.players.length>=2)problem('failed-precondition','La sala está completa.');
          room.players.push(player);
        }
      }else{
        if(index<0)problem('permission-denied','No perteneces a esta sala.');
        if(data.kind==='ready'&&room.status==='waiting'){
          room.players[index].ready=true;
          if(room.players.length===2&&room.players.every(p=>p.ready)){
            if(room.expiresAt-now<duelDuration)problem('failed-precondition','Ya no queda tiempo. Crea otra sala.');
            room.questions=makeQuestions(Math.min(...room.players.map(p=>p.level)));
            if(room.questions.length<maxQuestions)problem('failed-precondition','Faltan preguntas disponibles.');
            Object.assign(room,{status:'playing',endsAt:now+duelDuration,roundEndsAt:now+questionDuration,
              round:0,answers:[null,null],hp:room.players.map(p=>p.build.life),hits:0});
          }
        }else if(data.kind==='answer'&&room.status==='playing'){
          if(now>=room.roundEndsAt||now>=room.endsAt)advance(room,now);
          else if(data.round===room.round&&room.answers[index]===null){
            const q=room.questions[room.round];
            if(!Number.isInteger(data.option)||data.option<0||data.option>=q.options.length)problem('invalid-argument','Respuesta no válida.');
            room.answers[index]=q.answer===data.option;
            advance(room,now);
          }
        }else if(data.kind==='tick')advance(room,now);
        else if(data.kind==='leave'&&room.status!=='finished'){
          if(room.status==='waiting'){tx.delete(ref);tx.delete(publicRef);return {closed:true};}
          if(now>=room.endsAt)advance(room,now);
          else finish(room,'abandon',room.players[1-index].uid,index);
        }else if(data.kind==='ack'&&room.status==='finished'){
          if(!room.acks.includes(uid))room.acks.push(uid);
          if(room.acks.length===room.players.length){tx.delete(ref);tx.delete(publicRef);return {closed:true};}
        }else if(!['answer','ready','ack','leave'].includes(data.kind))problem('invalid-argument','Acción no válida.');
      }
    }
    tx.set(ref,room);
    tx.set(publicRef,view(room));
    return {code:id};
  });
});

export const expireOnlineData=onSchedule({region,schedule:'* * * * *'},async ()=>{
  for(const name of ['duels','loginChallenges','loginLimits']){
    const expired=await db.collection(name).where('expiresAt','<=',Date.now()).limit(200).get();
    const batch=db.batch();
    for(const doc of expired.docs){
      batch.delete(doc.ref);
      if(name==='duels')batch.delete(collection('duelViews',doc.id));
    }
    if(!expired.empty)await batch.commit();
  }
});
