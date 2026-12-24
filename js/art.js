// Original procedural vector sprites: independent silhouettes, no external assets.
import {anatomy,speciesFor} from './species.js';
import {glassesStyles,audioStyles} from './customization.js?v=curimon-room-objects-r182';
const shapes={nature:'<path d="M100 61Q65 15 79 15Q106 21 100 61M100 61Q137 16 151 29Q139 58 100 61" fill="#79be70"/>',tech:'<rect x="48" y="46" width="104" height="99" rx="25" fill="COLOR" stroke="EDGE" stroke-width="4"/><path d="M100 46V22" stroke="EDGE" stroke-width="5"/><circle cx="100" cy="19" r="8" fill="#ffe186"/>',mystery:'<path d="M45 75Q24 7 59 22L83 65M117 65L141 22Q176 7 155 75" fill="COLOR" stroke="EDGE" stroke-width="3"/>',fire:'<path d="M50 92Q28 65 64 42Q59 75 84 54Q102 21 96 10Q143 39 134 69Q152 62 159 43Q185 82 149 108" fill="#ff9e59" stroke="EDGE" stroke-width="3"/>',ancient:'<path d="M46 70L56 30H144L154 70L165 125H35Z" fill="#e9bd73" stroke="EDGE" stroke-width="3"/><path d="M56 45H144M49 60H151" stroke="#587d9e" stroke-width="8"/>',ocean:'<path d="M42 101Q8 74 9 121Q15 143 49 128M158 101Q194 74 191 121Q185 143 151 128" fill="COLOR" stroke="EDGE" stroke-width="3"/><path d="M82 61Q100 29 118 61" fill="#e1ffff" stroke="EDGE" stroke-width="3"/>',space:'<ellipse cx="100" cy="96" rx="90" ry="31" transform="rotate(-20 100 96)" fill="none" stroke="#f8d987" stroke-width="9"/><path d="M100 56L109 34L116 56" fill="#ffe186"/>',art:'<path d="M53 82Q25 37 60 40Q73 8 100 40Q135 8 145 45Q180 40 148 83" fill="COLOR" stroke="EDGE" stroke-width="3"/><circle cx="73" cy="46" r="9" fill="#ffcb58"/><circle cx="120" cy="43" r="8" fill="#79c9e8"/>',logic:'<path d="M100 15L169 75L150 145H50L31 75Z" fill="COLOR" stroke="EDGE" stroke-width="4"/><path d="M100 15V75L31 75M100 75L169 75" fill="none" stroke="EDGE" stroke-width="3"/>',sound:'<path d="M52 80Q20 11 43 23Q68 39 81 63M119 63Q137 25 159 23Q178 20 148 80" fill="COLOR" stroke="EDGE" stroke-width="3"/><path d="M29 63V40L44 36V57" fill="none" stroke="EDGE" stroke-width="4"/>',travel:'<path d="M44 74L53 40Q100 6 147 40L156 74Z" fill="#d5a866" stroke="EDGE" stroke-width="3"/><path d="M25 73H175" stroke="EDGE" stroke-width="9" stroke-linecap="round"/>',legend:'<path d="M53 84Q10 19 41 22L80 62M120 62L159 22Q190 19 147 84" fill="COLOR" stroke="EDGE" stroke-width="3"/><path d="M100 54L87 29L100 6L113 29Z" fill="#ffe7a0" stroke="EDGE" stroke-width="3"/>'};

const headgearShapes={
 'wool-beanie':'<path d="M66 54V45c0-22 13-34 34-34s34 12 34 34v9Z" fill="#9460c1" stroke="#43226c" stroke-width="3"/><path d="M78 47v-6c0-11 5-18 12-23m10 30V15m20 32v-6c0-11-3-18-10-23" stroke="#cda9e8" fill="none" stroke-width="2.5"/><rect x="63" y="46" width="74" height="17" rx="5" fill="#b486d6" stroke="#43226c" stroke-width="3"/><path d="M72 50v9m8-9v9m8-9v9m8-9v9m8-9v9m8-9v9m8-9v9m8-9v9" stroke="#7544a5" stroke-width="2"/>',
 cap:'<path d="M66 58C69 37 83 29 104 31c18 2 28 11 31 26l-36 6Z" fill="#3889dc" stroke="#164f89" stroke-width="3"/><path d="M96 60c6-18 6-24 9-28m13 7 11 14" stroke="#9cdaf6" stroke-width="2.5" fill="none"/><circle cx="103" cy="31" r="3" fill="#d7eef8" stroke="#164f89" stroke-width="2"/><path d="M92 60c13-7 48-7 68 1-3 9-18 13-38 10l-29-7Z" fill="#64c8f4" stroke="#164f89" stroke-width="3"/><path d="M117 65q22-4 36-2" stroke="#e1faff" stroke-width="2" fill="none"/>',
 'ibex-horns':'<path d="M69 64C55 58 47 41 43 23Q38 5 26 0C48 1 57 16 63 31q6 17 20 24Z" fill="#ba9972" stroke="#55361d" stroke-width="3" stroke-linejoin="round"/><path d="M131 64c14-6 22-23 26-41q5-18 17-23c-22 1-31 16-37 31q-6 17-20 24Z" fill="#ba9972" stroke="#55361d" stroke-width="3" stroke-linejoin="round"/><path d="m43 19 9-5m-6 14 11-6m-7 16 12-7m-6 17 11-7m-5 15 11-7m84-30-9-5m6 14-11-6m7 16-12-7m6 17-11-7m5 15-11-7" fill="none" stroke="#765338" stroke-width="2.5" stroke-linecap="round"/>',
 'wc-plunger':'<rect x="96" y="18" width="9" height="36" rx="4" fill="#e1ae6f" stroke="#704020" stroke-width="3"/><path d="M100 22v18" stroke="#ffe0a2" stroke-width="2" stroke-linecap="round"/><path d="M78 59c3-10 10-16 22-16s19 6 22 16Z" fill="#ee696a" stroke="#842725" stroke-width="3"/><rect x="74" y="55" width="52" height="10" rx="5" fill="#bf3d4c" stroke="#842725" stroke-width="3"/><path d="M88 51q8-6 14-4" stroke="#ffb5a0" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
 'royal-crown':'<path d="M70 58 65 34l18 11 17-22 17 22 18-11-5 24Z" fill="#ffc953" stroke="#88530c" stroke-width="3" stroke-linejoin="round"/><circle cx="65" cy="33" r="4" fill="#ffe28e" stroke="#88530c" stroke-width="2"/><circle cx="100" cy="22" r="4" fill="#ffe28e" stroke="#88530c" stroke-width="2"/><circle cx="135" cy="33" r="4" fill="#ffe28e" stroke="#88530c" stroke-width="2"/><rect x="68" y="55" width="64" height="10" rx="4" fill="#ffda67" stroke="#88530c" stroke-width="3"/><path d="m100 43 5 5-5 5-5-5Z" fill="#ee6e91" stroke="#9e3253" stroke-width="1.5"/><circle cx="83" cy="52" r="2" fill="#4a8cc7"/><circle cx="117" cy="52" r="2" fill="#4a8cc7"/>',
 'helmet':'<path d="M55 65Q55 25 100 23Q145 25 145 65L137 77H63Z" fill="#e9b94e" stroke="#76502b" stroke-width="4"/><path d="M63 57Q100 43 137 57" fill="none" stroke="#fff0b0" stroke-width="5"/><path d="M67 68H133" stroke="#76502b" stroke-width="4" stroke-linecap="round"/>',
 'bike-helmet':'<path d="M48 67Q51 22 100 20Q148 23 153 67L138 70Q128 55 100 55Q72 55 62 70Z" fill="#4c9bd0" stroke="#24577e" stroke-width="4"/><path d="M70 55Q100 42 130 55M100 23V45M81 27L88 49M119 27L112 49" fill="none" stroke="#c8efff" stroke-width="4" stroke-linecap="round"/><path d="M63 68L58 84M137 68L142 84" stroke="#24577e" stroke-width="4" stroke-linecap="round"/>',
 'cowboy-hat':'<path d="M65 57c7-9 6-24 15-28 6-3 12 5 20 5s14-8 20-5c9 4 8 19 15 28Z" fill="#d69856" stroke="#633916" stroke-width="3"/><path d="M71 48q29 8 58 0l6 9q-35 9-70 0Z" fill="#74401d" stroke="#633916" stroke-width="2"/><path d="M44 50c-6 18 23 22 56 22s62-4 56-22c-10 4-16 9-22 10-18 4-50 4-68 0-6-1-12-6-22-10Z" fill="#e5b572" stroke="#633916" stroke-width="3" stroke-linejoin="round"/><rect x="96" y="50" width="8" height="7" rx="2" fill="#ffdc72" stroke="#8b580c" stroke-width="1.5"/>',
 party:'<path d="m71 57 29-34 27 34Z" fill="#ffdc66" stroke="#8b4262" stroke-width="3" stroke-linejoin="round"/><path d="m81 45 12 4 15-14m-32 19 17 3 22-15" stroke="#f78cac" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M74 57q26 5 50 0l4 6q-28 9-58 0Z" fill="#ed79aa" stroke="#8b4262" stroke-width="3"/><circle cx="100" cy="22" r="5" fill="#8fe0dc" stroke="#55758b" stroke-width="2"/><path d="m66 37-3-7m72 8 5-7m-81 17-7 1m90 1 7 1" stroke="#8ed8ca" stroke-width="2.5" stroke-linecap="round"/>'
 ,'french-beret':'<path d="M63 51c1-15 9-24 25-28 15-4 38-1 48 10 5 5 6 13 0 19-17 11-60 13-73-1Z" fill="#ba4e6d" stroke="#6b273d" stroke-width="3"/><path d="M102 25l5-8" stroke="#6b273d" stroke-width="4" stroke-linecap="round"/><path d="M66 50c15 8 50 6 67-1v9c-21 7-51 8-67 1Z" fill="#8a344e" stroke="#6b273d" stroke-width="2.5"/>'
 ,'bucket-hat':'<path d="M68 52l9-29q23-8 46 0l9 29Z" fill="#68b7ad" stroke="#275f56" stroke-width="3"/><path d="M72 43q28 5 56 0l4 9H68Z" fill="#3a8b81"/><path d="M70 50q30 6 60 0l15 15q-45 16-90 0Z" fill="#88cfc0" stroke="#275f56" stroke-width="3"/><path d="M68 65q32 8 64 0" stroke="#d4f5ea" fill="none" stroke-width="2"/>'
 ,'explorer-hat':'<path d="M66 56c3-24 15-37 34-37s31 13 34 37Z" fill="#d9b678" stroke="#765635" stroke-width="3"/><path d="M71 48q29 8 58 0l4 7q-33 10-66 0Z" fill="#8a6a40"/><path d="M67 54q33 7 66 0l22 10c-12 14-98 14-110 0Z" fill="#edd09b" stroke="#765635" stroke-width="3"/><circle cx="92" cy="35" r="2" fill="#866541"/><circle cx="108" cy="35" r="2" fill="#866541"/>'
};
// These items share the face coordinates used by the sprite, not the hat anchor.
const fittedHeadgear=new Set(['sunglasses','headphones','mask',...Object.keys(glassesStyles),...Object.keys(audioStyles)]);
const headTop={nature:58,tech:64,mystery:57,fire:57,ancient:65,ocean:65,space:57,art:59,logic:56,sound:61,travel:62,legend:56};
const headSide={nature:58,tech:58,mystery:56,fire:47,ancient:54,ocean:61,space:57,art:58,logic:55,sound:56,travel:56,legend:51};
function fitHead(p,f,l){
 const shape=speciesFor(p)?.shape||0;
 const rx=[55,62,48,66,51][shape]+(l>=81?12:l>=61?9:l>=41?7:l>=21?5:0);
 const ry=[46,40,52,43,50][shape];
 return {top:Math.round(111+((headTop[f.id]||59)-111)*ry/46),
  side:Math.round((headSide[f.id]||55)*rx/55)};
}

