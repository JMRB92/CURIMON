// Original procedural vector sprites: independent silhouettes, no external assets.
import {anatomy,speciesFor} from './species.js';
import {glassesStyles,audioStyles} from './customization.js?v=vestuario';
const shapes={nature:'<path d="M100 61Q65 15 79 15Q106 21 100 61M100 61Q137 16 151 29Q139 58 100 61" fill="#79be70"/>',tech:'<rect x="48" y="46" width="104" height="99" rx="25" fill="COLOR" stroke="EDGE" stroke-width="4"/><path d="M100 46V22" stroke="EDGE" stroke-width="5"/><circle cx="100" cy="19" r="8" fill="#ffe186"/>',mystery:'<path d="M45 75Q24 7 59 22L83 65M117 65L141 22Q176 7 155 75" fill="COLOR" stroke="EDGE" stroke-width="3"/>',fire:'<path d="M50 92Q28 65 64 42Q59 75 84 54Q102 21 96 10Q143 39 134 69Q152 62 159 43Q185 82 149 108" fill="#ff9e59" stroke="EDGE" stroke-width="3"/>',ancient:'<path d="M46 70L56 30H144L154 70L165 125H35Z" fill="#e9bd73" stroke="EDGE" stroke-width="3"/><path d="M56 45H144M49 60H151" stroke="#587d9e" stroke-width="8"/>',ocean:'<path d="M42 101Q8 74 9 121Q15 143 49 128M158 101Q194 74 191 121Q185 143 151 128" fill="COLOR" stroke="EDGE" stroke-width="3"/><path d="M82 61Q100 29 118 61" fill="#e1ffff" stroke="EDGE" stroke-width="3"/>',space:'<ellipse cx="100" cy="96" rx="90" ry="31" transform="rotate(-20 100 96)" fill="none" stroke="#f8d987" stroke-width="9"/><path d="M100 56L109 34L116 56" fill="#ffe186"/>',art:'<path d="M53 82Q25 37 60 40Q73 8 100 40Q135 8 145 45Q180 40 148 83" fill="COLOR" stroke="EDGE" stroke-width="3"/><circle cx="73" cy="46" r="9" fill="#ffcb58"/><circle cx="120" cy="43" r="8" fill="#79c9e8"/>',logic:'<path d="M100 15L169 75L150 145H50L31 75Z" fill="COLOR" stroke="EDGE" stroke-width="4"/><path d="M100 15V75L31 75M100 75L169 75" fill="none" stroke="EDGE" stroke-width="3"/>',sound:'<path d="M52 80Q20 11 43 23Q68 39 81 63M119 63Q137 25 159 23Q178 20 148 80" fill="COLOR" stroke="EDGE" stroke-width="3"/><path d="M29 63V40L44 36V57" fill="none" stroke="EDGE" stroke-width="4"/>',travel:'<path d="M44 74L53 40Q100 6 147 40L156 74Z" fill="#d5a866" stroke="EDGE" stroke-width="3"/><path d="M25 73H175" stroke="EDGE" stroke-width="9" stroke-linecap="round"/>',legend:'<path d="M53 84Q10 19 41 22L80 62M120 62L159 22Q190 19 147 84" fill="COLOR" stroke="EDGE" stroke-width="3"/><path d="M100 54L87 29L100 6L113 29Z" fill="#ffe7a0" stroke="EDGE" stroke-width="3"/>'};

