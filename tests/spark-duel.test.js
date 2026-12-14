import test from 'node:test';
import assert from 'node:assert/strict';
import {duelAfterRound,duelAbandonment,duelOutcomesForAnswers,isDuelCode} from '../js/duel-spark.js';

const b={attack:8,defense:4,life:8};
const r={host:'a',guest:'b',hostBuild:b,guestBuild:b,processed:0,hpHost:8,hpGuest:8};
test('el resultado de ronda solo admite daño exclusivo y no reparte por adelantado',()=>{
 const cases=duelOutcomesForAnswers(r,0,1);
 assert.equal(cases.length,3);
 assert.deepEqual(cases.map(c=>[c.hpHost,c.hpGuest]).sort(),[[5,8],[8,5],[8,8]]);
 assert.ok(cases.every(c=>c.hostAward===0&&c.guestAward===0&&c.processed===1));
});
test('antes de un KO no se paga, al vencer se abonan diez al ganador',()=>{
 const win=duelAfterRound({...r,hpHost:5,hpGuest:2,processed:9},true,false);
 assert.deepEqual(win,{processed:10,hpHost:5,hpGuest:0,outcome:'win',winner:0,hostAward:10,guestAward:0});
 assert.equal(duelAfterRound({...r,hpHost:2},false,true).guestAward,10);
});
test('si agota las diez rondas sin KO, el empate da dos y resta una vida',()=>{
 const draw=duelAfterRound({...r,processed:9},true,true);
 assert.deepEqual(draw,{processed:10,hpHost:7,hpGuest:7,outcome:'draw',winner:-1,hostAward:2,guestAward:2});
});
test('abandono propio cero, premio rival proporcional al daño',()=>{
 assert.equal(duelAbandonment({...r,hpHost:2},'a').guestAward,7);
 assert.equal(duelAbandonment(r,'a').guestAward,0);
 assert.equal(duelAbandonment({...r,hpGuest:4},'b').hostAward,5);
 assert.throws(()=>duelAbandonment(r,'c'));
});
test('el código de invitación tiene 128 bits representados en hexadecimal',()=>{
 assert.equal(isDuelCode('a0123456789abcdea0123456789abcde'),true);
 assert.equal(isDuelCode('abcd12'),false);
});
