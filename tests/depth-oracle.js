// Independent numeric oracle: derives values from the actual displayed statement.
export function expected(q){const prompt=['expected','faraday'].includes(q.template)?q.prompt.replace(/0,(\d+)/g,'0.$1'):q.prompt;const a=(prompt.match(/[−-]?\d+(?:\.\d+)?/g)||[]).map(x=>Number(x.replace('−','-')));const [x,y,z,w,v,u]=a;
switch(q.template){
case 'ladder':return Math.sqrt(x*x-y*y);
case 'net-force-speed':return (y-z)/x*w;
case 'gravity-energy':return x*y*z;
case 'boyle':return x*y/z;
case 'reducer':return x*z/y;
case 'successive-percent':return x*(1+y/100)*(1-z/100);
case 'productivity-change':return (y-x)/x*100;
case 'linear-system':return (x+y)/2;
case 'quadratic-min-value':return y-x*x/4;
case 'dot':return x*w+y*v+z*u;
case 'expected':return x*y+z*w;
case 'faraday':return x*y/1000/z;
case 'lens':return 1/(1/x-1/y);
case 'equilibrium':return y*x/(1+x);
case 'cell':return x/y-z/w;
case 'cylinder-return':return 10*x*(y-z);
case 'divider':return x*z/(y+z);
case 'profit':return (x-y)*w-z;
case 'natural-rate':return (y-z)/x*1000;
default:throw Error('Plantilla no contemplada: '+q.template);
}}
export function validateDepth(bank){let count=0;for(const q of bank){if(!q.template)continue;const v=expected(q);if(!Number.isFinite(v)||Math.abs(v-q.answer)>1e-7)throw Error(q.id+' '+q.template+': '+q.prompt+'; esperado '+v+' / '+q.answer);count++;}return count;}