function facePiece(id,{top,side}){
 // Eyes are fixed at x=74 and 126 in all species and stages.
 const left=100-side,right=100+side;
 if(Object.hasOwn(glassesStyles,id)){
  const [ink,frame,tint,cut]=glassesStyles[id];
  const rim=`fill="${tint}" fill-opacity="${cut==='visor'?.82:.35}" stroke="${frame}" stroke-width="4" stroke-linejoin="round"`;
  let lenses;
  if(cut==='round')lenses=`<circle cx="74" cy="96" r="17" ${rim}/><circle cx="126" cy="96" r="17" ${rim}/>`;
  else if(cut==='square')lenses=`<rect x="55" y="81" width="38" height="30" rx="8" ${rim}/><rect x="107" y="81" width="38" height="30" rx="8" ${rim}/>`;
  else if(cut==='heart'){
   const heart='M74 111C60 104 52 96 55 88Q61 76 74 87Q87 76 93 88C96 96 88 104 74 111Z';
   lenses=`<path d="${heart}" ${rim}/><path d="${heart}" transform="translate(52 0)" ${rim}/>`;
  }else lenses=`<path d="M53 85Q100 74 147 85l-4 18q-6 10-19 10h-11q-13-15-26 0H76q-13 0-19-10Z" ${rim}/>`;
  return `<path d="M57 89L${left} 85M143 89L${right} 85M91 93q9-8 18 0" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>
   <g data-fit-part="lens">${lenses}</g>
   <path d="m62 91 8-7m43 7 8-7" stroke="white" opacity=".7" stroke-width="2.5" stroke-linecap="round"/>`;
 }
 const [audioInk,audioMid,audioLight,audioCut]=Object.hasOwn(audioStyles,id)?audioStyles[id]:['#212e4a','#6b8eb2','#51aeae','classic'];
 if(audioCut==='buds'){
  const bud=(x,flip)=>`<g transform="translate(${x} 99) scale(${flip} 1)" data-fit-part="earcup"><path d="M-8-7q4-6 11-2 5 3 2 10l-2 13q-1 4-6 2l1-15q-9 0-6-8Z" fill="${audioLight}" stroke="${audioInk}" stroke-width="2.5"/><path d="M-4-6h5" stroke="${audioMid}" stroke-width="2.5" stroke-linecap="round"/></g>`;
  return bud(left,1)+bud(right,-1);
 }
 if(id==='sunglasses')return `<path d="M56 87L${left} 84M144 87L${right} 84M91 91q9-7 18 0" fill="none" stroke="#293350" stroke-width="4" stroke-linecap="round"/>
 <path data-fit-part="lens" d="M53 85q21-8 40 0l-2 14q-2 14-17 14T54 101ZM107 85q19-8 40 0l-1 16q-5 12-20 12t-17-14Z" fill="#2c3d60" stroke="#1b2440" stroke-width="2.8" stroke-linejoin="round"/>
 <path d="m60 87 15-3-13 18-3-5Zm53 0 15-3-13 18-2-5Z" fill="#7fc7ec" opacity=".65"/>`;
 if(id==='mask')return `<path d="M56 89L${left} 87M144 89L${right} 87" fill="none" stroke="#70397f" stroke-width="3" stroke-linecap="round"/>
 <path fill-rule="evenodd" data-fit-part="lens" d="M51 83q20-10 37-1l12 9 12-9q17-9 37 1l-4 19q-12 21-35 4l-10-6-10 6q-23 17-35-4Zm10 5q14-7 27 9-12 13-25 3Zm78 0q-14-7-27 9 12 13 25 3Z" fill="#a457b9" stroke="#623475" stroke-width="2" stroke-linejoin="round"/>
 <path d="M97 91l3 5 3-5" fill="none" stroke="#ffdf94" stroke-width="2" stroke-linecap="round"/>`;
 if(id==='headphones'||audioCut==='gaming'||audioCut==='sport'){
  const sport=audioCut==='sport';
  const arch=`M${left} 92C${left} ${top+3} ${left+15} ${top-10} 100 ${top-10}S${right} ${top+3} ${right} 92`;
  const cup=(x,mirror)=>`<g transform="translate(${x} 97) scale(${mirror} 1)" data-fit-part="earcup"><rect x="-7" y="${sport?-12:-17}" width="13" height="${sport?24:34}" rx="${sport?7:6}" fill="${audioMid}" stroke="${audioInk}" stroke-width="3"/><rect x="-9" y="${sport?-8:-13}" width="8" height="${sport?16:26}" rx="4" fill="${audioLight}" stroke="${audioInk}" stroke-width="1.8"/></g>`;
  const mic=audioCut==='gaming'?`<path d="M${right-1} 110q-5 17-28 15" fill="none" stroke="${audioInk}" stroke-width="3.5" stroke-linecap="round"/><circle cx="${right-29}" cy="125" r="3.5" fill="${audioLight}" stroke="${audioInk}" stroke-width="1.5"/>`:'';
  return `<path data-fit-part="band" d="${arch}" fill="none" stroke="${audioInk}" stroke-width="${sport?6:9}" stroke-linecap="round"/><path d="${arch}" fill="none" stroke="${audioMid}" stroke-width="${sport?2.5:4}" stroke-linecap="round"/>${cup(left,1)}${cup(right,-1)}${mic}`;
 }

 // Open-face helmet: shell wraps the sides; eyes, cheeks and mouth stay visible.
 const shell=`M${left-4} 103L${left-6} 85C${left-5} ${top-6} 73 ${top-13} 100 ${top-13}S${right+5} ${top-6} ${right+6} 85L${right+4} 103L${right-6} 101L${right-9} 82Q${right-22} 76 100 76Q${left+22} 76 ${left+9} 82L${left+6} 101Z`;
 if(audioCut==='bike')return `<path data-fit-part="shell" d="${shell}" fill="${audioMid}" stroke="${audioInk}" stroke-width="3" stroke-linejoin="round"/>
 <path d="M${left+5} 80Q100 65 ${right-5} 80Q137 86 100 82Q63 86 ${left+5} 80Z" fill="${audioLight}" stroke="${audioInk}" stroke-width="1.5"/>
 <path d="M81 ${top+1}l-9 12m28-16v14m19-10 9 10" stroke="${audioInk}" stroke-width="4" stroke-linecap="round"/>
 <path d="M${left} 99l5 18m${2*side-5}-18-5 18" fill="none" stroke="${audioInk}" stroke-width="3" stroke-linecap="round"/>`;
 return `<path data-fit-part="shell" d="${shell}" fill="#f3bd55" stroke="#784c29" stroke-width="3" stroke-linejoin="round"/>
 <path d="M${left+2} 80Q100 ${Math.min(49,top-5)} ${right-2} 80Q100 68 ${left+2} 80Z" fill="#ffda7c"/>
 <path d="M96 ${top-11}h8l5 23H91Z" fill="#feeb9d"/><path d="M${left+7} 82Q100 68 ${right-7} 82" fill="none" stroke="#b37a35" stroke-width="3" stroke-linecap="round"/>
 <path d="M${left} 99l5 18m${2*side-5}-18-5 18" fill="none" stroke="#58466a" stroke-width="3" stroke-linecap="round"/>`;
}

