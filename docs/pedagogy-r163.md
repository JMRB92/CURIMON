# R163 — triaje pedagógico global y límites de certificación

**Base:** R162, rama `validation/final-bank-r95`, commit de partida `ca3ed506df8f1600dbb504ec630df0f4873b45ae`.

## Resultado del barrido automatizado

El barrido R161 ejecutado en CI sobre los 35.997 registros activos obtuvo:

- 35.997 registros examinados.
- 0 alertas de esquema, respuesta ambigua, distractor duplicado, enunciado corto, unidad, contexto ausente, explicación tautológica o duplicación detectada por las reglas actuales.
- 28 avisos de diversidad por agrupación curso/materia.
- 0 registros sometidos a revisión humana individual en el informe automático.

**Interpretación:** cero alertas estructurales no equivale a certificar la corrección curricular o la calidad didáctica de 35.997 preguntas. Los 28 avisos se han separado entre concentración de formato y posibles carencias de cobertura/metadata; no se han convertido automáticamente en errores ni se han reescrito preguntas.

## Los 28 grupos señalados

| Curso | Materia | Registros | Temas | Tipos | Dificultades | Triaje |
|---|---|---:|---:|---:|---:|---|
| Cultura general | Cultura general | 14 | 4 | 1 | 1 | Muestra pequeña; revisar adecuación al objetivo |
| 4.º ESO | Lengua | 250 | 25 | 1 | 2 | Formato único; diversidad temática amplia |
| 3.º ESO | Inglés | 259 | 32 | 1 | 3 | Formato único; diversidad temática amplia |
| 1.º Bachillerato | Inteligencia artificial | 14 | 5 | 1 | 3 | Muestra pequeña; revisión de cobertura |
| Infantil | Matemáticas | 10 | 1 | 1 | 1 | Unidad inicial deliberadamente acotada |
| 1.º Primaria | Matemáticas | 64 | 1 | 1 | 1 | Cobertura/variedad insuficiente por verificar |
| 2.º Primaria | Matemáticas | 64 | 1 | 1 | 1 | Cobertura/variedad insuficiente por verificar |
| 3.º Primaria | Matemáticas | 104 | 2 | 1 | 1 | Cobertura/variedad insuficiente por verificar |
| 4.º Primaria | Matemáticas | 104 | 2 | 1 | 1 | Cobertura/variedad insuficiente por verificar |
| 5.º Primaria | Matemáticas | 104 | 2 | 1 | 2 | Cobertura/variedad insuficiente por verificar |
| 1.º Bachillerato | Química | 319 | 5 | 4 | 1 | Variedad de formato; dificultad concentrada |
| 4.º ESO | Inglés | 259 | 28 | 1 | 2 | Formato único; diversidad temática amplia |
| 3.º ESO | Francés | 241 | 21 | 1 | 2 | Formato único; diversidad temática amplia |
| 4.º ESO | Francés | 241 | 19 | 1 | 2 | Formato único; diversidad temática amplia |
| 3.º ESO | Latín | 250 | 19 | 1 | 3 | Formato único; diversidad temática amplia |
| 3.º ESO | Historia | 259 | 18 | 1 | 3 | Formato único; diversidad temática amplia |
| 4.º ESO | Latín | 250 | 14 | 1 | 2 | Formato único; diversidad temática amplia |
| 2.º ESO | Filosofía | 205 | 15 | 1 | 2 | Formato único; diversidad temática amplia |
| 3.º ESO | Cultura general | 250 | 18 | 1 | 3 | Formato único; diversidad temática amplia |
| 6.º Primaria | Geología | 10 | 1 | 3 | 3 | Muestra pequeña; cobertura por verificar |
| 6.º Primaria | Química | 10 | 1 | 3 | 3 | Muestra pequeña; cobertura por verificar |
| 1.º ESO | Física | 19 | 1 | 2 | 3 | Cobertura temática estrecha por verificar |
| 2.º ESO | Geografía | 10 | 1 | 1 | 1 | Muestra pequeña; cobertura por verificar |
| 3.º ESO | Geología | 16 | 1 | 1 | 2 | Cobertura temática estrecha por verificar |
| Primaria | Matemáticas | 20 | 0 | 1 | 1 | Metadato de tema ausente |
| Primaria | Lengua | 14 | 0 | 1 | 1 | Metadato de tema ausente |
| Primaria | Inglés | 12 | 0 | 1 | 1 | Metadato de tema ausente |
| Primaria | Biología | 12 | 0 | 1 | 1 | Metadato de tema ausente |

## Evidencia directa revisada

### Generador de Matemáticas de Primaria

En `js/school-content.js`, el generador por curso crea 24 ejercicios numéricos con una sola operación elegida por tramo:

- 1.º y 2.º: sumas.
- 3.º y 4.º: multiplicaciones.
- 5.º y 6.º: divisiones.

Es una evidencia de concentración de práctica, no de respuestas incorrectas. No se han alterado los enunciados, respuestas ni IDs: la instrucción vigente prohíbe reescribir sin defecto demostrado y una ampliación de cobertura debe diseñarse contra el currículo, no mediante sustituciones arbitrarias.

### Lengua e idiomas de ESO

Los grupos de 3.º/4.º ESO muestran entre 14 y 32 temas y entre dos y tres niveles de dificultad, pero un único tipo de pregunta. El dato justifica revisar la variedad de evidencias de aprendizaje; por sí solo no demuestra que los ítems de elección múltiple sean incorrectos.

### Registros genéricos de Primaria

Los cuatro grupos etiquetados solo como `Primaria` no tienen tema declarado. Es una carencia de metadatos que dificulta auditar cobertura y progresión, aunque no invalida automáticamente el contenido o sus respuestas.

## Decisión de calidad

1. No se han reescrito preguntas, respuestas ni explicaciones.
2. No se han cambiado IDs ni se han eliminado registros.
3. Los avisos de formato único con diversidad temática no se tratan como defectos por defecto.
4. Las concentraciones de Matemáticas de Primaria y los temas ausentes en el bloque genérico quedan como hallazgos pedagógicos verificables que requieren una decisión editorial específica.
5. Las actuaciones 8–18 **no se certifican como completadas**: el barrido automatizado no sustituye la revisión curricular y semántica individual de todo el banco.

## Integridad y restricciones

Se conserva el banco de 35.997 registros activos, 2.258 explicaciones históricas, IDs, historial de partidas, registros históricos retirados, gratuidad y funcionamiento offline. No se modifica la curva XP. La actuación 50 (publicación) continúa bloqueada. No se modifica `main`, no se fusiona ni se despliega.
