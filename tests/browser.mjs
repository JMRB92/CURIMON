// Real Chromium smoke test. Run with npm install --no-save playwright and npx playwright install chromium.
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
import {content} from '../js/content.js';
import {incubationQuestions} from '../js/incubation.js';
const root=resolve(import.meta.dirname,'..');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json','.webp':'image/webp'};
const server=createServer(async(req,res)=>{try{let pathname=new URL(req.url,'http://localhost').pathname;let path=resolve(root,'.'+(pathname==='/'?'/index.html':pathname));if(!path.startsWith(root+sep)){res.writeHead(403);res.end();return;}const body=await readFile(path);res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(body);}catch{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/';
let browser;
try{
browser=await chromium.launch({headless:true,executablePath:process.env.CURIMON_CHROMIUM_PATH||undefined});
const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,locale:'es-ES'});
const page=await context.newPage();let errors=[];page.on('pageerror',e=>errors.push(String(e)));
const act=(a,id)=>page.locator('button[data-act="'+a+'"]'+(id===undefined?'':'[data-id="'+id+'"]')).first().click();
const moreActivities=()=>page.getByText('Más actividades',{exact:true}).click();
const gameCatalog=async()=>{await act('nav','more');await page.locator('summary').getByText('Misiones y progreso',{exact:true}).click();await act('nav','games');};

await context.route('https://www.gstatic.com/firebasejs/**',route=>route.abort());
await context.route('https://firestore.googleapis.com/**/curimonPublic/playerCount?*',route=>
  route.fulfill({json:{fields:{count:{integerValue:'7'}}},headers:{'access-control-allow-origin':'*'}}));

await page.goto(url);await page.locator('.welcome').waitFor();
await page.getByRole('button',{name:'Entrar con Google',exact:true}).click();
await page.getByRole('heading',{name:'Cuenta y copia en línea'}).waitFor();
await page.locator('#online-app').getByText('Puedes jugar sin cuenta.',{exact:false}).waitFor();
await act('nav','welcome');
await page.getByRole('button',{name:'Nueva aventura sin cuenta',exact:true}).waitFor();

const versionFooter = page.locator('#game-version');
await page.getByText('7 jugadores registrados',{exact:true}).waitFor();
assert.match(await versionFooter.innerText(),/^Versión 2\.003 7 jugadores registrados$/);
assert.ok(await versionFooter.isVisible());

await page.waitForFunction(()=>document.querySelector('.welcome-landscape')?.naturalWidth>0);
for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
  await page.setViewportSize(viewport);
  const expected = 'welcome-r151.webp';
  await page.waitForFunction(name=>{const img=document.querySelector('.welcome-landscape');return img?.complete&&img.naturalWidth>0&&img.currentSrc.endsWith(name)},expected);
  assert.ok(await page.locator('.welcome-landscape').evaluate(img=>{
    const bounds=img.getBoundingClientRect();
    return getComputedStyle(img).objectFit==='cover'&&bounds.width>=innerWidth&&bounds.height>=innerHeight;
  }));
}
assert.equal(await page.locator('header').isVisible(),false);assert.equal(await page.locator('#nav').isVisible(),false);assert.match(await page.locator('.welcome').textContent(),/Nueva aventura/);assert.ok(await page.locator('.welcome-resume .pet svg').isVisible());assert.equal(await page.locator('.welcome-logo').count(),0);await act('welcomeSettings');await page.locator('#settings-form').waitFor();await act('welcomeBack');assert.match(await page.locator('.welcome').textContent(),/Nueva aventura/);await act('welcomePlay');await page.locator('#settings-form').waitFor();assert.match(await page.locator('body').evaluate(el=>getComputedStyle(el,'::before').backgroundImage),/welcome-r151\.webp/);await page.selectOption('#settings-form select','daily');await page.locator('#settings-form button[type=submit]').click();
await act('speciesMenu','nature');await act('speciesEgg','nature-0');
async function answer(correct=true){
 const prompt=await page.locator('#modal-body h3').textContent();
 const q=[...incubationQuestions,...content.filter(q=>q.course==='6.º Primaria'&&!q.retiredForProgression)].find(q=>q.prompt===prompt);
 assert.ok(q,prompt);
 if(q.type==='number'||q.type==='text'){
  await page.locator('#response').fill(String(correct?q.answer:q.type==='number'?q.answer+100000:'Respuesta deliberadamente incorrecta'));
  await page.locator('#answer-form button[type=submit]').click();
 }else if(q.type==='multi'){
  for(const i of correct?q.answer:[q.options.findIndex((_,i)=>!q.answer.includes(i))])await act('multiToggle',String(i));
  await act('multiCheck');
 }else if(q.type==='match'){
  for(let i=0;i<q.answer.length;i++)await page.locator('#pair-'+i).selectOption(String(correct?q.answer[i]:q.answer[(i+1)%q.answer.length]));
  await page.locator('#match-form button[type=submit]').click();
 }else if(q.type==='order'||q.type==='memory'){
  if(q.type==='memory')await act('reveal');
  for(const i of correct?q.answer:[...q.answer.slice(1),q.answer[0]])await act('order',String(i));
  await act('checkOrder');
 }else await act('answer',String(correct?q.answer:q.options.findIndex((_,i)=>i!==q.answer)));
 return q;
}
await act('hatch');const incubationSeen=new Set();for(let i=0;i<5;i++){assert.ok(await page.locator('#modal').evaluate(d=>d.open));assert.match(await page.locator('#modal-body').textContent(),new RegExp('Pregunta '+(i+1)+' de 5'));const prompt=await page.locator('#modal-body h3').textContent();assert.ok(incubationQuestions.some(q=>q.prompt===prompt));assert.ok(!incubationSeen.has(prompt));incubationSeen.add(prompt);const beforeReward=Number((await page.locator('#wallet').innerText()).match(/\d+/)[0]);
await answer();if(i<4)await act('hatchNext');else{
  assert.match(await page.locator('.mission-award').innerText(),/monedas de misión abonadas/);
  const afterReward=Number((await page.locator('#wallet').innerText()).match(/\d+/)[0]);
  assert.ok(afterReward>beforeReward,'El premio llega al saldo al completar la misión');
  await act('finish');
}}
await page.locator('#app .stats').waitFor();assert.match(await page.locator('#app').textContent(),/Nivel 1/);
await page.getByRole('button',{name:'Duelos',exact:false}).first().click();
await page.getByRole('heading',{name:'Duelos',exact:true}).waitFor();
assert.match(await page.locator('.duel-roster').innerText(),/Brotín[\s\S]*Ataque[\s\S]*Defensa[\s\S]*Vida/);
assert.equal(await page.locator('#duel-pet-choice option').count(),1);
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Pestaña Duelos móvil');

await act('nav','more');await page.locator('summary').getByText('Criaturas',{exact:true}).click();await act('nav','pets');await act('creatureCard');assert.equal(await page.locator('.form-preview').count(),6);assert.equal(await page.locator('#modal-body [data-species-mark="nature-0"]').count(),7);assert.equal(await page.locator('#modal-body .form-preview svg').count(),6);await act('close');await act('nav','home');assert.match(await page.locator('.companion-card.is-active').innerText(),/Brotín/);await act('selectPet');await page.locator('.stats').waitFor();await act('nav','discover');assert.match(await page.locator('.play-character').innerText(),/Brotín[\s\S]*Nivel 1[\s\S]*XP acumulada/);assert.equal(await page.locator('.play-character svg').count(),1);assert.match(await page.locator('.play-character').innerText(),/Faltan 30 XP para el nivel 2/);assert.ok(await page.locator('.play-subject-icon').count()>0);await act('playArea','Matemáticas');await act('playQuestion','Matemáticas');assert.equal(await page.locator('#modal-body').getByText('¿Sabías que…?',{exact:true}).count(),0);await answer();assert.match(await page.locator('#modal-body').textContent(),/XP extra/);await act('finish');
await act('nav','discover');await moreActivities();await act('nav','academy');assert.ok(await page.locator('summary').getByText('Elegir tema',{exact:true}).count()>0);await act('trialBegin');assert.equal(await page.locator('#modal-body').getByText('¿Sabías que…?',{exact:true}).count(),0);
for(let i=0;i<5;i++){await answer();await act('trialNext');}assert.match(await page.locator('#modal-body').textContent(),/5\/5 aciertos/);
await act('trialExit');assert.match(await page.locator('#app').textContent(),/5\/5/);
await page.locator('#nav button[data-id="home"]').click();await page.waitForFunction(()=>navigator.serviceWorker.controller!==null,{},{timeout:20000});await page.waitForFunction(()=>{try{const s=JSON.parse(localStorage.getItem('curimon_evolution_v2'));return s?.trialBest?.['6.º Primaria']===5&&Object.keys(s.challengeBonuses||{}).length===1;}catch{return false;}});
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Desbordamiento horizontal móvil');
await page.getByRole('button',{name:'Abrir monedero, logros y recompensas'}).click();
await page.getByRole('heading',{name:'Monedero y logros'}).waitFor();
assert.match(await page.locator('#app').innerText(),/Subir de nivel[\s\S]*Misiones con premio/);
const course=page.locator('.wallet-groups details').last();
await course.locator('summary').click();
assert.ok(await course.locator('li').first().isVisible());
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Monedero móvil');
await act('nav','home');
const before=await page.evaluate(()=>JSON.parse(localStorage.getItem('curimon_evolution_v2')));await page.waitForFunction(()=>!!navigator.serviceWorker.controller);await context.setOffline(true);await page.reload();await page.locator('.welcome').waitFor();assert.ok(await versionFooter.isVisible());
const launchManifest = await page.evaluate(async () => {
  const url = document.querySelector('link[rel="manifest"]').href;
  const manifest = await (await fetch(url)).json();
  const icon = manifest.icons.find(icon => icon.purpose.includes('maskable'));
  const iconResponse = await fetch(new URL(icon.src, url));
  const regular = manifest.icons.find(icon=>icon.sizes==='512x512'&&icon.purpose==='any');
  const bitmap = await createImageBitmap(await (await fetch(new URL(regular.src,url))).blob());
  const canvas = document.createElement('canvas');
  canvas.width=bitmap.width;
  canvas.height=bitmap.height;
  const context = canvas.getContext('2d');
  context.drawImage(bitmap,0,0);
  const corners = [[0,0],[511,0],[0,511],[511,511]].map(([x,y])=>context.getImageData(x,y,1,1).data[3]);
  return {background:manifest.background_color,iconAvailable:iconResponse.ok,corners};
});
assert.deepEqual(launchManifest,{background:'#d1eadc',iconAvailable:true,corners:[0,0,0,0]});
await page.waitForFunction(()=>document.querySelector('.welcome-landscape')?.naturalWidth>0);assert.match(await page.locator('.welcome').textContent(),/Continuar aventura/);assert.match(await page.locator('.welcome-resume').textContent(),/Brotín/);assert.match(await page.locator('.welcome-resume').innerText(),/Nivel \d+/);assert.ok(await page.locator('.welcome-resume .meter').isVisible());await act('welcomeSettings');await page.locator('#settings-form').waitFor();await act('welcomeBack');await act('welcomePlay');await act('nav','creature');await page.locator('#app .stats').waitFor();const after=await page.evaluate(()=>JSON.parse(localStorage.getItem('curimon_evolution_v2')));assert.equal(after.pets[0].id,before.pets[0].id);assert.equal(after.pets[0].xp,before.pets[0].xp);assert.equal(after.coins,before.coins);assert.match(await page.locator('#app').textContent(),/Brotín/);await act('nav','discover');await moreActivities();await act('nav','academy');assert.match(await page.locator('#app').textContent(),/5\/5/);
await act('nav','more');await page.getByRole('button',{name:'Código promocional',exact:true}).waitFor();await page.getByRole('button',{name:'Código promocional',exact:true}).click();await page.locator('#modal[open]').waitFor();await page.getByRole('heading',{name:'Código promocional',exact:true}).waitFor();assert.equal(await page.locator('#modal #promo-form input[name="code"]').getAttribute('placeholder'),'Introduce tu código');assert.equal(await page.getByRole('heading',{name:'Monedero y logros'}).count(),0);await page.locator('#promo-code').fill('CODIGO-ERRONEO');await page.getByRole('button',{name:'Aceptar',exact:true}).click();await page.getByRole('alert').getByText('Código promocional no válido.').waitFor();assert.ok(await page.locator('#modal').evaluate(d=>d.open));await page.locator('#modal-body button[data-act="close"]').last().click();await page.locator('#modal[open]').waitFor({state:'hidden'});
await act('nav','wallet');await page.getByRole('heading',{name:'Monedero y logros'}).waitFor();
assert.deepEqual(errors,[]);console.log('Chromium: incubación, prueba sin pistas, guardado, vista móvil y recarga offline superados.');

await context.setOffline(false);await page.setViewportSize({width:320,height:640});await page.reload();await page.locator('.welcome').waitFor();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Bienvenida 320 px');await act('welcomePlay');await act('nav','home');assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Desbordamiento 320 px');
const centered = await page.locator('.companion-grid').evaluate(grid => {
  const parent = grid.getBoundingClientRect();
  const child = grid.firstElementChild.getBoundingClientRect();
  return Math.abs((parent.left + parent.right) - (child.left + child.right)) < 2;
});
assert.ok(centered, 'La criatura única queda centrada a 320 px');

