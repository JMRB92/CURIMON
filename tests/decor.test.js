import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../js/engine.js';
import {items} from '../js/catalog.js';
import {roomDecorCatalog,decorZone,headgearIds} from '../js/customization.js';

function setup() {
 const s=E.fresh();E.setSchedule(s,'daily');s.coins=200;
 const a=E.addEgg(s,'nature','nature-0');Object.assign(a,{egg:false,name:'Primero'});
 const b={...a,id:a.id+'-2',name:'Segundo',needs:E.freshNeeds(),reserve:true};
 s.pets.push(b);
 for(const id of Object.values(roomDecorCatalog).flat())s.inventory[id]=1;
 return {s,a,b};
}
test('todos los adornos están clasificados por zona y los diez gorritos siguen identificables',()=>{
 const ids=Object.values(roomDecorCatalog).flat();
 assert.equal(ids.length,53);
 assert.equal(new Set(ids).size,53);
 assert.equal(roomDecorCatalog.floor.length,39);
 assert.equal(roomDecorCatalog.wall.length,6);
 assert.equal(roomDecorCatalog.ceiling.length,8);
 for(const [zone,list] of Object.entries(roomDecorCatalog)){
  for(const id of list){assert.equal(decorZone(id),zone);assert.equal(items.find(i=>i.id===id)?.type,'decor');}
 }
 assert.equal(new Set(headgearIds).size,10);
});
test('dos huecos por zona (suelo, pared y techo) y un solo propietario por adorno',()=>{
 const {s,a,b}=setup();
 const [lamp,star,thirdLamp]=roomDecorCatalog.ceiling;
 const [wall1,wall2,thirdWall]=roomDecorCatalog.wall;
 const [pot,rug,thirdFloor]=roomDecorCatalog.floor;
 for(const id of [lamp,star,pot,rug,wall1,wall2])assert.ok(E.placeDecor(s,id,a.id));
 assert.deepEqual(E.roomDecorations(a,'ceiling'),[lamp,star]);
 assert.deepEqual(E.roomDecorations(a,'wall'),[wall1,wall2]);
 assert.deepEqual(E.roomDecorations(a,'floor'),[pot,rug]);
 assert.equal(E.placeDecor(s,thirdWall,a.id),false);
 assert.equal(E.placeDecor(s,thirdLamp,a.id),false);
 assert.equal(E.placeDecor(s,thirdFloor,a.id),false);
 assert.equal(E.placeDecor(s,lamp,b.id),false);
 assert.ok(E.removeDecor(s,lamp));
 assert.ok(E.placeDecor(s,lamp,b.id));
 assert.equal(E.decorOwner(s,lamp).id,b.id);
 assert.equal(s.inventory[lamp],1);
});
test('una partida antigua no pierde compras al redistribuir adornos duplicados o sin hueco',()=>{
 let {s,a,b}=setup();
 const [pot,rug,basket]=roomDecorCatalog.floor;
 const [lamp]=roomDecorCatalog.ceiling;
 const [wallItem]=roomDecorCatalog.wall;
 a.roomItems=[pot,rug,basket,lamp,wallItem];b.roomItems=[lamp];s.active=a.id;
 s=E.normalize(JSON.parse(JSON.stringify(s)));
 assert.deepEqual(E.roomDecorations(s.pets[0],'floor'),[pot,rug]);
 assert.deepEqual(E.roomDecorations(s.pets[0],'ceiling'),[lamp]);
 assert.deepEqual(E.roomDecorations(s.pets[0],'wall'),[wallItem]);
 assert.equal(E.decorOwner(s,lamp).id,a.id);
 assert.ok(s.pets[1].roomItems.length===0);
 assert.equal(s.inventory[basket],1);
 assert.equal(s.inventory[lamp],1);
});
