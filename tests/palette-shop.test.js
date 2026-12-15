import test from 'node:test';
import assert from 'node:assert/strict';
import {palettes,canEquipPalette,buyPalette} from '../js/customization.js';
import * as E from '../js/engine.js';

test('Los cinco colores antiguos siguen gratis y conservan sus posiciones',()=>{
 const state=E.fresh();
 assert.deepEqual(palettes.slice(0,5).map(p=>p.name),['Clásica','Aurora','Sol','Menta','Coral']);
 for(let i=0;i<5;i++){
  assert.equal(canEquipPalette(state,1+i*2,i),true);
  assert.equal(canEquipPalette(state,i*2,i),false);
  assert.equal(buyPalette(state,i),false);
 }
});

test('El color pagado es permanente, no se recompra y no afecta a XP ni necesidades',()=>{
 const state=E.fresh();E.setSchedule(state,'daily');
 const pet=E.addEgg(state,'nature');pet.egg=false;
 state.coins=20;
 const index=palettes.findIndex(p=>p.id==='bruma');
 assert.equal(canEquipPalette(state,100,index),false);
 assert.equal(buyPalette(state,index),true);
 assert.equal(state.coins,0);
 assert.equal(buyPalette(state,index),false);
 const before=JSON.stringify([pet.xp,pet.needs]);
 pet.variant=index;
 const loaded=E.normalize(JSON.parse(JSON.stringify(state)));
 assert.equal(loaded.pets[0].variant,index);
 assert.equal(canEquipPalette(loaded,1,index),true);
 assert.equal(loaded.inventory['palette:bruma'],1);
 assert.equal(JSON.stringify([loaded.pets[0].xp,loaded.pets[0].needs]),before);
 state.coins=50;state.settings.paused=true;
 assert.equal(buyPalette(state,palettes.findIndex(p=>p.id==='noche')),false);
 assert.equal(state.coins,50);
});
