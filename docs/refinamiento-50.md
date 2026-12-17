# Inventario de refinamiento CURIMON — 50 actuaciones

Estados conservadores: V = validado mediante pruebas; I = implementado, pendiente de pruebas específicas; P = pendiente. No publicar main hasta completar.

## Técnica
1. [V] Recuento activo
2. [V] Mínimos por materia
3. [V] Identificadores únicos
4. [V] Compatibilidad motor
5. [V] Integridad histórica
6. [V] Enunciados exactos
7. [V] Incubación
8. [P] Validación final

## Calidad
9. [P] Claridad
10. [P] Adecuación curricular
11. [P] Respuestas inequívocas
12. [P] Distractores
13. [P] Duplicados semánticos
14. [V] Explicaciones (filtro de tautologías: 0 alertas; no equivale a certificación académica completa)
15. [P] Unidades
16. [P] Contexto suficiente
17. [P] Dificultad
18. [P] Diversidad

## Juegos
19. [V] Electricidad variable
20. [V] Diagramas eléctricos
21. [V] Interacción eléctrica
22. [V] Dificultad eléctrica
23. [V] Química
24. [V] Geografía
25. [V] Historia
26. [V] Estructuras
27. [V] Robótica
28. [V] Inglés
29. [V] Biología y reciclaje
30. [V] Variantes extra y avanzadas

## Interfaz
31. [V] Cuatro pestañas
32. [V] Aprender
33. [V] Juegos
34. [V] Más
35. [V] Inicio simplificado
36. [V] Accesibilidad (pruebas funcionales específicas; no certificación WCAG completa)
37. [V] Navegación secundaria
38. [V] Móvil
39. [V] Escritorio
40. [V] Prueba visual (R129: Inicio, Aprender, Juegos y Más revisados en 320 y 1280 px; R157: regresión Chromium en móvil, escritorio y offline)

## Progresión
41. [V] Nivel criatura exclusivo (regresión R123: criaturas independientes)
42. [V] Desbloqueos
43. [V] Recompensas equilibradas (R162/R163: transacciones reales, idempotencia, descanso, compras, cuidados, colección, incubación, jefes y expediciones; 48 perfiles de progresión y límite económico de baja actividad documentados)
44. [V] Conservar partidas
45. [V] Flujo evolución

## Pruebas
46. [V] Inventario estricto
47. [V] Regresión
48. [V] Generación masiva
49. [V] PWA
50. [P] Publicación

R99: regresión robot fallida por ruta fija de prueba. R100: búsqueda de ruta y variantes adicionales; resultados pendientes. Revisión semántica individual no certificada.

R100: ejecución 49135217767 satisfactoria, inventario estricto y 6.000 simulaciones. R101: esquemas con interruptor visual, inicio simplificado; pendientes pruebas visuales y revisión semántica. Las pruebas de juegos acreditan funcionamiento mecánico, no calidad pedagógica completa.

R102: añadidas pruebas Chromium de navegación, interruptor, escritorio y conservación offline; triaje automatizado de calidad por materia. Pendiente resultado; no cerrar calidad semántica por heurísticas.

R102: ejecución 49135731255 superada, Chromium en móvil/escritorio, navegación, interruptor y recarga offline con partida preservada. Triaje: 35.997 actividades, 2.178 alertas de explicación, 166 brevedad, 40 coincidencias y 2 contexto (no equivalen a errores). R103: 32 explicaciones de Dibujo Técnico aplicado II revisadas; pendiente regresión. Pruebas visuales de todos los circuitos y accesibilidad completa siguen pendientes.

R104: completadas las 68 explicaciones restantes detectadas de Dibujo Técnico aplicado II (100 explicaciones revisadas entre R103 y R104). No equivale a certificar toda la materia. R103 validado en 49135885714. Pendiente regresión R104.

R105: corregidas 60 explicaciones específicas (20 Historia de España, 20 Historia de la Filosofía, 20 Filosofía), acumulado 160 intervenciones. Identificadores, preguntas y respuestas conservados. Pendiente validación R105. Estado 31/50 sin nuevos cierres.

R106: 90 explicaciones específicas incorporadas (preguntas 021–050 de Historia de España, Historia de la Filosofía y Filosofía). Acumulado 250 intervenciones; 31/50 actuaciones validadas. R105 superó ejecución 49136483394. R106 pendiente de validación. Se mantienen identificadores, enunciados y respuestas.

R107: 150 explicaciones específicas incorporadas (preguntas 051–100 de Historia de España, Historia de la Filosofía y Filosofía). Acumulado 400 intervenciones; 31/50 actuaciones validadas. R106 ejecución 49136744077 pendiente al inicio; R107 pendiente de validación. Se mantienen identificadores, enunciados y respuestas.

R108: 150 explicaciones específicas incorporadas (101–150 de Historia de España, Historia de la Filosofía y Filosofía). Acumulado 550 intervenciones; 31/50 actuaciones previamente validadas. Implementación acelerada sin CI intermedia; validación agrupada pendiente. Se conservan IDs, enunciados y respuestas.

R109: 150 explicaciones específicas incorporadas (151–200 de Historia de España, Historia de la Filosofía y Filosofía). Acumulado 700 intervenciones; 31/50 actuaciones previamente validadas. Sin CI intermedia. Identificadores, enunciados y respuestas conservados.

R110: completados los tres módulos prioritarios, 224 explicaciones adicionales (Historia de España 201–287, Historia de la Filosofía 201–278, Filosofía 201–259). Acumulado 924 explicaciones intervenidas, incluyendo preguntas que no necesariamente estaban marcadas por el triaje. 31/50 previamente validadas; sin pruebas intermedias. Identificadores, enunciados y respuestas conservados.

R111: 190 explicaciones específicas incorporadas (Artes Escénicas I 001–120, Latín II 001–035, Análisis Musical II 001–035). Acumulado 1114 intervenciones; 31/50 previamente validadas. Sin pruebas intermedias. Se mantienen identificadores, preguntas y respuestas; quedan módulos incompletos.

R112: 160 explicaciones específicas incorporadas (Artes Escénicas I 121–180, Latín II 036–085, Análisis Musical II 036–085). Acumulado 1274 intervenciones, incluyendo registros no marcados inicialmente; 31/50 previamente validadas. Sin CI intermedia. Identificadores, enunciados y respuestas conservados.

R113: 65 explicaciones deficientes corregidas selectivamente (Latín II 44, Análisis Musical II 21). Acumulado 1339 intervenciones. Artes Escénicas I: no se modificaron las preguntas restantes por coincidencia literal o fórmulas genéricas en el filtro aplicado; queda pendiente la revisión de otros defectos. Sin CI intermedia. 31/50 actuaciones previamente validadas. IDs, enunciados y respuestas preservados.

R114: 200 explicaciones que repetían literalmente la respuesta sustituidas por explicaciones específicas (40 por módulo: Fundamentos Artísticos, Movimientos Culturales y Artísticos, Dibujo Artístico II, Coro y Técnica Vocal II, Historia de la Música y la Danza; IDs 001–040). Acumulado 1539 intervenciones. Quedan 60 alertas iniciales por módulo de estos cinco. Sin CI intermedia; 31/50 previamente validadas. IDs, enunciados, opciones y respuestas preservados.

R115: 300 explicaciones deficientes sustituidas por explicaciones específicas (IDs 041–100 en Fundamentos Artísticos, Movimientos Culturales y Artísticos, Dibujo Artístico II, Coro y Técnica Vocal II e Historia de la Música y la Danza). Completados los cinco lotes de 100 alertas literales identificadas. Acumulado 1839 intervenciones; 419 alertas iniciales de seis materias restantes y otras actuaciones generales pendientes. Sin CI intermedia; 31/50 previamente validadas. IDs, enunciados, opciones y respuestas preservados.

R116: 60 explicaciones específicas de Artes Escénicas II (001–030 de ambos módulos). Acumulado 1899 intervenciones. Quedan 359 alertas iniciales del bloque de seis materias. Sin CI intermedia; IDs, preguntas y respuestas conservados; 31/50 previamente validadas.

