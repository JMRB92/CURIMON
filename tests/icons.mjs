// Verify the exact four source PNGs, not just their dimensions.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const hashes={
192:'530c61bd4405fd8c7ebcdd50e023c0ed1af8dcbe0d7914788cbb44c297fae524',
512:'23aafb52590eed26dda22757e11a7f749648d3c250e87ef0de397c121a647f1d',
180:'d8525ce35233ccf323133aab2728f58f69faa51cb74dc1e8b5a18645ed2a1dd3',
32:'90dd6eb503fb638743c2282ae603b23f231b5b19968fcc3c52c7fca96f15bfd0'
};
for(const [size,hash] of Object.entries(hashes)){
 const path='assets/icon-'+size+'.png',bytes=readFileSync(path);
 assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a',path);
 assert.equal(bytes.readUInt32BE(16),Number(size),path);
 assert.equal(bytes.readUInt32BE(20),Number(size),path);
 assert.equal(createHash('sha256').update(bytes).digest('hex'),hash,path+' debe coincidir exactamente con el PNG oficial');
}
const m=JSON.parse(readFileSync('manifest.webmanifest','utf8')),html=readFileSync('index.html','utf8'),sw=readFileSync('sw.js','utf8');
assert.equal(m.name,'CURIMON');assert.equal(m.short_name,'CURIMON');assert.equal(m.id,'./');assert.equal(m.start_url,'./');assert.equal(m.scope,'./');
assert.equal(m.background_color,'#d1eadc');
for(const size of [192,512]){
 const icon=m.icons.find(i=>i.src==='assets/launch-icon-'+size+'-r155.png');
 assert.equal(icon?.sizes,size+'x'+size);
 assert.equal(icon?.type,'image/png');
 assert.ok(icon.purpose.split(' ').includes('any'));
 if(size===512)assert.ok(icon.purpose.split(' ').includes('maskable'));
 const bytes=readFileSync(icon.src);
 assert.equal(bytes.readUInt32BE(16),size);
 assert.equal(bytes.readUInt32BE(20),size);
 assert.ok(sw.includes('./'+icon.src));
}
assert.ok(sw.includes('./manifest.webmanifest?v=r155'));
assert.match(html,/rel="apple-touch-icon" sizes="180x180" href="assets\/icon-180\.png"/);
assert.match(html,/rel="icon" type="image\/png" sizes="32x32" href="assets\/icon-32\.png"/);
for(const size of [192,512,180,32])assert.ok(sw.includes('./assets/icon-'+size+'.png'));
console.log('Cuatro iconos oficiales: SHA-256, dimensiones, nombre y referencias PWA correctos.');
