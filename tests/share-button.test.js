import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const html = read('index.html');
const app = read('js/app.js');
const css = read('style.css');
const sw = read('sw.js');

test('CURIMON muestra un botón accesible para compartir desde el encabezado', () => {
  assert.match(html, /data-act="shareApp"/);
  assert.match(html, /aria-label="Compartir CURIMON"/);
  assert.match(html, /class="share-icon"/);
  assert.match(css, /\.share-icon/);
});

test('compartir utiliza Web Share y dispone de alternativas sin exponer datos de partida', () => {
  assert.ok(app.includes('navigator.share(shareData)'));
  assert.ok(app.includes('if(navigator.clipboard?.writeText)'));
  assert.ok(app.includes('await navigator.clipboard.writeText(shareUrl)'));
  assert.ok(app.includes("new URL('./',window.location.href)"));
  assert.doesNotMatch(app.slice(app.indexOf("case'shareApp':"), app.indexOf("case'missionFilter':")), /state\.(?:pets|coins|profile|stats)/);
});

test('la versión de caché PWA incluye los recursos actualizados', () => {
  assert.match(html, /style\.css\?v=curimon-room-objects-r181/);
  assert.match(html, /js\/app\.js\?v=curimon-room-objects-r181/);
  assert.match(sw, /curimon-local-bank-v2\.0\.20-curimon-room-objects-r181/);
  assert.match(sw, /\.\/js\/app\.js\?v=curimon-room-objects-r181/);
  assert.match(sw, /\.\/js\/art\.js\?v=curimon-room-objects-r181/);
  assert.match(sw, /\.\/style\.css\?v=curimon-room-objects-r181/);
});