R117: 60 explicaciones específicas incorporadas: Artes Escénicas II 031–050 y 031–040 (30), Volumen 53–110 en las 30 preguntas de seguimiento/error identificadas. Acumulado 1959 intervenciones; quedan 299 alertas iniciales de este bloque. 31/50 previamente validadas. Sin CI intermedia; IDs, enunciados y respuestas preservados.

R118: 237 explicaciones específicas incorporadas (Volumen 50, Coro I 72, Educación Física 60, Técnicas de Expresión Gráfico-plástica 55). Acumulado 2196 intervenciones; quedan las 62 alertas iniciales de Cultura Audiovisual. 31/50 previamente validadas. Sin CI intermedia; IDs, enunciados, opciones y respuestas preservados.

R119: 62 explicaciones específicas de Cultura Audiovisual (068–189, dos por grupo de cuatro). Acumulado 2258 intervenciones; completado el bloque de 419 alertas iniciales de seis materias. El recuento de intervenciones no equivale a certificar la ausencia de otras deficiencias. Actuación 14 pasa a I, 31/50 previamente validadas. Sin CI intermedia; IDs, enunciados, opciones y respuestas preservados. Producción sin modificar.

R120: navegación secundaria con retorno a sección, acceso directo por materia, asociación de etiquetas, foco de diálogos, foco visible y movimiento reducido; guía de evolución y próximos desbloqueos sin alterar progresión guardada. Actuaciones 36, 37, 42 y 45 pasan a I, pendientes de validación específica. No se modifican tasas de recompensa sin comprobar su equilibrio. Triaje conserva símbolos matemáticos y musicales para reducir falsos duplicados. 31 V, 6 I, 13 P. Sin CI intermedia.

R121: corrección del límite de XP para evitar disminuir experiencia histórica; mensaje de recompensa refleja XP y monedas efectivamente concedidos, incluidos límites de evolución. Prueba específica añadida. Sin cambios en curva, precios, premios ya cobrados o partidas. 31 V, 7 I, 12 P antes de CI. Se inicia validación agrupada de regresión, inventario y navegador. Calidad semántica pendiente: no se acredita mediante pruebas automáticas por sí solas.

R122: R121 ejecución 49147341943 superada, 44/44 pruebas, navegador/offline e inventario 35.997 sin déficits, históricos conservados. Triaje: 0 tautologías, 128 enunciados breves, 2 contextos (tabla data16-11 y texto incluido intensive-eso3-lengua-d-018; falsos positivos), 3 coincidencias. Se corrige el duplicado nuevo intensive-eso4-bio-c-212 mediante cruce diferente con la misma respuesta numérica. Las dos coincidencias sixth-162 y sixth-202 son históricas, no se alteran sin una política explícita de migración. No se certifica el resto de calidad semántica. 32 V, 6 I, 12 P antes de CI R122.

R123: R122 CI 49147668955 superada. Añadidas verificaciones específicas de navegación secundaria, práctica por materia, cierre de diálogos por teclado, etiquetas de ajustes, guía evolutiva y desbloqueos, independencia de niveles entre criaturas, recompensa efectiva, no duplicación y descanso. Pendientes resultados R123. No se declaran validadas accesibilidad universal ni calidad semántica íntegra mediante estas pruebas. Sin cambios en datos educativos ni partidas.

R124: R123 ejecución 49148958954: inventario estricto y regresión funcional superados, incluida independencia de nivel y premios únicos/descanso. Fallo de navegador en el propio selector de prueba: esperaba visibilidad de un diálogo correctamente cerrado por Escape. Se sustituye por espera de ocultación del diálogo abierto y comprobación explícita de su propiedad open=false. No se suprime ninguna comprobación. 33 V, 5 I, 12 P antes del nuevo resultado. Sin modificación de preguntas, partidas ni producción.

R125: R124 CI 49149283555 SUCCESS, 46/46 pruebas y navegador/offline. Se acreditan 36, 37, 42 y 45 según alcance de pruebas funcionales. Se sustituyen 17 preguntas de clasificación teatral repetitiva o ambigua por preguntas de análisis dramático específicas, con distractores diferenciados y explicaciones razonadas; se mantienen IDs e índice de respuesta. Las 2258 intervenciones previas se conservan como recuento histórico. 37 V, 1 I, 12 P antes de CI R125. Calidad curricular integral y visual aún no certificadas. No se publica producción.

R126: CI 49261205864 superada, 47/47 pruebas, inventario estricto y Chromium con guardado y recarga offline. La revisión de capturas a 320 px (Inicio) y 1280 px (Juegos) comprobó la presentación de ambas vistas. El aviso de contexto data16-11 corresponde a un ejercicio con tabla incorporada: oferta y demanda coinciden en 60 unidades a 6 €. Las actuaciones 40 y 43 requieren todavía una revisión de mayor alcance.

R128: CI 49273574712 detectó que R127 alteró siete actividades históricas de Infantil. Se restaura su contenido original, se conserva la corrección de Lengua de R126 y se actualiza la caché. Se mantiene la protección estricta del inventario histórico.

R129: se verifica visualmente Inicio, Aprender, Juegos y Más a 320 y 1280 px en Chromium, sin desbordamiento horizontal en las ocho vistas. El inventario adicional detecta 299 enunciados idénticos entre cursos, 199 de ellos exclusivamente históricos; una coincidencia no implica error. Se contextualiza la pregunta sobre instalación artística de Volumen (1.º de Bachillerato) para evaluar la relación entre obra, espacio y público, conservando el ID y el índice correcto. La curva existente requiere 2.896, 15.746, 54.746, 199.246 y 662.246 XP acumulados para llegar a los cinco umbrales de evolución. A 20 XP por acierto base sin bonificaciones ni otras fuentes, el último umbral equivale a 33.113 aciertos. La revisión del ritmo efectivo y de las coincidencias restantes continúa pendiente.

R130: el combate individual muestra la XP realmente abonada al ganar, incluidos los 0 XP si ya se alcanzó el límite evolutivo. Se comprueba una victoria en ese límite conservando las monedas. La simulación por presupuesto de XP incorpora preguntas, retos, pruebas de dominio, minijuegos, expediciones y victorias individuales y en equipo. En un escenario optimista, con todos los aciertos y sin demora para resolver las puertas, alcanza los cinco umbrales en 5, 20, 52, 136 y 308 días activos. El modelo no representa una partida completa: usa 20 XP base por acierto modelado, presupone combates y expediciones accesibles y omite descansos de calendario y gestión de criaturas. Sigue pendiente validar la duración en una partida representativa y resolver las coincidencias que requieran intervención pedagógica.


R131: se diferencia una actividad repetida de Inglés de 3.º ESO, manteniendo el identificador y el objetivo gramatical, pero cambiando el contexto de aplicación. No se altera la respuesta correcta. Revisión pedagógica adicional pendiente.

R132: se contextualizan once preguntas repetidas entre cursos para evitar que la coincidencia literal oculte objetivos curriculares distintos. Se conservan IDs y respuestas. Las coincidencias históricas restantes no se consideran errores automáticamente.

R133–R144: simplificación y reorganización progresiva de Inicio, Aprender, Juegos, Más, Mi progreso y Mi criatura; recuperación de la acción principal; acceso a Academia; presentación de evoluciones y cuidados; integración de necesidades, XP y recuperación; requisito mínimo de necesidades para ganar XP; y actualización de recursos visuales. Son cambios funcionales/de interfaz, no certificación de calidad curricular.

R145: se incorporan recompensas de colección de cuenta (15.000, 30.000, 20.000, 50.000 y 5.000 monedas en los hitos definidos) y ajustes de progresión superior. La economía debe evaluarse conjuntamente con precios de huevos, ingresos ordinarios, XP y duración de partida; no se declara equilibrada por el mero hecho de que las operaciones funcionen.

R146: unificación de tres grados de dificultad para los cinco cuidados. R147: centrado de filas de criaturas. R148–R150: rotación de retos eléctricos desde nivel inicial, resolución mediante acciones/secuencias/cálculo escrito y actualización de caché para clientes antiguos. R151–R153: bienvenida ilustrada, paisaje y prioridad visual de la criatura de mayor nivel. R154: visibilidad del abono automático de monedas por misión. R155–R156: iconos de arranque Android y transparencia de esquinas. R157: versión visible en el pie de pantalla y ajuste de navegación, espacio inferior y diálogos.

