import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
import * as E from '../js/engine.js';
import {PREVIEW_PROMO_CHECKSUM,PREVIEW_PROMO_COINS} from '../prueba-2.0/js/preview-promo.js';

const root=resolve(import.meta.dirname,'../prueba-2.0');
const stable=await readFile(resolve(root,'../js/app.js'),'utf8');
assert.doesNotMatch(stable,/previewPromoPage|preview-promo-form|creditPreviewPromo/);
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webmanifest':'application/manifest+json','.png':'image/png','.webp':'image/webp'};
const server=createServer(async(req,res)=>{try{
 const path=resolve(root,'.'+new URL(req.url,'http://localhost').pathname.replace(/\/$/,'/index.html'));
 if(!path.startsWith(root+sep))throw Error();
 const data=await readFile(path);res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream'});res.end(data);
}catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
 browser=await chromium.launch({executablePath:process.env.CURIMON_CHROMIUM_PATH||undefined});
 const context=await browser.newContext({viewport:{width:360,height:720}});
 const s=E.fresh();E.setSchedule(s,'daily');s.coins=10;s.onlineOwner='qa-owner';
 const pet=E.addEgg(s,'nature','nature-0');pet.egg=false;
 await context.addInitScript(({saved,checksum})=>{
  if(!localStorage.getItem('curimon2_preview_evolution_v2'))localStorage.setItem('curimon2_preview_evolution_v2',JSON.stringify(saved));
  const native=crypto.subtle.digest.bind(crypto.subtle);
  Object.defineProperty(crypto.subtle,'digest',{value:async(algorithm,bytes)=>{
   if(new TextDecoder().decode(bytes).endsWith('\nqa@example.test\n87654321')){
    return Uint8Array.from(checksum.match(/../g),value=>parseInt(value,16)).buffer;
   }
   return native(algorithm,bytes);
  }});
 },{saved:s,checksum:PREVIEW_PROMO_CHECKSUM});
 const modules={
  app:"export function initializeApp(c,n){if(n!=='curimon-spark-preview-2')throw Error('wrong app');return c}",
  auth:"const user={uid:'qa-owner',email:'qa@example.test',emailVerified:true};export const getAuth=()=>({currentUser:user});export const browserLocalPersistence={};export const setPersistence=async()=>{};export const onAuthStateChanged=(a,cb)=>cb(a.currentUser)",
  firestore:"export const getFirestore=()=>({});export const collection=(d,...p)=>p;export const limit=n=>n;export const query=(...q)=>q;export const getDocsFromServer=async()=>({size:0,docs:[]});export const doc=(d,...p)=>p;export const runTransaction=async(_db,f)=>f({get:async()=>({data:()=>null}),set:()=>{window.promoUploadSeen=(window.promoUploadSeen||0)+1}})"
 };
 await context.route('https://www.gstatic.com/firebasejs/**',r=>r.fulfill({contentType:'text/javascript',headers:{'access-control-allow-origin':'*'},body:modules[r.request().url().match(/firebase-(\w+)\.js$/)?.[1]]||''}));
 await context.route('https://firestore.googleapis.com/**',r=>r.abort());
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const openPromo=async()=>{
  await page.getByRole('button',{name:'Continuar aventura',exact:true}).click();
  await page.getByRole('button',{name:'Opciones',exact:true}).click();
  await page.getByRole('button',{name:'Código promocional',exact:true}).click();
 };
 await openPromo();
 const baseline=await page.evaluate(()=>JSON.parse(localStorage.getItem('curimon2_preview_evolution_v2')).coins);
 await page.locator('#preview-promo-input').fill('00000000');
 await page.getByRole('button',{name:'Canjear',exact:true}).click();
 await page.getByText('Este código no es válido para tu cuenta.',{exact:true}).waitFor();
 await page.locator('#preview-promo-input').fill('87654321');
 await page.getByRole('button',{name:'Canjear',exact:true}).click();
 await page.getByText('Has recibido 1.000.000 de monedas de prueba.',{exact:true}).waitFor();
 await page.waitForFunction(amount=>JSON.parse(localStorage.getItem('curimon2_preview_evolution_v2'))?.coins===amount,baseline+PREVIEW_PROMO_COINS);
 await page.reload();await openPromo();
 await page.getByText('Ya canjeaste el código en este navegador.',{exact:true}).waitFor();
 assert.equal(await page.locator('#preview-promo-input').count(),0);
 const proof=await page.evaluate(async()=>{
  const S=await import('./js/storage.js?v=promo-preview');
  const current=await S.load();const tampered={...current,previewPromoUsed:false};
  const again=await S.creditPreviewPromo(tampered,1000000);
  return {again,coins:(await S.load()).coins};
 });
 assert.deepEqual(proof,{again:false,coins:baseline+PREVIEW_PROMO_COINS});
 await page.locator('#nav [data-id="duels"]').click();
 await page.getByRole('heading',{name:'Partida con bono de prueba'}).waitFor();
 assert.equal(await page.getByRole('button',{name:'Crear sala',exact:true}).count(),0);
 assert.deepEqual(errors,[]);
 console.log('Canje temporal en Chromium: inválido rechazado, un único abono tras recarga y bloqueado el paso a duelos.');
}finally{await browser?.close();server.close()}
