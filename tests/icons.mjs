// Verify the exact four source PNGs, not just their dimensions.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const hashes={
192:'94b4405deddc794911885cde1be73cafc8627d3da7f91b6e56e76193a7f352b3',
512:'97067717db3334b4fdd010f2aabfcea8114f0084a924730a0534cc4c6f3a0866',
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
 const src='assets/icon-'+size+'.png?v=r156';
 const icon=m.icons.find(i=>i.src===src);
 assert.equal(icon?.sizes,size+'x'+size);
 assert.equal(icon?.type,'image/png');
 assert.equal(icon?.purpose,'any');
 assert.ok(sw.includes('./'+src));
}
assert.ok(m.icons.some(i=>i.sizes==='512x512'&&i.purpose==='maskable'));
assert.match(html,/rel="manifest" href="manifest\.webmanifest"/);
assert.ok(sw.includes('"./manifest.webmanifest"'));
assert.match(html,/rel="apple-touch-icon" sizes="180x180" href="assets\/icon-180\.png"/);
assert.match(html,/rel="icon" type="image\/png" sizes="32x32" href="assets\/icon-32\.png"/);
for(const size of [192,512,180,32])assert.ok(sw.includes('./assets/icon-'+size+'.png'));
console.log('Cuatro iconos oficiales: SHA-256, dimensiones, nombre y referencias PWA correctos.');
