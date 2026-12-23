import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const css=read('style.css');
const art=read('js/art.js');

test('las ilustraciones de habitación usan su viewBox sin ampliación interna',()=>{
  const start=art.indexOf('export function roomObjectThumbnail');
  const end=art.indexOf('\n}',start);
  const renderer=art.slice(start,end);
  assert.match(renderer,/const scale=1;/);
  assert.match(renderer,/overflow="hidden"/);
  assert.doesNotMatch(renderer,/scale\(1\.32\)/);
});

test('la habitación limita altura, tamaño de adornos y SVG a sus contenedores',()=>{
  const fit=css.slice(css.indexOf('/* R177: ilustraciones de habitación'));
  assert.match(fit,/height:clamp\(245px,65vw,290px\)/);
  assert.match(fit,/overflow:hidden/);
  assert.match(fit,/width:clamp\(44px,13vw,58px\)/);
  assert.match(fit,/width:82%/);
  assert.match(fit,/room-character[\s\S]*?translate:-50% -50%/);
});

test('las miniaturas de tienda y mochila no desbordan su caja',()=>{
  const fit=css.slice(css.indexOf('/* R177: ilustraciones de habitación'));
  assert.match(fit,/\.tile-art \.object-svg[\s\S]*?overflow:hidden!important/);
  assert.match(fit,/\.store-headgear svg/);
});
