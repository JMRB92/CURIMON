import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizePromoCode,promoFor} from '../js/promos.js';

test('FELIZ2027 entrega exactamente 500 monedas y admite espacios/mayúsculas',()=>{
  assert.equal(normalizePromoCode('  feliz2027 '),'FELIZ2027');
  assert.deepEqual(promoFor(' feliz2027 '),{id:'FELIZ2027',coins:500});
});
test('Los códigos desconocidos no conceden monedas',()=>{
  assert.equal(promoFor(''),null);
  assert.equal(promoFor('CURIMON2.0'),null);
  assert.equal(promoFor('INVENTADO'),null);
});