await page.setViewportSize({width:1280,height:800});
assert.ok(await versionFooter.isVisible());
assert.ok((await versionFooter.boundingBox()).y >= (await page.locator('#nav').boundingBox()).y
  + (await page.locator('#nav').boundingBox()).height - 1);

assert.deepEqual(await page.locator('#nav button').allTextContents(),['🏠Inicio','🐾Mi Curimon','🎮Aprender y jugar','🛍️Tienda y mochila','⚔️Duelos']);
await act('nav','discover');await act('playArea','Conocimiento del Medio Natural, Social y Cultural');await act('game','circuit');await page.locator('#modal-body svg[role="img"]').waitFor();await act('miniSwitch');assert.match(await page.locator('#modal-body').textContent(),/Circuito cerrado/);await act('miniSwitch');assert.match(await page.locator('#modal-body').textContent(),/Circuito abierto/);
assert.equal(await page.locator('#modal-body .mini-options').count(),0);
await act('miniSwitch');
await act('miniCheck');
await act('miniAgain');
assert.match(await page.locator('#modal-body').innerText(),/cable suelto/);
await act('miniWire');
await act('miniCheck');
await page.getByText('¡Lo has conseguido!',{exact:true}).waitFor();
await act('close');
await act('game','circuit');
assert.match(await page.locator('#modal-body').innerText(),/Ordena el recorrido/);
for (const label of ['Borne positivo','Interruptor','Lámpara','Borne negativo']) {
  await page.getByRole('button',{name:label,exact:true}).click();
}
await act('miniCheck');
await page.getByText('¡Lo has conseguido!',{exact:true}).waitFor();
await act('close');
for(const id of ['home','creature','discover','more']){await act('nav',id);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Desbordamiento escritorio '+id);}
assert.deepEqual(errors,[]);
// R123: explicit navigation, accessibility and unlock presentation.
await act('nav','creature');
assert.ok(await page.locator('.stats .stat').first().isVisible());
await page.getByRole('button',{name:'Ver evoluciones'}).click();
await page.locator('#modal[open]').waitFor();
assert.match(await page.locator('#modal-title').innerText(),/Evoluciones de Brotín/);
assert.match(await page.locator('#modal-body').innerText(),/Próxima forma: Juvenil/);
assert.equal(await page.locator('#modal-body .form-preview').count(),6);
await act('close');
await act('nav','discover');
await act('playArea','Matemáticas');
assert.equal(await page.locator('#app h1').innerText(),'Matemáticas');
await act('playQuestion','Matemáticas');
await page.locator('#modal[open]').waitFor();
assert.equal(await page.locator('#modal').getAttribute('aria-labelledby'),'modal-title');
await page.keyboard.press('Escape');
await page.locator('#modal[open]').waitFor({state:'hidden'});
assert.equal(await page.locator('#modal').evaluate(d=>d.open),false);
await act('nav','discover');await moreActivities();
await act('nav','academy');
assert.equal(await page.locator('.secondary-nav button').innerText(),'← Volver a Aprender y jugar');
await page.locator('.secondary-nav button').click();
assert.equal(await page.locator('#nav button[data-id="discover"]').getAttribute('aria-current'),'page');
await act('nav','more');await page.locator('summary').getByText('Ajustes',{exact:true}).click();await act('nav','settings');
assert.ok(await page.locator('#settings-form select').evaluate(el=>el.labels?.length>0));
await page.locator('.secondary-nav button').click();
await gameCatalog();
assert.match(await page.locator('summary').filter({hasText:'Próximos desbloqueos'}).innerText(),/Próximos desbloqueos/);
await page.locator('summary').filter({hasText:'Próximos desbloqueos'}).click();
assert.ok(await page.locator('#app').getByText(/Necesitas nivel/).count()>0);
await page.emulateMedia({reducedMotion:'reduce'});
assert.equal(await page.locator('body').evaluate(el=>matchMedia('(prefers-reduced-motion: reduce)').matches),true);
assert.deepEqual(errors,[]);
console.log('R123: navegación secundaria, acceso directo, diálogos, etiquetas y guía de desbloqueos superados.');
await act('nav','more');
await page.locator('summary').getByText('Misiones y progreso',{exact:true}).click();
await act('nav','progress');
assert.equal(await page.locator('#app details').count(),13);
const early = page.locator('#app details').filter({has:page.locator('summary',{hasText:/^1\.º Primaria/})});
await early.locator('summary').click();
assert.equal(await early.getByText('Matemáticas',{exact:true}).count(),1);
await early.getByRole('button',{name:'Ver preguntas'}).first().click();
await page.locator('#modal[open] ol li').first().waitFor();
await act('close');
const bach = page.locator('#app details').filter({has:page.locator('summary',{hasText:/^1\.º Bachillerato/})});
await bach.locator('summary').click();
assert.equal(await bach.getByText('Inteligencia Artificial',{exact:true}).count(),1);
await act('nav','creature');
await act('care','food');
assert.deepEqual(await page.locator('#modal-body section h2').allTextContents(),['🍎 Manzana','🥪 Bocadillo','🥗 Comida completa']);
await act('challengeCare','sandwich');
await answer();
await page.getByText(/Bocadillo: 1\/2 aciertos/).waitFor();
await act('challengeCare','sandwich');
await answer();
await page.getByText(/Bocadillo guardado en la mochila/).waitFor();
await act('close');
for(const id of ['water','joy','sleep','health']){
  await act('care',id);
  const rows=await page.locator('#modal-body section p').allTextContents();
  assert.equal(rows.length,3);
  assert.match(rows[0],/\+5 .*0\/1 aciertos.*Fácil/);
  assert.match(rows[1],/\+10 .*0\/2 aciertos.*Media/);
  assert.match(rows[2],/\+20 .*0\/4 aciertos.*Difícil/);
  await act('close');
}
await act('care','water');
const beforeCare=await page.evaluate(()=>JSON.parse(localStorage.getItem('curimon_evolution_v2')));
await act('challengeCare','glasswater');
const missed=await answer(false);
await page.getByText('Respuesta incorrecta. No has ganado puntos ni recuperación.').waitFor();
assert.equal(await page.locator('#modal [data-act="answer"],#modal form,#modal [data-act="checkOrder"],#modal [data-act="multiCheck"]').count(),0);
const missedSave=await page.evaluate(()=>JSON.parse(localStorage.getItem('curimon_evolution_v2')));
assert.equal(missedSave.coins,beforeCare.coins);
assert.equal(missedSave.pets[0].xp,beforeCare.pets[0].xp);
assert.deepEqual(missedSave.pets[0].needs,beforeCare.pets[0].needs);
assert.deepEqual(missedSave.pets[0].careProgress,beforeCare.pets[0].careProgress);
assert.deepEqual(missedSave.inventory,beforeCare.inventory);
assert.ok(missedSave.learning[missed.id].careAttemptDay);
await act('challengeCare','glasswater');assert.notEqual(await page.locator('#modal-body h3').textContent(),missed.prompt);
await answer();await page.getByText(/Vaso de agua (aplicado|guardado)/).waitFor();
await act('close');
await act('nav','discover');await moreActivities();
const beforeXp=await page.evaluate(()=>JSON.parse(localStorage.getItem('curimon_evolution_v2')));
await act('fact');
const xpMissed=await answer(false);
await page.getByText('Respuesta incorrecta. No has ganado XP ni monedas.').waitFor();
assert.equal(await page.locator('#modal [data-act="answer"],#modal form,#modal [data-act="checkOrder"],#modal [data-act="multiCheck"]').count(),0);
const missedXpSave=await page.evaluate(()=>JSON.parse(localStorage.getItem('curimon_evolution_v2')));
assert.equal(missedXpSave.coins,beforeXp.coins);
assert.equal(missedXpSave.pets[0].xp,beforeXp.pets[0].xp);
assert.equal(missedXpSave.stats.discoveries,beforeXp.stats.discoveries);
assert.ok(missedXpSave.learning[xpMissed.id].xpMissDay);
await act('xpNext');
assert.notEqual(await page.locator('#modal-body h3').textContent(),xpMissed.prompt);
await answer();await page.getByText('¡Bien hecho!', {exact:true}).waitFor();
await act('close');
await act('nav','wallet');
await page.locator('#promo-form').waitFor();
assert.equal(await page.locator('#promo-form input[name="code"]').getAttribute('placeholder'),'Introduce tu código');
const fixedLayers=await page.evaluate(()=>{
 const dialog=document.querySelector('#modal');dialog.classList.add('battle-question');
 const battlePosition=getComputedStyle(dialog).position;dialog.classList.remove('battle-question');
 const overlay=document.createElement('div');overlay.className='duel-question-overlay';document.body.append(overlay);
 const duelPosition=getComputedStyle(overlay).position;overlay.remove();
 return {battlePosition,duelPosition};
});
assert.deepEqual(fixedLayers,{battlePosition:'fixed',duelPosition:'fixed'});
await context.close();
}finally{await browser?.close();await new Promise(r=>server.close(r));}

await import('./wardrobe-browser.mjs');

await import('./release-preview-browser.mjs');
