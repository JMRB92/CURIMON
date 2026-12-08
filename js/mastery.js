// Distinct skills are credited only after correct answers, not simply seeing a curiosity.
import * as R from './evolution.js';
export function conceptKey(q){return q.course+'|'+q.subject+'|'+(q.template||q.fact);}
export function academicState(s,p){p.academic??={};return p.academic;}
export function note(s,p,q,correct,review=false){if(!p||p.egg||!correct||!R.dayActive(s.settings,Date.now())||!(review?R.canReview(q,R.cappedLevel(p)):R.allowed(q,R.cappedLevel(p))))return false;const key=conceptKey(q),records=academicState(s,p),r=records[key]??={subject:q.subject,course:q.course,correct:0,days:[],last:0};const day=R.dayKey(Date.now());if(r.last===day)return false;r.last=day;r.correct++;r.days.push(day);return true;}
export function report(p,course){const rows=Object.values(p?.academic||{}).filter(x=>!course||x.course===course);let total=rows.length,mastered=rows.filter(x=>x.correct>=3&&new Set(x.days).size>=3).length;return {total,mastered,subjects:new Set(rows.map(r=>r.subject)).size};}
export function questionScore(q,r,now=Date.now()){if(!r)return 0;return (r.due<=now?-2:3)+Math.min(5,r.streak||0)-(r.attempts>r.correct?1.5:0);}
export function desiredDifficulty(s,p){let l=R.cappedLevel(p),d=l<8?1:l<31?2:3;const rows=Object.values(s.learning||{}).filter(r=>r.attempts>0).sort((a,b)=>(b.updated||0)-(a.updated||0)).slice(0,20);if(rows.length>=8){const accuracy=rows.reduce((n,r)=>n+Math.min(r.attempts,r.correct),0)/rows.reduce((n,r)=>n+r.attempts,0);if(accuracy<.55)d=Math.max(1,d-1);if(accuracy>.85)d=Math.min(3,d+1);}return d;}
export function gateSubjects(p,l){const a=p?.gateTopics?.[l]||[];return new Set(a.map(x=>x.subject)).size;}
export const requiredSubjects=l=>l>=80?4:l>=40?3:2;
export function gateRecord(p,l,q){p.gateTopics??={};let a=p.gateTopics[l]??=[];let k=conceptKey(q);if(!a.some(x=>x.key===k))a.push({key:k,subject:q.subject});return a;}
export function gateTopicMinimum(l){return l===99?12:l>=80?9:l>=60?7:l>=40?5:3;}
export const gatesSatisfied=(p,l)=>gateSubjects(p,l)>=requiredSubjects(l)&&(p?.gateTopics?.[l]||[]).length>=gateTopicMinimum(l);
export function evolutionForm(p,l){let spec=R.specialization(p);const route=p.branch||spec.route,subject=p.specialization||spec.subject;return {route,subject,stage:l>=100?6:l>=81?5:l>=61?4:l>=41?3:l>=21?2:1,mastered:report(p).mastered};}