R157: cabeza confirmada 4da70aaeae0bfd6c852f153521e15a7b38183c1b, 34 commits por delante de R125 y sin divergencia respecto a la base indicada. CI 49322729242 (checks: iconos, npm test, sintaxis JS/SW, Chromium) SUCCESS; CI 49322729247 (inventario, regresión y triaje pedagógico) SUCCESS; CI 49322518252 (inventario) SUCCESS. El inventario R157 confirma 35.997 registros en el inventario general: 35.897 preguntas activas del banco y 100 preguntas de incubación; conserva aparte las 120 preguntas históricas retiradas de progresión. El desglose histórico 12.063 iniciales + 23.934 incorporadas no debe confundirse con el banco activo actual; los mínimos por curso/materia se cumplen. El navegador verifica incubación, recompensas de misión, guardado, recarga offline, vistas móvil/escritorio, cuidados, retos y navegación. El inventario automatizado no certifica calidad semántica: conserva alertas de enunciados breves en módulos concretos, dos coincidencias históricas sixth-162/sixth-202 y el contexto data16-11 (tabla incluida, 60 unidades a 6 €). No se alteran las dos preguntas históricas sin evidencia de defecto. La revisión visual de R129 cubre Inicio, Aprender, Juegos y Más a 320/1280 px; R157 añade regresión de pie de versión y disposición. Actuación 40 pasa a V.

Estado actualizado tras evidencia R157: 38 V, 1 I, 11 P. Actuación 43 continúa I: hay límites de XP, control de recompensas repetidas, requisito de necesidades, ingresos de cuidados/retos/combates/colección y precios de huevos, pero falta un escenario representativo completo que demuestre ritmo de adquisición y evolución para perfiles reales. Actuaciones 8, 9–13 y 15–18 permanecen P: los filtros automáticos orientan la revisión, pero no demuestran por sí mismos claridad, adecuación curricular, unicidad de respuesta, calidad de distractores, duplicación semántica, unidades, contexto, dificultad o diversidad en el conjunto. Actuación 50 sigue bloqueada hasta completar validación y economía. Sin publicación ni cambios en producción.


R158: corrección pedagógica acotada en el generador de Infantil: los seis enunciados de identificación visual incorporan el artículo determinado correcto (la manzana, el gato, el sol, el círculo, el pez, la bicicleta); las explicaciones de conteo distinguen «1 punto» de «N puntos». Se mantienen exactamente los IDs generados, opciones, índices de respuesta, hechos y número de preguntas. No se toca el ejercicio válido de tercera persona «She ___ football» (respuesta plays), ni las dos coincidencias históricas sixth-162/sixth-202. data16-11 conserva el apoyo visual de tabla: oferta y demanda coinciden en 60 unidades a 6 €. Las alertas breves de operaciones y ejercicios visuales no se tratan como errores sin contexto.

R158: añadidos tests/pedagogy-economy.test.js para comprobar IDs, enunciados, respuestas y concordancia de Infantil; el ejercicio inglés y la respuesta correcta; la tabla y solución de data16-11; la economía de colección; y la simulación determinista de progresión. Añadido scripts/economy-simulation.mjs, que modela 5/10/20 preguntas correctas al día, dificultades 1/2/3, conceptos nuevos (0/50/100 %), bonus de primer intento, límites XP y puertas de evolución. Los días son días activos; supone necesidades mantenidas y diversidad suficiente de materias/temas en las puertas, por lo que es un modelo de escenarios y no una predicción de uso.

R158: economía de colección calculada sobre las 60 especies y precios actuales: coste total 114.500 CURICOINS tras aplicar el primer huevo común gratuito. Recompensas acumuladas de colección: 120.000; al alcanzar nivel 80 ya se han abonado 115.000, con margen de 500 para completar las 60 especies según los precios actuales. Esto valida la cobertura de la colección, no el equilibrio de consumibles ni la duración de progresión.

R158: el modelo de progresión muestra sensibilidad elevada a la proporción de conceptos nuevos. Con 5 respuestas/día y dificultad 1, nivel 100 se estima entre 1.903 y 26.500 días activos (0–100 % de conceptos nuevos; 3.000 días al 50 %). Con 10/día y dificultad 2: 882–6.629 días (1.533 al 50 %). Con 20/día y dificultad 3: 388–1.663 días (619 al 50 %). Los bonus de reto reducen mucho el plazo, pero incluso los escenarios típicos dependen del volumen de conceptos nuevos y del cumplimiento de necesidades. La economía de monedas de colección queda cuantificada; la progresión global no se declara equilibrada hasta contrastar este ritmo con sesiones reales. Actuación 43 permanece I, no se marca V de forma artificial.

Actuaciones 9–13 y 15–18: R158 corrige defectos lingüísticos objetivos del generador de Infantil y añade regresiones específicas. No se certifica el conjunto de 35.897 preguntas activas del banco mediante heurísticas ni por revisar una muestra; permanecen pendientes la revisión semántica/curricular y el análisis sistemático de unidades, distractores, dificultad y diversidad. Se mantienen los 35.997 registros del inventario general (35.897 preguntas activas del banco + 100 de incubación), todos los IDs, las 2.258 explicaciones intervenidas históricamente, las 17 preguntas refinadas en R125, partidas y 120 preguntas históricas retiradas. Excepción explícita y limitada: se actualizan únicamente los enunciados de ev-school-1 a ev-school-6 y las explicaciones de conteo ev-school-7 a ev-school-16. scripts/question-inventory.mjs incluye una lista blanca exacta de estos 16 cambios lingüísticos; cualquier otro cambio histórico sigue bloqueado. Ninguna respuesta, opción, índice correcto, hecho ni referencia curricular se modifica.

R158: CI agrupada 49751715972 SUCCESS (commit de código/pruebas 31d91ec1a4af7e38162fbde471c1a96b2b89527a): inventario 35.997, mínimos por materia, integridad histórica con lista blanca de 16 correcciones, npm test con los nuevos tests, Chromium/offline y triaje pedagógico completados. Triaje final: 126 alertas de enunciado breve (incluye operaciones aritméticas y conteo visual válidos), 0 tautologías, 1 alerta de contexto (data16-11 con tabla visible) y 2 coincidencias históricas sixth-162/sixth-202. No se convierten alertas heurísticas en defectos. Las dos ejecuciones anteriores que fallaron lo hicieron porque el control histórico no contemplaba la excepción lingüística; se añadió una lista blanca exacta y el control volvió a pasar sin relajar el resto de la comparación. Actuaciones 8, 9–13, 15–18 y 43 no se cierran: la revisión global semántica y la validación del ritmo económico siguen incompletas. Actuación 40 conserva V con evidencia R129/R157. Actuación 50 continúa bloqueada; no se publica ni se modifica main/producción.


R159: extracción completa de las 126 alertas de enunciado breve (el triaje R158 solo mostraba una muestra máxima de 30). Revisión individual por registro: 10 ítems de conteo visual de Infantil; 96 operaciones aritméticas de 1.º–4.º Primaria; 1 ejercicio de tercera persona en inglés; 2 definiciones de vocabulario de inglés; 9 ejercicios breves de francés de 3.º ESO; 4 ejercicios de radicales de Matemáticas B; 1 pregunta breve de FOPP; 1 definición de viroide; 1 definición de timbre musical; y 1 pregunta de passé composé de francés de 4.º ESO. Las operaciones, conteos, ejercicios de hueco y preguntas con opciones completas son válidos pese a la longitud; no se expanden artificialmente. El único criterio de longitud es heurístico.

R159: corrección de asignación curricular en 480 preguntas de Francés de 3.º y 4.º ESO: subject pasa de «Inglés» a «Francés», manteniendo el área «Segunda Lengua Extranjera», prompts, opciones, respuestas, hechos, dificultad, IDs y fuentes. Se corrigen también las cuatro preguntas regional14-3 a regional14-6 de Segunda Lengua Extranjera de 1.º a 4.º ESO, con la misma corrección de materia. Se incorpora Francés a subjects, affinityMap y routes. El enunciado de intensive-eso3-fr-g-108 pasa de «Une robe ___.» a «Cette robe est ___.» para ofrecer una frase más natural y completa; respuesta «verte» intacta.