const headgearShapes={
 'wool-beanie':'<path d="M66 54V45c0-22 13-34 34-34s34 12 34 34v9Z" fill="#9460c1" stroke="#43226c" stroke-width="3"/><path d="M78 47v-6c0-11 5-18 12-23m10 30V15m20 32v-6c0-11-3-18-10-23" stroke="#cda9e8" fill="none" stroke-width="2.5"/><rect x="63" y="46" width="74" height="17" rx="5" fill="#b486d6" stroke="#43226c" stroke-width="3"/><path d="M72 50v9m8-9v9m8-9v9m8-9v9m8-9v9m8-9v9m8-9v9m8-9v9" stroke="#7544a5" stroke-width="2"/>',
 cap:'<path d="M66 58C69 37 83 29 104 31c18 2 28 11 31 26l-36 6Z" fill="#3889dc" stroke="#164f89" stroke-width="3"/><path d="M96 60c6-18 6-24 9-28m13 7 11 14" stroke="#9cdaf6" stroke-width="2.5" fill="none"/><circle cx="103" cy="31" r="3" fill="#d7eef8" stroke="#164f89" stroke-width="2"/><path d="M92 60c13-7 48-7 68 1-3 9-18 13-38 10l-29-7Z" fill="#64c8f4" stroke="#164f89" stroke-width="3"/><path d="M117 65q22-4 36-2" stroke="#e1faff" stroke-width="2" fill="none"/>',
 'ibex-horns':'<path d="M69 64C55 58 47 41 43 23Q38 5 26 0C48 1 57 16 63 31q6 17 20 24Z" fill="#ba9972" stroke="#55361d" stroke-width="3" stroke-linejoin="round"/><path d="M131 64c14-6 22-23 26-41q5-18 17-23c-22 1-31 16-37 31q-6 17-20 24Z" fill="#ba9972" stroke="#55361d" stroke-width="3" stroke-linejoin="round"/><path d="m43 19 9-5m-6 14 11-6m-7 16 12-7m-6 17 11-7m-5 15 11-7m84-30-9-5m6 14-11-6m7 16-12-7m6 17-11-7m5 15-11-7" fill="none" stroke="#765338" stroke-width="2.5" stroke-linecap="round"/>',
 'wc-plunger':'<rect x="96" y="18" width="9" height="36" rx="4" fill="#e1ae6f" stroke="#704020" stroke-width="3"/><path d="M100 22v18" stroke="#ffe0a2" stroke-width="2" stroke-linecap="round"/><path d="M78 59c3-10 10-16 22-16s19 6 22 16Z" fill="#ee696a" stroke="#842725" stroke-width="3"/><rect x="74" y="55" width="52" height="10" rx="5" fill="#bf3d4c" stroke="#842725" stroke-width="3"/><path d="M88 51q8-6 14-4" stroke="#ffb5a0" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
 'royal-crown':'<path d="M70 58 65 34l18 11 17-22 17 22 18-11-5 24Z" fill="#ffc953" stroke="#88530c" stroke-width="3" stroke-linejoin="round"/><circle cx="65" cy="33" r="4" fill="#ffe28e" stroke="#88530c" stroke-width="2"/><circle cx="100" cy="22" r="4" fill="#ffe28e" stroke="#88530c" stroke-width="2"/><circle cx="135" cy="33" r="4" fill="#ffe28e" stroke="#88530c" stroke-width="2"/><rect x="68" y="55" width="64" height="10" rx="4" fill="#ffda67" stroke="#88530c" stroke-width="3"/><path d="m100 43 5 5-5 5-5-5Z" fill="#ee6e91" stroke="#9e3253" stroke-width="1.5"/><circle cx="83" cy="52" r="2" fill="#4a8cc7"/><circle cx="117" cy="52" r="2" fill="#4a8cc7"/>',
 'cowboy-hat':'<path d="M65 57c7-9 6-24 15-28 6-3 12 5 20 5s14-8 20-5c9 4 8 19 15 28Z" fill="#d69856" stroke="#633916" stroke-width="3"/><path d="M71 48q29 8 58 0l6 9q-35 9-70 0Z" fill="#74401d" stroke="#633916" stroke-width="2"/><path d="M44 50c-6 18 23 22 56 22s62-4 56-22c-10 4-16 9-22 10-18 4-50 4-68 0-6-1-12-6-22-10Z" fill="#e5b572" stroke="#633916" stroke-width="3" stroke-linejoin="round"/><rect x="96" y="50" width="8" height="7" rx="2" fill="#ffdc72" stroke="#8b580c" stroke-width="1.5"/>',
 party:'<path d="m71 57 29-34 27 34Z" fill="#ffdc66" stroke="#8b4262" stroke-width="3" stroke-linejoin="round"/><path d="m81 45 12 4 15-14m-32 19 17 3 22-15" stroke="#f78cac" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M74 57q26 5 50 0l4 6q-28 9-58 0Z" fill="#ed79aa" stroke="#8b4262" stroke-width="3"/><circle cx="100" cy="22" r="5" fill="#8fe0dc" stroke="#55758b" stroke-width="2"/><path d="m66 37-3-7m72 8 5-7m-81 17-7 1m90 1 7 1" stroke="#8ed8ca" stroke-width="2.5" stroke-linecap="round"/>'
 ,'french-beret':'<path d="M63 51c1-15 9-24 25-28 15-4 38-1 48 10 5 5 6 13 0 19-17 11-60 13-73-1Z" fill="#ba4e6d" stroke="#6b273d" stroke-width="3"/><path d="M102 25l5-8" stroke="#6b273d" stroke-width="4" stroke-linecap="round"/><path d="M66 50c15 8 50 6 67-1v9c-21 7-51 8-67 1Z" fill="#8a344e" stroke="#6b273d" stroke-width="2.5"/>'
 ,'bucket-hat':'<path d="M68 52l9-29q23-8 46 0l9 29Z" fill="#68b7ad" stroke="#275f56" stroke-width="3"/><path d="M72 43q28 5 56 0l4 9H68Z" fill="#3a8b81"/><path d="M70 50q30 6 60 0l15 15q-45 16-90 0Z" fill="#88cfc0" stroke="#275f56" stroke-width="3"/><path d="M68 65q32 8 64 0" stroke="#d4f5ea" fill="none" stroke-width="2"/>'
 ,'explorer-hat':'<path d="M66 56c3-24 15-37 34-37s31 13 34 37Z" fill="#d9b678" stroke="#765635" stroke-width="3"/><path d="M71 48q29 8 58 0l4 7q-33 10-66 0Z" fill="#8a6a40"/><path d="M67 54q33 7 66 0l22 10c-12 14-98 14-110 0Z" fill="#edd09b" stroke="#765635" stroke-width="3"/><circle cx="92" cy="35" r="2" fill="#866541"/><circle cx="108" cy="35" r="2" fill="#866541"/>'
};
// These items share the face coordinates used by the sprite, not the hat anchor.
const fittedHeadgear=new Set(['sunglasses','headphones','helmet','mask',...Object.keys(glassesStyles),...Object.keys(audioStyles)]);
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
 if(!Object.hasOwn(headgearShapes,id))return '';
 return '<svg viewBox="17 -8 166 100" focusable="false" aria-hidden="true">'+headgearShapes[id]+'</svg>';
}
const wearableSvg = {
 bow:'<path d="M98 119Q72 96 65 111Q61 128 96 128L100 122L104 128Q139 128 135 111Q128 96 102 119Z" fill="#ed78a8" stroke="#873d68" stroke-width="3"/><circle cx="100" cy="122" r="7" fill="#ffd46c" stroke="#873d68" stroke-width="2"/>',
 scarf:'<path d="M57 115Q100 128 143 115L139 132Q100 146 61 132Z" fill="#e36b76" stroke="#8f3948" stroke-width="3"/><path d="M119 128L133 128L130 158L113 155Z" fill="#e36b76" stroke="#8f3948" stroke-width="3"/><path d="M65 124Q100 135 137 124" fill="none" stroke="#ffd1a2" stroke-width="3"/>',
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
  const [x,y,size]=['wizard','graduate'].includes(id)?[100,fit.top-8,43]:[100+fit.side*.48,fit.top+12,29];
  const glyph=String(icon||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  return glyph?'<text aria-hidden="true" x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="middle" dominant-baseline="central">'+glyph+'</text>':'';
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
  : '<ellipse cx="74" cy="96" rx="10" ry="14" fill="#263e38"/><ellipse cx="126" cy="96" rx="10" ry="14" fill="#263e38"/><circle cx="71" cy="91" r="4" fill="white"/><circle cx="123" cy="91" r="4" fill="white"/>';const egg=`<path d="M100 12C66 12 38 79 38 108a62 55 0 0 0 124 0C162 79 134 12 100 12Z" fill="${c}" stroke="${e}" stroke-width="4"/><circle cx="72" cy="84" r="11" fill="#fff8"/><circle cx="128" cy="115" r="15" fill="#fff8"/><text x="100" y="112" text-anchor="middle" font-size="34">${f.emoji}</text>${p.cracks>0?'<path d="m94 16 15 27-22 15 12 24" stroke="#435b50" stroke-width="4" fill="none"/>':''}${p.cracks>1?'<path d="m99 82 25 15-12 26 31 16 M99 82 67 95 59 125" stroke="#435b50" stroke-width="4" fill="none"/>':''}${p.cracks>2?'<path d="M109 43l25 9 10 21" stroke="#435b50" stroke-width="3" fill="none"/>':''}${p.cracks>3?'<path d="M67 95L45 80 38 62M112 123l-12 28" stroke="#435b50" stroke-width="3" fill="none"/>':''}`;return `<svg viewBox="0 0 200 180" role="img" aria-label="${p.egg?'Huevo':stage}"><ellipse cx="100" cy="163" rx="60" ry="9" fill="#284c4433"/>${p.egg?'':backpackLayer}${p.egg?egg:`<g class="sprite-body ${mood}">${aura}${routeBody}${armor.back}${anatomy(speciesFor(p)?.shape,c,e)}${substitute(shapes[f.id]||shapes.mystery)}${familyBody(f.id,[55,62,48,66,51][speciesFor(p)?.shape||0]+(l>=81?12:l>=61?9:l>=41?7:l>=21?5:0),[46,40,52,43,50][speciesFor(p)?.shape||0],c,e)}${speciesPattern(speciesFor(p)?.shape||0,e)}<ellipse cx="100" cy="130" rx="32" ry="23" fill="#ffffff70"/><ellipse cx="62" cy="151" rx="20" ry="10" fill="${e}"/><ellipse cx="138" cy="151" rx="20" ry="10" fill="${e}"/>${armor.front}${face}${familyFace(f.id,e)}<ellipse cx="55" cy="114" rx="9" ry="4" fill="#f2a4ad"/><ellipse cx="145" cy="114" rx="9" ry="4" fill="#f2a4ad"/><path d="${mood==='sad'?'M91 120q9 -12 18 0':'M91 114q9 12 18 0'}" stroke="#263e38" fill="none" stroke-width="3" stroke-linecap="round"/>${l>=21?'<path d="M100 57l5 8 9 2-7 6 1 9-8-4-8 4 1-9-7-6 9-2Z" fill="#ffe09a"/>':''}${branchMark}${glyph}${individualMark(p,c,e,l)}${hat}</g>`}</svg>`;}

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
