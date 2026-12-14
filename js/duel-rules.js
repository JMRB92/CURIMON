export const roomLifetime = 600000;
export const duelDuration = 60000;
export const questionDuration = 6000;
export const maxQuestions = 10;
export const maxHits = 10;

const builds = [
  {attack:8,defense:4,life:8},
  {attack:5,defense:6,life:9},
  {attack:9,defense:3,life:8},
  {attack:6,defense:3,life:11},
  {attack:7,defense:5,life:8}
];
export const recommendedBuild = shape => ({...(builds[shape]||builds[0])});

export const validBuild = b => !!b && [b.attack,b.defense,b.life].every(Number.isInteger)
  && b.attack >= 5 && b.attack <= 9 && b.defense >= 2 && b.defense <= 6
  && b.life >= 5 && b.attack+b.defense+b.life === 20;
export const validTrainedBuild=b=>!!b&&Object.keys(b).length===3
  &&[b.attack,b.defense,b.life].every(Number.isInteger)
  &&b.attack>=5&&b.attack<=29&&b.defense>=2&&b.defense<=26&&b.life>=5&&b.life<=31
  &&b.attack+b.defense+b.life>=20&&b.attack+b.defense+b.life<=40;
export const damage = (attacker, defender) => Math.min(8,1 + Math.max(0, Math.floor((attacker.attack-defender.defense)/2)));
export const abandonmentCoins = (remaining, total) => Math.floor(10*(total-remaining)/total);

export function finish(room, outcome, winner=null, abandoned=null) {
  room.status='finished';
  room.outcome=outcome;
  room.winner=winner;
  room.coins=room.players.map((player,i)=>{
    if(outcome==='draw')return 2;
    if(player.uid!==winner)return 0;
    return outcome==='abandon' ? abandonmentCoins(room.hp[abandoned],room.players[abandoned].build.life) : 10;
  });
}

export function advance(room, now) {
  if(room.status!=='playing')return;
  if(now>=room.endsAt) {
    room.hp=room.hp.map(value=>Math.max(0,value-1));
    finish(room,'draw');
    return;
  }
  if(room.answers.some(answer=>answer===null)&&now<room.roundEndsAt)return;
  const correct=room.answers.map(answer=>answer===true);
  if(correct[0]!==correct[1]){
    const attacker=correct[0]?0:1, defender=1-attacker;
    const points=damage(room.players[attacker].build,room.players[defender].build);
    room.hp[defender]=Math.max(0,room.hp[defender]-points);
    room.hit={round:room.round,defender,points};
    room.hits++;
    if(room.hp[defender]===0){finish(room,'win',room.players[attacker].uid);return;}
  }
  if(room.round+1>=maxQuestions||room.hits>=maxHits){
    room.hp=room.hp.map(value=>Math.max(0,value-1));
    finish(room,'draw');
    return;
  }
  room.round++;
  room.answers=[null,null];
  room.roundEndsAt=Math.min(room.endsAt,now+questionDuration);
}