export function headgearThumbnail(id){
 if(fittedHeadgear.has(id))return '<svg viewBox="17 36 166 94" focusable="false" aria-hidden="true">'+facePiece(id,{top:60,side:57})+'</svg>';
 if(Object.hasOwn(headgearShapes,id))return '<svg viewBox="17 -8 166 100" focusable="false" aria-hidden="true">'+headgearShapes[id]+'</svg>';
 if(Object.hasOwn(wearableSvg,id)){
  const box=['boots','sneakers'].includes(id)?'30 125 140 48':
   ['backpack','schoolbag'].includes(id)?'15 82 170 82':
   ['scarf','sports','kimono','coat','dress','shirt'].includes(id)?'35 92 130 78':
   id==='wizard'?'45 -8 110 100':
   id==='graduate'?'35 8 130 90':
   id==='bow'?'45 95 110 65':
   ['flower','star','leaf','ribbon'].includes(id)?'110 65 70 80':
   ['butterfly','rainbow','moon','sun','planet','gem','music','science','compassBadge','artBadge','natureBadge','bookBadge','heart','snow','clover','sailor','lightning','medal'].includes(id)?'45 65 110 90':
   id==='mask'?'35 75 130 70':'30 0 140 180';
  return '<svg viewBox="'+box+'" focusable="false" aria-hidden="true">'+wearableSvg[id]+'</svg>';
 }
 return '';
}
const wearableSvg = {
 bow:'<path d="M98 119Q72 96 65 111Q61 128 96 128L100 122L104 128Q139 128 135 111Q128 96 102 119Z" fill="#ed78a8" stroke="#873d68" stroke-width="3"/><circle cx="100" cy="122" r="7" fill="#ffd46c" stroke="#873d68" stroke-width="2"/>',
 scarf:'<path d="M53 128Q100 139 147 128L141 145Q100 155 59 145Z" fill="#e36b76" stroke="#8f3948" stroke-width="3"/><path d="M119 139L137 144L130 170L112 164Z" fill="#e36b76" stroke="#8f3948" stroke-width="3"/><path d="M60 133Q100 145 140 133" fill="none" stroke="#ffd1a2" stroke-width="3"/><path d="M84 145Q100 150 116 145" fill="none" stroke="#8f3948" stroke-width="2"/>',
 backpack:'<path d="M39 91Q29 88 27 101L24 133Q23 145 38 146L55 142L57 101Q54 91 39 91Z M161 91Q171 88 173 101L176 133Q177 145 162 146L145 142L143 101Q146 91 161 91Z" fill="#bd7652" stroke="#70412f" stroke-width="3"/><path d="M42 100Q48 92 59 99L64 139L49 143Z M158 100Q152 92 141 99L136 139L151 143Z" fill="none" stroke="#f1c18b" stroke-width="5"/><rect x="73" y="119" width="54" height="34" rx="10" fill="#d88b5d" stroke="#70412f" stroke-width="3"/><path d="M83 125h34m-17-6v15" stroke="#f8d7a4" stroke-width="3" stroke-linecap="round"/>',
 schoolbag:'<path d="M39 91Q29 88 27 101L24 133Q23 145 38 146L55 142L57 101Q54 91 39 91Z M161 91Q171 88 173 101L176 133Q177 145 162 146L145 142L143 101Q146 91 161 91Z" fill="#6688c7" stroke="#344b7e" stroke-width="3"/><path d="M42 100Q48 92 59 99L64 139L49 143Z M158 100Q152 92 141 99L136 139L151 143Z" fill="none" stroke="#c6dcff" stroke-width="5"/><rect x="73" y="119" width="54" height="34" rx="10" fill="#85a6e2" stroke="#344b7e" stroke-width="3"/><path d="M83 125h34m-17-6v15" stroke="#e8f1ff" stroke-width="3" stroke-linecap="round"/>',
 flower:'<g transform="translate(145 91)"><path d="M0 0Q-9 13-4 22" fill="none" stroke="#438d59" stroke-width="3"/><ellipse cx="-8" cy="14" rx="7" ry="3" transform="rotate(-28 -8 14)" fill="#71b96b"/><g fill="#f3a5c5" stroke="#a94f82" stroke-width="1.5"><ellipse cy="-9" rx="5" ry="9"/><ellipse cy="-9" rx="5" ry="9" transform="rotate(72)"/><ellipse cy="-9" rx="5" ry="9" transform="rotate(144)"/><ellipse cy="-9" rx="5" ry="9" transform="rotate(216)"/><ellipse cy="-9" rx="5" ry="9" transform="rotate(288)"/></g><circle r="5" fill="#ffd56c" stroke="#a97832" stroke-width="1.5"/></g>',
 star:'<path d="M145 79L151 91L164 93L154 102L156 115L145 109L134 115L136 102L126 93L139 91Z" fill="#ffd36c" stroke="#9d6b25" stroke-width="3" stroke-linejoin="round"/><circle cx="145" cy="98" r="3" fill="#fff2b0"/>',
 leaf:'<path d="M139 108Q132 78 164 77Q168 105 139 108Z" fill="#7cc47a" stroke="#397e4d" stroke-width="3"/><path d="M137 111Q149 95 160 83M147 100l-1-11m-2 17 10-1" fill="none" stroke="#e1f4bd" stroke-width="2"/>',
 wizard:'<path d="M65 67L91 7Q96-3 102 8L139 67Z" fill="#6545a6" stroke="#38245f" stroke-width="4" stroke-linejoin="round"/><path d="M79 53L96 15M109 20L126 54" stroke="#c9a8f4" stroke-width="4" stroke-linecap="round"/><path d="M62 64Q100 56 140 64L145 75Q100 85 57 75Z" fill="#8d69c9" stroke="#38245f" stroke-width="4"/><path d="M101 32l4 7 8 1-6 5 1 8-7-4-7 4 1-8-6-5 8-1Z" fill="#ffe18b"/>',
 graduate:'<path d="M54 43L100 18L146 43L100 68Z" fill="#34334d" stroke="#1f2035" stroke-width="3" stroke-linejoin="round"/><path d="M74 54V69Q100 84 126 69V54" fill="#4d4b69" stroke="#1f2035" stroke-width="3"/><path d="M144 43V72" stroke="#d7a94d" stroke-width="3"/><circle cx="144" cy="75" r="5" fill="#f3ca69"/>',
 ribbon:'<path d="M86 111Q100 120 114 111L109 135L100 129L91 135Z" fill="#e7b94f" stroke="#926b26" stroke-width="3"/><circle cx="100" cy="108" r="13" fill="#f5d477" stroke="#926b26" stroke-width="3"/><path d="M94 108l4 4 8-9" fill="none" stroke="#fff4c2" stroke-width="3"/>',
 sports:'<path d="M62 111Q100 120 138 111L132 150Q100 161 68 150Z" fill="#5b9edb" stroke="#285b8c" stroke-width="3"/><path d="M82 116L100 129L118 116M100 129V151" fill="none" stroke="#e7f5ff" stroke-width="4"/><path d="M88 136h24" stroke="#f5cf68" stroke-width="4"/>',
 kimono:'<path d="M66 109L85 101L100 119L115 101L134 109L143 151Q100 164 57 151Z" fill="#d989aa" stroke="#793e65" stroke-width="3"/><path d="M85 102L100 119L115 102L109 151H91Z" fill="#fff0d9" stroke="#793e65" stroke-width="2"/><path d="M70 130Q100 140 130 130" fill="none" stroke="#f5d16f" stroke-width="8"/><path d="M100 124v29" stroke="#b65d86" stroke-width="2"/>',
 coat:'<path d="M70 107L86 101L100 115L114 101L130 107L140 153Q100 165 60 153Z" fill="#7194b8" stroke="#344f70" stroke-width="3"/><path d="M86 102L100 115L114 102L107 157H93Z" fill="#dce8f4" stroke="#344f70" stroke-width="2"/><path d="M100 119v32m-6-21h3m6 11h3" stroke="#f6d47b" stroke-width="3"/>',
 dress:'<path d="M82 105L100 116L118 105L126 126L150 157Q100 171 50 157L74 126Z" fill="#d979a1" stroke="#813d62" stroke-width="3"/><path d="M100 117V158M64 151Q100 161 136 151" fill="none" stroke="#ffd6e5" stroke-width="3"/><path d="M90 128h20" stroke="#f5c96a" stroke-width="4"/>',
 shirt:'<path d="M73 105L88 100L100 113L112 100L127 105L141 133L124 141L119 128L119 157H81V128L76 141L59 133Z" fill="#f0eee5" stroke="#68768b" stroke-width="3"/><path d="M88 101L100 113L112 101L106 124L100 132L94 124Z" fill="#6c8ec6" stroke="#68768b" stroke-width="2"/><path d="M100 132v22m-4-12h8" stroke="#9aa7ba" stroke-width="2"/>',
 boots:'<path d="M57 137Q73 136 81 143L78 155Q70 161 47 157Q39 153 46 145Z M119 143Q127 136 143 137L154 145Q161 153 153 157Q130 161 122 155Z" fill="#9b6849" stroke="#563b2c" stroke-width="3"/><path d="M49 151h28m47 0h28" stroke="#f0d2a3" stroke-width="3"/><path d="M57 140v9m8-9v9m64-9v9m8-9v9" stroke="#e8c18d" stroke-width="2"/>',
 sneakers:'<path d="M54 141Q69 136 81 145L84 153Q70 162 45 156Q39 152 54 141Z M119 145Q131 136 146 141L155 156Q130 162 116 153Z" fill="#f3f1e9" stroke="#5b6676" stroke-width="3"/><path d="M48 154h34m35 0h34M61 145l12 6m54-6-12 6" stroke="#64a6d9" stroke-width="3" stroke-linecap="round"/>',
 mask:'<path d="M58 91Q100 77 142 91L136 112Q100 131 64 112Z" fill="#a96ac1" stroke="#633b7a" stroke-width="3"/><path d="M64 95l-13-4m85 4 13-4M75 102h50m-43 7h36" stroke="#f3d9ff" stroke-width="2.5" stroke-linecap="round"/>',
 butterfly:'<path d="M100 111Q83 87 69 96Q59 108 88 119Q72 136 88 140Q100 137 100 119Q100 137 112 140Q128 136 112 119Q141 108 131 96Q117 87 100 111Z" fill="#8ec9e9" stroke="#426f9a" stroke-width="2.5"/><path d="M100 108v31m-2-29-7-7m9 7 7-7" stroke="#426f9a" stroke-width="2.5" stroke-linecap="round"/><circle cx="83" cy="105" r="4" fill="#f6d47b"/><circle cx="117" cy="105" r="4" fill="#f6d47b"/>',
 rainbow:'<path d="M64 128A36 36 0 0 1 136 128M72 128A28 28 0 0 1 128 128M80 128A20 20 0 0 1 120 128" fill="none" stroke="#e77a82" stroke-width="7"/><path d="M72 128A28 28 0 0 1 128 128" fill="none" stroke="#f3c75e" stroke-width="6"/><path d="M80 128A20 20 0 0 1 120 128" fill="none" stroke="#78b8d7" stroke-width="6"/>',
 moon:'<path d="M112 92Q84 88 83 113Q86 139 113 133Q93 119 112 92Z" fill="#f5d36e" stroke="#9d792e" stroke-width="3"/><circle cx="120" cy="101" r="2" fill="#fff1b7"/>',
 sun:'<g transform="translate(145 105)" stroke="#a16b26" stroke-width="2.5"><circle r="13" fill="#ffd36b"/><path d="M0-23V-17M0 17V23M-23 0H-17M17 0H23M-16-16l5 5m22 22 5 5m0-32-5 5m-22 22-5 5" stroke-linecap="round"/></g>',
 planet:'<g transform="translate(145 105)"><ellipse rx="23" ry="8" fill="none" stroke="#c58b58" stroke-width="5" transform="rotate(-25)"/><circle r="13" fill="#8db7d9" stroke="#496e91" stroke-width="3"/><path d="M-7-4q8-7 14 0m-15 9q8-5 15 0" fill="none" stroke="#d9efff" stroke-width="2"/></g>',
 gem:'<path d="M100 99L119 111L113 136H87L81 111Z" fill="#75cce4" stroke="#357c9c" stroke-width="3"/><path d="M81 111h38l-19 25Zm19-12 8 12-8 25-8-25Z" fill="none" stroke="#e6fbff" stroke-width="2.5"/>',
 music:'<path d="M95 94v31q-15-5-17 7-1 10 11 8 10-2 10-13V105l21-5v21q-15-5-17 7-1 10 11 8 10-2 10-13V87Z" fill="#8d6ac1" stroke="#4e3b79" stroke-width="3" stroke-linejoin="round"/><path d="M100 100l21-5" stroke="#f4d98d" stroke-width="3"/>',
 science:'<path d="M91 91h18m-14 0v18l-17 27q-4 8 7 8h30q11 0 7-8l-17-27V91" fill="#8cc7d8" fill-opacity=".85" stroke="#426f86" stroke-width="3" stroke-linejoin="round"/><path d="M84 128q16-7 32 0m-25-10h18" stroke="#effcff" stroke-width="3"/>',
 compassBadge:'<circle cx="145" cy="112" r="18" fill="#e6c16c" stroke="#8b672b" stroke-width="3"/><path d="M145 96L151 112L145 128L139 112Z" fill="#4f8eb5" stroke="#fff0bf" stroke-width="2"/><path d="M145 96v32" stroke="#8b672b" stroke-width="1.5"/>',
 artBadge:'<path d="M145 91Q124 89 126 111Q127 132 147 130Q164 129 162 112Q159 92 145 91Z" fill="#e8b0d2" stroke="#8b4e79" stroke-width="3"/><path d="M139 102q-5-6-8 0t8 5m13-5q-5-6-8 0t8 5m-11 9q-5-6-8 0t8 5" fill="#e3a84f" stroke="#8b4e79" stroke-width="1.5"/>',
 natureBadge:'<path d="M145 131Q119 105 146 87Q170 103 145 131Z" fill="#83c47b" stroke="#447c49" stroke-width="3"/><path d="M145 130l1-32m0 18 11-11" stroke="#e4f4c9" stroke-width="2.5"/>',
 bookBadge:'<path d="M126 94Q137 89 145 97Q153 89 164 94V128Q153 123 145 132Q137 123 126 128Z" fill="#e9d39a" stroke="#826c42" stroke-width="3"/><path d="M145 97v35m-13-28h8m-8 7h8m13-7h7m-7 7h7" stroke="#a58a55" stroke-width="2"/>',
 heart:'<path d="M100 130Q68 109 78 94Q88 80 100 96Q112 80 122 94Q132 109 100 130Z" fill="#ec8da5" stroke="#9b4862" stroke-width="3"/><path d="M87 96q4-5 9 0" fill="none" stroke="#ffd9e2" stroke-width="3" stroke-linecap="round"/>',
 snow:'<path d="M100 89v42m-18-32 36 22m0-22-36 22M100 89l-6 7m6-7 6 7m-24 32 9-1m-9 1 3-8m33 8-9-1m9 1-3-8m-15 10-6-7m6 7 6-7" fill="none" stroke="#8dcde8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
 clover:'<g fill="#83bd78" stroke="#477b48" stroke-width="2.5"><circle cx="91" cy="105" r="10"/><circle cx="109" cy="105" r="10"/><circle cx="91" cy="123" r="10"/><circle cx="109" cy="123" r="10"/></g><path d="M100 123q4 15 14 17" fill="none" stroke="#477b48" stroke-width="3"/>',
 sailor:'<path d="M145 91V129M132 100h26M135 100v17q10 13 20 0v-17" fill="none" stroke="#537d9e" stroke-width="4" stroke-linecap="round"/><path d="M145 91q-12-8-12 3 0 8 12 8 12 0 12-8 0-11-12-3Z" fill="#d7edf7" stroke="#537d9e" stroke-width="2.5"/>',
 lightning:'<path d="M106 87L83 116H99L91 139L119 105H103Z" fill="#ffd45c" stroke="#9d7028" stroke-width="3" stroke-linejoin="round"/>',
 medal:'<path d="M88 91L99 112L89 128L79 105Z M112 91L101 112L111 128L121 105Z" fill="#6b91ce" stroke="#3b5682" stroke-width="2.5"/><circle cx="100" cy="119" r="15" fill="#f1c65d" stroke="#986d26" stroke-width="3"/><path d="M100 108l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z" fill="#fff0b0"/>'
};

