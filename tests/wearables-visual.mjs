import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {creatureArt} from '../js/art.js';
import {clothing} from '../js/customization.js';

const output=resolve('artifacts/wearables-visual');
await mkdir(output,{recursive:true});
const protectedIds=new Set([
 'cap','helmet','beanie','party','ibex-horns','wc-plunger','crown','cowboy-hat',
 'french-beret','bucket-hat','explorer-hat','wizard','graduate','bow','flower','star','leaf',
 'sunglasses','round-glasses','study-glasses','rose-glasses','ski-goggles',
 'headphones','gaming-headphones','sport-headphones','wireless-earbuds','bike-helmet','mask'
]);
// Only catalog items actually rendered by the redesigned SVG wearable renderer.
const pet={egg:false,family:'nature',species:'nature-0',needs:{},level:1};
const family={id:'nature',color:'#b8a0df',accent:'#694b91'};
const items=[];
for(const [id,name,icon] of clothing){
 if(protectedIds.has(id))continue;
 const svg=creatureArt(pet,family,1,'Naturaleza','', '',[{id,icon}]);
 if(!svg.includes('data-wearable="'+id+'"'))continue;
 items.push({id,name,svg});
}
if(items.length<20)throw new Error('Cobertura incompleta: se esperaban al menos 20 accesorios rediseñados y se encontraron '+items.length+'.');
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({deviceScaleFactor:1});
 const rows=[];
 for(const item of items){
  for(const width of [320,390,720]){
   await page.setViewportSize({width,height:720});
   await page.setContent(`<!doctype html><html lang="es"><meta charset="utf-8"><style>
    *{box-sizing:border-box}html,body{margin:0;width:100%;height:100%;font-family:Arial,sans-serif;background:#f1f3f8;color:#20283a}
    .stage{width:100vw;height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:20px}
    h1{font-size:20px;margin:0;text-align:center}.creature{width:min(86vw,440px);aspect-ratio:200/180;display:grid;place-items:center;background:linear-gradient(145deg,#fff,#e7edf7);border:1px solid #d5ddec;border-radius:24px;padding:12px;box-shadow:0 10px 30px #24365318}
    svg{width:100%;height:100%;overflow:visible}
    .meta{font-size:13px;color:#58657a}
   </style><main class="stage"><h1>${item.name.replaceAll('&','&amp;').replaceAll('<','&lt;')}</h1><div class="creature">${item.svg}</div><div class="meta">${item.id} · ${width}px</div></main></html>`);
   const file=`${item.id}-${width}px.png`;
   await page.locator('.stage').screenshot({path:resolve(output,file)});
   rows.push({id:item.id,name:item.name,width,file});
  }
 }
 await writeFile(resolve(output,'manifest.json'),JSON.stringify({commit:process.env.GITHUB_SHA||'local',count:items.length,viewports:[320,390,720],screenshots:rows},null,2));
 console.log(`Capturas visuales generadas: ${rows.length} (${items.length} accesorios × 3 anchuras).`);
}finally{await browser.close();}
