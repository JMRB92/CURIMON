# R169 — revisión editorial de los 28 avisos de diversidad

**Base de trabajo:** rama `validation/final-bank-r95`, expediente R168 `df323af20f4999678fb87fc24565f33c88e6cb99`; código funcional validado `fb48683f4c28da351283249bae98ec7b898e7245`.

**Alcance real:** triaje editorial de los 28 grupos curso/materia que devuelve el barrido R161. Esto no equivale a revisar individualmente los 35.997 registros ni permite cerrar en bloque las actuaciones 8–18. Se separan falsos positivos de formato, concentraciones de cobertura, sesgos de dificultad y déficits de metadatos. No se modifica ningún enunciado, opción, respuesta, explicación, identificador ni progreso.

## Evidencia del generador de Primaria

En `js/school-content.js`, el bucle de Matemáticas crea 24 ejercicios por curso de 1.º a 6.º Primaria, con el mismo tema `Sentido numérico`, tipo `number` y una única operación por curso:
- 1.º–2.º: suma.
- 3.º–4.º: multiplicación.
- 5.º–6.º: división.

El código calcula la dificultad por tramo (1, 2 y 3 respectivamente), pero no introduce en ese lote problemas de medida, geometría, fracciones, datos/azar u otros bloques. La limitación está demostrada en el generador, no inferida únicamente del aviso estadístico. Se mantiene el contenido actual: ampliar o sustituir ejercicios requiere una propuesta curricular por ciclo y una revisión de cada nuevo ítem. **Decisión:** aviso confirmado de cobertura estrecha; no reescribir los 440 ejercicios ni declarar adecuación curricular completa.

Los cuatro grupos genéricos de curso `Primaria` (Matemáticas 20, Lengua 14, Inglés 12 y Biología 12; 58 registros en total) proceden de `js/incubation.js`, no del banco curricular organizado por curso. Son preguntas introductorias de incubación, intencionadamente transversales, con `course: 'Primaria'` y sin `topic`. **Decisión:** falso positivo de diversidad curricular; no es una carencia de metadatos en el banco escolar y no deben forzarse etiquetas de curso/tema. Se excluyen de la valoración de cobertura curricular por materia, sin modificar los registros.

## Decisiones sobre los 28 grupos

