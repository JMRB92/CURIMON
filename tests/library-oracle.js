// Independent solutions from displayed numeric statements, rather than generator variables.
export function expectedLibrary(q){const a=(q.prompt.match(/\d+(?:\.\d+)?/g)||[]).map(Number);const [x,y,z,w]=a;switch(q.template){
case 'constant-integral':return x*(z-y);
case 'independent-probability':return x/y*z/w*100;
case 'wave-speed':return x*y;
case 'series-current':return x/(y+z);
case 'dilution':return x*y/z;
case 'efficiency':return x*y/100;
case 'break-even':return x/(y-z);
case 'slope':return (w-y)/(z-x);
case 'velocity':return x+y*z;
case 'moles':return x/y;
case 'inflation':return (y-x)/x*100;
case 'notebooks':return y/x*z;
default:throw Error('Modelo desconocido '+q.template);
}}
export function validateLibrary(bank){let count=0;for(const q of bank){if(q.type!=='number')continue;let expected=expectedLibrary(q);if(!Number.isFinite(expected)||Math.abs(expected-q.answer)>1e-8)throw Error(q.id+': '+q.prompt+'; '+expected+' != '+q.answer);count++;}return count;}