R159: revisión específica de 186 preguntas de Matemáticas B de 4.º ESO: 84 preguntas de elección y 102 numéricas, ocho bloques temáticos, índices de respuesta válidos, sin opciones repetidas ni enunciados duplicados en el módulo. Los problemas que emplean unidades incluyen la unidad solicitada en el enunciado (p. ej. escalera y altura en metros). Se gradúan 42 ejercicios introductorios de los siete primeros bloques a dificultad 2 y se conservan 144 ejercicios de dificultad 3; los 12 ejercicios del bloque de razonamiento permanecen en nivel 3. No se alteran respuestas ni IDs.

R159: dos explicaciones breves que sí eran defectos se corrigen: intensive-bach1-bio-g-178 define el viroide como ARN infeccioso circular sin cápside que utiliza la maquinaria celular de la planta hospedadora; intensive-bach1-analysis-m-271 explica el timbre como cualidad que distingue fuentes con igual altura e intensidad y su relación con espectro y evolución temporal. IDs, opciones y respuestas permanecen iguales.

R159: tests específicos amplían la cobertura a las 35.897 preguntas activas del banco más las 100 preguntas de incubación (35.997 en total), comprobando validez estructural, aceptación de la respuesta almacenada por answerCorrect y unicidad de opciones para choice/boolean. Se añaden pruebas curriculares para los 480 registros de francés, las cuatro preguntas regionales, Matemáticas B (tipos, ocho temas, dificultad y unidad), explicaciones de viroide y timbre, cuidados, límite diario de tres minijuegos, reclamación idempotente de misiones y recompensas de colección. Las pruebas existentes cubren los cinco niveles de cuidados, límites de XP, necesidades, incubación y recompensas.

R159: simulación económica de R158 se mantiene como modelo de escenarios, no como pronóstico: 5/10/20 respuestas correctas diarias, dificultad 1/2/3 y proporción de conceptos nuevos 0/50/100 %, con bonus de primer intento, puertas y topes de XP. No se modifican la curva XP, los premios, los datos de usuario ni el progreso guardado. Las pruebas verifican que tres minijuegos diarios como máximo conceden 9 CURICOINS y hasta 45 XP si hay materia académica elegible; las misiones se reclaman una sola vez; la colección abona sus hitos una vez; y los cuidados consumen los intentos y recursos definidos por el catálogo. La progresión global y el balance de ingresos/gastos siguen sin certificarse para perfiles reales: actuación 43 permanece I.

R159: triaje completo sobre 35.997 preguntas: 126 alertas breves revisadas individualmente; 0 tautologías; 1 alerta de contexto (data16-11, con tabla visible); 2 coincidencias históricas sixth-162/sixth-202, con cantidades distintas y respuestas correctas, conservadas como ejercicios paralelos históricos. Se mantiene la alerta de contexto como falso positivo por disponer de tabla. La revisión individual no equivale a certificación curricular global del banco. No se cambian las 120 preguntas históricas retiradas, las 2.258 explicaciones intervenidas históricamente, las 17 preguntas refinadas en R125 ni las partidas.

R159: la lista blanca del control de integridad contiene exclusivamente los campos revisados: 16 correcciones lingüísticas de Infantil, 480 etiquetas curriculares de Francés, cuatro etiquetas regionales, dos explicaciones revisadas y un enunciado de francés. Cualquier otro cambio histórico continúa bloqueado. CI R192 SUCCESS en commit 1921c32f11946cad4decec3b37f83c623f160f57 (inventario, 65 pruebas, Chromium/offline y triaje completo). Después se añadieron cuatro correcciones curriculares regionales, la explicación de viroide y timbre y una aserción de unidades. CI agrupada R200 SUCCESS en HEAD 9286569657f6c146035dfd4080ecc16f50d97033: inventario 35.997, 67 pruebas (67 correctas, 0 fallidas), Chromium/offline y triaje pedagógico completados. El triaje conserva 126 alertas breves justificadas por formato/contexto, 0 tautologías, 1 contexto con tabla y 2 coincidencias históricas paralelas. No se publica ni se modifica main/producción. Actuaciones 8, 9–13, 15–18 y 43 no se cierran; 40 conserva V; 50 continúa bloqueada.


R159: refuerzo final de regresión de colección: prueba del motor real con criatura en nivel 100 y los cinco hitos evolutivos completados. claimAll abona exactamente 120.000 CURICOINS (15.000 + 30.000 + 20.000 + 50.000 + 5.000) y una segunda reclamación no vuelve a pagar ninguno. CI R203 SUCCESS en commit e44500b4566968ed4a1693204b9513dac7d2c6d6: inventario 35.997 (12.063 iniciales + 23.934 incorporadas; 120 históricas retiradas conservadas), 68 pruebas correctas y 0 fallidas, Chromium/offline y triaje pedagógico completados. Esta prueba valida el abono e idempotencia de la colección, pero no certifica el equilibrio global de ingresos/gastos ni la duración de progresión.

R160: se incorpora `scripts/economy-simulation-r160.mjs`, simulación determinista que reutiliza los umbrales, recompensas, puertas, número de respuestas de evolución, catálogo real de cuidados, especies, precios, misiones y objetivos académicos. Compara cuatro curvas analíticas (100 %, 65 %, 40 % y 25 % de los umbrales actuales) para perfiles de 5/10/20 preguntas correctas diarias, dificultad 1/2/3, 50 % de conceptos nuevos, tres minijuegos académicos diarios (45 XP y 9 CURICOINS), calendario escolar de cinco días activos por semana y puertas con respuestas sin XP. Supone acierto del 100 %, diversidad suficiente de materias/temas y necesidades mantenidas; no incorpora combate, expediciones, fallos, recuperación ni variaciones reales de disponibilidad. Es un modelo comparativo reproducible, no una predicción individual.

R160: con la curva actual (factor 1), el nivel 100 se alcanza en 2.786, 1.384 y 595 días activos (5/10/20 preguntas diarias); con factor 0,65, en 1.816, 904 y 390; con factor 0,40, en 1.123, 559 y 243; con factor 0,25, en 707, 356 y 155. El calendario escolar de cinco días activos por semana convierte la propuesta 0,25 en aproximadamente 989, 498 y 215 días naturales. Se propone como objetivo orientativo 700–720, 350–370 y 150–165 días activos, respectivamente. La curva 0,25 es candidata para una futura decisión, no está aplicada: no se modifican `anchors`, `thresholds`, `migrateProgress`, XP guardada, niveles, criaturas, evoluciones ni partidas. La prueba confirma que los umbrales originales permanecen idénticos durante las simulaciones.

R160: escenarios de economía con curva 0,25 y calendario escolar (ingresos brutos de preguntas + tres minijuegos diarios; gastos de cuidados calculados como compra de consumibles al menor coste por punto; no se incluyen huevos/decoración ni misiones/colección en los saldos temporales):
- 5 preguntas/día: 30 días = 303 CURICOINS brutos / 792 de cuidados comprados / −489 netos; 90 = 895 / 2.340 / −1.445; 180 = 1.790 / 4.680 / −2.890; 365 = 3.624 / 9.396 / −5.772.
- 10 preguntas/día: 30 = 598 / 792 / −194; 90 = 1.805 / 2.340 / −535; 180 = 3.690 / 4.680 / −990; 365 = 7.449 / 9.396 / −1.947.
- 20 preguntas/día: 30 = 1.798 / 792 / +1.006; 90 = 5.465 / 2.340 / +3.125; 180 = 11.250 / 4.680 / +6.570; 365 = 22.749 / 9.396 / +13.353.
Los cuidados también se pueden obtener completando retos, sin pagar CURICOINS; por eso el saldo con cuidados obtenidos es igual al ingreso bruto y el gasto de compra es un escenario alternativo, no un coste obligatorio. El catálogo incluye misiones ordinarias y académicas; su suma es un techo de recompensas únicas, no se añade a los horizontes porque depende de alcanzar cada objetivo. La colección de cuenta entrega 120.000 CURICOINS frente a 114.500 de coste agregado de las 60 especies (incluido el crédito inicial de una especie común): excedente teórico de 5.500 antes de otras compras. La colección se valida como abono único, pero no sustituye la simulación de adquisición real de huevos.