// Room objects are original vector illustrations, not emoji glyphs.
// Every furniture ID maps to a recognisable, scalable drawing.
const roomObjectKinds={
 'plant':'tall-plant','lamp':'floor-lamp','potted-plant':'plant','cactus':'cactus','bonsai':'bonsai','palm':'palm','herb':'plant',
 'flowers':'flowers','sunflower':'sunflower','rug':'rug','cushion':'cushion','bed':'bed',
 'books':'bookshelf','book':'book','desk':'desk','chest':'chest','basket':'basket',
 'birdhouse':'birdhouse','clock':'clock','hourglass':'hourglass','telescope':'telescope',
 'microscope':'microscope','globe':'globe','globeSnow':'snowglobe','aquarium':'aquarium',
 'shell':'shell','picture':'picture','painting':'canvas','map':'map','piano':'piano',
 'violin':'violin','guitar':'guitar','drum':'drum','abacus':'abacus','puzzle':'puzzle',
 'camera':'camera','compass':'compass','lantern':'lantern','umbrella':'umbrella',
 'kite':'kite','robotFig':'robot','rocketFig':'rocket','trainFig':'train','trophy':'trophy',
 'flask':'flask','moonlamp':'moonlamp','ceiling-bulb':'bulb','ceiling-stars':'stars',
 'ceiling-cloud':'cloud','ceiling-garland':'bunting','ceiling-planets':'planets',
 'ceiling-windchime':'chime','ceiling-paperball':'balloon'
};
const roomObjectShapes={
 'tall-plant':'<path d="M67 70Q61 49 45 35M67 70Q73 43 91 23M66 66Q38 54 24 55M68 64Q94 47 112 48" fill="none" stroke="#39794b" stroke-width="5" stroke-linecap="round"/><path d="M46 37Q15 6 13 29Q19 53 59 58Q58 43 46 37ZM90 26Q96 0 116 9Q121 35 75 53Q77 36 90 26ZM25 56Q2 35 5 58Q18 79 59 70Q45 57 25 56ZM108 49Q132 26 128 51Q123 77 78 72Q91 55 108 49Z" fill="#69ad69" stroke="#34784a" stroke-width="3" stroke-linejoin="round"/><path d="M44 38Q30 22 21 22M91 27l16-14M25 57 12 51M108 50l13-4" fill="none" stroke="#bce3a2" stroke-width="3" stroke-linecap="round"/><path d="M38 72H96L87 94H47Z" fill="#bd7652" stroke="#70452f" stroke-width="3.5" stroke-linejoin="round"/><path d="M34 70Q67 65 100 70L97 78Q67 83 37 78Z" fill="#e5a078" stroke="#70452f" stroke-width="3"/>',
 plant:'<path d="M65 64Q61 47 45 37M66 63Q70 42 88 30M65 62Q43 53 31 56M66 61Q86 50 101 53" fill="none" stroke="#39794b" stroke-width="4" stroke-linecap="round"/><path d="M46 39Q20 11 19 29Q20 49 57 54Q57 43 46 39ZM86 33Q91 6 108 12Q112 32 73 51Q75 39 86 33ZM32 57Q8 38 8 55Q17 73 58 67Q48 58 32 57ZM96 54Q117 33 122 51Q119 70 76 69Q83 58 96 54Z" fill="#69ad69" stroke="#34784a" stroke-width="3" stroke-linejoin="round"/><path d="M47 40Q37 30 28 28M88 34L103 18M31 57L17 53M97 55l15-3" fill="none" stroke="#bce3a2" stroke-width="2.5" stroke-linecap="round"/><path d="M39 69H92L84 91H47Z" fill="#bd7652" stroke="#70452f" stroke-width="3.5" stroke-linejoin="round"/><path d="M35 67Q65 62 96 67L93 75Q65 80 38 75Z" fill="#e5a078" stroke="#70452f" stroke-width="3"/><path d="M46 70Q66 74 86 70" fill="none" stroke="#5d3d2c" stroke-width="3"/><path d="M50 82h31" stroke="#d99770" stroke-width="2.5" stroke-linecap="round"/>',
 cactus:'<path d="M54 68V30Q54 20 64 20Q74 20 74 30V42H83V33Q83 24 92 24Q101 24 101 33V70Z" fill="#63ad73" stroke="#326b4a" stroke-width="4"/><path d="M64 34v8m28-7v7m-28 9v8m28-8v8" stroke="#d7f0c5" stroke-width="2.5"/><path d="M43 69H110L103 84H50Z" fill="#c98259" stroke="#77482f" stroke-width="3"/>',
 bonsai:'<path d="M58 62V43h10V31h10v13h10v18" fill="none" stroke="#805438" stroke-width="7" stroke-linecap="round"/><circle cx="59" cy="33" r="18" fill="#6fb879" stroke="#39794b" stroke-width="3"/><circle cx="84" cy="23" r="19" fill="#82c783" stroke="#39794b" stroke-width="3"/><circle cx="96" cy="43" r="17" fill="#5fa96c" stroke="#39794b" stroke-width="3"/><path d="M43 64H111L103 84H51Z" fill="#ba7750" stroke="#70452f" stroke-width="3"/>',
 palm:'<path d="M75 76Q82 51 77 30" stroke="#93633e" stroke-width="9" fill="none"/><path d="M78 32Q39 7 24 25Q49 39 78 35M79 32Q89 1 113 8Q105 28 79 36M78 32Q118 20 124 43Q101 49 78 36M77 32Q49 46 39 67Q64 65 79 37" fill="#68b77a" stroke="#3b8054" stroke-width="3"/><path d="M52 76H101L95 87H58Z" fill="#bd7a54" stroke="#74462e" stroke-width="3"/>',
 flowers:'<path d="M40 43H98L92 84H47Z" fill="#c77d61" stroke="#794936" stroke-width="3"/><path d="M54 48V24m17 24V17m17 31V27" stroke="#4b8c56" stroke-width="3"/><g fill="#e99bb9" stroke="#a44d76" stroke-width="2"><circle cx="54" cy="20" r="9"/><circle cx="71" cy="13" r="10"/><circle cx="88" cy="23" r="9"/></g><g fill="#ffd46c"><circle cx="54" cy="20" r="3"/><circle cx="71" cy="13" r="3"/><circle cx="88" cy="23" r="3"/></g>',
 sunflower:'<path d="M74 47V84" stroke="#43844d" stroke-width="5"/><g fill="#f5c64f" stroke="#a97926" stroke-width="2"><ellipse cx="74" cy="19" rx="8" ry="15"/><ellipse cx="74" cy="19" rx="8" ry="15" transform="rotate(45 74 35)"/><ellipse cx="74" cy="19" rx="8" ry="15" transform="rotate(90 74 35)"/><ellipse cx="74" cy="19" rx="8" ry="15" transform="rotate(135 74 35)"/></g><circle cx="74" cy="35" r="12" fill="#704a2d"/><path d="M51 84H97L91 89H57Z" fill="#b87953" stroke="#70452f" stroke-width="2"/>',
 rug:'<path d="M6 27Q65 13 124 27L116 74Q65 89 14 74Z" fill="#b6a0a9" opacity=".22"/><path d="M5 25Q65 10 125 25L117 76Q65 92 13 76Z" fill="#c58b9c" stroke="#946477" stroke-width="2.5" stroke-linejoin="round"/><path d="M13 29Q65 17 117 29L110 70Q65 83 20 70Z" fill="#e4b7c1" stroke="#f5e2c6" stroke-width="2"/><path d="M21 33Q65 23 109 33L103 65Q65 76 27 65Z" fill="none" stroke="#f7e8d0" stroke-width="2.5"/><path d="M31 38Q65 28 99 38L94 60Q65 70 36 60Z" fill="#c9869b" opacity=".72"/><path d="M9 28l-5-4m6 15-6-2m108-9 5-4m-6 15 6-2" stroke="#946477" stroke-width="2.5" stroke-linecap="round"/>',
 cushion:'<path d="M30 30Q72 11 105 30L101 72Q68 88 30 70Z" fill="#8bb6dc" stroke="#496f98" stroke-width="4"/><path d="M40 35Q68 23 95 35L92 65Q67 76 40 65Z" fill="none" stroke="#d9edff" stroke-width="3"/><path d="M38 31l-7-8m68 8 7-8m-7 47 7 8m-68-8-7 8" stroke="#496f98" stroke-width="3"/>',
 bed:'<path d="M17 51H112V78H17Z" fill="#9a6bba" stroke="#59406f" stroke-width="4"/><path d="M20 39H56Q65 39 65 50H20Z" fill="#fff0d6" stroke="#88745b" stroke-width="3"/><path d="M65 36H108V68H65Z" fill="#e7a9be" stroke="#8e536b" stroke-width="3"/><path d="M17 77v10m95-10v10" stroke="#674b3c" stroke-width="5"/>',
 bookshelf:'<path d="M28 10H100V86H28Z" fill="#b98255" stroke="#74482f" stroke-width="4"/><path d="M28 36H100M28 61H100" stroke="#74482f" stroke-width="5"/><path d="M37 14h10v18H37Zm16 0h12v18H53Zm18 0h12v18H71Zm-31 27h11v16H40Zm17 0h12v16H57Zm19 0h13v16H76Zm-36 29h10v15H40Zm16 0h12v15H56Zm20 0h13v15H76Z" fill="#6e9fc2" stroke="#e6c58e" stroke-width="1.5"/>',
 book:'<path d="M22 20Q48 12 72 26V80Q48 65 22 75Z" fill="#e8d39b" stroke="#8a6e3c" stroke-width="3"/><path d="M72 26Q94 12 116 20V75Q94 65 72 80Z" fill="#f6e8c2" stroke="#8a6e3c" stroke-width="3"/><path d="M72 26V80M33 33l27 5m-27 6 27 5m26-16 21-4m-21 13 21-4" stroke="#b18b52" stroke-width="2"/>',
 desk:'<path d="M18 37H112V51H18Z" fill="#c78e5b" stroke="#754a2d" stroke-width="4"/><path d="M27 51V86m76-35V86" stroke="#754a2d" stroke-width="6"/><path d="M43 29H87V37H43Z" fill="#e9bd86" stroke="#754a2d" stroke-width="2"/><path d="M48 20h33v9H48Z" fill="#7fa7c9" stroke="#47627b" stroke-width="2"/>',
 chest:'<path d="M20 35Q20 18 38 18H93Q111 18 111 35V79H20Z" fill="#ba8050" stroke="#74452d" stroke-width="4"/><path d="M20 43H111M34 22v55m62-55v55" stroke="#e6bc7e" stroke-width="3"/><rect x="61" y="45" width="12" height="17" rx="3" fill="#f4d36c" stroke="#8d632b" stroke-width="2"/>',
 basket:'<path d="M23 39H108L99 83H33Z" fill="#d6a86c" stroke="#8d6338" stroke-width="4"/><path d="M39 39Q65-3 92 39" fill="none" stroke="#8d6338" stroke-width="6"/><path d="M34 52H103M31 65H101M45 40l-5 41m22-41-2 42m23-42 4 42" stroke="#f5d6a1" stroke-width="3"/>',
 birdhouse:'<path d="M24 39L67 8L110 39V83H24Z" fill="#d39a61" stroke="#784b2d" stroke-width="4"/><path d="M18 40L67 2L116 40" fill="#b45f58" stroke="#784b2d" stroke-width="4"/><circle cx="67" cy="49" r="12" fill="#6a4b39" stroke="#f0d7a6" stroke-width="3"/><path d="M67 61v9m-17 13h34" stroke="#784b2d" stroke-width="4"/>',
 clock:'<circle cx="67" cy="46" r="35" fill="#e9d29b" stroke="#75553a" stroke-width="5"/><circle cx="67" cy="46" r="28" fill="#fff8df" stroke="#ad8b59" stroke-width="2"/><path d="M67 25V47L84 57" fill="none" stroke="#4b4c50" stroke-width="4" stroke-linecap="round"/><circle cx="67" cy="46" r="3" fill="#4b4c50"/>',
 hourglass:'<path d="M39 10H96M39 83H96M45 13Q45 33 67 45Q89 33 90 13M45 80Q45 60 67 48Q89 60 90 80" fill="none" stroke="#795b43" stroke-width="5"/><path d="M51 20Q54 34 67 41Q80 34 84 20M51 74Q57 59 67 53Q77 59 84 74Z" fill="#e8c06a"/><path d="M53 73H82" stroke="#e8c06a" stroke-width="4"/>',
 telescope:'<path d="M28 25L91 8L105 33L42 50Z" fill="#6e9ec6" stroke="#3d5d7a" stroke-width="4"/><path d="M40 49L70 84m16-38L70 84m0 0H44" fill="none" stroke="#725a43" stroke-width="5"/><path d="M91 10l10 23" stroke="#d8efff" stroke-width="5"/>',
 microscope:'<path d="M48 12L77 12L90 39L77 45L61 25L48 25Z" fill="#79a8c9" stroke="#3d607d" stroke-width="4"/><path d="M77 43Q100 52 88 68H54M57 35Q38 58 54 68" fill="none" stroke="#506c82" stroke-width="7" stroke-linecap="round"/><path d="M36 74H104V84H36Z" fill="#9aabc0" stroke="#506c82" stroke-width="3"/>',
 globe:'<circle cx="68" cy="40" r="31" fill="#8bc8e3" stroke="#416e91" stroke-width="4"/><path d="M51 20Q69 13 74 29L64 36 71 48 59 61 47 48 42 33M79 14Q96 29 89 43L80 50 86 66" fill="#72b77c" stroke="#477c54" stroke-width="2"/><path d="M68 72V84m-18 0H86" stroke="#805c3b" stroke-width="5"/>',
 snowglobe:'<path d="M34 46A34 34 0 0 1 102 46V65H34Z" fill="#b9e6f4" stroke="#4b8199" stroke-width="4"/><path d="M30 64H106V81H30Z" fill="#bb8052" stroke="#75472e" stroke-width="4"/><path d="M68 49l8-14 8 14Z" fill="#6cae76"/><circle cx="53" cy="34" r="3" fill="#fff"/><circle cx="88" cy="27" r="2.5" fill="#fff"/>',
 aquarium:'<rect x="20" y="20" width="94" height="59" rx="8" fill="#a9e3ed" stroke="#477f93" stroke-width="4"/><path d="M25 67Q42 56 60 67T110 67V74H25Z" fill="#dfc18c"/><path d="M44 48q12-13 25 0-13 13-25 0m24 7q10-11 20 0-10 11-20 0" fill="#e9a66c" stroke="#8b6246" stroke-width="2"/><circle cx="55" cy="46" r="2" fill="#333"/><circle cx="84" cy="54" r="2" fill="#333"/><path d="M32 63q-5-17 5-23m61 22q-5-15 4-20" stroke="#5da66e" stroke-width="4" fill="none"/>',
 shell:'<path d="M20 67Q22 29 67 15Q112 29 114 67Q67 88 20 67Z" fill="#e8b58b" stroke="#986447" stroke-width="4"/><path d="M67 17V76M44 24L57 77M90 24L77 77M29 43L49 75m76-32L85 75" stroke="#f8dfc7" stroke-width="4"/>',
 picture:'<rect x="20" y="10" width="94" height="72" rx="4" fill="#c68b52" stroke="#75472d" stroke-width="5"/><rect x="29" y="19" width="76" height="54" fill="#bce3ed" stroke="#f3d9a8" stroke-width="3"/><path d="M33 66L54 43L68 57L82 34L101 66Z" fill="#6ca878"/><circle cx="87" cy="31" r="7" fill="#f7cf71"/>',
 canvas:'<rect x="21" y="10" width="92" height="72" rx="3" fill="#e8d4a9" stroke="#906b42" stroke-width="5"/><path d="M29 69Q46 25 64 56T105 28" fill="none" stroke="#d66e86" stroke-width="7"/><circle cx="52" cy="32" r="10" fill="#75a9cc"/><path d="M31 75l75-54" stroke="#e2a04f" stroke-width="4"/>',
 map:'<path d="M18 19L50 9L83 20L115 9V76L83 86L50 75L18 86Z" fill="#e6d39e" stroke="#8a744d" stroke-width="4"/><path d="M50 10V75M83 20V86M29 58l16-22 14 9 18-21 15 11" fill="none" stroke="#6b9b73" stroke-width="4"/>',
 piano:'<path d="M20 31H111V77H20Z" fill="#30394c" stroke="#151b29" stroke-width="4"/><path d="M25 36H106V72H25Z" fill="#f8f2e7"/><path d="M36 36V57m15-21v21m15-21v21m15-21v21m15-21v21" stroke="#252b38" stroke-width="5"/><path d="M27 78v8m78-8v8" stroke="#55463b" stroke-width="5"/>',
 violin:'<path d="M62 15L75 15L78 37Q100 46 82 61Q101 77 78 83H59Q37 77 57 61Q39 46 60 37Z" fill="#c9824e" stroke="#75442c" stroke-width="4"/><path d="M68 15V84m-9-36h18m-18 23h18" stroke="#f3d19a" stroke-width="2.5"/><path d="M94 15L104 81" stroke="#72563e" stroke-width="3"/>',
 guitar:'<path d="M60 17H78V43Q103 49 94 72Q88 91 67 82Q46 91 40 72Q31 49 60 43Z" fill="#d99a55" stroke="#80502d" stroke-width="4"/><path d="M61 17H78V53H61Z" fill="#95613b" stroke="#63412b" stroke-width="3"/><circle cx="68" cy="64" r="8" fill="#5b3e2d"/><path d="M68 17V82" stroke="#f4dfb8" stroke-width="2"/>',
 drum:'<ellipse cx="67" cy="25" rx="36" ry="13" fill="#f1d8ae" stroke="#79543a" stroke-width="4"/><path d="M31 25V70Q67 91 103 70V25" fill="#d47a58" stroke="#79543a" stroke-width="4"/><path d="M31 70Q67 91 103 70" fill="none" stroke="#f4d6a4" stroke-width="4"/><path d="M37 10L98 4m-60 6 57 7" stroke="#79543a" stroke-width="3"/>',
 abacus:'<rect x="22" y="10" width="91" height="76" rx="5" fill="#c78b58" stroke="#78492e" stroke-width="5"/><path d="M34 27H101M34 44H101M34 61H101M34 78H101" stroke="#8c6340" stroke-width="3"/><g fill="#6b9ec7" stroke="#365d7e" stroke-width="1.5"><circle cx="47" cy="27" r="6"/><circle cx="78" cy="27" r="6"/><circle cx="62" cy="44" r="6"/><circle cx="93" cy="44" r="6"/><circle cx="47" cy="61" r="6"/><circle cx="78" cy="61" r="6"/><circle cx="62" cy="78" r="6"/></g>',
 puzzle:'<path d="M20 24H46Q43 10 56 10Q69 10 66 24H111V48Q125 45 125 58Q125 71 111 68V84H67Q70 70 57 70Q44 70 47 84H20Z" fill="#e8b45e" stroke="#93682e" stroke-width="4"/><path d="M67 25V69M21 49H111" stroke="#fff0c8" stroke-width="2.5"/>',
 camera:'<path d="M20 29H42L50 18H84L92 29H113V80H20Z" fill="#607f9e" stroke="#364f68" stroke-width="4"/><circle cx="67" cy="54" r="19" fill="#b8dce9" stroke="#273d53" stroke-width="5"/><circle cx="67" cy="54" r="9" fill="#456d91"/><rect x="94" y="35" width="10" height="7" rx="2" fill="#f3d36e"/>',
 compass:'<circle cx="67" cy="47" r="36" fill="#e9d8a8" stroke="#8b6a36" stroke-width="5"/><circle cx="67" cy="47" r="28" fill="#f9f4dc" stroke="#b2955a" stroke-width="2"/><path d="M67 20L79 51L67 74L55 51Z" fill="#4c91ba" stroke="#7b4c36" stroke-width="2"/><path d="M67 20V74" stroke="#9e4f49" stroke-width="3"/>',
 lantern:'<path d="M45 25H90L98 72H37Z" fill="#e7b45e" stroke="#885a2e" stroke-width="4"/><path d="M50 26Q50 7 68 7Q86 7 86 26" fill="none" stroke="#885a2e" stroke-width="4"/><path d="M54 33H81V65H54Z" fill="#ffe9a4"/><path d="M68 38Q55 52 68 61Q81 52 68 38Z" fill="#f1a94e"/>',
 umbrella:'<path d="M18 47Q24 10 67 10Q110 10 116 47Q100 32 84 47Q67 32 50 47Q34 32 18 47Z" fill="#e68c91" stroke="#944b55" stroke-width="4"/><path d="M67 45V78Q67 88 78 84" fill="none" stroke="#7c6249" stroke-width="5" stroke-linecap="round"/>',
 kite:'<path d="M67 8L106 48L67 88L28 48Z" fill="#e47b8e" stroke="#8e4659" stroke-width="4"/><path d="M67 8V88M28 48H106" stroke="#f7dfad" stroke-width="3"/><path d="M67 88q-18 13 0 21 17 9 0 18" fill="none" stroke="#8e4659" stroke-width="3"/><path d="M57 103l10 7 10-7" fill="none" stroke="#e6b35c" stroke-width="3"/>',
 robot:'<rect x="35" y="27" width="66" height="54" rx="13" fill="#83b9cf" stroke="#416a82" stroke-width="4"/><path d="M68 27V14m-8 0h16" stroke="#416a82" stroke-width="4" stroke-linecap="round"/><circle cx="53" cy="49" r="6" fill="#fff"/><circle cx="83" cy="49" r="6" fill="#fff"/><path d="M52 67h32" stroke="#416a82" stroke-width="4" stroke-linecap="round"/><path d="M25 44H35m66 0h10M48 81v8m39-8v8" stroke="#416a82" stroke-width="4"/>',
 rocket:'<path d="M67 7Q104 29 92 69L67 87L42 69Q30 29 67 7Z" fill="#e7e9ef" stroke="#66758c" stroke-width="4"/><circle cx="67" cy="44" r="10" fill="#7ec8e1" stroke="#476d8a" stroke-width="3"/><path d="M43 62L22 81L48 78M91 62L112 81L86 78" fill="#e47f70" stroke="#955047" stroke-width="3"/><path d="M56 82Q67 106 78 82Q67 91 56 82Z" fill="#f1bd57"/>',
 train:'<rect x="24" y="28" width="86" height="50" rx="9" fill="#6ea6c8" stroke="#3d6682" stroke-width="4"/><path d="M31 36H54V55H31Zm31 0H85V55H62Z" fill="#e6f5f8"/><path d="M18 78H117" stroke="#554b42" stroke-width="5"/><circle cx="43" cy="80" r="10" fill="#59616b" stroke="#333b43" stroke-width="3"/><circle cx="91" cy="80" r="10" fill="#59616b" stroke="#333b43" stroke-width="3"/><path d="M88 28V12H104V28" fill="#d58b61" stroke="#765039" stroke-width="3"/>',
 trophy:'<path d="M42 13H92V43Q92 66 67 72Q42 66 42 43Z" fill="#f1c95d" stroke="#9b702a" stroke-width="4"/><path d="M42 23H24Q22 49 49 52M92 23H110Q112 49 85 52" fill="none" stroke="#9b702a" stroke-width="5"/><path d="M67 72V83m-20 0H87" stroke="#9b702a" stroke-width="5"/><path d="M67 24l5 10 11 2-8 7 2 11-10-6-10 6 2-11-8-7 11-2Z" fill="#fff1b1"/>',
 flask:'<path d="M53 10H81M59 10V42L31 77Q27 85 39 85H95Q107 85 102 77L75 42V10" fill="#9bd4dc" fill-opacity=".85" stroke="#4c7f88" stroke-width="4"/><path d="M42 67Q68 58 92 67L101 81H34Z" fill="#76b7d2"/><circle cx="56" cy="70" r="3" fill="#fff"/><circle cx="78" cy="74" r="4" fill="#fff"/>',
 moonlamp:'<path d="M86 10Q38 15 42 52Q47 85 83 80Q54 58 86 10Z" fill="#f3d477" stroke="#a17c35" stroke-width="4"/><circle cx="94" cy="24" r="3" fill="#fff2b5"/><path d="M67 81V88m-16 0H83" stroke="#86683c" stroke-width="4"/>',
 'floor-lamp':'<path d="M67 25V78M48 84H86M55 76H79" stroke="#795b43" stroke-width="5" stroke-linecap="round"/><path d="M43 24Q67 4 91 24L82 50H52Z" fill="#e9c77d" stroke="#8d7040" stroke-width="3.5"/><path d="M55 27Q67 18 79 27" fill="none" stroke="#fff0b8" stroke-width="3"/>',
 bulb:'<path d="M43 11V28" stroke="#6a756d" stroke-width="4"/><path d="M39 30Q21 42 35 60L43 70H77L85 60Q99 42 81 30Q60 17 39 30Z" fill="#ffe28a" stroke="#997a3d" stroke-width="4"/><path d="M47 70H73V80H47Z" fill="#9aabb3" stroke="#596c75" stroke-width="3"/><path d="M50 76h20" stroke="#fff" stroke-width="2"/>',
 stars:'<path d="M24 45L32 29L40 45L57 53L40 61L32 78L24 61L8 53Z M83 27L89 15L95 27L108 33L95 39L89 52L83 39L70 33Z" fill="#f6d16e" stroke="#a37b31" stroke-width="3"/><path d="M15 12Q58 75 106 10" fill="none" stroke="#6e9eb3" stroke-width="3"/>',
 cloud:'<path d="M25 67Q10 63 15 48Q19 35 34 38Q39 15 60 17Q80 17 84 39Q105 35 111 52Q116 69 98 72Z" fill="#eaf7fb" stroke="#8db7c7" stroke-width="4"/><path d="M45 75v8m28-8v8" stroke="#8db7c7" stroke-width="3"/>',
 bunting:'<path d="M13 18Q62 65 113 18" fill="none" stroke="#8c7657" stroke-width="3"/><path d="M27 29L42 34L34 55Z" fill="#e77e8e"/><path d="M53 42L69 45L61 67Z" fill="#e9c35e"/><path d="M79 43L95 37L92 61Z" fill="#77b8d2"/>',
 planets:'<path d="M24 25V78M67 11V79M106 27V78" stroke="#8b9b9c" stroke-width="2"/><circle cx="24" cy="58" r="12" fill="#83b5d5" stroke="#456d8c" stroke-width="2"/><circle cx="67" cy="42" r="17" fill="#e7a66e" stroke="#98633d" stroke-width="2"/><ellipse cx="67" cy="42" rx="24" ry="7" fill="none" stroke="#f5d88d" stroke-width="4" transform="rotate(-20 67 42)"/><circle cx="106" cy="57" r="10" fill="#b6a3d8" stroke="#6e5a96" stroke-width="2"/>',
 chime:'<path d="M66 8V28M30 29H102M42 29V76m25-47V84m25-55V72" stroke="#7b8b92" stroke-width="3"/><path d="M36 76H48L42 85Zm25 8H79L70 88Zm25-12H97L91 82Z" fill="#e0bf78" stroke="#9a7a43" stroke-width="2"/><path d="M30 29Q66 8 102 29" fill="none" stroke="#7b8b92" stroke-width="3"/>',
 balloon:'<path d="M67 10Q24 10 31 51Q35 73 67 76Q99 73 103 51Q110 10 67 10Z" fill="#e78b9d" stroke="#9b4e60" stroke-width="4"/><path d="M60 76l7 8 7-8" fill="#9b4e60"/><path d="M67 84v6" stroke="#9b4e60" stroke-width="2"/><path d="M47 26q-9 13-3 25" stroke="#ffdce2" stroke-width="4" fill="none" stroke-linecap="round"/>'
};
export function roomObjectThumbnail(id){
 const art=roomObjectShapes[roomObjectKinds[id]]||'<path d="M22 30H108V82H22Z" fill="#c78e5b" stroke="#754a2d" stroke-width="4"/><path d="M32 30V82m66-52V82M22 47H108" stroke="#f0c58e" stroke-width="3"/><rect x="58" y="48" width="15" height="19" rx="3" fill="#f3d36e" stroke="#8d632b" stroke-width="2"/>';
 const scale=1;
 const aspect=id==='rug'?' preserveAspectRatio="none"':'';
 return '<svg class="object-svg" viewBox="0 0 130 95"'+aspect+' focusable="false" aria-hidden="true" overflow="hidden"><g transform="translate(65 47.5) scale('+scale+') translate(-65 -47.5)">'+art+'</g></svg>';
}
const careKinds={
 apple:'fruit',pear:'fruit',banana:'fruit',berry:'fruit',
 sandwich:'meal',meal:'meal',soup:'soup',rice:'meal',
 water:'drink',waterjug:'drink',waterJug:'drink',glasswater:'drink',milk:'drink',
 toy:'ball',kiteToy:'kite',puzzleToy:'puzzle',playSet:'blocks',bubble:'bubbles',
 soap:'soap',towel:'towel',sponge:'sponge',shortNap:'rest',nap:'rest',deepRest:'moon',
 bandage:'bandage',medicine:'bottle',potion:'potion'
};
const careShapes={
 fruit:'<path d="M66 31Q38 16 28 41Q19 70 48 82Q69 90 83 74Q111 49 88 30Q77 21 66 31Z" fill="#e66f67" stroke="#98423e" stroke-width="4"/><path d="M66 31Q64 17 75 9" fill="none" stroke="#79543a" stroke-width="5"/><path d="M70 18Q88 5 99 19Q86 31 70 24Z" fill="#6fb879" stroke="#39794b" stroke-width="3"/><path d="M40 43q-5 15 3 23" fill="none" stroke="#ffd8b6" stroke-width="4" stroke-linecap="round"/>',
 meal:'<path d="M20 38Q67 18 114 38L105 78Q67 91 29 78Z" fill="#e6d3a6" stroke="#8d7145" stroke-width="4"/><path d="M28 42Q67 27 106 42" fill="none" stroke="#fff1ce" stroke-width="4"/><path d="M42 53q12-15 24 0t25 0" fill="none" stroke="#7ab46c" stroke-width="6"/><circle cx="49" cy="64" r="6" fill="#d9785f"/><circle cx="82" cy="65" r="6" fill="#e6b64e"/>',
 soup:'<path d="M24 43H108Q104 80 66 82Q28 80 24 43Z" fill="#e5a65f" stroke="#8b5835" stroke-width="4"/><path d="M21 43Q66 27 111 43" fill="none" stroke="#fff0cf" stroke-width="5"/><path d="M45 42q-10-12 0-22m22 22q-10-12 0-22m22 22q-10-12 0-22" fill="none" stroke="#9eaaa5" stroke-width="3" stroke-linecap="round"/>',
 drink:'<path d="M39 17H94L87 82H47Z" fill="#a8dceb" fill-opacity=".85" stroke="#4d8197" stroke-width="4"/><path d="M43 52Q66 44 90 52L87 79H47Z" fill="#66b9df"/><path d="M48 22h37" stroke="#fff" stroke-width="4"/><circle cx="59" cy="61" r="3" fill="#fff"/><circle cx="75" cy="69" r="3" fill="#fff"/>',
 ball:'<circle cx="67" cy="49" r="34" fill="#ed8b72" stroke="#98503e" stroke-width="4"/><path d="M42 24Q70 46 92 20M34 59Q68 39 100 69M61 16Q44 51 71 82" fill="none" stroke="#fff1d2" stroke-width="4"/>',
 kite:'<path d="M67 8L105 45L67 83L29 45Z" fill="#7abbdc" stroke="#466c91" stroke-width="4"/><path d="M67 8V83M29 45H105" stroke="#fff0c8" stroke-width="3"/><path d="M67 83q-15 12 0 19t0 19" fill="none" stroke="#9a5c70" stroke-width="3"/>',
 puzzle:'<path d="M24 22H53Q50 9 66 9Q82 9 79 22H110V52Q97 49 97 64Q97 79 110 76V85H75Q78 70 64 70Q50 70 53 85H24Z" fill="#e9b65f" stroke="#93682f" stroke-width="4"/><path d="M66 23V69M25 53H108" stroke="#fff1ca" stroke-width="3"/>',
 blocks:'<rect x="23" y="48" width="36" height="34" rx="5" fill="#e88a84" stroke="#934d4a" stroke-width="3"/><rect x="62" y="30" width="42" height="52" rx="5" fill="#75b9d1" stroke="#416c83" stroke-width="3"/><path d="M32 48V35H50V48m23-18V17H91V30" fill="#f1ca69" stroke="#936d30" stroke-width="3"/>',
 bubbles:'<circle cx="42" cy="62" r="17" fill="#b9e8ef" fill-opacity=".7" stroke="#6daebe" stroke-width="3"/><circle cx="77" cy="34" r="22" fill="#d7eff4" fill-opacity=".65" stroke="#80bdca" stroke-width="3"/><circle cx="99" cy="68" r="11" fill="#c7e9f1" fill-opacity=".7" stroke="#80bdca" stroke-width="3"/><path d="M69 21l6-5m-38 39 5-4" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
 soap:'<rect x="27" y="30" width="78" height="52" rx="19" fill="#9dd8df" stroke="#4c8c96" stroke-width="4"/><path d="M45 30Q45 18 57 18H76Q87 18 87 30" fill="#b5e9ec" stroke="#4c8c96" stroke-width="3"/><path d="M48 53h37" stroke="#e9ffff" stroke-width="4" stroke-linecap="round"/>',
 towel:'<path d="M31 17H103V81H31Z" fill="#83b9d4" stroke="#466f89" stroke-width="4"/><path d="M41 17V81m13-64V81m13-64V81m13-64V81m13-64V81" stroke="#d8eff7" stroke-width="3"/><path d="M31 30H103M31 68H103" stroke="#466f89" stroke-width="2"/>',
 sponge:'<rect x="25" y="27" width="83" height="54" rx="15" fill="#f0d26c" stroke="#9b7b2c" stroke-width="4"/><g fill="#c19d42"><circle cx="44" cy="44" r="3"/><circle cx="68" cy="39" r="3"/><circle cx="89" cy="52" r="3"/><circle cx="52" cy="67" r="3"/><circle cx="82" cy="70" r="3"/></g>',
 rest:'<path d="M25 54Q67 28 109 54V79H25Z" fill="#8eb8d8" stroke="#496b8a" stroke-width="4"/><path d="M32 50Q47 27 66 49Q84 27 102 50" fill="#fff0d6" stroke="#9a8061" stroke-width="3"/><path d="M35 79v9m64-9v9" stroke="#70513a" stroke-width="5"/>',
 moon:'<path d="M83 13Q36 17 39 54Q43 88 80 82Q51 61 83 13Z" fill="#f2d579" stroke="#a27c36" stroke-width="4"/><path d="M91 22l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z" fill="#a8c9df"/>',
 bandage:'<g transform="rotate(-35 67 48)"><rect x="24" y="30" width="86" height="36" rx="17" fill="#f2d6a5" stroke="#a9895e" stroke-width="4"/><rect x="53" y="30" width="28" height="36" rx="5" fill="#fff0d3" stroke="#c4a77b" stroke-width="2"/><circle cx="67" cy="48" r="5" fill="#e9b2a6"/></g>',
 bottle:'<path d="M51 13H83V27L94 39V82H40V39L51 27Z" fill="#a4d5ba" stroke="#4c8066" stroke-width="4"/><rect x="53" y="7" width="28" height="10" rx="3" fill="#6b9b7e"/><path d="M48 54H86" stroke="#e8fff1" stroke-width="4"/><path d="M67 43v22m-10-11h20" stroke="#fff" stroke-width="3"/>',
 potion:'<path d="M53 13H82V31L101 66Q108 82 90 84H43Q25 82 33 66L53 31Z" fill="#b59add" fill-opacity=".85" stroke="#70558e" stroke-width="4"/><path d="M38 65Q66 56 96 65L102 79H31Z" fill="#83c6d5"/><circle cx="52" cy="69" r="4" fill="#fff"/><circle cx="80" cy="74" r="3" fill="#fff"/>'
};
export function careItemThumbnail(id){
 const art=careShapes[careKinds[id]]||careShapes.bottle;
 return '<svg class="object-svg" viewBox="0 0 130 95" focusable="false" aria-hidden="true">'+art+'</svg>';
}
function renderWearable(id,p,f,l) {
 const art=wearableSvg[id];
 if(!art)return '';
 const zone=['boots','sneakers'].includes(id)?'feet':
   ['backpack','schoolbag'].includes(id)?'back':
   ['scarf','sports','kimono','coat','dress','shirt'].includes(id)?'body':
   'ornament';
 return '<g aria-hidden="true" data-wearable="'+id+'" data-wearable-zone="'+zone+'">'+art+'</g>';
}
function renderHeadgear(id,p,f,l,icon,overShell=false){
 if(p.egg)return '';
 const fit=fitHead(p,f,l);
 if(fittedHeadgear.has(id)){
  const zone=['helmet','bike-helmet'].includes(id)?'shell':id==='headphones'||Object.hasOwn(audioStyles,id)?'ears':'eyes';
  return '<g aria-hidden="true" data-headgear="'+id+'" data-fit-zone="'+zone+'">'+facePiece(id,fit)+'</g>';
 }
 if(Object.hasOwn(headgearShapes,id)){
  const y=fit.top+2;
  const sx=l>=81?1.09:l>=41?1.05:1;
  return '<g aria-hidden="true" data-headgear="'+id+'" transform="translate(100 '+(Math.max(-13,Math.min(11,y-63))-(overShell?10:0))+') scale('+sx+' 1) translate(-100 0)">'+headgearShapes[id]+'</g>';
 }
 if(['wizard','graduate','bow','flower','star','leaf'].includes(id)){
  const source=wearableSvg[id];
  if(!source)return '';
  const transform=id==='wizard'?'translate(0 10)':id==='graduate'?'translate(0 -5)':id==='bow'?'translate(28 -49)':id==='flower'?'translate(-17 -20)':id==='star'?'translate(-17 -27)':'translate(-11 -37)';
  return '<g aria-hidden="true" data-headgear="'+id+'" class="illustrated-headgear" transform="'+transform+'">'+source+'</g>';
 }
 return renderWearable(id,p,f,l);
}
function outfitLayer(id){
 if(['backpack','schoolbag'].includes(id))return -1;
 if(['helmet','bike-helmet'].includes(id))return 1;
 if(id==='headphones'||Object.hasOwn(audioStyles,id))return 2;
 if(['scarf','sports','kimono','coat','dress','shirt'].includes(id))return 3;
 if(id==='sunglasses'||id==='mask'||Object.hasOwn(glassesStyles,id))return 4;
 return Object.hasOwn(headgearShapes,id)||Object.hasOwn(wearableSvg,id)?3:0;
}
export function creatureArt(p,f,l,stage,accessory='',headgearId='',outfit){
 const selected=Array.isArray(outfit)?[...outfit]:[{id:headgearId,icon:accessory}];
 const shell=selected.some(item=>outfitLayer(item.id)===1);
 const ordered=[...selected].sort((a,b)=>outfitLayer(a.id)-outfitLayer(b.id));
 const backpackLayer=ordered.filter(item=>['backpack','schoolbag'].includes(item.id))
  .map(({id})=>{
   const art=wearableSvg[id];
   return art?'<g aria-hidden="true" data-wearable="'+id+'" data-wearable-zone="back">'+art+'</g>':'';
  }).join('');
 const hat=ordered.filter(item=>!['backpack','schoolbag'].includes(item.id))
  .map(({id,icon})=>renderHeadgear(id,p,f,l,icon,shell&&outfitLayer(id)===3)).join('');
 const c=f.color,e=f.accent;const substitute=s=>s.replaceAll('COLOR',c).replaceAll('EDGE',e);const mood=(p.sleep||p.hibernating)?'sleep':Math.min(...Object.values(p.needs||{}))<35?'sad':'happy';const branchColors={Ciencia:'#567cda',Tecnología:'#329ca6',Arte:'#c56ab4',Naturaleza:'#65a85e',Exploración:'#d49b43',Humanidades:'#9d72be',Deporte:'#e18957',Generalista:'#d6a649'};const branchColor=branchColors[p.branch]||'#f7cb63';const branchShapes={Ciencia:'<path d="M37 106 18 80 36 42 57 78Z M163 106 182 80 164 42 143 78Z" fill="#9db9fb"/>',Tecnología:'<path d="M21 88H52V145H29L13 127Z M179 88H148V145H171L187 127Z" fill="#8acbd1" stroke="#286c7a" stroke-width="3"/>',Arte:'<path d="M48 120Q-1 116 10 54Q40 29 62 76M152 120Q201 116 190 54Q160 29 138 76" fill="#e6a3d8" stroke="#a9539a" stroke-width="3"/>',Humanidades:'<path d="M46 69 14 43 23 115 56 141M154 69 186 43 177 115 144 141" fill="#c6a9ec" stroke="#7557a8" stroke-width="3"/>',Naturaleza:'<path d="M48 128Q-4 107 15 38Q68 57 48 128M152 128Q204 107 185 38Q132 57 152 128" fill="#8dcb84" stroke="#4b9061" stroke-width="3"/>',Exploración:'<path d="M46 118 4 88 17 51 58 79M154 118 196 88 183 51 142 79" fill="#e8b86c"/>',Deporte:'<path d="M48 112 7 125 23 77 48 88M152 112 193 125 177 77 152 88" fill="#f2a574" stroke="#a95335" stroke-width="3"/>',Generalista:'<path d="M48 122 10 82 40 56 59 86M152 122 190 82 160 56 141 86" fill="#f3d37e"/>'};const routeBody=l>=41?(branchShapes[p.branch]||branchShapes.Generalista):'';
const armor = evolvedArmor(f.id, l, c, e, branchColor);
const branchMark=l>=21?`<g><circle cx="100" cy="132" r="15" fill="${branchColor}" stroke="white" stroke-width="2"/><path d="M100 121l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z" fill="white"/></g>`:'';const aura=l>=41?'<path d="M28 140 Q6 85 43 40 M172 140 Q194 85 157 40" stroke="'+branchColor+'" stroke-width="5" fill="none" opacity=".65" stroke-linecap="round"/>':'';const sigils={Ciencia:'✦',Tecnología:'⚙',Arte:'♫',Humanidades:'✒',Deporte:'⚡',Generalista:'✧',Naturaleza:'❋'};const glyph=l>=41?'<text x="100" y="137" text-anchor="middle" font-size="20" fill="white">'+(sigils[p.branch]||'✧')+'</text>':'';const face=mood==='sleep'?'<path d="M63 99q11 11 22 0M115 99q11 11 22 0" stroke="#263e38" stroke-width="4" fill="none" stroke-linecap="round"/>':l>=41
  ? '<path d="M62 88l25 7q-2 17-13 17T62 88m51 7 25-7q1 24-12 24-11 0-13-17" fill="#263e38"/><circle cx="74" cy="97" r="3" fill="white"/><circle cx="126" cy="97" r="3" fill="white"/>'
  : '<ellipse cx="74" cy="96" rx="10" ry="14" fill="#263e38"/><ellipse cx="126" cy="96" rx="10" ry="14" fill="#263e38"/><circle cx="71" cy="91" r="4" fill="white"/><circle cx="123" cy="91" r="4" fill="white"/>';const egg=`<path d="M100 12C66 12 38 79 38 108a62 55 0 0 0 124 0C162 79 134 12 100 12Z" fill="${c}" stroke="${e}" stroke-width="4"/><circle cx="72" cy="84" r="11" fill="#fff8"/><circle cx="128" cy="115" r="15" fill="#fff8"/><text x="100" y="112" text-anchor="middle" font-size="34">${f.emoji}</text>${p.cracks>0?'<path d="m94 16 15 27-22 15 12 24" stroke="#435b50" stroke-width="4" fill="none"/>':''}${p.cracks>1?'<path d="m99 82 25 15-12 26 31 16 M99 82 67 95 59 125" stroke="#435b50" stroke-width="4" fill="none"/>':''}${p.cracks>2?'<path d="M109 43l25 9 10 21" stroke="#435b50" stroke-width="3" fill="none"/>':''}${p.cracks>3?'<path d="M67 95L45 80 38 62M112 123l-12 28" stroke="#435b50" stroke-width="3" fill="none"/>':''}`;return `<svg viewBox="0 -18 200 198" overflow="visible" role="img" aria-label="${p.egg?'Huevo':stage}"><ellipse cx="100" cy="163" rx="60" ry="9" fill="#284c4433"/>${p.egg?'':backpackLayer}${p.egg?egg:`<g class="sprite-body ${mood}">${aura}${routeBody}${armor.back}${anatomy(speciesFor(p)?.shape,c,e)}${substitute(shapes[f.id]||shapes.mystery)}${familyBody(f.id,[55,62,48,66,51][speciesFor(p)?.shape||0]+(l>=81?12:l>=61?9:l>=41?7:l>=21?5:0),[46,40,52,43,50][speciesFor(p)?.shape||0],c,e)}${speciesPattern(speciesFor(p)?.shape||0,e)}<ellipse cx="100" cy="130" rx="32" ry="23" fill="#ffffff70"/><ellipse cx="62" cy="151" rx="20" ry="10" fill="${e}"/><ellipse cx="138" cy="151" rx="20" ry="10" fill="${e}"/>${armor.front}${face}${familyFace(f.id,e)}<ellipse cx="55" cy="114" rx="9" ry="4" fill="#f2a4ad"/><ellipse cx="145" cy="114" rx="9" ry="4" fill="#f2a4ad"/><path d="${mood==='sad'?'M91 120q9 -12 18 0':'M91 114q9 12 18 0'}" stroke="#263e38" fill="none" stroke-width="3" stroke-linecap="round"/>${l>=21?'<path d="M100 57l5 8 9 2-7 6 1 9-8-4-8 4 1-9-7-6 9-2Z" fill="#ffe09a"/>':''}${branchMark}${glyph}${individualMark(p,c,e,l)}${hat}</g>`}</svg>`;}

