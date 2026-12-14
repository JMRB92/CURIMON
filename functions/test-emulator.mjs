import assert from 'node:assert/strict';
import {getFirestore} from 'firebase-admin/firestore';
import {getAuth} from 'firebase-admin/auth';
import {createHmac} from 'node:crypto';

const project='demo-curimon';
for (const name of ['FIRESTORE_EMULATOR_HOST','FIREBASE_AUTH_EMULATOR_HOST']) {
  assert.match(process.env[name]||'',/^127\.0\.0\.1:\d+$/,name+' debe apuntar al emulador local');
}
process.env.GCLOUD_PROJECT=project;
process.env.CURIMON_OTP_KEY='test-only-credential-local-emulator-for-curimon-123';
process.env.CURIMON_MAIL_KEY='test-only-no-external-delivery';
process.env.CURIMON_MAIL_FROM='curimon@example.test';
const sent=new Map();
const realFetch=globalThis.fetch;
globalThis.fetch=(endpoint,options)=>{
  if(String(endpoint)==='https://api.resend.com/emails'){
    const payload=JSON.parse(options.body);
    const match=payload.text.match(/Código de acceso: ([A-Z2-9]{6})\./);
    assert.ok(match);
    sent.set(payload.to[0],match[1]);
    return Promise.resolve(new Response('{}',{status:200}));
  }
  return realFetch(endpoint,options);
};
const f=await import('./index.js');
const db=getFirestore();
const req=(data,uid)=>({data,auth:uid?{uid}:undefined,rawRequest:{ip:'127.0.0.1'}});
async function login(email){
  await f.requestCode.run(req({email}));
  const code=sent.get(email);
  assert.ok(code);
  const blocked = error=>error.code==='resource-exhausted'&&error.details.retryAfterSeconds>590;
  await assert.rejects(f.requestCode.run(req({email:email.toUpperCase()})),blocked);
  const key=createHmac('sha256',process.env.CURIMON_OTP_KEY).update(email).digest('hex');
  const challenge=await db.doc('loginChallenges/'+key).get();
  assert.ok(challenge);
  assert.equal(challenge.data().expiresAt,challenge.data().nextSend);

  const inactive=[...code].map((letter,i)=>i===0?(letter==='A'?'B':'A'):letter).join('');
  await assert.rejects(f.verifyCode.run(req({email,code:inactive})),error=>error.code==='permission-denied');
  const {token}=await f.verifyCode.run(req({email,code}));
  await assert.rejects(f.verifyCode.run(req({email,code})),error=>error.code==='permission-denied');
  await assert.rejects(f.requestCode.run(req({email})),blocked);
  assert.equal((await challenge.ref.get()).data().digest,undefined);
  await challenge.ref.update({nextSend:Date.now()-1,expiresAt:Date.now()-1});
  await f.requestCode.run(req({email}));
  assert.ok((await challenge.ref.get()).data().expiresAt>Date.now());
  const response=await realFetch('http://'+process.env.FIREBASE_AUTH_EMULATOR_HOST+'/identitytoolkit.googleapis.com/v1/accounts:signInWithCustomToken?key=emulator',{
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,returnSecureToken:true})
  });
  assert.equal(response.status,200);
  const session=await response.json();
  assert.ok(session.idToken&&session.refreshToken);
  const verified=await getAuth().verifyIdToken(session.idToken);
  assert.equal(verified.email,email);
  return {...session,localId:verified.uid};
}
const a=await login('primero@example.test');
const b=await login('segundo@example.test');
assert.notEqual(a.localId,b.localId);

const creature=(id,xp)=>({id,species:'nature-0',name:'Brotín',xp,egg:false,hibernating:false,evolutions:[]});
const save=(session,device,pet,baseline=false)=>f.creatures.run(req({kind:'save',device,pets:[pet],baseline},session.localId));
const load=session=>f.creatures.run(req({kind:'load'},session.localId));
await save(a,'mobile-a',creature('pet-a',20),true);
await save(a,'mobile-a',creature('pet-a',30));
await save(a,'mobile-a',creature('pet-a',30));
assert.equal((await load(a)).pets[0].xp,30);
await save(a,'replacement-a',creature('pet-a',30),true);
await save(a,'replacement-a',creature('pet-a',45));
assert.equal((await load(a)).pets[0].xp,45);
assert.equal((await load(b)).pets.length,0);
await save(b,'mobile-b',creature('pet-b',12),true);

const build={attack:8,defense:4,life:8};
const duel=(session,data)=>f.duel.run(req(data,session.localId));
const {code}=await duel(a,{kind:'create',petId:'pet-a',build});
await duel(b,{kind:'join',code,petId:'pet-b',build});
await duel(a,{kind:'ready',code});
await duel(b,{kind:'ready',code});
const rest='http://'+process.env.FIRESTORE_EMULATOR_HOST+'/v1/projects/'+project+'/databases/(default)/documents/';
const read=(path,session)=>realFetch(rest+path,{headers:session?{Authorization:'Bearer '+session.idToken}:{}});
assert.equal((await read('duelViews/'+code,a)).status,200);
assert.equal((await read('duelViews/'+code,b)).status,200);
assert.equal((await read('duelViews/'+code)).status,403);
assert.equal((await read('duels/'+code,a)).status,403);
for(let i=0;i<3;i++){
  const privateRoom=(await db.doc('duels/'+code).get()).data();
  assert.equal(privateRoom.round,i);
  const q=privateRoom.questions[i];
  const publicView=(await db.doc('duelViews/'+code).get()).data();
  assert.equal(publicView.question.prompt,q.prompt);
  assert.equal(publicView.question.options.length,q.options.length);
  assert.equal(Object.hasOwn(publicView.question,'answer'),false);
  await Promise.all([
    duel(a,{kind:'answer',code,round:i,option:q.answer}),
    duel(b,{kind:'answer',code,round:i,option:(q.answer+1)%q.options.length})
  ]);
}
const result=(await db.doc('duelViews/'+code).get()).data();
assert.equal(result.winner,a.localId);
assert.deepEqual(result.coins,[10,0]);
await duel(a,{kind:'ack',code});
assert.equal((await db.doc('duels/'+code).get()).exists,true);
await duel(b,{kind:'ack',code});
assert.equal((await db.doc('duels/'+code).get()).exists,false);
assert.equal((await db.doc('duelViews/'+code).get()).exists,false);
console.log('Acceso con dos cuentas, OTP de un uso, recuperación XP idempotente, reglas de lectura, KO, cobro y borrado: correctos.');
await db.terminate();