R160: se añaden cuatro pruebas específicas de escenarios, calendario, puertas, curva comparada, coste de cuidados y conservación de umbrales. CI R160 SUCCESS en commit c3199a0a97640493de30af127666418f5567e058: 73/73 pruebas, inventario 35.997, Chromium móvil/escritorio y recarga offline, triaje pedagógico completado. El triaje vuelve a identificar 126 enunciados breves (mayoritariamente ejercicios de conteo, cálculo y huecos), 0 tautologías, una alerta de contexto (data16-11, con tabla visible) y una coincidencia histórica entre sixth-162/sixth-202 con cantidades y respuestas distintas. No se convierte el triaje heurístico en certificación académica.

R160: actuaciones 8, 9–13 y 15–18 siguen [P]: falta una revisión curricular y semántica individual verificable de los registros y de sus unidades, distractores, dificultad y diversidad; las pruebas estructurales y el triaje no la sustituyen. Actuación 43 sigue [I]: ya se pueden comparar ingresos y gastos con un modelo reproducible, pero no se ha validado una partida representativa con necesidades, compras, cuidados ganados, huevos, misiones y otros premios a lo largo del tiempo ni se ha aprobado la curva 0,25. Actuación 50 sigue [P]. Se conservan 35.997 registros activos, IDs, 2.258 explicaciones históricas, las 17 preguntas refinadas en R125, las partidas y 120 preguntas históricas retiradas. No se publica ni se modifica main/producción.


R160: prueba adicional fija numéricamente la curva candidata 0,25 y sus horizontes: 707/356/155 días activos y 989/498/215 días naturales para los perfiles de 5/10/20 preguntas. Los valores se calculan con el redondeo Math.round real de JavaScript, no con redondeo bancario. CI R160 definitivo SUCCESS en HEAD c3199a0a97640493de30af127666418f5567e058: 73 pruebas correctas, 0 fallidas, inventario 35.997, Chromium/offline y triaje pedagógico completados. La simulación sigue siendo comparativa y no modifica la curva activa ni datos de usuario.


## R161 — auditoría pedagógica y simulación económica del motor

**Código y pruebas.** Se incorporan `scripts/pedagogy-audit-r161.mjs`, `scripts/economy-simulation-r161.mjs`, `tests/pedagogy-audit-r161.test.js` y `tests/economy-r161.test.js`. El workflow agrupado ejecuta ambas auditorías además de inventario, regresión, Chromium móvil/escritorio y recarga offline. CI R161 SUCCESS en ejecución `49765498543`, commit `bff02b8c21bb6d17cc3048211c8ba4ff81887b69`: 79/79 pruebas, 35.997 preguntas y todas las etapas de navegador/offline correctas.

**Correcciones pedagógicas demostradas.**
- Se ajusta la adscripción curricular de diez registros de ciencias, tecnología, robótica, economía, filosofía y cultura general. Se conservan IDs y respuestas.
- Se corrigen dos ejercicios repetidos de fracciones de 6.º Primaria: `sixth-162` pasa a 700 L / 280 L y `sixth-202` a 480 L / 192 L. Se conserva la estructura e ID; solo cambian los datos, respuesta y explicación necesarios para eliminar duplicados exactos.
- Se añade el alias de presentación de Filosofía de 4.º ESO a «Introducción a la Filosofía».
- La auditoría conserva mayúsculas, tildes, signos, emojis y notación genética al comparar distractores; incluye opciones, respuesta y contexto visual al detectar duplicados. Así evita marcar como defectos ejercicios cuya finalidad es distinguir «Aa/AA/aa», mayúsculas o imágenes diferentes.
- El análisis de unidades reconoce unidades físico-químicas como mol/L y no exige unidades físicas a magnitudes matemáticas abstractas ni a recuentos de píxeles.

**Resultado de la auditoría de 35.997 registros.** El cribado R161 revisa los 35.997 registros activos y deja 120 alertas, todas de ruta curricular:
- 120 preguntas de Matemáticas de 4.º ESO siguen sin adscripción A/B suficientemente demostrada. Se conservan como pendientes, sin asignarlas arbitrariamente.
- Los 14 registros de Inteligencia Artificial de 1.º Bachillerato y el registro de Competencia digital se reconocen ahora como optativa de centro y competencia digital transversal, respectivamente. No se fuerzan a una materia oficial distinta ni se les aplica el mínimo de banco de una materia troncal.
No quedan otras alertas heurísticas de esquema, respuesta ambigua, distractores duplicados, unidades, contexto ausente, enunciado breve, dificultad o duplicado exacto. El resultado es cribado automatizado: `screenedRecords=35.997`, `humanReviewedRecords=0`; no se presenta como certificación curricular humana ni se reescribe ningún registro automáticamente. Las actuaciones 8, 9–13 y 15–18 siguen [P] hasta resolver las 120 rutas y completar la validación curricular individual.

**Modelo económico R161.** Sustituye la aproximación simplificada R160 por reglas del motor y catálogos actuales. Compara 24 escenarios: 3 perfiles (5/10/20 preguntas correctas diarias), 4 curvas (100 %, 65 %, 40 %, 25 %) y 2 políticas de cuidado (comprar objetos o ganar parte de ellos respondiendo preguntas). Se modelan 5 días activos de cada 7, 50 % de conceptos nuevos, dificultad 1/2/3, bonus de concepto nuevo, minijuegos, necesidades, puertas, misiones ordinarias/académicas y recompensas únicas de colección. Las 5 puertas (niveles 20/40/60/80/99) consumen 5/10/15/20/30 respuestas sin XP ni monedas: 80 respuestas en total. Las cinco puertas son factibles con el banco disponible: entre 2.020 y 6.226 conceptos y entre 14 y 19 materias por etapa, frente a mínimos de 3–12 conceptos y 2–4 materias.

Reglas reales de cuidado y minijuegos:
- Descenso diario de necesidades: comida 20, agua 25 y alegría 15 puntos.
- Tres minijuegos diarios como máximo en el escenario: 15 XP y 3 CURICOINS cada uno, y +30 de alegría cada uno (45 XP, 9 CURICOINS y +90 alegría/día).
- Comprar comida y agua para reponer el descenso diario cuesta 27 CURICOINS/día.
- En la política híbrida, cada respuesta de cuidado genera el objeto básico de 5 puntos y consume una pregunta del cupo diario; no da las monedas de una pregunta académica. La alegría se repone con los tres minijuegos.
- El calendario de 365 días contiene 261 días activos.

**Comparación de las cuatro curvas — política de compra de cuidados.** Días activos hasta nivel 100 (días naturales entre paréntesis):
| Perfil | 100 % actual | 65 % | 40 % | 25 % |
|---|---:|---:|---:|---:|
| 5 preguntas/día | 2.457 (3.439) | 1.603 (2.243) | 994 (1.390) | 628 (878) |
| 10 preguntas/día | 1.383 (1.935) | 902 (1.262) | 559 (781) | 353 (493) |
| 20 preguntas/día | 593 (829) | 389 (543) | 241 (337) | 154 (214) |

La política híbrida es más lenta porque desvía parte del cupo diario a preguntas de cuidado: con curva 25 %, necesita 2.380/780/200 días activos (5/10/20 preguntas); con la curva actual, el perfil de 5 preguntas no alcanza nivel 100 en el horizonte simulado de 6.000 días. Por tanto, el modelo no presenta «hacer siempre preguntas de cuidado» como estrategia de progresión eficiente.

