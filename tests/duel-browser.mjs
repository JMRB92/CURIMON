import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
import * as E from '../js/engine.js';
import * as R from '../js/evolution.js';

const root=resolve(import.meta.dirname,'../prueba-2.0');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webmanifest':'application/manifest+json','.png':'image/png','.webp':'image/webp'};
const server=createServer(async(req,res)=>{try{
 const path=resolve(root,'.'+new URL(req.url,'http://localhost').pathname.replace(/\/$/,'/index.html'));
 if(!path.startsWith(root+sep))throw Error();
 const data=await readFile(path);res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream'});res.end(data);
}catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/';
let browser;
const questions=Array.from({length:10},(_,i)=>({prompt:'Pregunta de prueba '+(i+1),options:['Primera','Segunda','Tercera','Cuarta']}));
const baseRoom={protocol:3,answerSeconds:10,feedbackSeconds:4,host:'test-host',guest:'',deck:'a',hpHost:8,hpGuest:0,processed:0,outcome:'',winner:-1,hostAward:0,guestAward:0,hostAck:false,guestAck:false,hostReady:true,guestReady:false,hostExit:false,guestExit:false,history:[],hostLook:{species:'nature-0',level:5},guestLook:null,hostBuild:{attack:8,defense:4,life:8},guestBuild:null};
function fixture(uid){
 const state=E.fresh();E.setSchedule(state,'daily');
 const p=E.addEgg(state,'nature','nature-0');Object.assign(p,{name:'Brotín de prueba',egg:false});
 state.coins=2000;
 const second={...p,id:p.id+'-2',name:'Segundo Curimon',xp:R.thresholds[5],needs:E.freshNeeds(),reserve:false,knowledge:{}};
 state.pets.push(second);state.onlineOwner=uid;return state;
}
async function account(uid,seat,link){
 const context=await browser.newContext({viewport:{width:320,height:680}});
 await context.addInitScript(s=>{
  if(!localStorage.getItem('curimon2_preview_evolution_v2'))localStorage.setItem('curimon2_preview_evolution_v2',JSON.stringify(s));
 },fixture(uid));
 const scripts={
  app:"export function initializeApp(c,n){if(n!=='curimon-spark-preview-2')throw Error('wrong app');return c}",
  auth:`const user={uid:${JSON.stringify(uid)},email:'mock@example.test',emailVerified:true};
   export const getAuth=()=>({currentUser:user});export const browserLocalPersistence={};
   export const setPersistence=async()=>{};export const onAuthStateChanged=(a,cb)=>cb(a.currentUser);`,
  firestore:`const clock=()=>{const t=Date.now();return {toMillis:()=>t}};const begin=Date.now();
   const base=${JSON.stringify(baseRoom)},questions=${JSON.stringify(questions)};const seat=${JSON.stringify(seat)};
   let room={...base,createdAt:{toMillis:()=>begin},startedAt:null,roundAt:null};
   let listener;const answers={};
   const snapshot=()=>({metadata:{hasPendingWrites:false},data:()=>room});
   const patch=values=>{room={...room,...values};if(listener)queueMicrotask(()=>listener(snapshot()));};
   window.finishRound=(row,outcome='',age=0)=>patch({history:[...room.history,row],processed:room.processed+1,roundAt:{toMillis:((start)=>()=>start)(Date.now()-age)},hpHost:row.hpHost,hpGuest:row.hpGuest,outcome,winner:outcome?1:-1,guestAward:outcome?10:0});
   export const getFirestore=()=>({});export const collection=(db,...p)=>p.join('/');
   export const limit=n=>n;export const query=(...q)=>q;
   export const getDocsFromServer=async()=>{window.syncAttempts=(window.syncAttempts||0)+1;await new Promise(r=>setTimeout(r,180));if(window.failSync)throw Error('Conexión de prueba');return {size:0,docs:[]}};
   export const doc=(db,...p)=>[typeof db==='string'?db:'',...p].filter(Boolean).join('/');
   export const serverTimestamp=clock;
   export const getDocFromServer=async p=>({exists:()=>true,data:()=>p.includes('sparkDuelDecks/')?{questions}:p.includes('/answers/')?answers[p]:p.includes('sparkDuelRooms/')?room:null});
   export const writeBatch=()=>{let write;return {set:(p,v)=>{if(p.startsWith('sparkDuelRooms/'))write=v;},update:(p,v)=>{write=v;},commit:async()=>{if(write)patch(write)}}};
   export const onSnapshot=(p,o,cb)=>{listener=cb;queueMicrotask(()=>cb(snapshot()));return ()=>{if(listener===cb)listener=null}};
   export const runTransaction=async(_db,f)=>f({get:async p=>({data:()=>p.startsWith('sparkDuelRooms/')?room:null,exists:()=>false}),set:()=>{},update:(_path,data)=>patch(data)});
   export const setDoc=async(p,v)=>{answers[p]=v;window.answered=v.option};export const updateDoc=async(_p,data)=>patch(data);
  `
 };
 await context.route('https://www.gstatic.com/firebasejs/**',r=>r.fulfill({contentType:'text/javascript',headers:{'access-control-allow-origin':'*'},body:scripts[r.request().url().match(/firebase-(\w+)\.js$/)?.[1]]||''}));
 await context.route('https://firestore.googleapis.com/**',r=>r.abort());
 const page=await context.newPage();let errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.goto(link);
 return {context,page,errors};
}
try{
 browser=await chromium.launch({executablePath:process.env.CURIMON_CHROMIUM_PATH||undefined});
 const host=await account('test-host','host',url);
 await host.page.getByRole('button',{name:'Continuar aventura',exact:true}).click();
 await host.page.locator('#nav [data-id="duels"]').click();
 const selector=host.page.locator('#duel-pet-choice');
 assert.equal(await selector.locator('option').count(),2);
 await selector.selectOption({label:'Segundo Curimon · Nivel 5'});
 await host.page.getByRole('heading',{name:'Segundo Curimon',exact:true}).waitFor();
 assert.match(await host.page.locator('#duel-profile').innerText(),/Ataque[\s\S]*Defensa[\s\S]*Vida/);
 assert.match(await host.page.locator('#duel-profile').innerText(),/21 puntos de combate/);
 assert.equal(await host.page.getByText('mock@example.test',{exact:true}).count(),0);
 assert.equal(await host.page.getByRole('button',{name:'Cerrar sesión',exact:true}).count(),0);
 assert.equal(await host.page.getByRole('button',{name:'Sincronizar ahora',exact:true}).count(),0);

 const create=host.page.getByRole('button',{name:'Crear sala',exact:true});
 const joining=host.page.getByRole('button',{name:'Unirme a una sala',exact:true});
 await host.page.waitForFunction(()=>!document.querySelector('[data-duel=create]')?.disabled&&!!document.querySelector('[data-duel=create]'));
 const reads=await host.page.evaluate(()=>window.syncAttempts);
 await host.page.locator('#nav [data-id="home"]').click();
 await host.page.locator('#nav [data-id="duels"]').click();
 await host.page.waitForFunction(n=>window.syncAttempts>n,reads);
 assert.equal(await create.isDisabled(),true);
 assert.equal(await joining.isDisabled(),true);
 await host.page.waitForFunction(()=>!!document.querySelector('[data-duel=create]'));
 await host.context.setOffline(true);
 await host.page.getByRole('heading',{name:'Sin conexión',exact:true}).waitFor();
 assert.equal(await create.isDisabled(),true);
 assert.equal(await joining.isDisabled(),true);
 await host.page.evaluate(()=>window.failSync=true);
 await host.context.setOffline(false);
 await host.page.getByText('No se pudo sincronizar para jugar.',{exact:false}).waitFor();
 assert.equal(await create.isDisabled(),true);
 assert.equal(await joining.isDisabled(),true);
 await host.page.evaluate(()=>window.failSync=false);
 await host.page.getByRole('button',{name:'Reintentar sincronización'}).click();
 await create.click();
 await host.page.getByRole('heading',{name:'Esperando rival'}).waitFor();
 assert.ok(await host.page.locator('.duel-qr svg').isVisible());
 assert.ok(await host.page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Duelos a 320 px');
 await host.page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.copied=text}}}));
 await host.page.getByRole('button',{name:'Copiar enlace privado'}).click();
 const link=await host.page.evaluate(()=>window.copied);
 assert.match(link,/#duelo=[a-f0-9]{32}$/);
 if(process.env.CURIMON_QR_SCREENSHOT)await host.page.locator('.duel-qr').screenshot({path:process.env.CURIMON_QR_SCREENSHOT});
 const guest=await account('test-guest','guest',url);
 await guest.page.getByRole('button',{name:'Continuar aventura',exact:true}).click();
 await guest.page.locator('#nav [data-id="duels"]').click();
 const inviteInput=guest.page.locator('[data-duel-code]');
 await inviteInput.waitFor();
 assert.equal(await inviteInput.inputValue(),'');
 const firstInvite='#duelo='+'b'.repeat(32);
 await guest.page.evaluate(fragment=>location.hash=fragment,firstInvite);
 await guest.page.getByText('Invitación detectada.',{exact:false}).waitFor();
 assert.equal(await inviteInput.inputValue(),firstInvite.slice(7));
 const finalInvite=new URL(link).hash;
 await guest.page.evaluate(fragment=>location.hash=fragment,finalInvite);
 await guest.page.waitForFunction(code=>document.querySelector('[data-duel-code]')?.value===code,finalInvite.slice(7));
 await guest.page.getByRole('button',{name:'Unirme a una sala'}).click();
 await guest.page.getByRole('heading',{name:'Preparados para el duelo'}).waitFor();
 assert.equal(await guest.page.getByText('Pregunta de prueba 1',{exact:true}).count(),0);
 await guest.page.getByRole('button',{name:'Listo',exact:true}).click();
 await guest.page.getByText('Pregunta de prueba 1',{exact:true}).waitFor();
 await guest.page.locator('#nav [data-id="home"]').click();
 const duelWarning=guest.page.getByRole('dialog',{name:'¿Salir de Duelos?'});
 await duelWarning.waitFor();
 await duelWarning.getByRole('button',{name:'Continuar en el duelo'}).click();
 assert.ok(await guest.page.getByRole('heading',{name:'Duelo privado'}).isVisible());
 assert.ok(parseInt(await guest.page.locator('[data-round-time]').innerText(),10)<=10);

 assert.equal(await guest.page.locator('.duel-fighter-art svg').count(),2);
 await guest.page.getByRole('button',{name:'Primera',exact:true}).click();
 assert.equal(await guest.page.locator('[data-duel="answer-0"]').getAttribute('aria-pressed'),'true');
 await guest.page.getByRole('button',{name:'Segunda',exact:true}).click();
 assert.equal(await guest.page.locator('[data-duel="answer-0"]').getAttribute('aria-pressed'),'false');
 assert.equal(await guest.page.locator('[data-duel="answer-1"]').getAttribute('aria-pressed'),'true');
 await guest.page.waitForFunction(()=>window.answered===1);
 await guest.page.evaluate(()=>window.finishRound({round:0,correct:1,hostPick:0,guestPick:1,damageToHost:2,damageToGuest:0,hpHost:6,hpGuest:8}));
 await guest.page.getByRole('heading',{name:'Corrección · Pregunta 1/10'}).waitFor();
 assert.match(await guest.page.locator('.duel-combat-life').innerText(),/6\/8[\s\S]*−2/);
 assert.equal(await guest.page.getByRole('progressbar',{name:'Vida del rival'}).getAttribute('aria-valuenow'),'6');
 await guest.page.getByText('Pregunta de prueba 2',{exact:true}).waitFor({timeout:10000});
 await guest.page.getByRole('button',{name:'Primera',exact:true}).click();
 await guest.page.evaluate(()=>window.finishRound({round:1,correct:0,hostPick:1,guestPick:0,damageToHost:2,damageToGuest:0,hpHost:4,hpGuest:8},'win'));
 await guest.page.getByRole('heading',{name:'Resumen por pregunta'}).waitFor();
 assert.match(await guest.page.locator('.duel-combat-life').innerText(),/4\/8/);
 assert.ok(await guest.page.getByRole('button',{name:'Salir de la sala',exact:true}).isVisible());
 assert.deepEqual([...host.errors,...guest.errors],[]);
 console.log('Duelos Chromium 320 px: selector, estadísticas, creación, QR y enlace, unión y primera respuesta.');
}finally{await browser?.close();server.close()}
