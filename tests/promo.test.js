import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizePromoCode,promoFor} from '../js/promos.js';

test('CURIMON2.0 entrega exactamente 500 monedas y admite espacios/mayúsculas',()=>{
  assert.equal(normalizePromoCode('  curimon2.0 '),'CURIMON2.0');
  assert.deepEqual(promoFor(' curimon2.0 '),{id:'CURIMON2_0',coins:500});
});
test('Los códigos desconocidos no conceden monedas',()=>{
  assert.equal(promoFor(''),null);
  assert.equal(promoFor('CURIMON2'),null);
  assert.equal(promoFor('CURIMON3.0'),null);
});