// Mirrored silhouette details complement the existing anatomy and family colors.
const shoulderShapes = {
  nature: 'M53 109Q25 102 17 74Q44 77 63 94L59 115Z',
  tech: 'M54 111H24L14 95L22 74H49L62 92Z',
  mystery: 'M54 113L18 104L24 72L41 87L59 84L62 96Z',
  fire: 'M53 115Q23 113 20 85L32 92L30 66L61 91Z',
  ancient: 'M55 114L25 113L14 95L27 76L47 77L62 92Z',
  ocean: 'M54 115Q21 110 12 77L37 92L44 77L63 94Z',
  space: 'M55 115L18 107L18 89L41 72L63 94Z',
  art: 'M55 115C22 123 12 96 24 78L41 89L58 79L64 95Z',
  logic: 'M56 116L18 101L28 77L55 79L65 95Z',
  sound: 'M55 115H32L17 102L18 79L38 89L52 76L65 93Z',
  travel: 'M57 115L23 109L14 91L33 83L46 77L65 95Z',
  legend: 'M54 115L13 104L25 74L39 89L51 71L65 95Z'
};


// The advanced plating varies by family without changing earlier forms or the base anatomy.
const armorEngravings = {
  nature:'M100 103v19m0-7q-14-1-18-12 13 0 18 12m0 0q14-1 18-12-13 0-18 12',
  tech:'M86 106h11v-6h6v6h11v12h-11v6h-6v-6H86Z M91 112h3m12 0h3',
  mystery:'M107 101q-15 3-13 14 2 7 11 8-19 4-20-10 0-9 10-12Z M114 106v6m-3-3h6',
  fire:'M100 124q-14-4-10-13 4 4 7-3l1-8q11 6 12 16-1 8-10 8Z',
  ancient:'M85 122l6-3v-6h6v-6h6v6h6v6l6 3H85Z',
  ocean:'M84 108q8-10 16 0t16 0m-32 8q8-10 16 0t16 0',
  space:'M92 121q-12-1-5-8 9-9 21-10 13-1 3 8-9 7-19 10Z M100 106v13',
  art:'M88 121l9-13 3 3-9 13Z m13-10 5-7 4 3-5 7m-14-10h3m17 16h4',
  logic:'M100 101l13 7v9l-13 7-13-7v-9Z m0 12 13 7 13-7m-13 7v9',
  sound:'M84 113h6l4-8 5 17 6-16 4 8h7',
  travel:'M100 101l4 9 10 3-10 3-4 9-4-9-10-3 10-3Z M100 109v8',
  legend:'M86 104l6 5 8-8 8 8 6-5-4 15H90Z M94 123h12'
};