| Grupo | Evidencia del triaje R163 | Decisión editorial R169 |
|---|---|---|
| Cultura general · Cultura general | 14 registros, 4 temas, 1 tipo, 1 nivel | Muestra pequeña; no hay evidencia suficiente para juzgar cobertura global. Mantener aviso de muestra y revisar ítems por ID. |
| 4.º ESO · Lengua | 250, 25 temas, 1 tipo, 2 niveles | El formato choice único no prueba defecto; diversidad temática acreditada por metadatos. Mantener revisión de dificultad y currículo por ítem. |
| 3.º ESO · Inglés | 259, 32 temas, 1 tipo, 3 niveles | Formato único no es defecto automático. Revisar individualmente adecuación lingüística, nivel y contexto; no modificar. |
| 1.º Bachillerato · Inteligencia artificial | 14, 5 temas, 1 tipo, 3 niveles | Muestra pequeña; comprobar cobertura contra Decreto 109/2022 y programación de materia antes de ampliar. |
| Infantil · Matemáticas | 10, 1 tema, 1 tipo, 1 nivel | Unidad inicial acotada; el tamaño no permite exigir variedad global. Comprobar correspondencia con exploración del entorno y desarrollo esperado, no elevar dificultad por estadística. |
| 1.º Primaria · Matemáticas | 64, 1 tema, 1 tipo, 1 nivel | Concentración confirmada en suma y sentido numérico por el generador. Cobertura insuficiente para representar el área completa. |
| 2.º Primaria · Matemáticas | 64, 1 tema, 1 tipo, 1 nivel | Concentración confirmada en suma y sentido numérico por el generador. Cobertura insuficiente para representar el área completa. |
| 3.º Primaria · Matemáticas | 104, 2 temas, 1 tipo, 1 nivel | El generador aporta multiplicaciones repetidas; los 2 temas agregados no demuestran cobertura equilibrada. Mantener aviso. |
| 4.º Primaria · Matemáticas | 104, 2 temas, 1 tipo, 1 nivel | Igual patrón de multiplicación parametrizada; mantener aviso de cobertura. |
| 5.º Primaria · Matemáticas | 104, 2 temas, 1 tipo, 2 niveles | El generador se concentra en divisiones; mantener aviso de cobertura y dificultad. |
| 1.º Bachillerato · Química | 319, 5 temas, 4 tipos, 1 nivel | Variedad de formato presente; dificultad concentrada. Revisar correspondencia de cada ítem con Química de 1.º Bachillerato y distinguir nivel introductorio de profundización. No bajar/subir dificultad sin análisis del contenido. |
| 4.º ESO · Inglés | 259, 28 temas, 1 tipo, 2 niveles | Formato único no es defecto automático; la variedad temática no certifica competencia comunicativa. Revisar comprensión, producción e interacción representadas por los ítems. |
| 3.º ESO · Francés | 241, 21 temas, 1 tipo, 2 niveles | Formato único no es defecto automático. Mantener revisión de progresión lingüística y contextualización. |
| 4.º ESO · Francés | 241, 19 temas, 1 tipo, 2 niveles | Formato único no es defecto automático. Revisar progresión y adecuación al curso, sin reescritura automática. |
| 3.º ESO · Latín | 250, 19 temas, 1 tipo, 3 niveles | Revisar individualmente la adecuación de la materia y su oferta real en el curso; el volumen/etiqueta de curso no acredita por sí solo el currículo. |
| 3.º ESO · Historia | 259, 18 temas, 1 tipo, 3 niveles | Formato único no es defecto automático. Contrastar cronología, fuentes y pensamiento histórico por ID. |
| 4.º ESO · Latín | 250, 14 temas, 1 tipo, 2 niveles | Revisar individualmente la adecuación de curso/materia y la progresión; no certificar por el mero número de temas. |
| 2.º ESO · Filosofía | 205, 15 temas, 1 tipo, 2 niveles | Revisar encaje curricular y enfoque de pensamiento crítico; un formato choice no prueba ni descarta aprendizaje argumentativo. |
| 3.º ESO · Cultura general | 250, 18 temas, 1 tipo, 3 niveles | Materia transversal y formato único: no es defecto formal. Revisar que no sustituya saberes de materias regladas ni mezcle niveles sin contexto. |
| 6.º Primaria · Geología | 10, 1 tema, 3 tipos, 3 niveles | Muestra pequeña y concentración temática. Contrastar cada ID con Conocimiento del Medio de 6.º; no inferir que 10 ítems cubran el área. |
| 6.º Primaria · Química | 10, 1 tema, 3 tipos, 3 niveles | Muestra pequeña y concentración temática. Contrastar cada ID con Conocimiento del Medio; mantener el nivel de dificultad solo si está justificado por cada pregunta. |
| 1.º ESO · Física | 19, 1 tema, 2 tipos, 3 niveles | Cobertura temática estrecha. Contrastar cada ítem con Física y Química de 1.º ESO; no extrapolar desde la dificultad. |
| 2.º ESO · Geografía | 10, 1 tema, 1 tipo, 1 nivel | Muestra pequeña; no permite valorar cobertura de Geografía e Historia. Revisar pertinencia de curso y contexto. |
| 3.º ESO · Geología | 16, 1 tema, 1 tipo, 2 niveles | Cobertura temática estrecha. Contrastar cada ítem con los saberes de Geografía e Historia/Física y Química que correspondan; no atribuir un bloque curricular sin fuente. |
| Primaria · Matemáticas | 20, 0 temas, 1 tipo, 1 nivel | Son preguntas de incubación genéricas (`js/incubation.js`), no un bloque curricular de curso. Falso positivo; conservar sin tema. |
| Primaria · Lengua | 14, 0 temas, 1 tipo, 1 nivel | Son preguntas de incubación genéricas (`js/incubation.js`), no un bloque curricular de curso. Falso positivo; conservar sin tema. |
| Primaria · Inglés | 12, 0 temas, 1 tipo, 1 nivel | Son preguntas de incubación genéricas (`js/incubation.js`), no un bloque curricular de curso. Falso positivo; conservar sin tema. |
| Primaria · Biología | 12, 0 temas, 1 tipo, 1 nivel | Son preguntas de incubación genéricas (`js/incubation.js`), no un bloque curricular de curso. Falso positivo; conservar sin tema. |

