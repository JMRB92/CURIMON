import {thresholds, gates, gateCount, rewardFor, collectionRewards, prices} from '../js/evolution.js';
import {families} from '../js/catalog.js';
import {species} from '../js/species.js';

const milestoneThreshold = level => level === 100 ? thresholds[100] : thresholds[level + 1];
const rawLevel = xp => { let level = 1; while (level < 100 && xp >= thresholds[level + 1]) level++; return level; };
const bonusAt = level => level >= 81 ? 80 : level >= 61 ? 60 : level >= 41 ? 30 : level >= 16 ? 20 : 10;

export function simulateProgression(questionsPerDay, difficulty, uniqueConceptRate = 0.5) {
  if (!Number.isInteger(questionsPerDay) || questionsPerDay < 1) throw new RangeError('questionsPerDay debe ser entero positivo');
  if (!Number.isFinite(uniqueConceptRate) || uniqueConceptRate < 0 || uniqueConceptRate > 1) throw new RangeError('uniqueConceptRate debe estar entre 0 y 1');
  const reward = rewardFor({difficulty});
  const uniquePerDay = Math.round(questionsPerDay * uniqueConceptRate);
  const dailyCoins = questionsPerDay * reward.coins + 9; // máximo de tres minijuegos diarios
  const targets = [10, 20, 40, 60, 80, 100];
  const milestones = {};
  const completedGates = new Set();
  let xp = 0, activeDays = 0, guard = 0;

  const capture = () => {
    const raw = rawLevel(xp);
    const nextGate = gates.find(gate => !completedGates.has(gate));
    const level = nextGate !== undefined && raw > nextGate ? nextGate : raw;
    for (const target of targets) if (level >= target && milestones[target] === undefined) milestones[target] = activeDays;
  };

  while (xp < thresholds[100] || !completedGates.has(99)) {
    if (++guard > 100000) throw new Error('La simulación no converge');
    const raw = rawLevel(xp);
    const gate = gates.find(value => !completedGates.has(value));
    if (gate !== undefined && raw > gate) {
      capture();
      activeDays += Math.ceil(gateCount(gate) / questionsPerDay);
      completedGates.add(gate);
      capture();
      continue;
    }
    const limit = gate === undefined ? thresholds[100] : thresholds[gate + 1];
    for (let index = 0; index < questionsPerDay && xp < limit; index++) {
      const currentRaw = rawLevel(xp);
      const currentGate = gates.find(value => !completedGates.has(value));
      const currentLevel = currentGate !== undefined && currentRaw > currentGate ? currentGate : currentRaw;
      const bonus = index < uniquePerDay ? bonusAt(currentLevel) : 0;
      xp = Math.min(limit, xp + reward.xp + bonus);
    }
    activeDays++;
    capture();
  }

  return {
    questionsPerDay, difficulty, uniqueConceptRate, dailyCoins,
    dailyXpAtStart: questionsPerDay * reward.xp + uniquePerDay * bonusAt(1),
    milestones: targets.map(level => ({level, xp: milestoneThreshold(level), activeDays: milestones[level]}))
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
  const profiles = [];
  for (const [questions, difficulty] of [[5,1],[10,2],[20,3]]) {
    for (const uniqueRate of [0,0.5,1]) profiles.push(simulateProgression(questions,difficulty,uniqueRate));
  }
  const collection = collectionEconomy();
  console.log('CURIMON deterministic economy simulation (active days; gate answers assume subject/topic diversity and maintained needs)');
  for (const profile of profiles) {
    console.log(JSON.stringify({questionsPerDay:profile.questionsPerDay,difficulty:profile.difficulty,
      uniqueConceptRate:profile.uniqueConceptRate,dailyCoins:profile.dailyCoins,
      level40Days:profile.milestones[2].activeDays,level80Days:profile.milestones[4].activeDays,
      level100Days:profile.milestones[5].activeDays}));
  }
  console.log('Collection:', JSON.stringify(collection));
  return {profiles, collection};
}

if (process.argv[1] && import.meta.url === new URL(process.argv[1], 'file:').href) runEconomySimulation();
