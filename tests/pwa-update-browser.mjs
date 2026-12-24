import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';

const root=resolve(import.meta.dirname,'..');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webmanifest':'application/manifest+json','.png':'image/png','.webp':'image/webp'};
const oldCache='curimon-local-bank-v2.0.5-objects-r165';
const newCache='curimon-local-bank-v2.0.19-storage-identity-r179';
const oldArtUrl='./js/art.js?v=wearables-r164';
const newArtUrl='./js/art.js?v=room-art-fit-r177';
const legacyWorker=[
 "const CACHE='"+oldCache+"';",
 "self.addEventListener('install',event=>event.waitUntil(",
 " caches.open(CACHE).then(cache=>cache.put(",
 "  new URL('"+oldArtUrl+"',self.registration.scope),",
 "  new Response('/* STALE_ART_FROM_PREVIOUS_INSTALL */',{headers:{'Content-Type':'text/javascript'}})",
 " )).then(()=>self.skipWaiting())",
 "));",
 "self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));",
 "self.addEventListener('fetch',event=>{",
 " const url=new URL(event.request.url);",
 " if(url.pathname.endsWith('/js/art.js')&&url.searchParams.get('v')==='wearables-r164'){",
 "  event.respondWith(caches.open(CACHE).then(cache=>cache.match(event.request)));",
 " }",
 "});"
].join('\n');
let upgraded=false;
const server=createServer(async(req,res)=>{
 try{
  const pathname=new URL(req.url,'http://localhost').pathname;
  if(pathname==='/sw.js'){
   const body=upgraded?await readFile(resolve(root,'sw.js'),'utf8'):legacyWorker;
   res.writeHead(200,{'Content-Type':'text/javascript','Cache-Control':'no-store'});res.end(body);return;
  }
  if(pathname==='/__pwa-update-test'){
   res.writeHead(200,{'Content-Type':'text/html'});
   res.end('<!doctype html><meta charset="utf-8"><title>PWA update regression</title><script>localStorage.setItem("curimon_evolution_v2",JSON.stringify({coins:456,pets:[{id:"saved-pet",name:"No borrar"}]}));navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(r=>window.__registration=r);</script>');
   return;
  }
  const relative=pathname==='/'?'/index.html':decodeURIComponent(pathname);
  const path=resolve(root,'.'+relative);
  if(!path.startsWith(root+sep))throw Error('Ruta no permitida');
  const data=await readFile(path);
  res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream'});res.end(data);
 }catch{res.writeHead(404);res.end('Not found');}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try{
 browser=await chromium.launch({executablePath:process.env.CURIMON_CHROMIUM_PATH||undefined});
 const context=await browser.newContext({serviceWorkers:'allow'});
 const page=await context.newPage();
 const errors=[];page.on('pageerror',error=>errors.push(String(error)));
 const base='http://127.0.0.1:'+server.address().port;
 await page.goto(base+'/__pwa-update-test');
 await page.waitForFunction(()=>Boolean(window.__registration));
 await page.waitForFunction(()=>Boolean(navigator.serviceWorker.controller));
 await page.waitForFunction(async()=> (await caches.keys()).includes('curimon-local-bank-v2.0.5-objects-r165'));
 const stale=await page.evaluate(async url=>await (await fetch(url)).text(),oldArtUrl);
 assert.match(stale,/STALE_ART_FROM_PREVIOUS_INSTALL/,'la instalación antigua debe servir el arte obsoleto antes de actualizar');
 upgraded=true;
 await page.evaluate(()=>{
  window.__oldController=navigator.serviceWorker.controller;
  return window.__registration.update();
 });
 await page.waitForFunction(()=>{
  const registration=window.__registration;
  return Boolean(navigator.serviceWorker.controller&&
   navigator.serviceWorker.controller!==window.__oldController&&
   registration.active===navigator.serviceWorker.controller&&
   registration.active.state==='activated');
 },{timeout:30000});
 await page.waitForFunction(async()=>{
  const keys=await caches.keys();
  return keys.includes('curimon-local-bank-v2.0.19-storage-identity-r179')&&keys.includes('curimon-local-bank-v2.0.5-objects-r165');
 },{timeout:30000});
 const state=await page.evaluate(async url=>{
  const saved=JSON.parse(localStorage.getItem('curimon_evolution_v2'));
  const art=await (await fetch(url)).text();
  return {saved,art,keys:await caches.keys()};
 },newArtUrl);
 assert.deepEqual(state.saved,{coins:456,pets:[{id:'saved-pet',name:'No borrar'}]},'la actualización no debe borrar ni alterar la partida local');
 assert.match(state.art,/data-wearable/,'el nuevo service worker debe entregar el módulo de accesorios actualizado');
 assert.match(state.art,/backpack:/,'el arte nuevo debe incluir la mochila rediseñada');
 assert.ok(state.keys.includes('curimon-local-bank-v2.0.5-objects-r165'),'la caché anterior debe conservarse');
 assert.ok(state.keys.includes('curimon-local-bank-v2.0.19-storage-identity-r179'),'la caché nueva debe instalarse sin borrar la anterior');
 assert.deepEqual(errors,[]);
 console.log('PWA update Chromium: instalación antigua detectada, service worker nuevo activado, accesorios actualizados y partida local conservada.');
}finally{
 await browser?.close();
 server.close();
}
