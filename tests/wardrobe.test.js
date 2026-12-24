import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../js/engine.js';
import {items,families} from '../js/catalog.js';
import {headgearIds,headgearSkin,wearableSlot,glassesStyles,audioStyles} from '../js/customization.js';
import {creatureArt,headgearThumbnail} from '../js/art.js';

function setup(){
 const s=E.fresh();E.setSchedule(s,'daily');s.coins=600;
 const a=E.addEgg(s,'nature','nature-0');Object.assign(a,{egg:false,name:'Primero'});
 const b={...a,id:a.id+'-2',name:'Segundo',needs:E.freshNeeds(),reserve:true};
 s.pets.push(b);
 return {s,a,b};
}
test('hay diez accesorios distintos, se compran una vez y siguen en stock al equiparlos',()=>{
 const {s,a,b}=setup();
 assert.equal(new Set(headgearIds).size,10);
 assert.deepEqual(new Set(items.filter(i=>i.type==='care').map(i=>i.need)),new Set(['food','water','joy','energy','health']));
 for(const id of headgearIds){
  const item=items.find(i=>i.id===id);
  assert.equal(item.type,'clothes');
  const before=s.coins;
  assert.ok(E.buy(s,id));assert.equal(s.coins,before-item.price);
  assert.equal(E.buy(s,id),false);assert.equal(s.coins,before-item.price);
  assert.ok(E.equipWearable(s,id,a.id));
  assert.equal(E.equipWearable(s,id,b.id),false);
  assert.equal(E.wearableOwner(s,id).id,a.id);
  assert.ok(E.unequipWearable(s,id));
  assert.ok(E.equipWearable(s,id,b.id));
  assert.equal(E.wearableOwner(s,id).id,b.id);
  assert.equal(s.inventory[id],1);
  assert.ok(E.unequipWearable(s,id));
 }
});
test('una compra con 500 monedas funciona y el saldo solo se descuenta una vez',()=>{
 const {s}=setup();s.coins=500;
 assert.equal(E.buy(s,'wc-plunger'),true);assert.equal(s.coins,475);
 assert.equal(E.buy(s,'wc-plunger'),false);assert.equal(s.coins,475);
 s.coins=0;assert.equal(E.buy(s,'cowboy-hat'),false);assert.equal(s.coins,0);
});

test('el armario corrige duplicados de partidas anteriores sin quitar el objeto ni cobrar',()=>{
 let {s,a,b}=setup();
 s.inventory.cap=2;a.clothes=b.clothes='cap';s.active=b.id;
 const coins=s.coins;
 s=E.normalize(JSON.parse(JSON.stringify(s)));
 assert.equal(s.inventory.cap,1);assert.equal(s.coins,coins);
 assert.deepEqual(s.pets.map(x=>x.clothes),[null,'cap']);
});
test('cada gorrito tiene SVG propio sobre el Curimon nacido, no sobre un huevo',()=>{
 const {a}=setup(), family=families.find(x=>x.id===a.family);
 const rendered=headgearIds.map(id=>creatureArt(a,family,1,'Cría','',headgearSkin(id)));
 assert.equal(new Set(rendered).size,10);
 const egg={...a,egg:true};
 assert.equal(creatureArt(egg,family,1,'Huevo','',headgearIds[0]),creatureArt(egg,family,1,'Huevo',''));
});

