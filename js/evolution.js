// CURIMON 1.1: configuración y reglas de juego.
export const MODES=[['daily','Todos los días'],['school','De lunes a viernes'],['weekend','Fines de semana']];
export const bands=[{min:0,max:15,name:'6.º de Primaria',courses:['6.º Primaria']},{min:16,max:30,name:'1.º ESO',courses:['1.º ESO']},{min:31,max:40,name:'2.º ESO',courses:['2.º ESO']},{min:41,max:50,name:'3.º ESO',courses:['3.º ESO']},{min:51,max:60,name:'4.º ESO',courses:['4.º ESO']},{min:61,max:80,name:'1.º Bachillerato',courses:['1.º Bachillerato']},{min:81,max:100,name:'2.º Bachillerato',courses:['2.º Bachillerato']}];
export const band=l=>bands.find(x=>l>=x.min&&l<=x.max)||bands[0];
export const schoolYears=bands.flatMap(b=>b.courses);
export const allowed=(q,l)=>!q.retiredForProgression&&band(l).courses.includes(q.course);
export const canReview=(q,l)=>!q.retiredForProgression&&schoolYears.includes(q.course)&&schoolYears.indexOf(q.course)<=schoolYears.indexOf(band(l).courses[0]);
export const curriculumSources={Infantil:['RD 95/2022','Decreto 98/2022 Extremadura'],Primaria:['RD 157/2022','Decreto 107/2022 Extremadura'],ESO:['RD 217/2022','Decreto 110/2022 Extremadura','Decreto 155/2026 Extremadura'],Bachillerato:['RD 243/2022','Decreto 109/2022 Extremadura']};
export const infantAreas=['Crecimiento en Armonía','Descubrimiento y Exploración del Entorno','Comunicación y Representación de la Realidad'];
export const primaryAreas=['Conocimiento del Medio Natural, Social y Cultural','Educación Artística','Educación Física','Lengua Castellana y Literatura','Lengua Extranjera','Matemáticas','Educación en Valores Cívicos y Éticos'];
export const routes={'Matemáticas':'Ciencia','Física':'Ciencia','Química':'Ciencia','Biología':'Ciencia','Geología':'Ciencia','Tecnología':'Tecnología','Digitalización':'Tecnología','Inteligencia artificial':'Tecnología','Lengua':'Humanidades','Inglés':'Humanidades','Francés':'Humanidades','Historia':'Humanidades','Geografía':'Humanidades','Filosofía':'Humanidades','Economía':'Humanidades','Música':'Arte','Educación Plástica':'Arte','Educación Física':'Deporte','Cultura general':'Generalista','Latín':'Humanidades','Griego':'Humanidades','Artes escénicas':'Arte'};
export const oldAnchors=[[1,25],[5,40],[10,70],[20,150],[30,250],[40,400],[50,600],[60,900],[70,1400],[80,2200],[90,3500],[99,6000]];
export const anchors=[[1,30],[5,60],[10,120],[20,300],[30,600],[40,1000],[50,1800],[60,3000],[70,6500],[80,12000],[90,22000],[99,40000]];
function costFor(l,curve){if(l>=100)return 0;for(let i=1;i<curve.length;i++){let [a,x]=curve[i-1],[b,y]=curve[i];if(l<=b)return Math.round(x+(y-x)*(l-a)/(b-a));}return curve.at(-1)[1];}
export const xpCost=l=>costFor(l,anchors);
export const thresholds=[0,0];for(let n=1;n<100;n++)thresholds[n+1]=thresholds[n]+xpCost(n);
export const gates=[20,40,60,80,99];
export function rawLevel(xp){let l=1;while(l<100&&xp>=thresholds[l+1])l++;return l;}
export function cappedLevel(p){if(!p||p.egg)return 0;let l=rawLevel(p.xp||0);for(const g of gates)if(l>g&&!p.evolutions?.includes(g))return g;return l;}
export const gateReady=p=>!!p&&!p.egg&&gates.includes(cappedLevel(p))&&rawLevel(p.xp)>=cappedLevel(p)+1&&!p.evolutions?.includes(cappedLevel(p));
export const gateCount=l=>l===99?30:l>=80?20:l>=60?15:l>=40?10:5;
export const clampStat=v=>Math.min(100,Math.max(0,Number(v)||0));
export const dayKey=t=>{let d=new Date(t);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');};
export function nextMonday(t){let d=new Date(t);d.setDate(d.getDate()+((8-d.getDay())%7||7));return dayKey(d);}
export function dayActive(settings,t){let d=new Date(t).getDay();return !settings.paused&&(settings.mode==='daily'||settings.mode==='school'&&d>=1&&d<=5||settings.mode==='weekend'&&(d===0||d===6));}
export const activeLimit=l=>Math.min(6,1+Math.floor(l/20));
export const prices={Común:500,Rara:1500,Épica:4000,Legendaria:10000};
export const rarityLevels={Común:0,Rara:20,Épica:40,Legendaria:80};
// Account-wide rewards cover all species at the current egg prices.
export const collectionRewards = [
  {level: 10, coins: 15000},
  {level: 20, coins: 30000},
  {level: 40, coins: 20000},
  {level: 80, coins: 50000},
  {level: 100, coins: 5000}
];
const basicCare = [5, 3, 1];
const intermediateCare = [10, 6, 2];
const advancedCare = [20, 12, 4];
export const careRules = {
  apple: basicCare, sandwich: intermediateCare, meal: advancedCare,
  glasswater: basicCare, water: intermediateCare, waterJug: advancedCare,
  toy: basicCare, puzzleToy: intermediateCare, playSet: advancedCare,
  shortNap: basicCare, nap: intermediateCare, deepRest: advancedCare,
  bandage: basicCare, medicine: intermediateCare, potion: advancedCare
};
export const careDifficulty = id => [basicCare, intermediateCare, advancedCare].indexOf(careRules[id]) + 1;
export const rewardFor=q=>({xp:[0,5,10,20][Math.max(1,Math.min(3,q.difficulty||1))]+(/^(workshop17-|cases18-)/.test(q.id)?5:0),coins:[0,1,2,4][Math.max(1,Math.min(3,q.difficulty||1))]});
const essentialNeeds = ['food', 'water', 'joy'];
export const emptyNeeds = p => essentialNeeds.filter(key => p.needs[key] <= 0);
export const xpNeedMinimum = level => 50 + 5 * Math.min(4, Math.floor(Math.max(0, level - 1) / 20));
export const needsBelowXpMinimum = p => essentialNeeds.filter(key => p.needs[key] < xpNeedMinimum(cappedLevel(p)));
export const revivalLength = level => level <= 20 ? 10 : level <= 40 ? 15 : level <= 60 ? 20 : level <= 80 ? 25 : 30;
export const revivalPassing = length => Math.ceil(length * 7 / 10);

export function consumeDay(p) {
  if (p.egg || p.reserve || p.hibernating) return;
  const n = p.needs;
  n.food = clampStat(n.food - 20);
  n.water = clampStat(n.water - 25);
  n.joy = clampStat(n.joy - 15);
  n.energy = 100;
  const losses = {food: 10, water: 15, joy: 5};
  const loss = emptyNeeds(p).reduce((sum, key) => sum + losses[key], 0);
  n.health = clampStat(n.health - loss + (n.food > 50 && n.water > 50 && n.joy > 50 ? 5 : 0));
  if (!n.health) {
    p.hibernating = true;
    p.sleep = false;
  }
}

export function advanceCalendar(s,now){let d=new Date(s.last);if(!Number.isFinite(d.getTime())||d.getTime()>now)return;d.setHours(0,0,0,0);let end=dayKey(now),steps=0;while(dayKey(d)<end&&steps++<3660){d.setDate(d.getDate()+1);let k=dayKey(d);if(s.settings.pending&&k>=s.settings.pending.at){s.settings.mode=s.settings.pending.mode;s.settings.pending=null;}if(dayActive(s.settings,d))for(let p of s.pets)consumeDay(p);}s.day=dayKey(now);s.last=now;}
export function specialization(p){let entries=Object.entries(p.knowledge||{}).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));let totals={};for(const [k,v] of entries){let r=routes[k]||'Generalista';totals[r]=(totals[r]||0)+v;}return {route:Object.entries(totals).sort((a,b)=>b[1]-a[1])[0]?.[0]||'Generalista',subject:entries[0]?.[0]||'Cultura general'};}

export const previousThresholds=[0,0];for(let n=1;n<100;n++)previousThresholds[n+1]=previousThresholds[n]+costFor(n,oldAnchors);
export function migrateProgress(p){if(p.egg)return;let xp=Math.max(0,Number(p.xp)||0),l=1;while(l<100&&xp>=previousThresholds[l+1])l++;if(l===100){p.xp=thresholds[100];return;}let fraction=(xp-previousThresholds[l])/(previousThresholds[l+1]-previousThresholds[l]);p.xp=thresholds[l]+Math.floor(xpCost(l)*fraction);}