**Curva candidata 25 % — niveles a 30/90/180/365 días naturales.** La última columna es saldo teórico tras comprar todos los huevos de especies desbloqueadas y los cuidados comprados; no incluye premios opcionales de jefes/expediciones:
| Perfil | Política | Nivel 30/90/180/365 | Días activos a nivel 100 | Saldo a 365 días |
|---|---|---|---:|---:|
| 5 preguntas | Comprar cuidados | 34 / 53 / 68 / 82 | 628 | −201 |
| 5 preguntas | Híbrida | 28 / 42 / 53 / 65 | 2.380 | +3.254 |
| 10 preguntas | Comprar cuidados | 44 / 66 / 80 / 94 | 353 | +4.494 |
| 10 preguntas | Híbrida | 38 / 56 / 69 / 80 | 780 | +8.551 |
| 20 preguntas | Comprar cuidados | 60 / 83 / 97 / 100 | 154 | +26.350 |
| 20 preguntas | Híbrida | 59 / 79 / 92 / 100 | 200 | +25.093 |

La curva 25 % es candidata para una futura decisión, no está aplicada. El simulador no escribe umbrales, XP, niveles, criaturas, evoluciones ni partidas; no se ha ejecutado migración alguna. Las cifras presuponen respuestas correctas, conceptos disponibles y diversidad suficiente; no modelan errores, ausencias, variación individual ni el calendario real de un alumno concreto.

**Huevos, colección y recompensas opcionales.**
- 60 especies; coste agregado para comprar todas (descontando la especie común inicial): 114.500 CURICOINS.
- Recompensas únicas de colección: 120.000 CURICOINS; excedente teórico tras comprar todas las especies: 5.500.
- Cada incubación exige 5 respuestas correctas: 300 para las 60 especies.
- 939 misiones; techo agregado de recompensas: 20.869 CURICOINS. La simulación calcula misiones de contadores y conceptos académicos; excluye 4.871 CURICOINS de misiones de dominio porque requieren modelar repasos espaciados y días distintos.
- 50 jefes: 1.723 CURICOINS y 73.958 XP; estimación mínima de 160 respuestas de ataque.
- 500 expediciones: 44.200 CURICOINS y 548.088 XP; 5.080 respuestas para completarlas.
- A nivel 100, el conjunto opcional de jefes y expediciones suma un techo de 45.923 CURICOINS y 622.046 XP, a cambio de 5.240 respuestas adicionales. El simulador calcula qué recompensas están desbloqueadas en cada horizonte, pero no las incorpora al tiempo de nivel 100 porque su frecuencia y presupuesto de preguntas compiten con el cupo diario y dependen de la estrategia del jugador. Tampoco presupone que se reclamen todas.

**Estado de actuaciones.** 14 y 40 siguen [V]. 8, 9–13 y 15–18 siguen [P] por las 120 rutas curriculares pendientes. 43 sigue [I]: existe simulación reproducible y auditoría de fuentes de ingresos/gastos, pero falta una partida completa observada con distribución real de preguntas entre estudio, cuidado, jefes y expediciones, y validar la reclamación efectiva de huevos/misiones en el tiempo. 50 sigue [P]. No se publica ni se modifica `main`/producción. Se mantienen los 35.997 registros activos, IDs, 2.258 explicaciones históricas, las 17 preguntas refinadas en R125, las partidas y 120 preguntas históricas retiradas.


**R161 — simulación integrada de actividades laterales.** Se amplía `scripts/economy-simulation-r161.mjs` para comparar 48 escenarios: 3 perfiles (5/10/20 preguntas correctas), 4 curvas (100/65/40/25 %), y ambas políticas de cuidado (comprar o obtener objetos con preguntas), con una jornada de actividad lateral cada cinco días activos (20 %). Las preguntas de jefes y expediciones se descuentan del mismo cupo diario, no se añaden como preguntas gratuitas. Los jefes consumen 15 puntos de energía por combate y se calculan con el mínimo de respuestas correctas de ataque `ceil(HP/2)`; las expediciones respetan sus requisitos previos y objetivos reales. Las recompensas de XP y CURICOINS de jefes y expediciones se incorporan a la progresión, los saldos y los contadores de misiones. El simulador comparte la energía diaria con visitas a mundos.

**Días activos hasta nivel 100 con actividad lateral (20 % de jornadas):**

| Perfil | Cuidados | Curva 100 % | 65 % | 40 % | 25 % |
|---|---|---:|---:|---:|---:|
| 5 preguntas/día | Comprar | 2.056 | 1.232 | 743 | 406 |
| 5 preguntas/día | Híbrida | 3.886 | 2.503 | 1.486 | 819 |
| 10 preguntas/día | Comprar | 1.124 | 689 | 405 | 228 |
| 10 preguntas/día | Híbrida | 1.608 | 1.143 | 618 | 371 |
| 20 preguntas/día | Comprar | 515 | 308 | 190 | 107 |
| 20 preguntas/día | Híbrida | 607 | 383 | 218 | 132 |

Los días naturales exactos se obtienen del calendario escolar de cinco días activos por semana y quedan registrados en el JSON reproducible. La curva 25 % es demasiado rápida con compra de cuidados (406/228/107 días activos) frente a objetivos orientativos de 700/350/150; con cuidados híbridos da 819/371/132. La curva 40 % con compra de cuidados (743/405/190) se aproxima mejor a esos objetivos, mientras que con cuidados híbridos resulta más lenta (1.486/618/218). No hay una única curva que encaje de forma consistente con ambas políticas; por tanto, no se elige ni se aplica ninguna todavía.

**Horizontes con actividad lateral (niveles alcanzados a 30/90/180/365 días naturales).** Para cada uno de los 48 escenarios, el JSON de salida incluye en cada horizonte nivel, XP, preguntas laterales acumuladas, victorias contra jefes, expediciones reclamadas, monedas de preguntas/minijuegos/misiones/colección/jefes/expediciones, gasto de cuidados, coste agregado de huevos y saldo después de cuidados y huevos. Ejemplos con curva 40 %:
- 5 preguntas, compra: niveles 28/48/62/77; 40 jefes y 33 expediciones a 365 días; saldo tras cuidados y huevos +2.464 CURICOINS.
- 10 preguntas, compra: niveles 39/60/74/89; 44 jefes y 87 expediciones; saldo +8.057.
- 20 preguntas, compra: niveles 54/77/91/100; 50 jefes y 182 expediciones; saldo +30.959.
- 5 preguntas, híbrida: niveles 24/40/52/65; 35 jefes y 37 expediciones; saldo +5.108.
- 10 preguntas, híbrida: niveles 34/53/67/79; 40 jefes y 90 expediciones; saldo +11.416.
- 20 preguntas, híbrida: niveles 51/74/88/100; 50 jefes y 184 expediciones; saldo +30.443.

Los saldos incluyen las recompensas de colección y misiones que el modelo alcanza, y descuentan el coste agregado de los huevos de especies desbloqueadas y los cuidados comprados. No deben interpretarse como dinero libre disponible antes de reclamar las recompensas ni como predicción individual.

**Límites de la simulación integrada.** Se presupone acierto del 100 %, una sola criatura, necesidades mantenidas, y que un combate puede conservar su progreso entre jornadas de actividad si no se completa en una sola sesión. Se usa el mínimo de respuestas de ataque; no se simulan errores, daño real del enemigo, selección de habilidades, curación/guardia, combates cooperativos ni incursiones de equipo. Huevos e incubación se modelan por coste agregado y 5 respuestas por huevo, no como una secuencia transaccional real de compra, incubación y eclosión. Por ello, actuación 43 sigue [I]: el modelo ya integra jefes, expediciones y ambas políticas de cuidado, pero falta validar una partida real de extremo a extremo y la secuencia de huevos/recompensas. Actuación 50 sigue [P].

CI R161 final SUCCESS en ejecución `49770780815`, commit `e60ab523d56bb1ed96e2496eab0a37004d922f6a`: 82/82 pruebas, 0 fallos; inventario 35.997; Chromium móvil/escritorio; recarga offline; triaje pedagógico; auditoría individual automatizada y 48 escenarios económicos completados. La auditoría no certifica revisión humana y no modifica preguntas automáticamente. Se conservan IDs, 2.258 explicaciones históricas, las 17 preguntas refinadas en R125, partidas y 120 preguntas históricas retiradas. No se modifica `main` ni producción.


## R162 — adscripción A/B y validación integrada de recompensas

