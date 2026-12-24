import test from 'node:test';
import assert from 'node:assert/strict';
import {items} from '../js/catalog.js';
import {roomDecorCatalog,decorZone,wearableCategories,wearableSlot} from '../js/customization.js';
import {creatureArt,roomObjectThumbnail} from '../js/art.js';
import {families} from '../js/catalog.js';

test('cada decoración pertenece a una única zona y tiene ficha de tienda',()=>{
 const ids=Object.values(roomDecorCatalog).flat();
 assert.equal(ids.length,53);
 assert.equal(new Set(ids).size,ids.length);
 for(const id of ids){
  assert.equal(decorZone(id),Object.entries(roomDecorCatalog).find(([,list])=>list.includes(id))?.[0]);
  assert.equal(items.filter(item=>item.id===id&&item.type==='decor').length,1,id+' debe tener una única ficha decorativa');
 }
});
test('cada accesorio de ropa tiene una única categoría visible',()=>{
 const categories=new Set(wearableCategories.map(([id])=>id));
 assert.deepEqual([...categories],['hats','eyes','audio','clothing','ornaments','bags']);
 for(const item of items.filter(item=>item.type==='clothes')){
  assert.ok(categories.has(wearableSlot(item.id)),item.id+' debe tener categoría');
  assert.equal(items.filter(other=>other.id===item.id&&other.type==='clothes').length,1,item.id+' no debe duplicarse en la tienda');
 }
});

test('alfombra, plantas y lámparas tienen ilustraciones diferenciadas y la bufanda queda bajo la cara',()=>{
 assert.notEqual(roomObjectThumbnail('plant'),roomObjectThumbnail('potted-plant'));
 assert.notEqual(roomObjectThumbnail('lamp'),roomObjectThumbnail('ceiling-bulb'));
 assert.match(roomObjectThumbnail('rug'),/ellipse cx="65" cy="52"/);
 const pet={egg:false,family:'nature',species:'nature-0',needs:{},level:1};
 const family=families.find(x=>x.id==='nature');
 const svg=creatureArt(pet,family,1,'Cría','','',[{id:'scarf'}]);
 assert.match(svg,/data-wearable="scarf"[\s\S]*M53 128/);
});
