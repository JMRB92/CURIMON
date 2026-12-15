import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';

for(const prefix of ['', 'prueba-2.0/']){
 test('la PWA tiene todos los módulos de arranque en caché: '+(prefix||'estable'),()=>{
  const base=new URL('../'+prefix,import.meta.url);
  const read=path=>readFileSync(new URL(path,base),'utf8');
  const files=new Set(JSON.parse(read('sw.js').match(/const FILES=(\[.*?\]);/)[1]));
  const html=read('index.html');
  const {1:entry}=html.match(/type="module" src="([^"]+)"/);
  const {1:style}=html.match(/rel="stylesheet" href="([^"]+)"/);
  assert.ok(files.has('./'+style));
  assert.ok(files.has('./index.html'));
  for(const name of files)assert.ok(existsSync(new URL(name,base)),name+' existe');
  const visited=new Set(),pending=[new URL(entry,'https://pwa.test/')];
  while(pending.length){
   const url=pending.pop(),path='.'+url.pathname+url.search;
   if(visited.has(path))continue;
   visited.add(path);
   assert.ok(files.has(path),path+' debe estar listo antes de quedarse sin conexión');
   const js=read(url.pathname.slice(1));
   for(const match of js.matchAll(/(?:\bfrom\s*|\bimport\s*(?:\(\s*)?)['"](\.[^'"]+)['"]/g))pending.push(new URL(match[1],url));
  }
 });
}