**Revisión curricular individual.** Se identifican los 120 registros que R161 señalaba como `curriculum-route`: 60 preguntas de proporcionalidad aplicada a precios y 60 ejercicios de ecuaciones lineales simbólicas, generados en `academy-content.js` con IDs estables `academy-71` y `academy-72`, avanzando en parejas de 22 hasta `academy-1369` y `academy-1370`. La revisión individual y los 120 enunciados/respuestas quedan en `docs/curriculum-r162.md`. Se adscriben las 60 situaciones de precio/valor unitario a Matemáticas A por su enfoque cotidiano y las 60 ecuaciones simbólicas a Matemáticas B por su foco algebraico formal. La decisión es de enfoque predominante, no de exclusividad de saberes. Se conservan enunciados, respuestas, explicaciones, dificultad e IDs.

**Normativa consultada.** Decreto 110/2022, Anexo III (DOE n.º 164, 25/08/2022), tabla comparativa de saberes de Matemáticas A/B; Decreto 155/2026, de 28 de julio (DOE n.º 148, 03/08/2026), que añade el currículo de Extremestiza y no altera el criterio de diferenciación A/B usado; Real Decreto 217/2022, Anexo II. Referencias y criterio completos en `docs/curriculum-r162.md`.

**Implementación y pruebas.** `academy-content.js` asigna área A a la serie de proporcionalidad y B a la serie de ecuaciones únicamente cuando el curso generado es 4.º ESO; los demás cursos conservan su área genérica. Se actualiza la auditoría de rutas y se añaden pruebas que verifican los 120 IDs, los 60/60 registros, enunciados, resultados y cero alertas curriculares de ruta. Se añade `tests/economy-e2e-r162.test.js`, que recorre incubación, obtención y aplicación de cuidados, combate real contra un jefe, expedición, recompensa de minijuego, segunda incubación y restauración validada del estado. CI pendiente de ejecución en esta revisión; no se atribuyen resultados antes de que GitHub Actions los confirme.

**Actuaciones.** La alerta de ruta curricular de estos 120 registros queda corregida; no se marca como completada la validación curricular global de las actuaciones 8–18, que exige revisar otros aspectos del banco. Actuación 43 permanece [I] hasta que CI y la regresión integrada confirmen la secuencia completa; el modelo económico no se usa como sustituto de pruebas de transacción. Actuación 50 permanece [P] deliberadamente: no se publica, fusiona ni despliega en esta fase, conforme a la restricción vigente. Se preservan los 35.997 registros activos, IDs, 2.258 explicaciones históricas, partidas y 120 preguntas históricas retiradas.


## R162 — verificación CI y estado de cierre

CI R162 confirmado en ejecución `49800036012`, commit `da2af95fee3aa16fcab478559fc5f1a1728f49a9`: SUCCESS. Inventario estricto: 35.997 preguntas activas (12.063 iniciales + 23.934 incorporadas; 120 históricas retiradas conservadas). Regresión Node: 84/84 pruebas, 0 fallos; quedan incluidas y superadas las pruebas R162 de adscripción A/B (120/120, 60 Matemáticas A y 60 Matemáticas B, cero alertas `curriculum-route`) y la prueba integrada de motor. Chromium: incubación, prueba sin pistas, guardado, vista móvil y recarga offline superados. Auditoría pedagógica R161 y simulación económica R161 también completadas.

**Actuación 43 — evidencia añadida, no sobrecertificada.** La prueba `tests/economy-e2e-r162.test.js` valida con el motor real una secuencia integrada de incubación, retos de cuidado con aplicación efectiva del recurso, combate y abono de recompensa de jefe, expedición y reclamación idempotente, segundo huevo, minijuego con bloqueo de doble recompensa y restauración validada del estado. CI confirma la regresión. Se mantiene [I] para el equilibrio económico global: el test demuestra integridad transaccional de esta partida representativa, pero no convierte las hipótesis de los 48 escenarios en observaciones de uso real ni valida todavía una distribución real de actividad y gasto durante una progresión prolongada. No se modifica la curva XP.

**Actuación 50 — [P], bloqueada por instrucción expresa.** Corresponde a publicación. No se publica, fusiona, despliega ni modifica `main`/producción. Se conserva preparada la rama de validación para una decisión posterior; esta actuación no puede cerrarse sin contradecir la restricción vigente.

Se conservan los 35.997 registros activos, IDs, 2.258 explicaciones históricas, las partidas, los 120 registros históricos retirados y el funcionamiento gratuito/offline.


## R163 — cierre de economía y expediente de validación

**CI final:** ejecución `49806478823`, commit `7e8537d2b9dde2a7716d90e0cdf9eaad5e3e185f`, SUCCESS. Inventario estricto: 35.997 preguntas activas; 12.063 iniciales + 23.934 incorporadas; 120 históricas retiradas conservadas. Suite Node: 90/90, 0 fallos. Chromium: incubación, prueba sin pistas, guardado, vista móvil y recarga offline superados. También pasan quality triage, auditoría pedagógica R161 y simulación económica R161.

**Actuación 43 — [V].** Se completa la evidencia transaccional con seis regresiones R163 sobre saldo de aprendizaje, reclamación de misiones, compra y consumo de cuidados, hitos de colección, límite de minijuegos, idempotencia, compra de huevo e incubación. Junto con la regresión integrada R162, se comprueba la secuencia real de incubación, cuidados ganados, jefe, expedición, minijuego, segunda criatura y restauración validada. Se verifica que las recompensas se abonan una sola vez, los gastos descuentan el precio/valor efectivo del catálogo y los umbrales XP no cambian.

**Progresión económica representativa.** La simulación reproduce 48 escenarios: 24 perfiles base y 24 con 20 % del presupuesto de preguntas reservado a jefes y expediciones, con 5/10/20 preguntas por día, dos políticas de cuidado, cuatro factores de curva y horizontes 30/90/180/365. La auditoría estática encuentra 60 especies, 114.500 CURICOINS de coste agregado de huevos y 120.000 de premios de colección (margen teórico 5.500); cuidados comprados cuestan 27 por día y los tres minijuegos aportan 9 por día. En los 24 perfiles con actividad lateral, a 365 días se completan 25–50 jefes y 29–184 expediciones; el saldo neto modelado después de cuidados y huevos es positivo en todos (2.361–30.959), con necesidades cubiertas. En el perfil base más conservador (5 preguntas/día y compra de todos los cuidados), el saldo teórico tras comprar todos los huevos desbloqueados puede quedar ligeramente negativo (mínimo aproximado −201 en los escenarios base); el juego impide saldo negativo porque las compras y los huevos requieren fondos disponibles, por lo que las compras opcionales se aplazan. La política híbrida y las actividades laterales generan margen positivo. Esta frontera queda documentada; no justifica cambiar la curva XP ni los precios.

**Límites de interpretación.** Los escenarios son deterministas (acierto perfecto, una criatura activa y necesidades atendidas según la política); son pruebas de consistencia y no una predicción de uso real. El cierre de la actuación 43 certifica la coherencia de transacciones y progresión modelada, no telemetría de jugadores reales.

**Actuaciones 8–18 — [P].** El triaje R163 de los 35.997 registros no detecta defectos estructurales automáticos, pero conserva 28 avisos de diversidad. Se documentan en `docs/pedagogy-r163.md`: concentración de práctica en Matemáticas de Primaria y ausencia de etiquetas de tema en cuatro grupos genéricos, además de avisos de formato único que no constituyen errores por sí solos. No se reescriben preguntas ni respuestas. La revisión curricular y semántica global no se certifica hasta resolver esos hallazgos con criterio editorial y evidencias.

**Actuación 50 — [P], bloqueada por instrucción expresa.** No se publica, fusiona ni despliega. `main` y producción permanecen intactos.

Se conservan los 35.997 registros activos, IDs, 2.258 explicaciones históricas, historial de partidas, gratuidad y funcionamiento offline. No se modifican los umbrales ni la curva XP.


## R164–R168 — revisión normativa A/B y verificación final

**Revisión individual de los 120 registros de 4.º ESO.** Se conserva el inventario ID a ID en `docs/curriculum-r162.md`. La proporcionalidad directa aplicada a precios se vincula a Matemáticas A (DOE 110/2022, Anexo III, saber A.5.4.1). Las ecuaciones lineales simbólicas se documentan con alcance curricular compartido A/B: D.4.4.2 y D.4.4.3 aparecen en las dos columnas de Matemáticas A y B. La propiedad `area` mantiene B como ruta operativa del banco, no como exclusividad curricular. Las 120 evidencias se guardan por ID en `js/curriculum-r164.js`; no se modifica ningún objeto de pregunta, respuesta, explicación, identificador ni progreso histórico.

