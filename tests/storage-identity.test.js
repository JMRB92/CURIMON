import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const storage=readFileSync(new URL('../js/storage.js',import.meta.url),'utf8');
const catalog=readFileSync(new URL('../js/catalog.js',import.meta.url),'utf8');
const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');

test('CURIMON checks application identity before accepting IndexedDB',()=>{
  assert.ok(storage.includes("const APP_ID='CURIMON'"));
  assert.ok(storage.includes('__curimon_storage_identity__'));
  assert.ok(storage.includes('identity.app!==APP_ID'));
  assert.ok(storage.includes('identity.database!==KEY'));
  assert.ok(storage.includes("key!=='game'&&key!==IDENTITY_KEY"));
  assert.ok(storage.includes('game!==null&&!valid(game)'));
});

test('CURIMON refuses storage access outside its GitHub Pages path',()=>{
  assert.ok(storage.includes("location.hostname==='jmrb92.github.io'"));
  assert.ok(storage.includes("location.pathname!=='/CURIMON'"));
  assert.ok(storage.includes("startsWith('/CURIMON/')"));
});

test('IndexedDB open errors cannot silently fall back to an older mirror',()=>{
  const load=storage.slice(storage.indexOf('export async function load'),storage.indexOf('export function save'));
  assert.ok(load.includes('const opened=await open()'));
  assert.ok(!load.includes('catch{}'));
});

test('writes require a validated load and matching database identity',()=>{
  assert.ok(storage.includes('if(!readyForWrites||!identityVerified)'));
  assert.ok(storage.includes('if(!valid(copy))'));
  assert.ok(storage.includes('marker.app!==APP_ID'));
  const save=storage.slice(storage.indexOf('export function save'),storage.indexOf('export function download'));
  assert.ok(save.includes('!identityVerified'));
  assert.ok(save.indexOf('localStorage.setItem(KEY')<save.indexOf('await transactionDone(tx)'));
  assert.ok(storage.includes('if(recoveryBlocked)throw Error'));
});

test('no destructive storage operations are introduced',()=>{
  for(const operation of ['indexedDB.deleteDatabase','localStorage.clear','localStorage.removeItem','.clear()'])assert.ok(!storage.includes(operation));
  assert.ok(!sw.includes('caches.delete('));
});

test('visible version and PWA cache are advanced together',()=>{
  assert.ok(catalog.includes("export const VERSION='1.9.3'"));
  assert.ok(sw.includes('curimon-local-bank-v2.0.19-storage-identity-r179'));
});