function evolvedArmor(family, level, color, edge, accent) {
  if (level < 41) return {back: '', front: ''};
  const plate = shoulderShapes[family] || shoulderShapes.logic;
  const shoulders = '<path d="' + plate + '"/><path d="' + plate + '" transform="translate(200 0) scale(-1 1)"/>';
  const adult = level >= 61;
  const master = level >= 81;
  const final = level >= 100;
  const halo = final ? '<circle cx="100" cy="87" r="78" fill="none" stroke="' + accent
    + '" stroke-width="2" stroke-dasharray="3 7"/>' : '';
  const silhouette = adult ? '<path d="M49 126 8 118 18 67 43 90 60 108M151 126l41-8-10-51-25 23-17 18" fill="'
    + color + '" stroke="' + edge + '" stroke-width="4"/>' : '';
  const crest = master
    ? '<path d="M66 58 57 25 80 37 100 14 120 37 143 25 134 58 100 67Z" fill="' + accent + '" stroke="' + edge + '" stroke-width="4"/>'
    : adult ? '<path d="M74 61 74 40 100 26 126 40 126 61 100 70Z" fill="' + accent + '" stroke="' + edge + '" stroke-width="3"/>' : '';
  const arms = master ? '<path d="M39 121 51 115 63 138 52 151 33 144Z M161 121l-12-6-12 23 11 13 19-7Z" fill="'
    + color + '" stroke="' + edge + '" stroke-width="4"/>' : '';
  const trim = final ? '<path d="M63 148l17 11h40l17-11M30 98l15 5m110 0 15-5M91 46l9-10 9 10" fill="none" stroke="#fff1b0" stroke-width="3" stroke-linecap="round"/>' : '';
  const engraving = '<path d="' + (armorEngravings[family] || armorEngravings.logic)
    + '" fill="none" stroke="#fff4cc" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>';
  const plated = adult ? '<path d="M66 109L78 100H122L134 109 122 129H78Z" fill="' + edge
    + '" stroke="' + accent + '" stroke-width="2.5"/>' + engraving : '';
  const filigree = master ? '<path d="M22 89l12 6 9-2m135-4-12 6-9-2M43 130l10-3m104 3-10-3" fill="none" stroke="'
    + accent + '" stroke-width="2.5" stroke-linecap="round"/>' : '';
  const relics = final ? '<path d="M8 62l4-7 4 7-4 7Zm176 0 4-7 4 7-4 7ZM38 36l3-6 3 6-3 6Zm118 0 3-6 3 6-3 6Z" fill="'
    + accent + '" stroke="' + edge + '" stroke-width="1.5"/>' : '';
  return {
    back: halo + silhouette + relics,
    front: '<g data-evolved-tier="' + (final ? 100 : master ? 81 : adult ? 61 : 41) + '">'
      + '<g fill="' + color + '" stroke="' + edge + '" stroke-width="3.5" stroke-linejoin="round">' + shoulders + '</g>'
      + crest + arms + plated + filigree + trim + '</g>'
  };
}

