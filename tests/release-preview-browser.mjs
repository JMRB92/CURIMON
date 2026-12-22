import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
import * as E from '../js/engine.js';

const root=resolve(import.meta.dirname,'..');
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
 const s=E.fresh();E.setSchedule(s,'daily');s.coins=18;
 const a=E.addEgg(s,'nature','nature-0');Object.assign(a,{egg:false,name:'Curimon principal'});
 const test={...s,coins:900000,previewPromoUsed:true,pets:[{...a,name:'Curimon de pruebas'}]};
 await context.addInitScript(({s,test})=>{
  for(const [key,value] of [['curimon_evolution_v2',s],['curimon2_preview_evolution_v2',test]])
   if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(value));
 },{s,test});
 await context.route('https://www.gstatic.com/firebasejs/**',r=>r.abort());
 await context.route('https://firestore.googleapis.com/**',r=>r.abort());
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 const base='http://127.0.0.1:'+server.address().port+'/';
 for(const [url,key,coins,promoCount] of [[base,'curimon_evolution_v2',18,1],[base+'prueba-2.0/','curimon2_preview_evolution_v2',900000,0]]){
  await page.goto(url);
  await page.getByRole('button',{name:'Continuar aventura',exact:true}).click();
  await page.getByRole('button',{name:'Opciones',exact:true}).click();
  assert.equal(await page.getByRole('button',{name:'Código promocional',exact:true}).count(),promoCount);
  assert.equal(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).coins,key),coins);
 }
 await page.locator('#nav [data-id="duels"]').click();
 await page.getByRole('heading',{name:'Partida local de pruebas'}).waitFor();
 assert.equal(await page.getByRole('button',{name:'Crear sala',exact:true}).count(),0);
 assert.equal((await context.request.get(base+'prueba-2.0/js/preview-promo.js')).status(),404);
 assert.deepEqual(errors,[]);
 console.log('Cierre 2.0: canje retirado, saldo principal intacto, partida con monedas de pruebas aislada.');
}finally{await browser?.close();server.close()}
