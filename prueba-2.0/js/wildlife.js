// Earned wild eggs: no random purchases, no repeated rewards.
import * as E from './engine.js';
import * as R from './evolution.js';
import {worlds,families} from './catalog.js';
import {species} from './species.js';
export const wildRoutes=worlds.map((w,i)=>{const preferred=families.find(f=>f.subject===w.subject&&R.rarityLevels[f.rarity]<=w.level)||families.filter(f=>f.rarity==='Común')[i%families.filter(f=>f.rarity==='Común').length];const pool=species.filter(x=>x.family===preferred.id&&x.level<=w.level);return {world:w.id,species:pool[i%pool.length].id,required:'exp-'+w.id+'-4',level:w.level};});
export function captureReady(s,w){return !!s.expeditions?.[w.required]?.claimed&&!s.captures?.[w.world]&&E.totalLevel(s)>=w.level&&R.dayActive(s.settings,Date.now());}
export function collectCaptures(s){s.captures??={};const earned=[];for(const w of wildRoutes){if(!captureReady(s,w))continue;const p=E.earnEgg(s,w.species,w.world);if(!p)continue;s.captures[w.world]={pet:p.id,species:p.species,day:R.dayKey(Date.now())};earned.push(p);}s.stats.captures=Object.keys(s.captures).length;return earned;}