// Family silhouettes, preserving each species ID and existing evolution/accessory rendering.
function familyBody(id,rx,ry,c,e){const bodies={
nature:'M100 58 C54 54 34 85 43 122 Q49 158 100 158 Q151 158 157 122 C166 85 146 54 100 58Z',
tech:'M65 64 H135 Q158 64 158 86 V132 Q158 153 136 153 H64 Q42 153 42 132 V86 Q42 64 65 64Z',
mystery:'M100 57 Q141 59 154 92 Q171 126 145 146 Q124 159 100 149 Q75 164 49 146 Q29 127 45 93 Q58 61 100 57Z',
fire:'M100 57 Q129 76 146 100 Q166 127 141 148 Q100 168 59 148 Q34 128 54 100 Q72 77 100 57Z',
ancient:'M61 65 H139 L158 102 L143 151 H57 L42 102Z',
ocean:'M100 65 C140 65 163 86 165 114 C163 143 133 155 100 155 C67 155 37 143 35 114 C37 86 60 65 100 65Z',
space:'M100 57 C149 57 161 82 158 113 Q155 149 126 157 H74 Q45 149 42 113 C39 82 51 57 100 57Z',
art:'M100 60 C120 50 149 64 156 87 C174 113 155 144 129 153 C108 170 81 153 66 153 C38 148 28 118 46 91 C40 68 77 52 100 60Z',
logic:'M100 56 L150 82 L161 126 L131 154 H69 L39 126 L50 82Z',
sound:'M100 61 Q151 59 154 97 Q165 139 133 153 Q100 163 67 153 Q35 139 46 97 Q49 59 100 61Z',
travel:'M100 62 Q151 65 157 99 L150 135 Q144 154 100 158 Q56 154 50 135 L43 99 Q49 65 100 62Z',
legend:'M100 56 Q123 56 147 84 L160 113 L145 143 Q120 163 100 153 Q80 163 55 143 L40 113 L53 84 Q77 56 100 56Z'
};const d=bodies[id];return d?'<path d="'+d+'" transform="translate(100 111) scale('+rx/55+' '+ry/46+') translate(-100 -111)" fill="'+c+'" stroke="'+e+'" stroke-width="3" vector-effect="non-scaling-stroke"/>':'<ellipse cx="100" cy="111" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+e+'" stroke-width="3"/>';}
function speciesPattern(shape,e){return ['', '<circle cx="100" cy="72" r="6" fill="'+e+'" opacity=".65"/>','<path d="M92 73L100 65L108 73" fill="none" stroke="'+e+'" stroke-width="4" stroke-linecap="round"/>','<path d="M90 69h20M94 75h12" stroke="'+e+'" stroke-width="3" stroke-linecap="round"/>','<path d="M100 64l7 8-7 8-7-8Z" fill="'+e+'" opacity=".8"/>'][shape]||'';}

const speciesMotifs={
 nature:['M-10 5Q-11-9 4-10Q8 4-10 5M-10 5L4-10','M-12 4Q-7-10 0 2Q7-10 12 4M-12 4H12','M-9-3Q0-12 9-3L6 8H-6Z M-9-3H9','M0 10V-10M0 3L-9-4M0-2L9-8','M0 10V-9M-10 2Q0-10 10 2M-8 7H8'],
 tech:['M-10-8H10V8H-10Z M-5-3H5V3H-5Z','M-8-8H8V8H-8Z M-12-4H-8M-12 4H-8M8-4H12M8 4H12','M0-10L10-5V5L0 10L-10 5V-5Z M0-4V4','M-9-9H0V0H9V9H-9Z','M3-11L-8 2H0L-3 11L9-3H1Z'],
 mystery:['M0-11L3-3L11 0L3 3L0 11L-3 3L-11 0L-3-3Z','M-11 5Q-12-7 0-5Q9-11 12 3Q6 10-11 5','M-5-10Q9-4 5 10Q-9 6-5-10M-5-10Q-1 0 5 10','M0-11L10 4L0 10L-10 4Z M0-11V10M-10 4H10','M-11 0H11M0-11V11M-8-8L8 8M8-8L-8 8'],
 fire:['M0 10Q-13 3-4-7Q-2 0 2-11Q13 1 7 8Z','M-10 7L-3-8L2 1L8-10L11 7Z','M-11 8Q0-12 11 8M-6 8Q0-4 6 8','M0-11L-7 0L0 10L7 0Z M-10 5L0 10L10 5','M0-11L3-4L10-7L7 0L11 6L3 6L0 11L-3 6L-11 6L-7 0L-10-7L-3-4Z'],
 ancient:['M-11 8L0-10L11 8Z M-6 2H6','M0 11V-3M-8 2H8M0-3C-10-5-8-12 0-12C8-12 10-5 0-3','M-4 10V-5L0-11L4-5V10Z M-10 10H10','M-12 7Q-6-5 0 1Q6-8 12 7','M0-10Q-12-5-9 6L0 10L9 6Q12-5 0-10M0-10V10M-9-2H9'],
 ocean:['M-12 1Q-6-8 0 1T12 1M-12 7Q-6-2 0 7T12 7','M0 10V-9M0 1L-9-5M0-3L8-10M-9-5L-9-9M8-10V-4','M-9 0L3-9V9Z M3 0L11-7V7Z','M-10 5Q-8-9 0-10Q8-9 10 5Q0 12-10 5M0-10V8','M-11 4Q-7-10 3-6Q12-2 8 6Q2 12-4 5Q-8 0-1-2'],
 space:['M0-11L3-3L11 0L3 3L0 11L-3 3L-11 0L-3-3Z M-12-9L-8-5','M-10 8L5-7M-10 2L5-7M-4 10L7-3M5-7Q12-10 10-3L7-3','M-11 4Q-1-11 11-4Q1 11-11 4M0-8Q8-7 8 0Q7 8 0 8Q-8 7-8 0Q-7-8 0-8','M5-10Q-12-8-10 4Q-4 14 8 7Q-3 7-3-2Q-3-6 5-10','M-11 5Q-7-11 7-7Q16 0 5 9Q-3 13-7 4Q-9-4 1-4Q7-4 4 2'],
 art:['M-10-10H0V0H-10Z M0 0H10V10H0Z M0-10H10V0H0Z','M0-11Q-12 2-9 7Q0 14 9 7Q12 2 0-11Z','M-10 10L2-6L7-2L-5 10Z M2-6L7-11L12-6L7-2','M-11-9H-1V-1H-11Z M1-9H11V3H1Z M-11 1H-1V10H-11Z M1 5H11V10H1Z','M0-10Q-13-10-11 3Q-7 13 3 10Q12 10 8 4Q15-6 0-10M-5-4h1M3-5h1M-6 3h1'],
 logic:['M-11-6H-2L2 2H11M-11 6H-2L2-2H11','M-10-5L0-10L10-5V5L0 10L-10 5Z M-10-5L0 0L10-5M0 0V10','M0-10L10 8H-10Z M0-3L4 5H-4Z','M0-10L9-5V5L0 10L-9 5V-5Z M-9-5L9 5M9-5L-9 5','M-12 9L0-11L12 9Z M-6-1H6M-6-1L0 9L6-1'],
 sound:['M-11 2L-7 2L-7-6L-3 7L1-10L5 6L9-2H12','M-5 8V-10L9-6M-5 8Q-12 3-11 9Q-8 12-5 8','M-10 7V-7M-3 10V-10M4 7V-7M11 3V-3','M-11-8Q10-6 10 0Q10 6-11 8M-7-4Q4-2 4 0Q4 2-7 4','M-10 5V-8L7-11V3M-10 5Q-14 3-13 9Q-9 11-10 5M7 3Q2 1 3 7Q7 9 7 3'],
 travel:['M-11-8H11V8H-11Z M-4-8V8M4-8V8M-11 0H11','M0-12L5-1L0 12L-5 1Z M-11 0H11','M-10 10Q-10 0 0 0Q10 0 10-10M-10-10H-3M3 10H10','M-11 6Q-2-5 10-4M-11 0Q0-11 8-8M-11 10Q-1 5 11 6','M-12 7L-3-6L3 1L7-9L12 7Z M-12 7H12'],
 legend:['M0-11Q9-4 6 4Q3 11-3 8Q-11 2 0-11Z','M0-10Q11-10 11 0Q11 10 0 10Q-11 10-11 0Q-11-10 0-10M0-5Q5-5 5 0Q5 5 0 5Q-5 5-5 0Q-5-5 0-5','M-12 6Q-4-10 8-9Q13 2 0 9Q-7 11-12 6M-7 5L7-5','M0-11L9-4L6 9H-6L-9-4Z M0-11V9M-9-4H9','M-11 5L-8-8L0-2L8-8L11 5Z M-11 8H11']
};
export function motifPath(p){return speciesMotifs[p.family]?.[speciesFor(p)?.shape||0]||'';}
function individualMark(p,c,e,l){const d=motifPath(p);if(!d)return '';return '<g data-species-mark="'+speciesFor(p).id+'" transform="translate('+(l>=21?'130 132':'100 130')+') scale('+(l>=21?.72:1.04)+')"><circle r="14" fill="'+c+'" stroke="'+e+'" stroke-width="1.5"/><path d="'+d+'" stroke="'+e+'" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>';}
function familyFace(id,e){const details={
nature:'M50 110l-6-6m8 10-8-1m106-3 6-6m-8 10 8-1',
tech:'M52 82h11m74 0h11M49 116h9m84 0h9',
mystery:'M50 83q7-7 14-2m72 0q7-5 14 2',
fire:'M50 111l7-7 4 8m89-1-7-7-4 8',
ancient:'M46 81h17m74 0h17M48 87h12m80 0h12',
ocean:'M45 113q6-8 12 0m86 0q6-8 12 0',
space:'M51 83l3-6 3 6 6 3-6 3m86-6-3-6-3 6-6 3 6 3',
art:'M45 108l12-5m-10 12 12-5m82-7 12 5m-14 2 12 5',
logic:'M46 82l9-5 9 5m72 0 9-5 9 5',
sound:'M47 109v-9l10-4v9m86 4v-9l10-4v9',
travel:'M46 86l10-7 8 3m72 0 8-3 10 7',
legend:'M48 86l7-8 7 8m76 0 7-8 7 8'
};return '<path d="'+(details[id]||'')+'" fill="none" stroke="'+e+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>';}
