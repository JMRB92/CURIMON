import test from 'node:test';
import assert from 'node:assert/strict';
import {creatureArt} from '../js/art.js';
import {clothing,glassesStyles,audioStyles} from '../js/customization.js';

const preserved=new Set([
 'cap','helmet','beanie','party','ibex-horns','wc-plunger','crown','cowboy-hat',
 'french-beret','bucket-hat','explorer-hat','wizard','graduate','bow','flower','star','leaf','sunglasses','round-glasses',
 'study-glasses','rose-glasses','ski-goggles','headphones','gaming-headphones',
 'sport-headphones','wireless-earbuds','bike-helmet','mask'
]);
const pet={egg:false,family:'nature',species:'nature-0',needs:{},level:1};
const family={id:'nature',color:'#b8a0df',accent:'#694b91'};
const outfit=id=>creatureArt(pet,family,1,'Naturaleza','', '',[{id,icon:'🧣'}]);

test('cada complemento no protegido tiene un SVG propio y visible',()=>{
 const ids=[...new Set(clothing.map(([id])=>id).filter(id=>!preserved.has(id)))];
 assert.ok(ids.length>=20,'el catálogo debe incluir al menos 20 complementos rediseñados');
 for(const id of ids){
  const svg=outfit(id);
  assert.match(svg,new RegExp('data-wearable="'+id+'"'),id+' debe renderizar su SVG propio');
  assert.match(svg,/<(path|rect|circle|ellipse|g)\b/,id+' debe contener geometría SVG');
  assert.doesNotMatch(svg,/<text[^>]*data-accessory=/,id+' no debe recurrir al emoji genérico');
 }
});

test('mochilas quedan detrás del cuerpo y prendas sobre el cuerpo',()=>{
 for(const id of ['backpack','schoolbag']){
  const svg=outfit(id);
  const wearable=svg.indexOf('data-wearable="'+id+'"');
  const body=svg.indexOf('class="sprite-body');
  assert.notEqual(wearable,-1,id+' debe renderizar la mochila');
  assert.notEqual(body,-1,'debe existir el cuerpo de la criatura');
  assert.ok(wearable<body,id+' debe quedar antes del cuerpo, en la capa trasera');
 }
 for(const id of ['scarf','sports','kimono','coat','dress','shirt']){
  const svg=outfit(id);
  assert.ok(svg.indexOf('class="sprite-body"')<svg.indexOf('data-wearable="'+id+'"'),id+' debe quedar sobre el cuerpo');
 }
});

test('gafas y audio mantienen los renderizadores originales',()=>{
 for(const id of [...Object.keys(glassesStyles),...Object.keys(audioStyles),'sunglasses','headphones','helmet','mask']){
  const svg=outfit(id);
  assert.match(svg,new RegExp('data-headgear="'+id+'"'),id+' debe seguir usando el renderizador facial existente');
  assert.doesNotMatch(svg,new RegExp('data-wearable="'+id+'"'));
 }
});
