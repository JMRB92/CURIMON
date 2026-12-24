import {dayActive} from './evolution.js';
// Deterministic variant palette; five variants per family, all cosmetic.
export const palettes=[{name:'Clásica',color:null,accent:null},{name:'Aurora',color:'#b9b4f4',accent:'#746eb7'},{name:'Sol',color:'#ffd59a',accent:'#c78d4b'},{name:'Menta',color:'#a9e3cb',accent:'#4d9d81'},{name:'Coral',color:'#f4b1bf',accent:'#c46b84'}];
palettes.push(
  {id:'bruma',name:'Bruma',color:'#b2d8ea',accent:'#3c728f',price:20},
  {id:'cobre',name:'Cobre',color:'#e4ae92',accent:'#88513d',price:30},
  {id:'amatista',name:'Amatista',color:'#d2afe6',accent:'#754e8c',price:35},
  {id:'noche',name:'Noche polar',color:'#8994bc',accent:'#334269',price:45}
);
const paidKey=palette=>'palette:'+palette.id;
export const ownsPalette=(state,index)=>!!palettes[index]?.price&&state?.inventory?.[paidKey(palettes[index])]>0;
export function canEquipPalette(state, level, index){
  if(!Number.isInteger(index)||index<0)return false;
  const palette=palettes[index];
  return !!palette&&(palette.price ? state?.inventory?.[paidKey(palette)]>0 : level>=1+index*2);
}
export function buyPalette(state,index,now=Date.now()){
  const palette=Number.isInteger(index)&&palettes[index];
  if(!palette?.price||!state.settings.configured||!dayActive(state.settings,now)
    ||!Number.isSafeInteger(state.coins)||state.coins<palette.price
    ||canEquipPalette(state,1,index))return false;
  state.inventory??={};
  state.coins-=palette.price;
  state.inventory[paidKey(palette)]=1;
  return true;
}

