import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {promoFor,normalizePromoCode,PROMO_CODES} from '../js/promos.js';

const source=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const online=source('js/online.js');
const app=source('js/app.js');
const rules=source('firestore.spark.rules');

test('FELIZ2027 entrega exactamente 500 monedas y normaliza mayúsculas',()=>{
  assert.equal(normalizePromoCode('  feliz2027  '),'FELIZ2027');
  assert.deepEqual(promoFor(' feliz2027 '),{id:'FELIZ2027',coins:500});
  assert.deepEqual(PROMO_CODES,{FELIZ2027:{id:'FELIZ2027',coins:500}});
  assert.equal(promoFor('CURIMON2.0'),null);
  assert.equal(promoFor('INVENTADO'),null);
});

test('el canje usa UID de Firebase y un documento único por cuenta y código',()=>{
  assert.match(online,/doc\(s\.db,'curimonAccounts',owner,'promoClaims',promo\.id\)/);
  assert.match(online,/s\.f\.runTransaction\(s\.db,async tx=>\{/);
  assert.match(online,/const existing=await tx\.get\(ref\)/);
  assert.match(online,/if\(existing\.exists\(\)\)return existing\.data\(\)\?\.device===device\?'recovered':'used'/);
  assert.match(online,/tx\.set\(ref,\{code,coins:promo\.coins,device,claimedAt:s\.f\.serverTimestamp\(\)\}\)/);
  assert.match(online,/user\?\.uid!==owner/);
});

test('las reglas Firestore exigen Google verificado y bloquean segundo canje',()=>{
  assert.match(rules,/function sparkOwner\(uid\)[\s\S]*?request\.auth\.uid == uid[\s\S]*?sign_in_provider == 'google\.com'[\s\S]*?email_verified == true/);
  assert.match(rules,/match \/curimonAccounts\/\{uid\}\/promoClaims\/\{claimId\}/);
  assert.match(rules,/allow get: if sparkOwner\(uid\);\s*allow list: if false;/);
  assert.match(rules,/allow create: if sparkOwner\(uid\) && claimId == 'FELIZ2027'[\s\S]*?request\.resource\.data\.code == 'FELIZ2027'[\s\S]*?request\.resource\.data\.coins == 500/);
  assert.match(rules,/allow update, delete: if false;/);
});

test('la interfaz abona monedas solo tras confirmar el canje y conserva el historial local',()=>{
  assert.match(app,/const result=await online\.redeemPromo\(code,state\.promoDevice\)/);
  assert.match(app,/state\.promoClaims\[promo\.id\]=\[\.\.\.accounts,result\.uid\]/);
  assert.match(app,/if\(accounts\.includes\(result\.uid\)\)/);
  assert.match(app,/state\.coins\+=promo\.coins/);
  assert.match(app,/state\.promoPending=promo\.id/);
});

test('un segundo canje muestra en el diálogo el mensaje de código ya canjeado',()=>{
  assert.match(app,/if\(result\.alreadyClaimed\)\{delete state\.promoPending;await S\.save\(state\);throw Error\('Este código ya se ha canjeado en esta cuenta\.'\);\}/);
  assert.match(app,/status\.textContent=error\.message\|\|'No se pudo canjear el código\.'/);
  assert.match(app,/status\.hidden=false/);
});
