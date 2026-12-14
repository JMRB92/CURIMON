# CURIMON 2.0

CURIMON sigue siendo un juego completo sin cuenta ni conexión. La cuenta opcional de Google añade una copia privada de criaturas y XP mediante Firebase Spark, sin cambiar las partidas locales ni el banco de preguntas. Las monedas y el historial de juego permanecen en el dispositivo.

- El respaldo de la última versión pública anterior, **CURIMON 1.0**, es la rama [respaldo/curimon-1.0](https://github.com/JMRB92/CURIMON/tree/respaldo/curimon-1.0), commit `ee799603dff416d36cbf1011d56807f666c7ecf0`.
- El guardado del dispositivo conserva la clave `curimon_evolution_v2` y la identidad de instalación PWA.
- [Configuración y verificación de Firebase Spark](docs/configuracion-spark.md).

## Historial del desarrollo anterior

Las notas siguientes describen hitos anteriores y no son el inventario de la 2.0.

### Reglas históricas
- Huevo: 3 actividades de 6.º Primaria. Niveles 1–15 6.º Primaria, 16–40 ESO inicial, 41–60 ESO superior, 61–80 y 81–100 Bachillerato. Misiones evolutivas en 20,40,60,80,99. XP creciente. Selección estricta por curso, sin acumular XP más allá de la puerta.
- Días activos: diario, lunes a viernes o fin de semana. Cambios el siguiente lunes. Vacaciones congelan cuidados y recompensas. Visitas de descanso permiten aprender sin premio. Sin castigo por entrar en día de descanso.
- Alimentación -20, agua -25 y felicidad -15 por día activo. Vida baja cuando las necesidades son críticas. Hibernación a cero y recuperación parcial tras 3 actividades distintas. Descanso de energía gratis una vez por día; explorar cuesta 10. Cuidar no da XP extra.
- CURICOINS: retos 1/2/4, XP 5/10/20, solo una recompensa por actividad en 24h. Cuidado gana recursos tras 1–5 retos, sin moneda extra. Minijuegos: hasta 3 distintos premiados por día activo. Huevos adicionales 500/1500/4000/10000. Reserva sin consumo.
- Banco inicial de Infantil y Primaria añadido. Referencias RD 95/2022, 157/2022, 217/2022, 243/2022 y decretos extremeños 98/2022, 107/2022, 110/2022, 109/2022. Etiquetas preliminares, no certificación de cobertura de todos los saberes o modificaciones. Contenido pendiente de auditoría didáctica.

## Pruebas
npm test. GitHub Pages desde main / root. Sin sincronización ni combates online.

## Ampliación 1.2 (en desarrollo)
- 662246 XP totales, nivel 99: 40000 XP. Puertas: 5/10/15/20/30 retos. Pendiente equilibrar con misiones de mayor valor educativo.
- 6640 actividades, 1704 de Bachillerato (833 de primero, 871 de segundo), 636 de Primaria. 1869 actividades añadidas desde 1.1, incluidas 133 fichas conceptuales nuevas. Las plantillas son variantes, no saberes distintos. Etiquetas preliminares, pendientes de auditoría curricular.
- Marco estatal RD 243/2022; marco autonómico Decreto 109/2022 y su modificación Decreto 73/2025. Pendiente extracción exhaustiva de anexos y revisión de optativas/modalidades.
- Prueba real móvil pendiente.

## Adventure
30 mundos, 360 expediciones, 21 guardianes en arena local, 75 misiones. Ataque, defensa y cura mediante retos sin pistas; premio único por guardián. Sin daño en la vida real de la criatura ni Firebase. Selección de preguntas prioriza pendientes y errores. La cobertura curricular completa, la variedad de contenidos, el equilibrio a largo plazo y el multijugador siguen pendientes.

## Learning 1.2.2
6.º Primaria desde el huevo hasta nivel 15; 1.º ESO del 16 al 30. Contenido antiguo de Infantil y Primaria se conserva para el historial, no para progresión. 271 actividades nuevas de 6.º Primaria. Recompensas de misiones y expediciones automáticas; recursos de cuidado ganados se aplican si son necesarios o se guardan en la mochila. Energía: 100, explorar −10, arena −15, descanso diario gratuito y reinicio en día activo. Sin coste energético para aprender.

## Academy 1.3 (rama de desarrollo)
- 8245 actividades totales, 7575 activas; 2476 de Bachillerato (1129 y 1347). 1334 actividades nuevas tras deduplicar, 64 fichas conceptuales nuevas y variantes numéricas. No equivale a cobertura curricular completa.
- Catálogo estatal de materias comunes y modalidades de Bachillerato, incluyendo ambas vías de Artes. Fuentes consolidadas: RD 157/2022, RD 217/2022, RD 243/2022 (actualización 02/07/2026); modificación extremeña Decreto 73/2025. Academia muestra cobertura por materia; quedan saberes, competencias, optativas y verificación académica.
- Adaptación por desempeño, seguimiento de conceptos, repaso, requisitos de diversidad en las cinco evoluciones; progreso de partidas existente conservado. Las nuevas evoluciones tienen marcas gráficas de afinidad, no ilustraciones individuales.
- 30 mundos, 480 expediciones, 50 guardianes, 103 misiones y 60 minijuegos. Habilidad especial según afinidad, defensa y cura. No hay todavía captura salvaje ni equipos avanzados.
- Guardado mantiene clave curimon_evolution_v2 y esquema 2. Selecciona la copia más reciente entre IndexedDB y localStorage.
- Comprobaciones ejecutadas en JavaScript y DOM simulado: 31 integración + 12 de minijuegos (incluidas 1200 partidas). No se ha verificado navegador real, PWA offline ni el despliegue. Pruebas Node incluidas para reproducir.
- Sin Firebase, sin costes ni modificación de main. Objetivos 100000 actividades, cobertura legal completa, diseño, equilibrio integral y profundidad de aventuras pendientes.

## Mastery 1.4 (desarrollo)
- 9781 actividades totales, 9111 activas; 3986 de Bachillerato (1700 de 1.º, 2286 de 2.º). 1536 actividades nuevas respecto a Academy, tras deduplicar por curso/enunciado. Incluyen 19 nuevos modelos numéricos y 51 fichas conceptuales nuevas. El banco no equivale a cobertura curricular completa.
- 59 entradas del catálogo de ESO (comunes, opciones y optativas, organizadas por curso), actualización normativa Decreto 155/2026 de 28 de julio, aplicable 2026–2027; 21 fichas iniciales de optativas. La clasificación de actividades sigue siendo preliminar. Fuentes: https://doe.juntaex.es/otrosFormatos/html.php?anio=2022&doe=1640o&xml=2022040165 y https://doe.juntaex.es/eli/es-ex/d/2026/07/28/155.
- 500 expediciones, 30 recompensas de huevos salvajes deterministas tras completar cuarta ruta de cada mundo; sin coste, recogida automática y reserva. 118 misiones, 60 minijuegos, 50 guardianes. Combates locales con equipos de 2–3 criaturas, 24 habilidades de afinidad, relevos, cargas del rival y premios únicos por modalidad. Sin Firebase.
- 2460 combinaciones SVG distintas comprobadas (formas procedurales por especie, etapa y afinidad, no ilustraciones individuales). Mejora de siluetas y crestas.
- Misma clave de guardado y esquema 2. Carga la copia válida más reciente; si ambas fallan, se bloquea escritura y permite exportar datos de recuperación. No cambia la curva de 662246 XP ni los niveles educativos. No se modificó main.
- Pruebas ejecutadas: 24 escenarios de integración inicial, 29 finales (incluyen cinco puertas, 50 guardianes, 60 minijuegos, 84 días de calendario y DOM simulado), y 1520 problemas verificados con oráculo independiente. Scripts Node actualizados. La interfaz real, instalación offline y accesibilidad móvil requieren pruebas de navegador; pendiente cobertura íntegra de saberes y competencias, ampliar biblioteca sin duplicación conceptual, equilibrio con alumnado, más misiones e identidad gráfica.

## Knowledge 1.5
- 11200 actividades totales, 10530 activas; 5144 en Bachillerato (2164 y 2980), 382 de 6.º Primaria. 1419 actividades añadidas tras deduplicar por curso/enunciado; incluye 1320 variantes numéricas generadas y comprobadas antes de deduplicar, y 162 fichas conceptuales o lingüísticas generadas. No son 1419 saberes distintos.
- Todas las entradas del catálogo actual tienen al menos una actividad; 13 entradas de ESO previamente vacías cubiertas. Esto no certifica el currículo completo ni todas las competencias/optativas.
- 370 misiones (245 académicas nuevas, más siete de pruebas de dominio): objetivos por materia, curso y conceptos distintos, cobro automático y lista paginada. Prueba opcional de cinco conceptos, sin pistas, con feedback inmediato, premio adicional máximo una vez por curso y día activo. Selección de preguntas por conceptos, no por cantidad de variantes.
- Guardado mantiene clave y esquema anteriores, sin Firebase ni cambios de curva. HTML autónomo actualizado.
- CI anterior: 26/26 pruebas Node y sintaxis superadas en ejecución 48141593713. Primera prueba Chromium bloqueada por incompatibilidad de Ubuntu 26.04 con Playwright fijado; se cambia a Ubuntu 24.04. El flujo final se comprueba por commit, no se presupone aprobado.
- Pendiente: ampliar contenidos y variedad hasta objetivo, verificar currículo y respuestas conceptuales, prueba con alumnado, diseño gráfico y equilibrio a largo plazo. main permanece intacta.

## Discovery 1.6
- 11348 actividades totales, 10678 activas, 5243 de Bachillerato (2206 y 3037), 393 de 6.º Primaria. 148 preguntas nuevas no generadas por variación masiva: 126 de razonamiento y 22 con tablas de datos ficticios. El banco activo tiene 856 claves conceptuales según la agrupación actual; no equivalen a 856 saberes oficiales ni certifican cobertura curricular.
- 421 misiones, 289 académicas. Reto opcional sin pistas, con bonus de 10/20/30/60/80 XP según nivel, una sola vez por clave conceptual y partida, si se acierta a la primera y el reto tiene derecho al premio normal. Las evoluciones conservan sus requisitos; expediciones y guardianes priorizan conceptos distintos, con alternativas cuando no hay suficientes. No cambia la curva de 662246 XP ni la energía.
- Práctica por tema, tablas accesibles, arena visual con sprites existentes y símbolos, rutas compactas, cuidado directo con existencias que caben en la necesidad restante, minijuegos bloqueados agrupados. No son ilustraciones individuales nuevas.
- Simulación determinista, respuestas siempre correctas, máximo 40 por día activo, cuidando una criatura y sin expediciones, combates ni pruebas de dominio: juego normal diario 936 días activos / 37439 respuestas; con retos sin pistas 876 días activos / 35021 respuestas. Calendario escolar: 1226 días naturales; fines de semana: 3066 días naturales, en ambos casos 876 activos. Salud mínima 100 en este escenario, cinco puertas superadas y 699 bonus únicos. No es una estimación de duración real con alumnado; sigue pendiente ajustar economía y duración con pruebas reales.
- Guardado compatible con esquema y clave previos, HTML autónomo actualizado, sin Firebase ni cambios de main. CI de cambios iniciales de Discovery superada (48144837605); comprobar el commit final antes de publicar. Pendientes: ampliación curricular exhaustiva, revisión humana de preguntas y prueba con alumnado real, mayor diversidad de ilustraciones y diseño, equilibrio final.

## Workshop 1.7
- 11428 actividades totales, 10758 activas, 5287 de Bachillerato (2224 y 3063), 401 de 6.º Primaria. 80 talleres originales: 54 de relación de conceptos y 26 de secuencias, 44 de Bachillerato. 936 claves conceptuales activas según agrupación actual, 439 misiones (307 académicas). No equivale a cobertura curricular íntegra.
- Talleres disponibles en pruebas sin pistas y guardianes, con orden de opciones aleatorio por sesión y corrección detallada al responder. Pruebas de dominio equilibradas por tipo, materia y concepto en lugar de número de variantes. Talleres nuevos otorgan 5 XP adicionales; se mantienen reglas contra recompensas repetidas.
- 12 siluetas de familia diferenciadas y cinco marcas de especie. Ficha por criatura, vista previa de seis formas y estadísticas. 360 SVG distintos comprobados para una afinidad fija; son gráficos procedurales, no 360 ilustraciones individuales. Previsualizaciones no desbloquean evoluciones.
- Reanudar la ruta del mundo actual ya visitado cuesta 0 energía; cambiar de mundo mantiene 10 de energía y sus requisitos. Se conservan XP, calendario, inventario, criaturas y esquema/clave de guardado, sin Firebase ni cambios de main.
- Simulación determinista, máximo 40 aciertos por día activo, una criatura y cuidado de necesidades, sin aventuras, combates ni pruebas de dominio: 869 días y 34756 respuestas hasta nivel 100, 80 respuestas de evolución, salud mínima 100. No es duración real garantizada. Comparación 1.6: 876 días con el mismo escenario.
- Verificación: 160 pruebas de dominio simuladas, 360 formas comprobadas, viaje entre mundos y retroalimentación en DOM simulado; CI del commit f2dbe276e182a63775c70806faf2a1f03e99d332 superada, incluida Chromium. Revisar la ejecución del commit final. Queda revisión académica humana, ampliación de variedad curricular, ilustración artística individual y validación de equilibrio con alumnado real.

## Journey 1.8
- 11480 actividades totales, 10810 activas; 5318 de Bachillerato (2237 y 3081). 406 de 6.º Primaria. 52 casos originales de selección múltiple (31 de Bachillerato), 988 claves conceptuales activas, 447 misiones.
- Selección múltiple integrada en aprendizaje, pruebas y combates. Comprobación por conjunto exacto, explicación y soluciones después de responder. Los casos nuevos reciben 5 XP extra sobre la recompensa de dificultad.
- Repaso sin pistas de contenidos previos: registra consolidación en días distintos, sin XP ni monedas por cursos anteriores. Agrupación de repasos por concepto; excluye cursos futuros.
- Cinco roles de combate según especie: equilibrada, resistente (+1 vitalidad), atacante (+1 ataque desde nivel 21), sanadora (+1 cura) y táctica (empieza con una carga especial). Reserva voluntaria manteniendo al menos una criatura activa.
- Conserva claves de almacenamiento, XP, niveles, criaturas, objetos e historial. Sin Firebase ni publicación en main. HTML autónomo actualizado.
- 15 comprobaciones de integración, incluidas 80 pruebas de dominio simuladas. Pruebas reproducibles añadidas. Verificar CI del commit final. Pendiente: revisión curricular exhaustiva y humana, ilustraciones originales individuales y equilibrio con jugadores reales.

## Polish 1.9
- 11590 actividades totales, 10920 activas, 5329 de Bachillerato (2244 y 3085), 407 de 6.º Primaria. 1098 claves conceptuales activas, 490 misiones (358 académicas).
- Refuerzo de 110 preguntas originales para las 46 entradas con menos de cinco claves conceptuales. Las 121 entradas curso/materia del catálogo existente tienen ahora al menos cinco. No constituye una verificación exhaustiva del currículo oficial ni una revisión docente independiente. Contenidos con revisión académica pendiente.
- 60 emblemas vectoriales individuales dibujados en código, rasgos faciales por familia y conservación de la paleta elegida en las vistas evolutivas. 360 combinaciones de forma verificadas. No son 360 ilustraciones artísticas independientes.
- Sin cambios en curva, energía, reglas de combate, claves o esquema de guardado, Firebase o main. HTML autónomo actualizado. Comprobadas 8 condiciones de integración y añadidas dos pruebas Node y una ampliación de Chromium. El commit de partida 97273d1f4e5955181bc4ad3e6330889ce7f0efdb pasó CI (48150195067); consultar resultado del nuevo commit.
- Pendientes de validación externa: revisión completa de saberes y competencias oficiales y respuestas conceptuales, prueba con alumnado real y equilibrio a largo plazo. No se declaran cerrados esos aspectos mediante pruebas técnicas.

## 1.9.2 — Bienvenida
Pantalla inicial con icono oficial intacto, animación breve y respeto a movimiento reducido, nueva/continuar aventura y acceso a ajustes y copias. No se reinicia ninguna partida ni se modifica el almacenamiento. La bienvenida aparece al abrir o recargar, no al navegar entre apartados. Sin música añadida ni nuevas dependencias. Se actualiza la caché y el HTML autónomo.