**Pruebas de preservación.** La prueba curricular verifica los 120 IDs, 60 ejercicios de proporcionalidad, 60 ecuaciones, enunciados, respuestas, alcance A/A-B y la ausencia de mutaciones en los registros históricos. El inventario estricto mantiene 35.997 preguntas activas y 120 retiradas históricas; 2.258 explicaciones y partidas quedan intactas.

**CI final de la rama de validación.** Commit `fb48683f4c28da351283249bae98ec7b898e7245`. Ejecuciones `50012548717` y `50012569459`: SUCCESS. Suite Node 90/90, 0 fallos; inventario estricto correcto; Chromium móvil/escritorio y recarga offline superados; triaje pedagógico, auditoría R161 y simulación económica de 48 escenarios completados.

**Actuación 43 — [V].** Se mantiene cerrada con la prueba integrada R162 y seis regresiones económicas R163: incubación, cuidado, combate de jefe, expedición, minijuegos, compra de huevo, reclamaciones idempotentes, saldo y persistencia restaurada. La simulación es determinista y no equivale a telemetría de jugadores reales; no se modifica la curva XP.

**Actuación 50 — [P], bloqueada por la instrucción vigente.** Es la publicación. No se fusiona, publica ni despliega, y no se modifica `main` ni producción. No puede marcarse como terminada sin autorización expresa para esa actuación.

Las actuaciones generales 8–18 conservan su estado pendiente en lo que excede esta revisión específica de 120 rutas. No se certifica por extensión la totalidad de los 35.997 registros.


## R169 — revisión editorial de diversidad y cobertura

Se clasifican los 28 avisos del triaje R161 con evidencia de generadores y metadatos de curso/materia; expediente completo en `docs/pedagogy-r169.md`. Se confirma que los grupos de Lengua/idiomas/Historia/Latín/Cultura general con 14–32 temas y formato choice único no son defectuosos por el formato por sí solo. Permanecen pendientes de revisión semántica y curricular individual; no se cambian ítems.

Se demuestra en `js/school-content.js` que Matemáticas de Primaria se limita a 24 ejercicios paramétricos por curso y una sola operación (sumas 1.º–2.º, multiplicaciones 3.º–4.º y divisiones 5.º–6.º), todos etiquetados como Sentido numérico y tipo numérico. Los 58 registros agregados como cuatro grupos genéricos de Primaria (Matemáticas 20, Lengua 14, Inglés 12, Biología 12) proceden de `js/incubation.js`: son preguntas introductorias transversales, intencionadamente sin tema curricular, y el aviso se clasifica como falso positivo. No se fuerzan etiquetas ni se reescribe contenido.

Se añaden pruebas R169 para los 28 grupos, la concentración del generador de Matemáticas de Primaria y los 58 registros genéricos sin tema. Se mantienen pendientes las actuaciones 8–18 en todo lo que excede esta clasificación; no se certifica el banco completo ni se resuelven sin evidencia las alertas de contexto, dificultad o adecuación curricular. Actuación 43 [V]. Actuación 50 [P] bloqueada: no fusionar, publicar ni desplegar. No tocar `main` ni producción. Se conservan 35.997 registros activos, 2.258 explicaciones históricas, IDs y progreso.


## R170 — revisión individual por ID de Matemáticas de Primaria

Revisión de los **440 registros activos** del área Matemáticas en 1.º–5.º Primaria, con expediente completo en `docs/pedagogy-r170.md` y comprobación reproducible en `scripts/pedagogy-r170.mjs` / `tests/pedagogy-r170.test.js`. Se resolvió la diferencia entre el generador escolar (24 por curso) y el inventario real: 320 variantes de `exp12-*` más 120 ejercicios `ev-school-*`.

Distribución: 1.º 64; 2.º 64; 3.º 104; 4.º 104; 5.º 104. Familias verificadas: 48 sumas directas, 200 restas contextualizadas con fichas, 48 multiplicaciones directas, 24 divisiones exactas y 120 perímetros de rectángulo. El script contrasta individualmente por ID enunciado, operandos y respuesta; el informe clasifica claridad, contexto, dificultad, diversidad y encaje curricular.

Marco de referencia: Decreto 107/2022 de Extremadura, Anexo III, Matemáticas, y RD 157/2022, Anexo II. Se constata encaje general de operaciones y medida/geometría, pero el lote presenta diversidad reducida: todas las preguntas son numéricas, con plantillas repetidas y sin cobertura suficiente de los sentidos algebraico, estocástico, socioafectivo y del conjunto de geometría/medida. Los ejercicios directos tienen contexto cotidiano ausente, pero sirven como práctica de cálculo. La etiqueta de dificultad 3 en las divisiones directas de 5.º podría estar sobredimensionada; no se cambia sin rúbrica que lo demuestre.

No se ha demostrado error aritmético ni ambigüedad en los 440 ítems. **No se modifica ninguna pregunta, respuesta ni explicación.** Se mantienen 35.997 registros activos, 2.258 explicaciones históricas, IDs e historial. Actuación 43 [V]. Actuación 50 [P] bloqueada: no fusionar, publicar ni desplegar. No tocar `main` ni producción.


## R171 — revisión individual por ID de Química de 1.º Bachillerato

Revisión de los **319 registros activos** con curso `1.º Bachillerato` y materia `Química`. El expediente individual completo se genera en CI como artefacto `pedagogy-r171-report` (run `50019382587`, artifact `17099955685`); el generador reproducible está en `scripts/pedagogy-r171.mjs` y las pruebas en `tests/pedagogy-r171.test.js`.

Distribución por tema: Estequiometría 195, Gases 80, Disoluciones 40, Enlace 3 y Cinética 1. Formatos: 313 numéricos, 4 opción única, 1 asociación y 1 selección múltiple. Familias verificadas: 133 cálculos de cantidad de sustancia `n=m/M`, 60 relaciones molares `2H₂+O₂→2H₂O`, 80 aplicaciones de Boyle, 40 cálculos de molaridad, 1 rendimiento porcentual, 1 interpretación de cinética, 1 enlace iónico, 1 polaridad molecular, 1 asociación de enlaces y 1 selección múltiple sobre conservación de átomos.

Se verifican individualmente las **313 respuestas numéricas** mediante la fórmula/proporción del enunciado y las **6 respuestas conceptuales/estructuradas** mediante opciones, tabla o correspondencias. No se detectan errores de respuesta. Claridad suficiente en los 319 enunciados; el contexto es técnico y mínimo (muestra, disolución, gas o reacción), sin situaciones auténticas complejas. La diversidad es baja: predominan cuatro plantillas de cálculo repetidas. Los 319 registros declaran dificultad 3; al no haber rúbrica explícita, se documenta la falta de diferenciación, sin cambiar la dificultad.

Contraste curricular: Decreto 109/2022 de Extremadura, Anexo III, y RD 243/2022, Anexo II. La materia oficial de 1.º es Física y Química; el lote examinado solo recoge su parte química. Adscripción: 3 registros al bloque A (enlace y estructura), 315 al bloque B (reacciones químicas), 1 de cinética queda como contenido complementario no identificado expresamente en A–C y **0 al bloque C (química orgánica)**. La muestra no cubre la materia de forma equilibrada ni incluye formulación/nomenclatura orgánica, isomería o variedad de destrezas experimentales. Es un déficit de cobertura, no motivo para reescribir los ítems existentes.

No se modifica ninguna pregunta, respuesta ni explicación. Se conservan 35.997 registros activos, 120 registros históricos retirados y 2.258 explicaciones históricas; IDs e historial intactos. CI completa SUCCESS: **97/97 pruebas**, sintaxis JS y service worker correctas, Chromium y recarga offline correctos, inventario estricto SUCCESS. Actuación 43 [V]. Actuación 50 [P] bloqueada: no fusionar, publicar ni desplegar. No tocar `main` ni producción.
