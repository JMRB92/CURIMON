import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../js/engine.js';
import {items} from '../js/catalog.js';

test('FELIZ2027 entrega 500 monedas y queda registrado en la partida',()=>{
  const s=E.fresh();
  const result=E.redeemPromoCode(s,' feliz2027 ');
  assert.equal(result.ok,true);
  assert.equal(s.coins,500);
  assert.deepEqual(result.reward,{coins:500,items:[]});
  assert.equal(s.promoCodesRedeemed.length,1);
  assert.equal(s.promoCodesRedeemed[0].code,'FELIZ2027');
});

test('Un código promocional no puede canjearse dos veces, tampoco cambiando mayúsculas',()=>{
  const s=E.fresh();
  assert.equal(E.redeemPromoCode(s,'FELIZ2027').ok,true);
  const coins=s.coins;
  const result=E.redeemPromoCode(s,'feliz2027');
  assert.equal(result.ok,false);
  assert.equal(s.coins,coins);
  assert.equal(s.promoCodesRedeemed.length,1);
});

test('Los códigos desconocidos y caducados no modifican la partida',()=>{
  const s=E.fresh();
  const before=JSON.stringify(s);
  assert.equal(E.redeemPromoCode(s,'NOEXISTE').ok,false);
  assert.equal(JSON.stringify(s),before);
  const expired={CADUCADO:{endsAt:'2020-01-01T00:00:00.000Z',reward:{coins:99,items:[]}}};
  assert.equal(E.redeemPromoCode(s,'CADUCADO',Date.parse('2021-01-01T00:00:00.000Z'),expired).ok,false);
  assert.equal(s.coins,0);
  assert.deepEqual(s.promoCodesRedeemed,[]);
});

test('Los paquetes promocionales entregan varios objetos directamente a la mochila',()=>{
  const s=E.fresh(),care=items.find(item=>item.type==='care'),decor=items.find(item=>item.type==='decor');
  const codes={PAQUETE:{reward:{coins:25,items:[{id:care.id,quantity:2},{id:decor.id,quantity:1}]}}};
  const result=E.redeemPromoCode(s,'PAQUETE',Date.now(),codes);
  assert.equal(result.ok,true);
  assert.equal(s.coins,25);
  assert.equal(s.inventory[care.id],2);
  assert.equal(s.inventory[decor.id],1);
  assert.deepEqual(s.promoCodesRedeemed[0].reward.items,[{id:care.id,quantity:2},{id:decor.id,quantity:1}]);
});

test('La validación rechaza recompensas inválidas sin consumir el código',()=>{
  const s=E.fresh();
  const invalid={ROTO:{reward:{coins:100,items:[{id:'no-existe',quantity:1}]}}};
  assert.equal(E.redeemPromoCode(s,'ROTO',Date.now(),invalid).ok,false);
  assert.equal(s.coins,0);
  assert.deepEqual(s.promoCodesRedeemed,[]);
});

test('Las partidas antiguas migran sin perder datos y reciben el historial promocional vacío',()=>{
  const old=E.fresh();
  old.coins=321;
  old.promoCodesRedeemed=undefined;
  const loaded=E.normalize(JSON.parse(JSON.stringify(old)));
  assert.equal(loaded.coins,321);
  assert.deepEqual(loaded.promoCodesRedeemed,[]);
  const redeemed=E.redeemPromoCode(loaded,'FELIZ2027');
  assert.equal(redeemed.ok,true);
  const restored=E.normalize(JSON.parse(JSON.stringify(loaded)));
  assert.equal(restored.coins,821);
  assert.equal(restored.promoCodesRedeemed.length,1);
  assert.equal(E.redeemPromoCode(restored,'FELIZ2027').ok,false);
});
