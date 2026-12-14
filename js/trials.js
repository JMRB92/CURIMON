// Optional five-question assessment; no hints, no daily obligation.
import * as R from './evolution.js';
import * as E from './engine.js';
import {conceptKey} from './mastery.js';
import {displayArea} from './academy.js';
export function begin(s,p){if(!p||p.egg||p.reserve||p.hibernating)return null;const l=E.level(p),pool=E.bank(s).filter(q=>R.allowed(q,l)&&['choice','boolean','number','text','order','match','multi'].includes(q.type));const questions=[],used=new Set(),subjects=new Set(),types=new Set();while(questions.length<5){let candidates=pool.filter(q=>!used.has(conceptKey(q)));if(!candidates.length)break;const diverse=candidates.filter(q=>!subjects.has(displayArea(q)));if(diverse.length)candidates=diverse;const difficult=candidates.filter(q=>(q.difficulty||1)>=2);if(difficult.length)candidates=difficult;const novelType=candidates.filter(q=>!types.has(q.type));if(novelType.length)candidates=novelType;if(!questions.length){const structured=candidates.filter(q=>['order','match','multi'].includes(q.type));if(structured.length)candidates=structured;}const areas=[...new Set(candidates.map(displayArea))];const area=areas[Math.floor(Math.random()*areas.length)];const groups=new Map();for(const q of candidates.filter(q=>displayArea(q)===area)){const key=conceptKey(q);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(q);}const concepts=[...groups.values()],variants=concepts[Math.floor(Math.random()*concepts.length)],q=variants[Math.floor(Math.random()*variants.length)];questions.push(q.id);used.add(conceptKey(q));subjects.add(displayArea(q));types.add(q.type);}if(questions.length!==5)return null;return {petId:p.id,course:R.band(l).courses[0],questions,answers:[],correct:0,done:false,rewarded:false};}
export function next(s,t){if(!t||t.done||E.pet(s)?.id!==t.petId)return null;return E.bank(s).find(q=>q.id===t.questions[t.answers.length]);}
export function answer(s,t,q,correct){if(!t||t.done||next(s,t)?.id!==q.id)return false;const p=E.pet(s);if(!p||p.reserve||p.hibernating)return false;t.answers.push({id:q.id,correct:!!correct});E.record(s,q,correct,p);if(correct){t.correct++;E.reward(s,p,q,{kind:'learn'});}if(t.answers.length===5){t.done=true;const key=t.course,day=R.dayKey(Date.now());s.trialBest??={};const old=s.trialBest[key]||0;s.trialBest[key]=Math.max(old,t.correct);if(t.correct>=4&&R.dayActive(s.settings,Date.now())){s.trialRewards??={};if(s.trialRewards[key]!==day&&!R.needsBelowXpMinimum(p).length){s.trialRewards[key]=day;const xp=R.band(E.level(p)).min>=61?120:R.band(E.level(p)).min>=16?60:25;E.gain(s,p,xp,5);t.rewarded=true;t.bonus=xp;s.stats.trials=(s.stats.trials||0)+1;}}}return true;}


export function beginRevival(s, p) {
  if (!p || p.egg || p.reserve || !p.hibernating) return null;
  const level = E.level(p);
  const length = R.revivalLength(level);
  const concepts = new Map();
  for (const q of E.bank(s)) {
    if (!R.allowed(q, level) || !['choice', 'boolean', 'number', 'text', 'order', 'match', 'multi'].includes(q.type)) continue;
    const key = conceptKey(q);
    if (!concepts.has(key)) concepts.set(key, q.id);
  }
  const questions = [...concepts.values()];
  if (questions.length < length) return null;
  for (let i = 0; i < length; i++) {
    const j = i + Math.floor(Math.random() * (questions.length - i));
    [questions[i], questions[j]] = [questions[j], questions[i]];
  }
  return {petId: p.id, questions: questions.slice(0, length), answers: [], correct: 0, done: false, revived: false};
}

export function answerRevival(s, exam, question, correct) {
  const p = E.pet(s);
  if (!p?.hibernating || p.reserve || !exam || next(s, exam)?.id !== question.id) return false;
  exam.answers.push({id: question.id, correct: Boolean(correct)});
  if (correct) exam.correct++;
  if (exam.answers.length === exam.questions.length) {
    exam.done = true;
    exam.revived = E.restore(p, exam.correct, exam.questions.length);
  }
  return true;
}