export const furniture=[['rug','Alfombra','🟪',25],['books','Estantería','📚',35],['clock','Reloj','🕰️',20],['telescope','Telescopio','🔭',55],['globe','Globo terrestre','🌐',40],['aquarium','Acuario','🐠',45],['picture','Cuadro','🖼️',30],['cactus','Cactus','🌵',15],['piano','Piano','🎹',65],['chest','Cofre','🧰',30],['moonlamp','Lámpara lunar','🌙',40],['cushion','Cojín','🛋️',20]];
export const clothing=[['bow','Lazo','🎀',15],['scarf','Bufanda','🧣',20],['cap','Gorra','🧢',20],['helmet','Casco','⛑️',30],['party','Gorrito de cumpleaños','🥳',25],['ribbon','Medalla','🏅',35],['backpack','Mochila','🎒',30],['headphones','Auriculares','🎧',35],['flower','Flor','🌸',15],['wizard','Sombrero de mago','🧙',45],['star','Estrella','⭐',50],['leaf','Hoja','🍃',15]];
export const roomThemes=[{id:'forest',name:'Bosque',level:1},{id:'ocean',name:'Océano',level:3},{id:'space',name:'Espacio',level:5},{id:'desert',name:'Desierto',level:7},{id:'city',name:'Ciudad',level:9},{id:'museum',name:'Museo',level:11}];
// Expanded selection of practical room objects and outfits. Variants are explicitly cosmetic.
const newFurniture=[['desk','Escritorio','🪑',35],['painting','Lienzo','🎨',35],['violin','Violín','🎻',45],['guitar','Guitarra','🎸',40],['drum','Tambor','🥁',40],['microscope','Microscopio','🔬',55],['flask','Matraz decorativo','⚗️',30],['robotFig','Robot de juguete','🤖',50],['rocketFig','Maqueta de cohete','🚀',55],['trainFig','Tren de juguete','🚂',40],['shell','Concha','🐚',15],['bonsai','Bonsái','🌳',40],['flowers','Jarrón de flores','💐',25],['sunflower','Girasol','🌻',20],['trophy','Trofeo','🏆',65],['map','Mapa mural','🗺️',35],['book','Libro abierto','📖',20],['abacus','Ábaco','🧮',30],['puzzle','Rompecabezas','🧩',25],['camera','Cámara','📷',45],['compass','Brújula decorativa','🧭',30],['hourglass','Reloj de arena','⏳',25],['lantern','Farol','🏮',30],['umbrella','Sombrilla','⛱️',30],['kite','Cometa','🪁',25],['basket','Cesta','🧺',15],['globeSnow','Bola de nieve','🔮',45],['palm','Palmera','🌴',35],['herb','Hierbas aromáticas','🌿',20],['birdhouse','Casita de pájaros','🏡',35]];
const newClothing=[['schoolbag','Cartera escolar','🎒',25],['graduate','Birrete','🎓',55],['beanie','Gorro de lana','🧶',20],['sports','Camiseta deportiva','👕',25],['kimono','Kimono','👘',45],['coat','Abrigo','🧥',35],['dress','Vestido','👗',35],['shirt','Camisa','👔',30],['boots','Botas de lluvia','🥾',30],['sneakers','Zapatillas','👟',30],['sunglasses','Gafas de sol','😎',25],['mask','Máscara de carnaval','🎭',35],['butterfly','Broche mariposa','🦋',25],['rainbow','Broche arcoíris','🌈',30],['moon','Broche lunar','🌙',30],['sun','Broche solar','☀️',30],['planet','Broche planeta','🪐',40],['gem','Colgante de cristal','💎',55],['music','Broche musical','🎼',25],['science','Insignia científica','🔬',35],['compassBadge','Insignia exploradora','🧭',35],['artBadge','Insignia artística','🎨',35],['natureBadge','Insignia naturalista','🌿',35],['bookBadge','Insignia lectora','📚',35],['heart','Broche corazón','💗',20],['snow','Broche de nieve','❄️',25],['clover','Trébol','🍀',20],['sailor','Insignia marinera','⚓',30],['lightning','Broche relámpago','⚡',35],['medal','Medalla dorada','🥇',60]];
furniture.push(...newFurniture);
furniture.push(
 ['potted-plant','Maceta de interior','🪴',20],
 ['ceiling-bulb','Bombilla colgante','💡',20],
 ['ceiling-stars','Guirnalda de estrellas','✨',25],
 ['ceiling-cloud','Nube colgante','☁️',25],
 ['ceiling-garland','Banderines','🎏',25],
 ['ceiling-planets','Móvil de planetas','🪐',45],
 ['ceiling-windchime','Campanillas de viento','🎐',35],
 ['ceiling-paperball','Globo colgante','🎈',30]
);
export const roomDecorCatalog={
 floor:[
  'potted-plant','rug','cushion','chest','books','aquarium','globe','telescope','basket','robotFig',
  'plant','cactus','bonsai','palm','herb','flowers','sunflower','bed','desk','book',
  'piano','violin','guitar','drum','microscope','flask','rocketFig','trainFig','shell',
  'globeSnow','trophy','abacus','puzzle','camera','compass','hourglass','umbrella','lamp','moonlamp'
 ],
 wall:['clock','picture','painting','map','birdhouse','kite'],
 ceiling:['ceiling-bulb','lantern','ceiling-stars','ceiling-cloud','ceiling-garland','ceiling-planets','ceiling-windchime','ceiling-paperball']
};
const decorZones=new Map(Object.entries(roomDecorCatalog).flatMap(([zone,ids])=>ids.map(id=>[id,zone])));
export const decorZone=id=>decorZones.get(id)||'floor';
export const headgearIds=['beanie','cap','ibex-horns','wc-plunger','crown','cowboy-hat','party','french-beret','bucket-hat','explorer-hat'];
export const wearableCategories=[['hats','Gorros'],['eyes','Gafas y máscaras'],['audio','Cascos y auriculares'],['clothing','Ropa'],['ornaments','Broches y adornos'],['bags','Mochilas y bolsas']];
const hatItems=new Set([...headgearIds,'hat','crown','wizard','graduate','helmet','bike-helmet']);
export const glassesStyles={
 'round-glasses':['#6a4330','#d3ad69','#f8eab9','round'],
 'study-glasses':['#27395e','#668ac7','#d8ebff','square'],
 'rose-glasses':['#823449','#e6809f','#e99abc','heart'],
 'ski-goggles':['#28456f','#457fcd','#66b0d7','visor']
};
export const audioStyles={
 'gaming-headphones':['#30224c','#734ab5','#e08cff','gaming'],
 'sport-headphones':['#183b41','#38a399','#a4edc8','sport'],
 'wireless-earbuds':['#39516b','#b0d4ea','#f5fbff','buds'],
};
const bagItems=new Set(['backpack','schoolbag']);
const clothingItems=new Set(['scarf','sports','kimono','coat','dress','shirt','boots','sneakers']);
const ornamentItems=new Set(['bow','ribbon','flower','star','leaf','butterfly','rainbow','moon','sun','planet','gem','music','science','compassBadge','artBadge','natureBadge','bookBadge','heart','snow','clover','sailor','lightning','medal']);
export const wearableSlot=id=>hatItems.has(id)?'hats':
 Object.hasOwn(glassesStyles,id)||['glasses','sunglasses','mask'].includes(id)?'eyes':
 Object.hasOwn(audioStyles,id)||id==='headphones'?'audio':
 bagItems.has(id)?'bags':clothingItems.has(id)?'clothing':ornamentItems.has(id)?'ornaments':null;
export const headgearSkin=id=>({beanie:'wool-beanie',crown:'royal-crown',hat:'cowboy-hat',glasses:'sunglasses'}[id]||id);
clothing.push(
  ['ibex-horns','Cuernos de cabra montesa','🐐',45],
  ['wc-plunger','Desatascador de WC','🪠',25],
  ['cowboy-hat','Gorro de cowboy','🤠',35],
  ['french-beret','Boina','👨‍🎨',25],
  ['bucket-hat','Sombrero de pescador','🎣',30],
  ['explorer-hat','Sombrero de explorador','🧭',45],
  ['round-glasses','Gafas redondas','👓',22],
  ['study-glasses','Gafas de estudio','👓',24],
  ['rose-glasses','Gafas de corazón','💗',30],
  ['ski-goggles','Gafas de nieve','🥽',38],
  ['gaming-headphones','Auriculares gamer','🎧',45],
  ['sport-headphones','Auriculares deportivos','🎧',30],
  ['wireless-earbuds','Auriculares inalámbricos','🎧',35],
  ['bike-helmet','Casco de ciclismo','⛑️',40],
  ...newClothing
);
roomThemes.push(...[['lab','Laboratorio',13],['math','Reino geométrico',15],['languages','Biblioteca viajera',17],['green','Jardín sostenible',19],['digital','Mundo digital',21],['invent','Taller de inventos',23]].map(([id,name,level])=>({id,name,level})));
