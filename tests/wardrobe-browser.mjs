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
 const context=await browser.newContext({viewport:{width:320,height:680}});
 const s=E.fresh();E.setSchedule(s,'daily');s.coins=120;
 const a=E.addEgg(s,'nature','nature-0');Object.assign(a,{egg:false,name:'Curimon uno'});
 const b={...a,id:a.id+'-2',name:'Curimon dos',needs:E.freshNeeds(),reserve:true};
 s.pets.push(b);
 await context.addInitScript(saved=>{
  if(!localStorage.getItem('curimon_evolution_v2'))localStorage.setItem('curimon_evolution_v2',JSON.stringify(saved));
 },s);
 await context.route('https://firestore.googleapis.com/**',r=>r.abort());
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.goto('http://127.0.0.1:'+server.address().port+'/');
 await page.getByRole('button',{name:'Continuar aventura',exact:true}).click();
 await page.locator('#nav [data-id="shop"]').click();
 const nav=page.locator('#nav button');
 assert.equal(await nav.count(),5);
 assert.equal(await nav.nth(3).getAttribute('data-id'),'shop');
 await page.getByRole('heading',{name:'Tienda y mochila',exact:true}).waitFor();
 await page.getByRole('button',{name:'Complementos',exact:true}).click();
 const headgear=['Gorro de lana','Gorra','Cuernos de cabra montesa','Desatascador de WC','Corona','Gorro de cowboy','Gorrito de cumpleaños'];
 for(const h of headgear)assert.ok(await page.getByRole('heading',{name:h,exact:true}).isVisible());
 const tile=page.locator('.tile').filter({has:page.getByRole('heading',{name:'Desatascador de WC',exact:true})});
 await tile.getByRole('button',{name:'Comprar',exact:true}).click();
 await tile.getByRole('button',{name:'Equipar',exact:true}).waitFor();
 assert.equal(await tile.getByRole('button',{name:'Comprar'}).count(),0);
 await tile.getByRole('button',{name:'Equipar',exact:true}).click();
 await page.locator('#wearable-pet').selectOption({label:'Curimon uno'});
 await page.getByRole('button',{name:'Confirmar',exact:true}).click();
 await tile.getByText('Curimon uno',{exact:true}).waitFor();
 await page.locator('#nav [data-id="creature"]').click();
 await page.locator('[data-headgear="wc-plunger"]').first().waitFor();
 await page.locator('#nav [data-id="shop"]').click();
 await page.getByRole('button',{name:'Mochila',exact:true}).click();
 await tile.getByRole('button',{name:'Quitar',exact:true}).click();
 await tile.getByRole('button',{name:'Equipar',exact:true}).click();
 await page.locator('#wearable-pet').selectOption({label:'Curimon dos'});
 await page.getByRole('button',{name:'Confirmar',exact:true}).click();
 await tile.getByText('Curimon dos',{exact:true}).waitFor();
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('curimon_evolution_v2'))?.pets[1]?.clothes==='wc-plunger');
 assert.deepEqual(await page.evaluate(()=>{
  const s=JSON.parse(localStorage.getItem('curimon_evolution_v2'));
  return {coins:s.coins,holders:s.pets.filter(x=>x.clothes==='wc-plunger').map(x=>x.name),copies:s.inventory['wc-plunger']};
 }),{coins:95,holders:['Curimon dos'],copies:1});
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Tienda y mochila a 320 px');
 assert.deepEqual(errors,[]);
 console.log('Tienda y mochila en Chromium: 7 accesorios, compra única, SVG equipado, traslado sin duplicados y guardado.');
}finally{await browser?.close();server.close()}
