// Route-specific special abilities. Three tiers per affinity, no extra currencies.
const definitions={
Ciencia:[['Pulso de energía',4,0,false],['Reacción en cadena',6,0,false],['Campo de unificación',8,0,true]],
Tecnología:[['Impulso mecánico',3,0,true],['Escudo automatizado',5,0,true],['Circuito perfecto',7,1,true]],
Humanidades:[['Argumento certero',3,1,false],['Memoria de siglos',4,2,true],['Sabiduría compartida',6,3,true]],
Arte:[['Armonía cromática',2,2,false],['Sinfonía de formas',4,3,false],['Creación sublime',5,4,true]],
Naturaleza:[['Raíz vital',2,2,true],['Renacer del bosque',3,4,true],['Equilibrio natural',5,5,true]],
Exploración:[['Ruta inesperada',4,0,false],['Horizonte abierto',5,1,true],['Mapa del infinito',7,2,true]],
Deporte:[['Esfuerzo veloz',4,0,false],['Resistencia activa',5,2,false],['Impulso definitivo',7,2,true]],
Generalista:[['Curiosidad',3,1,false],['Conocimiento unido',5,2,false],['Síntesis total',6,3,true]]
};
export const skills=Object.entries(definitions).flatMap(([route,rows])=>rows.map(([name,damage,heal,shield],tier)=>({id:route+'-'+tier,route,name,damage,heal,shield,minLevel:[1,41,81][tier]})));
export function specialFor(route,l){return skills.filter(x=>x.route===(definitions[route]?route:'Generalista')&&x.minLevel<=l).at(-1)||skills.find(x=>x.route==='Generalista');}
export function intent(b,boss){return boss?.level>=16&&(b.round+1)%3===0?'charge':'normal';}
export function counterDamage(boss){return boss.level>=70?2:1;}
