import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const storage = readFileSync(new URL('../js/storage.js', import.meta.url), 'utf8');
const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');

test('CURIMON IndexedDB and localStorage share only the CURIMON save identity', () => {
  assert.match(storage, /const KEY='curimon_evolution_v2'/);
  assert.match(storage, /indexedDB\.open\(KEY,1\)/);
  assert.match(storage, /localStorage\.getItem\(KEY\)/);
  assert.match(storage, /localStorage\.setItem\(KEY,/);
  assert.match(storage, /v\.schema===2&&Array\.isArray\(v\.pets\)/);
});

test('CURIMON service worker checks its own registered path', () => {
  assert.match(sw, /url\.href\.startsWith\(self\.registration\.scope\)/);
  assert.match(sw, /url\.origin!==self\.location\.origin/);
});

test('CURIMON cache reads use its own named cache and cleanup prefix', () => {
  assert.match(sw, /const CACHE='curimon-local-/);
  assert.match(sw, /caches\.open\(CACHE\)/);
  assert.match(sw, /k\.startsWith\('curimon-local-'\)/);
  assert.doesNotMatch(sw, /\bcaches\.match\s*\(/);
});

test('no database deletion or global browser-storage reset exists', () => {
  assert.doesNotMatch(storage, /indexedDB\.deleteDatabase|localStorage\.clear\s*\(|sessionStorage\.clear\s*\(/);
});
