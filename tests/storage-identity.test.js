import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const storage=readFileSync(new URL('../js/storage.js',import.meta.url),'utf8');
const catalog=readFileSync(new URL('../js/catalog.js',import.meta.url),'utf8');
const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');

test('CURIMON checks application identity before accepting IndexedDB',()=>{
  assert.match(storage,/const APP_ID='CURIMON'/);
  assert.match(storage,/__curimon_storage_identity__/);
  assert.match(storage,/identity\\.app!==APP_ID/);
  assert.match(storage,/identity\\.database!==KEY/);
  assert.match(storage,/keys\\.some\\(key=>key!=='game'&&key!==IDENTITY_KEY\\)/);
  assert.match(storage,/game!==null&&!valid\\(game\\)/);
});

test('CURIMON refuses storage access outside its GitHub Pages path',()=>{
  assert.match(storage,/location\\.hostname==='jmrb92\\.github\\.io'/);
  assert.ok(storage.includes("location.pathname!=='/CURIMON'")&&storage.includes("startsWith('/CURIMON/')"));
});

test('IndexedDB open errors cannot silently fall back to an older mirror',()=>{
  const load=storage.slice(storage.indexOf('export async function load'),storage.indexOf('export function save'));
  assert.match(load,/const opened=await open\\(\\)/);
  assert.doesNotMatch(load,/try\\s*\\{\\s*db=await open/);
});

test('writes require a validated load and matching database identity',()=>{
  assert.match(storage,/if\\(!readyForWrites\\)/);
  assert.match(storage,/if\\(!valid\\(copy\\)\\)/);
  assert.match(storage,/marker\\.app!==APP_ID/);
  assert.ok(storage.indexOf('await transactionDone(tx)')<storage.indexOf('localStorage.setItem(KEY'));
});

test('no destructive storage operations are introduced',()=>{
  assert.doesNotMatch(storage,/indexedDB\\.deleteDatabase|localStorage\\.clear|localStorage\\.removeItem|objectStore\\([^)]*\\)\\.clear\\(/);
});

test('visible version and PWA cache are advanced together',()=>{
  assert.match(catalog,/export const VERSION='1\\.9\\.3'/);
  assert.match(sw,/curimon-local-bank-v2\\.0\\.19-storage-identity-r179/);
});
