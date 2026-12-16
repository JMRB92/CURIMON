import {thresholds, gates, gateCount, rewardFor, collectionRewards, prices} from '../js/evolution.js';
import {families} from '../js/catalog.js';
import {species} from '../js/species.js';

export function simulateProgression(questionsPerDay, difficulty) {
  if (!Number.isInteger(questionsPerDay) || questionsPerDay < 1) throw new RangeError('questionsPerDay debe ser entero positivo');
  const reward = rewardFor({difficulty});
  const dailyXp = questionsPerDay * reward.xp;
  const dailyCoins = questionsPerDay * reward.coins + 9; // máximo de tres minijuegos diarios
  const targets = [10, 20, 40, 60, 80, 100];
  return {
    questionsPerDay, difficulty, dailyXp, dailyCoins,
    milestones: targets.map(level => {
      const gateDays = gates.filter(g => g < level)
        .reduce((sum, gate) => sum + Math.ceil(gateCount(gate) / questionsPerDay), 0);
      return {level, xp: thresholds[level], xpDays: Math.ceil(thresholds[level] / dailyXp),
        gateDays, activeDays: Math.ceil(thresholds[level] / dailyXp) + gateDays};
    })
  };
}

export function collectionEconomy() {
  const familyById = new Map(families.map(f => [f.id, f]));
  const grossSpeciesCost = species.reduce((sum, item) => {
    const family = familyById.get(item.family);
    if (!family) throw new Error('Familia desconocida: ' + item.family);
    return sum + prices[family.rarity];
  }, 0);
  const starterCredit = prices.Común;
  const allSpeciesCost = grossSpeciesCost - starterCredit;
  const allMilestones = collectionRewards.reduce((sum, reward) => sum + reward.coins, 0);
  const byLevel80 = collectionRewards.filter(reward => reward.level <= 80)
    .reduce((sum, reward) => sum + reward.coins, 0);
  return {speciesCount: species.length, allSpeciesCost, starterCredit,
    allMilestones, byLevel80, surplusAt80: byLevel80 - allSpeciesCost};
}

export function runEconomySimulation() {
  const profiles = [
    simulateProgression(5, 1),
    simulateProgression(10, 2),
    simulateProgression(20, 3)
  ];
  const collection = collectionEconomy();
  console.log('CURIMON deterministic economy simulation (active days; gate answers assumed available across required subjects/topics)');
  for (const profile of profiles) {
    const last = profile.milestones.at(-1);
    console.log(JSON.stringify({questionsPerDay:profile.questionsPerDay,difficulty:profile.difficulty,
      dailyXp:profile.dailyXp,dailyCoins:profile.dailyCoins,level80Days:profile.milestones[4].activeDays,
      level100Days:last.activeDays}));
  }
  console.log('Collection:', JSON.stringify(collection));
  return {profiles, collection};
}

if (process.argv[1] && import.meta.url === new URL(process.argv[1], 'file:').href) runEconomySimulation();