## Criterios de resolución por actuación

- **8, validación final:** el triaje global no es validación humana individual. Continúa pendiente.
- **9, claridad:** sin evidencia nueva de defecto concreto en los grupos de formato único; siguen pendientes revisión de ambigüedad, vocabulario y edad por ítem.
- **10, adecuación curricular:** se confirma una limitación de cobertura en Matemáticas de Primaria y una necesidad de trazabilidad ID→saber en los cuatro grupos genéricos. La adecuación global sigue pendiente.
- **11–12, respuesta inequívoca y distractores:** las comprobaciones estructurales anteriores no sustituyen la comprobación semántica de cada pregunta. No se cambia ninguna respuesta ni distractor.
- **13, duplicados semánticos:** la igualdad literal no demuestra duplicación pedagógica; las coincidencias históricas protegidas siguen intactas. Pendiente comparación semántica por objetivo.
- **14, explicaciones:** permanecen las 2.258 intervenciones históricas; este lote no cambia explicaciones ni certifica las restantes.
- **15, unidades:** no se ha identificado un defecto nuevo demostrado en esta revisión; mantener los controles automáticos y revisión contextual pendiente.
- **16, contexto:** el recuento automático anterior no prueba contexto suficiente. Revisar individualmente los ítems que dependan de recursos, tablas o situaciones no incluidas.
- **17, dificultad:** se identifican grupos con un único nivel declarado (Primaria, 1.º Bachillerato Química y muestras pequeñas). No se altera dificultad sin justificarla por demanda cognitiva y curso.
- **18, diversidad:** se descartan como error automático los formatos uniformes cuando existe diversidad temática; se mantienen como problemas reales la concentración de Matemáticas de Primaria y los grupos genéricos de incubación, que no requieren tema curricular.

## Referencias curriculares que rigen la revisión

Las referencias de etapa configuradas en `js/evolution.js` son RD 95/2022 y Decreto 98/2022 (Infantil); RD 157/2022 y Decreto 107/2022 (Primaria); RD 217/2022, Decreto 110/2022 y su modificación Decreto 155/2026 (ESO); RD 243/2022 y Decreto 109/2022 (Bachillerato). Para 4.º ESO A/B se conserva el expediente R162, con sus referencias normativas específicas.

Estas referencias fijan el marco de contraste, pero no se atribuye a un registro un criterio/saber concreto sin vincular su ID, enunciado y respuesta a la disposición curricular correspondiente.

## Integridad y estado

No se reescriben preguntas ni explicaciones. No se alteran IDs, opciones, respuestas, dificultad, progreso ni datos históricos. Se conservan 35.997 registros activos, 2.258 explicaciones históricas y 120 preguntas históricas retiradas. Actuación 43 continúa [V]. Actuación 50 continúa [P] y bloqueada: no fusionar, publicar ni desplegar; no tocar `main` ni producción.

**Resultado honesto:** R169 clasifica los 28 avisos y demuestra dos problemas de diseño/metadata, pero no certifica revisión individual de todos los registros afectados. Las actuaciones 8–18 permanecen abiertas salvo los aspectos ya validados previamente.