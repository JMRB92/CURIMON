import test from 'node:test';
import assert from 'node:assert/strict';
import {duelProfile} from '../js/duel-profile.js';
import {validTrainedBuild,damage} from '../js/duel-rules.js';
import {duelInvite,duelInviteCode,duelQR} from '../js/duel-invite.js';

const fields=['attack','defense','life'];
test('Perfil del huevo: estable, variado, mejora cada cinco niveles y conserva todo el poder entrenado en duelos',()=>{
 const styles=new Set();
 for(let i=0;i<80;i++){
  const pet='cria-'+i;
  const born=duelProfile(pet,1);styles.add(JSON.stringify(born.base));
  let prev=born;
  assert.equal(born.next,5);
  for(let n=2;n<=100;n++){
   const current=duelProfile(pet,n);
   assert.deepEqual(current.base,born.base);
   const increments=fields.map(k=>current.trained[k]-prev.trained[k]);
   assert.ok(increments.every(v=>v===0||v===1));
   assert.equal(increments.reduce((a,b)=>a+b),n%5===0?1:0);
   assert.ok(validTrainedBuild(current.build));
   assert.deepEqual(current.build,current.trained);
   assert.equal(Object.values(current.build).reduce((a,b)=>a+b),20+Math.floor(n/5));
   prev=current;
  }
  assert.deepEqual(prev,duelProfile(pet,100));
 }
 assert.ok(styles.size>=4);
 assert.equal(damage({attack:29},{defense:2}),8);
 assert.equal(damage({attack:5},{defense:26}),1);
});
test('Invitación privada: conserva el token largo, quita parámetros ajenos y se representa como QR local',()=>{
 const token='abcd1234'.repeat(4);
 const invite=duelInvite(token,'https://jmrb92.github.io/CURIMON/prueba-2.0/?v=2.0');
 assert.equal(invite,'https://jmrb92.github.io/CURIMON/prueba-2.0/?v=sala-rapida#duelo='+token);
 assert.equal(duelInviteCode(invite),token);
 assert.equal(duelInviteCode(token.toUpperCase()),token);
 assert.equal(duelInviteCode('A1BCD'),'');
 assert.throws(()=>duelInvite('a1','https://jmrb92.github.io/CURIMON/'));
 const svg=duelQR(invite);
 assert.match(svg,/^<svg/);
 assert.match(svg,/<path/);
 assert.doesNotMatch(svg,/<image|<script/);
});
