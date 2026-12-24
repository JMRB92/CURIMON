import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
import * as E from '../js/engine.js';
import {items} from '../js/catalog.js';
import {headgearThumbnail,roomObjectThumbnail,careItemThumbnail} from '../js/art.js';
import {headgearSkin,roomDecorCatalog,decorZone,wearableSlot} from '../js/customization.js';

const decorItems=items.filter(item=>item.type==='decor');
const clothingItems=items.filter(item=>item.type==='clothes');
const careItems=items.filter(item=>item.type==='care');
for(const item of decorItems){assert.ok(roomDecorCatalog[decorZone(item.id)]?.includes(item.id),'Cada complemento debe estar clasificado en la tienda: '+item.id);}
for(const item of decorItems){const svg=roomObjectThumbnail(item.id);assert.ok(svg.startsWith('<svg')&&svg.endsWith('</svg>'),'Cada objeto de habitación debe tener ilustración SVG: '+item.id);assert.ok(!svg.includes('M22 30H108V82H22Z'),'Cada objeto de habitación debe tener ilustración propia y no el dibujo genérico: '+item.id);}
for(const item of clothingItems){const svg=headgearThumbnail(headgearSkin(item.id));assert.ok(svg.startsWith('<svg')&&svg.endsWith('</svg>'),'Cada complemento debe tener ilustración SVG: '+item.id);assert.ok(['hats','eyes','audio','clothing','ornaments','bags'].includes(wearableSlot(item.id)),'Accesorio sin categoría válida: '+item.id);}
assert.equal(headgearSkin('hat'),'cowboy-hat','El sombrero clásico debe usar una ilustración de sombrero');
assert.equal(headgearSkin('glasses'),'sunglasses','Las gafas clásicas deben usar una ilustración de gafas');
for(const id of ['hat','glasses']){const svg=headgearThumbnail(headgearSkin(id));assert.ok(svg.startsWith('<svg')&&!svg.includes('M66 54L88 43'),'Los complementos clásicos no pueden sustituirse por una camiseta genérica: '+id);}
for(const item of careItems){const svg=careItemThumbnail(item.id);assert.ok(svg.startsWith('<svg')&&svg.endsWith('</svg>'),'Cada artículo de cuidado debe tener ilustración SVG: '+item.id);}
for(const id of ['ibex-horns','wizard','graduate','bow','flower','star','leaf']){const svg=headgearThumbnail(id);assert.ok(svg.includes('viewBox=')&&!svg.includes('<text'),'La miniatura debe ser ilustración vectorial, no emoji: '+id);}
for(const id of ['potted-plant','ceiling-bulb','moonlamp','aquarium','robotFig']){const svg=roomObjectThumbnail(id);assert.ok(svg.includes('scale(1)'),'El adorno debe usar escala legible: '+id);}
assert.ok(roomObjectThumbnail('rug').includes('scale(1)')&&roomObjectThumbnail('rug').includes('preserveAspectRatio="none"'),'La alfombra debe ocupar su base horizontal sin recortes');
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
 const s=E.fresh();E.setSchedule(s,'daily');s.coins=500;
 const a=E.addEgg(s,'nature','nature-0');Object.assign(a,{egg:false,name:'Curimon uno'});
 const b={...a,id:a.id+'-2',name:'Curimon dos',needs:E.freshNeeds(),reserve:true};
 s.pets.push(b);
 for(const id of ['potted-plant','ceiling-bulb','rug','moonlamp','scarf','beanie','sunglasses','gaming-headphones'])s.inventory[id]=1;
 await context.addInitScript(saved=>{
  if(!localStorage.getItem('curimon_evolution_v2'))localStorage.setItem('curimon_evolution_v2',JSON.stringify(saved));
 },s);
 await context.route('https://firestore.googleapis.com/**',r=>r.abort());
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.goto('http://127.0.0.1:'+server.address().port+'/');
 await page.getByRole('button',{name:'Continuar aventura',exact:true}).click();
 const companionVisualDir=resolve(root,'artifacts/room-decor-visual');await mkdir(companionVisualDir,{recursive:true});
 for(const width of [320,390,720]){
  await page.setViewportSize({width,height:760});await page.waitForTimeout(120);
  const geometry=await page.evaluate(()=>{
   const grid=document.querySelector('.companion-grid'),cards=[...document.querySelectorAll('.companion-card')],next=grid?.nextElementSibling;
   return {count:cards.length,gridBottom:grid?.getBoundingClientRect().bottom,nextTop:next?.getBoundingClientRect().top,
    pets:cards.map(card=>{const pet=card.querySelector('.pet'),svg=pet?.querySelector('svg'),s=getComputedStyle(pet);return {cardBottom:card.getBoundingClientRect().bottom,petBottom:pet.getBoundingClientRect().bottom,overflow:s.overflow,svgHeight:svg?.getBoundingClientRect().height,petHeight:pet?.getBoundingClientRect().height};})};
  });
  assert.equal(geometry.count,2,'Deben mostrarse las dos criaturas de la partida');
  assert.ok(geometry.pets.every(x=>x.overflow==='hidden'&&x.svgHeight<=x.petHeight+1&&x.petBottom<=x.cardBottom+1),'Cada criatura debe quedar contenida en su tarjeta a '+width+' px: '+JSON.stringify(geometry));
  assert.ok(geometry.nextTop>=geometry.gridBottom-1,'Los botones de conseguir huevo y gestionar criaturas deben quedar debajo de las tarjetas a '+width+' px');
  await page.locator('.companion-grid').screenshot({path:resolve(companionVisualDir,'companions-'+width+'.png')});
 }
 await page.setViewportSize({width:320,height:680});
 await page.locator('#nav [data-id="shop"]').click();
 const nav=page.locator('#nav button');
 assert.equal(await nav.count(),5);
 assert.equal(await nav.nth(3).getAttribute('data-id'),'shop');
 await page.getByRole('heading',{name:'Tienda y mochila',exact:true}).waitFor();
 await page.getByRole('button',{name:'Complementos',exact:true}).click();
 await page.getByRole('button',{name:'Gafas y máscaras',exact:true}).click();
 for(const name of ['Gafas','Gafas redondas','Gafas de estudio','Gafas de corazón','Gafas de nieve','Gafas de sol'])assert.ok(await page.getByRole('heading',{name,exact:true}).isVisible());
 assert.equal(await page.getByRole('heading',{name:'Gorro de lana',exact:true}).count(),0,'El filtro Gafas no debe mostrar gorros');
 await page.getByRole('button',{name:'Gorros',exact:true}).click();
 for(const name of ['Gorro de lana','Gorra','Sombrero','Corona','Casco','Casco de ciclismo'])assert.ok(await page.getByRole('heading',{name,exact:true}).isVisible(),'Gorros debe incluir '+name);
 assert.equal(await page.getByRole('heading',{name:'Gafas redondas',exact:true}).count(),0,'El filtro Gorros no debe mostrar gafas');
 await page.getByRole('button',{name:'Cascos y auriculares',exact:true}).click();
 assert.ok(await page.getByRole('heading',{name:'Auriculares gamer',exact:true}).isVisible());
 assert.equal(await page.getByRole('heading',{name:'Gafas redondas',exact:true}).count(),0,'El filtro de audio no debe mostrar gafas');
 await page.getByRole('button',{name:'Ropa',exact:true}).click();
 assert.ok(await page.getByRole('heading',{name:'Bufanda',exact:true}).isVisible());
 for(const name of ['Gafas','Sombrero','Corona','Gorra','Gorro de lana','Casco','Casco de ciclismo','Broche mariposa'])assert.equal(await page.getByRole('heading',{name,exact:true}).count(),0,'Ropa no debe incluir '+name);
  await page.getByRole('button',{name:'Broches y adornos',exact:true}).click();
  for(const name of ['Lazo','Flor','Broche mariposa','Insignia científica','Medalla dorada'])assert.ok(await page.getByRole('heading',{name,exact:true}).isVisible(),'Adornos debe incluir '+name);
  assert.equal(await page.getByRole('heading',{name:'Bufanda',exact:true}).count(),0,'Adornos no debe mostrar ropa');
 await page.getByRole('button',{name:'Mochilas y bolsas',exact:true}).click();
 assert.ok(await page.getByRole('heading',{name:'Mochila',exact:true}).isVisible());
 assert.ok(await page.getByRole('heading',{name:'Cartera escolar',exact:true}).isVisible());
 assert.equal(await page.getByRole('heading',{name:'Gorra',exact:true}).count(),0,'Mochilas y bolsas no debe mezclar gorros');
 assert.equal(await page.getByRole('button',{name:'Otros',exact:true}).count(),0,'La categoría Otros debe desaparecer');
 await page.getByRole('button',{name:'Gorros',exact:true}).click();
 const headgear=['Gorro de lana','Gorra','Casco','Casco de ciclismo','Cuernos de cabra montesa','Desatascador de WC','Corona','Gorro de cowboy','Gorrito de cumpleaños','Boina','Sombrero de pescador','Sombrero de explorador'];
 for(const h of headgear)assert.ok(await page.getByRole('heading',{name:h,exact:true}).isVisible());
 const tile=page.locator('.tile').filter({has:page.getByRole('heading',{name:'Desatascador de WC',exact:true})});
 await tile.getByRole('button',{name:'Comprar',exact:true}).click();
 await tile.getByRole('button',{name:'Usar',exact:true}).waitFor();
 assert.equal(await tile.getByRole('button',{name:'Comprar'}).count(),0);
 assert.equal(await tile.getByText('Ya lo tienes',{exact:true}).count(),1);
 await tile.getByRole('button',{name:'Usar',exact:true}).click();
 await page.locator('#wearable-pet').selectOption({label:'Curimon uno'});
 await page.getByRole('button',{name:'Confirmar',exact:true}).click();
 await tile.getByText('Curimon uno',{exact:true}).waitFor();
 await page.locator('#nav [data-id="creature"]').click();
 await page.locator('[data-headgear="wc-plunger"]').first().waitFor();
 await page.locator('#nav [data-id="shop"]').click();
 await page.getByRole('button',{name:'Mochila',exact:true}).click();
 await page.getByRole('button',{name:'Complementos',exact:true}).click();
 await page.getByRole('button',{name:'Gafas y máscaras',exact:true}).click();
 assert.ok(await page.getByRole('heading',{name:'Gafas de sol',exact:true}).isVisible());
 assert.equal(await page.getByRole('heading',{name:'Gorro de lana',exact:true}).count(),0,'En la mochila, Gafas y máscaras solo muestra accesorios de cara');
 await page.getByRole('button',{name:'Gorros',exact:true}).click();
 assert.ok(await page.getByRole('heading',{name:'Gorro de lana',exact:true}).isVisible());
 assert.equal(await page.getByRole('heading',{name:'Bufanda',exact:true}).count(),0,'En la mochila, Gorros no muestra ropa');
 await page.getByRole('button',{name:'Cascos y auriculares',exact:true}).click();
 assert.ok(await page.getByRole('heading',{name:'Auriculares gamer',exact:true}).isVisible());
 assert.equal(await page.getByRole('heading',{name:'Gorro de lana',exact:true}).count(),0,'En la mochila, Audio no muestra Gorros');
 await page.getByRole('button',{name:'Ropa',exact:true}).click();
 assert.equal(await page.getByRole('heading',{name:'Gafas de sol',exact:true}).count(),0,'En la mochila, Ropa y adornos no muestra gafas');
 await page.getByRole('button',{name:'Gorros',exact:true}).click();
 await tile.getByRole('button',{name:'Quitar',exact:true}).click();
 await tile.getByRole('button',{name:'Equipar',exact:true}).click();
 await page.locator('#wearable-pet').selectOption({label:'Curimon dos'});
 await page.getByRole('button',{name:'Confirmar',exact:true}).click();
 await tile.getByText('Curimon dos',{exact:true}).waitFor();
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('curimon_evolution_v2'))?.pets[1]?.clothes==='wc-plunger');
 assert.deepEqual(await page.evaluate(()=>{
  const s=JSON.parse(localStorage.getItem('curimon_evolution_v2'));
  return {coins:s.coins,holders:s.pets.filter(x=>x.clothes==='wc-plunger').map(x=>x.name),copies:s.inventory['wc-plunger']};
 }),{coins:475,holders:['Curimon dos'],copies:1});
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Tienda y mochila a 320 px');
 assert.deepEqual(errors,[]);
 await page.getByRole('button',{name:'Habitación',exact:true}).click();
 assert.equal(await page.getByRole('button',{name:'Habitación',exact:true}).getAttribute('aria-pressed'),'true');
 const plant=page.locator('.tile').filter({has:page.getByRole('heading',{name:'Maceta de interior',exact:true})});
 await plant.getByRole('button',{name:'Colocar',exact:true}).click();
 await page.locator('#wearable-pet').selectOption({label:'Curimon uno · 0/2 ocupados'});
 await page.getByRole('button',{name:'Confirmar',exact:true}).click();
 await plant.getByText('Curimon uno',{exact:true}).waitFor();
 assert.equal(await plant.locator('.object-wearer-pet svg').count(),1);
 await page.getByRole('button',{name:'Techo',exact:true}).click();
 const lamp=page.locator('.tile').filter({has:page.getByRole('heading',{name:'Bombilla colgante',exact:true})});
 await lamp.getByRole('button',{name:'Colocar',exact:true}).click();
 await page.getByRole('button',{name:'Confirmar',exact:true}).click();
 await page.getByRole('button',{name:'Suelo',exact:true}).click();
 const rug=page.locator('.tile').filter({has:page.getByRole('heading',{name:'Alfombra',exact:true})});
 await rug.getByRole('button',{name:'Colocar',exact:true}).click();
 await page.locator('#wearable-pet').selectOption({label:'Curimon uno · 1/2 ocupados'});
 await page.getByRole('button',{name:'Confirmar',exact:true}).click();
 await page.locator('#nav [data-id="creature"]').click();
 await page.locator('.room-display-ceiling [data-room-prop="ceiling-bulb"]').waitFor();
 assert.ok(await page.locator('.room-display-floor [data-room-prop="potted-plant"] svg').isVisible());
 assert.ok(await page.locator('.room-display-ceiling [data-room-prop="ceiling-bulb"] svg').isVisible());
 assert.ok(await page.locator('.room-rug[data-room-prop="rug"] svg').isVisible(),'La alfombra debe representarse como base de la habitación');
 const roomGeometry=await page.evaluate(()=>{
  const stage=document.querySelector('.room-stage').getBoundingClientRect();
  const pet=document.querySelector('.room-character').getBoundingClientRect();
  const rug=document.querySelector('.room-rug').getBoundingClientRect();
  const title=document.querySelector('.pet-title').getBoundingClientRect();
  const plant=document.querySelector('[data-room-prop="potted-plant"]').getBoundingClientRect();
  return {rugCenter:Math.abs((rug.left+rug.right)/2-(stage.left+stage.right)/2),rugUnderPet:rug.top>pet.top+pet.height*.55&&rug.top<pet.bottom+8&&rug.bottom>=pet.bottom-12&&rug.bottom<=pet.bottom+20&&rug.height<=60,rugClearOfTitle:rug.bottom<=title.top,plantAtFloor:plant.bottom>stage.bottom-12,plantOnSide:plant.left>stage.left+stage.width*.55};
 });
 assert.ok(roomGeometry.rugCenter<3,'La alfombra debe quedar centrada');
 assert.ok(roomGeometry.rugUnderPet,'La alfombra debe quedar debajo de los pies del Curimon');
 assert.ok(roomGeometry.rugClearOfTitle,'La alfombra no debe invadir el nombre ni los datos del Curimon');
 assert.ok(roomGeometry.plantAtFloor&&roomGeometry.plantOnSide,'La planta debe apoyar en el suelo y quedar a un lado');
 assert.equal(await page.locator('.room-display-prop').evaluateAll(nodes=>nodes.some(node=>node.textContent.trim().length>0)),false,'La habitación no debe mostrar emojis como decoración');
 const visualDir=resolve(root,'artifacts/room-decor-visual');await mkdir(visualDir,{recursive:true});
 for(const width of [320,390,720]){
  await page.setViewportSize({width,height:850});await page.waitForTimeout(400);
  const clear=await page.evaluate(()=>{const rug=document.querySelector('.room-rug').getBoundingClientRect();const title=document.querySelector('.pet-title').getBoundingClientRect();return rug.bottom<=title.top;});
  assert.ok(clear,'La alfombra no debe invadir el nombre a '+width+' px');
  await page.locator('.hero').screenshot({path:resolve(visualDir,'room-'+width+'.png')});
 }
 await page.setViewportSize({width:320,height:680});
 await page.locator('#nav [data-id="shop"]').click();
 await page.getByRole('button',{name:'Mochila',exact:true}).click();
 await page.getByRole('button',{name:'Cambiar el fondo y ver la decoración'}).click();
 await page.getByRole('button',{name:'← Volver a Tienda y mochila'}).waitFor();
 await page.locator('#nav [data-id="home"]').click();
 await page.getByRole('button',{name:'Colección de Curimon',exact:false}).click();
 await page.getByRole('heading',{name:'Colección de Curimon',exact:true}).waitFor();
 assert.ok(await page.locator('.collection-specimen.is-owned').first().isVisible());
 assert.ok(await page.getByText('Aún no lo tienes',{exact:true}).first().isVisible());
 // Reproduce the mobile screenshot with Bit, in the real test and public entry points.
 for(const preview of [false,true]){
  const fitted=await browser.newContext({viewport:{width:360,height:720}});
  const profile=E.fresh();E.setSchedule(profile,'daily');
  const bit=E.addEgg(profile,'tech','tech-0');Object.assign(bit,{egg:false,name:'Bit',clothes:'headphones'});
  for(const id of ['headphones','sunglasses','helmet','bike-helmet','mask','beanie','rose-glasses','gaming-headphones'])profile.inventory[id]=1;
  const key=preview?'curimon2_preview_evolution_v2':'curimon_evolution_v2';
  await fitted.addInitScript(({key,profile})=>{
   if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(profile));
  },{key,profile});
  await fitted.route('https://firestore.googleapis.com/**',r=>r.abort());
  const mobile=await fitted.newPage();
  await mobile.goto('http://127.0.0.1:'+server.address().port+'/'+(preview?'prueba-2.0/':''));
  await mobile.getByRole('button',{name:'Continuar aventura',exact:true}).click();
  await mobile.locator('#nav [data-id="creature"]').click();
  const piece=id=>mobile.locator('.sprite-body [data-headgear="'+id+'"]').first();
  const cups=await piece('headphones').locator('[data-fit-part="earcup"]').evaluateAll(parts=>parts.map(part=>part.getAttribute('transform')));
  assert.deepEqual(cups,['translate(42 97) scale(1 1)','translate(158 97) scale(-1 1)']);
  assert.equal(await mobile.locator('.sprite-body + .accessory, .accessory').count(),0);
  if(process.env.CURIMON_FIT_SCREENSHOT&&preview){
   await mobile.locator('.sprite-body').first().evaluate(node=>node.closest('svg').parentElement.classList.add('fit-capture'));
   await mobile.locator('.fit-capture').screenshot({path:'/tmp/curimon-bit-auriculares.png'});
  }
  for(const [id,title,zone,tab] of [
   ['beanie','Gorro de lana',null,'Gorros'],['sunglasses','Gafas de sol','eyes','Gafas y máscaras'],
   ['rose-glasses','Gafas de corazón','eyes','Gafas y máscaras'],['gaming-headphones','Auriculares gamer','ears','Cascos y auriculares'],
   ['helmet','Casco','shell','Gorros'],['bike-helmet','Casco de ciclismo','shell','Gorros'],['mask','Máscara de carnaval','eyes','Gafas y máscaras']]){
   await mobile.locator('#nav [data-id="shop"]').click();
   await mobile.getByRole('button',{name:'Mochila',exact:true}).click();
   await mobile.getByRole('button',{name:'Complementos',exact:true}).click();
   const category=mobile.getByRole('button',{name:preview&&tab==='Gafas y máscaras'?'Gafas':tab,exact:true});await category.click();
   assert.equal(await category.getAttribute('aria-pressed'),'true');
   const target=mobile.locator('.tile').filter({has:mobile.getByRole('heading',{name:title,exact:true})});
   const itemSvgCount=await target.locator('svg').count();
   assert.equal(itemSvgCount,1,'Miniatura SVG ausente en '+title+'; HTML del elemento: '+(await target.innerHTML()).slice(0,900));
   await target.getByRole('button',{name:'Equipar',exact:true}).click();
   await mobile.getByRole('button',{name:'Confirmar',exact:true}).click();
   await mobile.locator('#nav [data-id="creature"]').click();
   const fitZone=await piece(id==='beanie'?'wool-beanie':id).getAttribute('data-fit-zone');
    if(zone==='shell')assert.ok(fitZone===null||fitZone==='shell');else assert.equal(fitZone,zone);
   if(id==='beanie')assert.ok(await piece('wool-beanie').isVisible());
   if(id==='helmet'||id==='bike-helmet')assert.ok(await piece(id).isVisible());
   if(id==='sunglasses')assert.ok(await piece('headphones').isVisible());
   if(id==='rose-glasses')assert.equal(await piece('sunglasses').count(),0);
   if(id==='gaming-headphones'){
    assert.equal(await piece('headphones').count(),0);
    assert.ok(await piece('rose-glasses').isVisible());
   }
   if(id==='helmet')assert.ok(await piece('rose-glasses').isVisible());
   if(zone==='eyes'){
    const bounds=await piece(id).locator('[data-fit-part="lens"]').evaluate(lens=>{const b=lens.getBBox();return {x:b.x,y:b.y,bottom:b.y+b.height,right:b.x+b.width}});
    assert.ok(bounds.x<74&&bounds.right>126&&bounds.y<96&&bounds.bottom>96);
   }
   if(process.env.CURIMON_FIT_SCREENSHOT&&preview&&id!=='beanie'){
    await piece(id).evaluate(node=>node.closest('svg').parentElement.classList.add('fit-capture'));
    await mobile.locator('.fit-capture').screenshot({path:'/tmp/curimon-bit-'+id+'.png'});
   }
  }
  await mobile.reload();
  await mobile.getByRole('button',{name:'Continuar aventura',exact:true}).click();
  await mobile.locator('#nav [data-id="creature"]').click();
  for(const id of ['bike-helmet','mask'])await piece(id).waitFor();
  await fitted.close();
 }
 console.log('Tienda y Mochila en Chromium: filtros por accesorio, compra con 500 monedas, uso desde tienda/mochila, miniaturas, decoración y navegación.');
}finally{await browser?.close();server.close()}