test('un gorro, unas gafas y unos auriculares se conservan juntos al guardar y cambiar una pieza',()=>{
 let {s,a,b}=setup();
 s.inventory.cap=1;a.clothes='cap'; // save from before outfits
 s=E.normalize(JSON.parse(JSON.stringify(s)));
 a=s.pets.find(x=>x.id===a.id);
 assert.deepEqual(E.equippedWearables(a),['cap']);
 for(const id of ['round-glasses','gaming-headphones','ski-goggles','bike-helmet']){
  assert.ok(E.buy(s,id));assert.ok(E.equipWearable(s,id,a.id));
  assert.equal(E.equipWearable(s,id,b.id),false);
 }
 s=E.normalize(JSON.parse(JSON.stringify(s)));a=s.pets.find(x=>x.id===a.id);
 assert.deepEqual(E.equippedWearables(a),['gaming-headphones','ski-goggles','bike-helmet']);
 assert.equal(E.wearableOwner(s,'round-glasses'),null);
 assert.equal(s.inventory['round-glasses'],1);
 assert.ok(E.equipWearable(s,'round-glasses',b.id));
 const family=families.find(x=>x.id===a.family);
 const rendered=creatureArt(a,family,1,'Cría','','',E.equippedWearables(a).map(id=>({id:headgearSkin(id)})));
 for(const id of ['gaming-headphones','ski-goggles','bike-helmet'])assert.ok(rendered.includes('data-headgear="'+id+'"'));
 assert.ok(E.unequipWearable(s,'ski-goggles'));
 assert.deepEqual(E.equippedWearables(a),['gaming-headphones','bike-helmet']);
});
test('hay cuatro gafas y tres opciones de audio, todas con dibujo propio',()=>{
 for(const [styles,slot] of [[glassesStyles,'eyes'],[audioStyles,'audio']]){
  assert.equal(Object.keys(styles).length,slot==='eyes'?4:3);
  const pictures=Object.keys(styles).map(id=>{
   assert.equal(items.filter(x=>x.id===id&&x.type==='clothes').length,1);
   assert.equal(wearableSlot(id),slot);
   return headgearThumbnail(id);
  });
  assert.equal(new Set(pictures).size,Object.keys(styles).length);
  assert.ok(pictures.every(x=>x.startsWith('<svg')));
 }
});

test('los cuernos y adornos de cabeza se mantienen dentro del lienzo y usan ilustración vectorial',()=>{
 const {a}=setup(),family=families.find(x=>x.id===a.family);
 const horns=creatureArt(a,family,1,'Cría','','ibex-horns');
 assert.match(horns,/viewBox="0 -18 200 198"/);
 assert.ok(horns.includes('data-headgear="ibex-horns"'));
 for(const id of ['wizard','graduate','bow','flower','star','leaf']){
  const svg=creatureArt(a,family,1,'Cría','',id);
  assert.ok(svg.includes('data-headgear="'+id+'"'),'Ilustración vectorial ausente: '+id);
 }
});

test('todo el inventario de ropa tiene una categoría única y los artículos clásicos están bien clasificados',()=>{
 const clothes=items.filter(item=>item.type==='clothes');
 assert.ok(clothes.length>0);
 for(const item of clothes){
  const slot=wearableSlot(item.id);
  assert.ok(['hats','eyes','audio','clothing','ornaments','bags'].includes(slot),'Accesorio sin categoría válida: '+item.id);
  assert.equal(clothes.filter(other=>other.id===item.id).length,1,'El artículo debe aparecer una sola vez en el catálogo: '+item.id);
 }
 for(const id of ['hat','crown','cap','beanie','wizard','graduate','party','ibex-horns','wc-plunger','cowboy-hat','french-beret','bucket-hat','explorer-hat'])assert.equal(wearableSlot(id),'hats',id);
 for(const id of ['glasses','sunglasses','round-glasses','study-glasses','rose-glasses','ski-goggles','mask'])assert.equal(wearableSlot(id),'eyes',id);
 for(const id of ['headphones','gaming-headphones','sport-headphones','wireless-earbuds'])assert.equal(wearableSlot(id),'audio',id);
 for(const id of ['helmet','bike-helmet'])assert.equal(wearableSlot(id),'hats',id);
 for(const id of ['backpack','schoolbag'])assert.equal(wearableSlot(id),'bags',id);
 for(const id of ['scarf','sports','kimono','coat','dress','shirt','boots','sneakers'])assert.equal(wearableSlot(id),'clothing',id);
 for(const id of ['bow','flower','star','leaf','ribbon','medal','butterfly','rainbow','moon','sun','planet','gem','music','science','compassBadge','artBadge','natureBadge','bookBadge','heart','snow','clover','sailor','lightning'])assert.equal(wearableSlot(id),'ornaments',id);
});
