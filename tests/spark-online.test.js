import test from 'node:test';
import assert from 'node:assert/strict';
import {cleanPet,mergePet} from '../js/online.js';
import {thresholds} from '../js/evolution.js';

const original={id:'p-test',species:'test',name:'Mi Curimon',xp:thresholds[21],egg:false,hibernating:false,evolutions:[20]};

test('Spark keeps higher XP and cannot re-egg or remove a completed evolution',()=>{
  const result=mergePet(original,{...original,xp:1,egg:true,evolutions:[]});
  assert.equal(result.xp,original.xp);
  assert.equal(result.egg,false);
  assert.deepEqual(result.evolutions,[20]);
});
test('Spark limits XP and accepts only known gates reached by XP',()=>{
  assert.equal(cleanPet({...original,xp:99999999}).xp,662246);
  assert.deepEqual(cleanPet({...original,evolutions:[99,20,20,0]}).evolutions,[20]);
});
test('Spark rejects an invalid identity and species mismatch',()=>{
  assert.throws(()=>cleanPet({...original,id:'../otra'}));
  assert.throws(()=>mergePet(original,{...original,species:'otra'}));
});
test('Spark merges independently completed evolution marks without duplicating XP',()=>{
  const old={...original,xp:thresholds[41],evolutions:[20]};
  const next={...original,xp:thresholds[41],evolutions:[40]};
  assert.deepEqual(mergePet(old,next),{...next,evolutions:[20,40]});
});
