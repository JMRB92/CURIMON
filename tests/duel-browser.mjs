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
const baseRoom={host:'test-host',guest:'',deck:'a',hpHost:8,hpGuest:0,processed:0,outcome:'',winner:-1,hostAward:0,guestAward:0,hostAck:false,guestAck:false,hostBuild:{attack:8,defense:4,life:8},guestBuild:null};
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
  firestore:`const clock=()=>({toMillis:()=>Date.now()});const begin=Date.now();
   const base=${JSON.stringify(baseRoom)},questions=${JSON.stringify(questions)};const seat=${JSON.stringify(seat)};
   let room={...base,createdAt:{toMillis:()=>begin}};
   export const getFirestore=()=>({});export const collection=(db,...p)=>p.join('/');
   export const limit=n=>n;export const query=(...q)=>q;
   export const getDocsFromServer=async()=>{window.syncAttempts=(window.syncAttempts||0)+1;await new Promise(r=>setTimeout(r,180));if(window.failSync)throw Error('Conexión de prueba');return {size:0,docs:[]}};
   export const doc=(db,...p)=>[typeof db==='string'?db:'',...p].filter(Boolean).join('/');
   export const serverTimestamp=clock;
   export const getDocFromServer=async p=>({exists:()=>true,data:()=>p.includes('sparkDuelDecks/')?{questions}:p.includes('sparkDuelRooms/')?room:null});
   export const writeBatch=()=>{let write;return {set:(p,v)=>{if(p.startsWith('sparkDuelRooms/'))write=v;},update:(p,v)=>{write=v;},commit:async()=>{if(write)room={...room,...write,startedAt:seat==='guest'?{toMillis:()=>begin}:null}}}};
   export const onSnapshot=(p,o,cb)=>{queueMicrotask(()=>cb({metadata:{hasPendingWrites:false},data:()=>room}));return ()=>{}};
   export const runTransaction=async(_db,f)=>f({get:async()=>({data:()=>null,exists:()=>false}),set:()=>{}});
   export const setDoc=async()=>{window.answered=true};export const updateDoc=async()=>{};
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
 const guest=await account('test-guest','guest',link);
 await guest.page.getByRole('heading',{name:'Duelos',exact:true}).waitFor();
 assert.equal(await guest.page.locator('[data-duel-code]').inputValue(),new URL(link).hash.slice(7));
 await guest.page.getByRole('button',{name:'Unirme a una sala'}).click();
 await guest.page.getByRole('heading',{name:'Duelo privado'}).waitFor();
 await guest.page.getByText('Pregunta de prueba 1',{exact:true}).waitFor();
 await guest.page.getByRole('button',{name:'Primera',exact:true}).click();
 assert.equal(await guest.page.evaluate(()=>window.answered),true);
 assert.deepEqual([...host.errors,...guest.errors],[]);
 console.log('Duelos Chromium 320 px: selector, estadísticas, creación, QR y enlace, unión y primera respuesta.');
}finally{await browser?.close();server.close()}
