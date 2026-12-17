# R162 — revisión curricular individual de las 120 preguntas de Matemáticas de 4.º ESO

Estado: revisión curricular documentada para los 120 registros complementarios que generaban la alerta `curriculum-route` en R161. No se modifican enunciados, respuestas, explicaciones, dificultad, IDs ni datos de usuario.

## Fuentes normativas y criterio

1. **Decreto 110/2022, de 22 de agosto**, DOE n.º 164, Anexo III, currículo de Matemáticas de 4.º ESO. En las páginas del DOE dedicadas a las dos opciones se explica que Matemáticas A tiene carácter terminal y se orienta preferentemente a la resolución de problemas y situaciones de la vida cotidiana; Matemáticas B tiene carácter propedéutico y profundiza en procedimientos algebraicos, geométricos, analíticos y estadísticos. Referencia oficial: https://doe.juntaex.es/otrosFormatos/html.php?anio=2022&doe=1640o&xml=2022040165 (Anexo III; tabla comparativa de saberes de 4.º ESO, DOE p. 43059 y siguientes).
2. **Decreto 155/2026, de 28 de julio**, DOE n.º 148, publicado el 3 de agosto de 2026 y vigente desde el 4 de agosto. Modifica el Decreto 110/2022, incluyendo el Anexo III para incorporar la materia Extremestiza; no altera el criterio de diferenciación de Matemáticas A/B empleado aquí. Texto oficial: https://doe.juntaex.es/eli/es-ex/d/2026/07/28/155
3. **Real Decreto 217/2022**, de 29 de marzo, Anexo II. Explicita que Matemáticas A prioriza problemas, investigación y análisis de situaciones cotidianas, mientras que Matemáticas B profundiza además en procedimientos algebraicos, geométricos, analíticos y estadísticos. Texto consolidado: https://www.boe.es/buscar/act.php?id=BOE-A-2022-4975

**Regla de adscripción aplicada, sin convertirla en exclusividad de saberes:**
- Los 60 problemas de proporcionalidad se adscriben a **Matemáticas A** porque plantean una decisión cuantitativa cotidiana sobre precios por paquetes, valor unitario y coste total. La actividad moviliza proporcionalidad directa en contexto real.
- Los 60 ejercicios de ecuaciones se registran con **alcance curricular compartido A/B**: el saber D.4.4.2 (formas equivalentes de expresiones algebraicas para resolver ecuaciones lineales y cuadráticas) figura en las dos columnas de cuarto curso, y D.4.4.3 también contempla ecuaciones lineales en ambas opciones. La propiedad `area` conserva **Matemáticas B** como ruta operativa del banco por el enfoque simbólico de estos ejercicios, pero no se presenta como adscripción curricular exclusiva ni como contenido ausente de Matemáticas A. El alcance se conserva en un registro externo por ID (`js/curriculum-r164.js`) para no modificar los objetos históricos del banco.
- La proporcionalidad directa de estos problemas se vincula al saber A.5.4.1, presente en la columna de Matemáticas A. Las ecuaciones lineales de la serie aparecen expresamente en saberes compartidos por A y B; por ello su alcance curricular se registra como `A/B`, aunque el banco mantenga B como área operativa para navegación y organización.
- Los 120 ítems se conservan literalmente. No se corrigen ni se sustituyen respuestas porque la revisión realizada es de adscripción curricular, no una certificación integral de calidad matemática.

## Registro individual

Cada fila corresponde a un ID distinto del banco. Los valores de las preguntas se generan por la secuencia determinista existente en `js/academy-content.js`; se documentan aquí individualmente para que la decisión pueda rastrearse sin cambiar los datos.

| ID | Enunciado revisado | Respuesta | Adscripción | Evidencia y decisión |
|---:|---|---:|---|---|
| 71 | 3 paquetes cuestan 9 €. Precio de 6 paquetes. | 18 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 72 | Resolver 3(x + 3) = 18. | x = 3 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 93 | 4 paquetes cuestan 16 €. Precio de 8 paquetes. | 32 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 94 | Resolver 4(x + 4) = 32. | x = 4 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 115 | 5 paquetes cuestan 25 €. Precio de 10 paquetes. | 50 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 116 | Resolver 5(x + 5) = 50. | x = 5 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 137 | 6 paquetes cuestan 36 €. Precio de 12 paquetes. | 72 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 138 | Resolver 6(x + 6) = 72. | x = 6 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 159 | 7 paquetes cuestan 49 €. Precio de 9 paquetes. | 63 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 160 | Resolver 7(x + 2) = 63. | x = 7 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 181 | 8 paquetes cuestan 64 €. Precio de 11 paquetes. | 88 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 182 | Resolver 8(x + 3) = 88. | x = 8 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 203 | 2 paquetes cuestan 18 €. Precio de 6 paquetes. | 54 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 204 | Resolver 2(x + 4) = 26. | x = 9 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 225 | 3 paquetes cuestan 30 €. Precio de 8 paquetes. | 80 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 226 | Resolver 3(x + 5) = 45. | x = 10 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 247 | 4 paquetes cuestan 44 €. Precio de 10 paquetes. | 110 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 248 | Resolver 4(x + 6) = 68. | x = 11 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 269 | 5 paquetes cuestan 60 €. Precio de 7 paquetes. | 84 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 270 | Resolver 5(x + 2) = 70. | x = 12 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 291 | 6 paquetes cuestan 78 €. Precio de 9 paquetes. | 117 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 292 | Resolver 6(x + 3) = 96. | x = 13 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 313 | 7 paquetes cuestan 98 €. Precio de 11 paquetes. | 154 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 314 | Resolver 7(x + 4) = 126. | x = 14 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 335 | 8 paquetes cuestan 120 €. Precio de 13 paquetes. | 195 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 336 | Resolver 8(x + 5) = 160. | x = 15 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 357 | 2 paquetes cuestan 32 €. Precio de 8 paquetes. | 128 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 358 | Resolver 2(x + 6) = 44. | x = 16 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 379 | 3 paquetes cuestan 51 €. Precio de 5 paquetes. | 85 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 380 | Resolver 3(x + 2) = 57. | x = 17 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 401 | 4 paquetes cuestan 72 €. Precio de 7 paquetes. | 126 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 402 | Resolver 4(x + 3) = 84. | x = 18 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 423 | 5 paquetes cuestan 95 €. Precio de 9 paquetes. | 171 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 424 | Resolver 5(x + 4) = 115. | x = 19 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 445 | 6 paquetes cuestan 120 €. Precio de 11 paquetes. | 220 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 446 | Resolver 6(x + 5) = 150. | x = 20 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 467 | 7 paquetes cuestan 147 €. Precio de 13 paquetes. | 273 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 468 | Resolver 7(x + 6) = 189. | x = 21 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 489 | 8 paquetes cuestan 176 €. Precio de 10 paquetes. | 220 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 490 | Resolver 8(x + 2) = 192. | x = 22 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 511 | 2 paquetes cuestan 46 €. Precio de 5 paquetes. | 115 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 512 | Resolver 2(x + 3) = 52. | x = 23 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 533 | 3 paquetes cuestan 72 €. Precio de 7 paquetes. | 168 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 534 | Resolver 3(x + 4) = 84. | x = 24 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 555 | 4 paquetes cuestan 100 €. Precio de 9 paquetes. | 225 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 556 | Resolver 4(x + 5) = 120. | x = 25 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 577 | 5 paquetes cuestan 130 €. Precio de 11 paquetes. | 286 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 578 | Resolver 5(x + 6) = 160. | x = 26 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 599 | 6 paquetes cuestan 162 €. Precio de 8 paquetes. | 216 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 600 | Resolver 6(x + 2) = 174. | x = 27 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 621 | 7 paquetes cuestan 196 €. Precio de 10 paquetes. | 280 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 622 | Resolver 7(x + 3) = 217. | x = 28 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 643 | 8 paquetes cuestan 232 €. Precio de 12 paquetes. | 348 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 644 | Resolver 8(x + 4) = 264. | x = 29 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 665 | 2 paquetes cuestan 60 €. Precio de 7 paquetes. | 210 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 666 | Resolver 2(x + 5) = 70. | x = 30 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 687 | 3 paquetes cuestan 93 €. Precio de 9 paquetes. | 279 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 688 | Resolver 3(x + 6) = 111. | x = 31 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 709 | 4 paquetes cuestan 128 €. Precio de 6 paquetes. | 192 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 710 | Resolver 4(x + 2) = 136. | x = 32 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 731 | 5 paquetes cuestan 165 €. Precio de 8 paquetes. | 264 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 732 | Resolver 5(x + 3) = 180. | x = 33 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 753 | 6 paquetes cuestan 204 €. Precio de 10 paquetes. | 340 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 754 | Resolver 6(x + 4) = 228. | x = 34 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 775 | 7 paquetes cuestan 245 €. Precio de 12 paquetes. | 420 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 776 | Resolver 7(x + 5) = 280. | x = 35 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 797 | 8 paquetes cuestan 288 €. Precio de 14 paquetes. | 504 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 798 | Resolver 8(x + 6) = 336. | x = 36 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 819 | 2 paquetes cuestan 74 €. Precio de 4 paquetes. | 148 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 820 | Resolver 2(x + 2) = 78. | x = 37 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 841 | 3 paquetes cuestan 114 €. Precio de 6 paquetes. | 228 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 842 | Resolver 3(x + 3) = 123. | x = 38 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 863 | 4 paquetes cuestan 156 €. Precio de 8 paquetes. | 312 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 864 | Resolver 4(x + 4) = 172. | x = 39 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 885 | 5 paquetes cuestan 200 €. Precio de 10 paquetes. | 400 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 886 | Resolver 5(x + 5) = 225. | x = 40 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 907 | 6 paquetes cuestan 246 €. Precio de 12 paquetes. | 492 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 908 | Resolver 6(x + 6) = 282. | x = 41 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 929 | 7 paquetes cuestan 294 €. Precio de 9 paquetes. | 378 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 930 | Resolver 7(x + 2) = 308. | x = 42 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 951 | 8 paquetes cuestan 344 €. Precio de 11 paquetes. | 473 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 952 | Resolver 8(x + 3) = 368. | x = 43 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 973 | 2 paquetes cuestan 88 €. Precio de 6 paquetes. | 264 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 974 | Resolver 2(x + 4) = 96. | x = 44 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 995 | 3 paquetes cuestan 135 €. Precio de 8 paquetes. | 360 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 996 | Resolver 3(x + 5) = 150. | x = 45 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 1017 | 4 paquetes cuestan 184 €. Precio de 10 paquetes. | 460 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 1018 | Resolver 4(x + 6) = 208. | x = 46 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 1039 | 5 paquetes cuestan 235 €. Precio de 7 paquetes. | 329 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 1040 | Resolver 5(x + 2) = 245. | x = 47 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 1061 | 6 paquetes cuestan 288 €. Precio de 9 paquetes. | 432 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 1062 | Resolver 6(x + 3) = 306. | x = 48 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 1083 | 7 paquetes cuestan 343 €. Precio de 11 paquetes. | 539 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 1084 | Resolver 7(x + 4) = 371. | x = 49 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 1105 | 8 paquetes cuestan 400 €. Precio de 13 paquetes. | 650 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 1106 | Resolver 8(x + 5) = 440. | x = 50 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 1127 | 2 paquetes cuestan 102 €. Precio de 8 paquetes. | 408 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 1128 | Resolver 2(x + 6) = 114. | x = 51 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 1149 | 3 paquetes cuestan 156 €. Precio de 5 paquetes. | 260 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 1150 | Resolver 3(x + 2) = 162. | x = 52 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 1171 | 4 paquetes cuestan 212 €. Precio de 7 paquetes. | 371 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 1172 | Resolver 4(x + 3) = 224. | x = 53 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 1193 | 5 paquetes cuestan 270 €. Precio de 9 paquetes. | 486 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 1194 | Resolver 5(x + 4) = 290. | x = 54 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 1215 | 6 paquetes cuestan 330 €. Precio de 11 paquetes. | 605 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 1216 | Resolver 6(x + 5) = 360. | x = 55 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 1237 | 7 paquetes cuestan 392 €. Precio de 13 paquetes. | 728 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 1238 | Resolver 7(x + 6) = 434. | x = 56 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 1259 | 8 paquetes cuestan 456 €. Precio de 10 paquetes. | 570 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 1260 | Resolver 8(x + 2) = 472. | x = 57 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 1281 | 2 paquetes cuestan 116 €. Precio de 5 paquetes. | 290 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 1282 | Resolver 2(x + 3) = 122. | x = 58 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 1303 | 3 paquetes cuestan 177 €. Precio de 7 paquetes. | 413 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 1304 | Resolver 3(x + 4) = 189. | x = 59 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 1325 | 4 paquetes cuestan 240 €. Precio de 9 paquetes. | 540 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 1326 | Resolver 4(x + 5) = 260. | x = 60 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 1347 | 5 paquetes cuestan 305 €. Precio de 11 paquetes. | 671 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 1348 | Resolver 5(x + 6) = 335. | x = 61 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |
| 1369 | 6 paquetes cuestan 372 €. Precio de 8 paquetes. | 496 € | Matemáticas A | Proporcionalidad aplicada a precios y cálculo de valor unitario. |
| 1370 | Resolver 6(x + 2) = 384. | x = 62 | Matemáticas A/B (saber compartido; ruta operativa B) | Ecuación lineal: D.4.4.2 y D.4.4.3 constan en ambas columnas del currículo de 4.º ESO. |

## Resultado y límites

- 120/120 registros identificados: 60 de proporcionalidad y 60 de ecuaciones.
- 60 adscritos a Matemáticas A y 60 con saber compartido A/B (ruta operativa B para organizar el banco).
- IDs conservados: `academy-71` a `academy-1370` según las dos secuencias documentadas; los IDs intermedios pertenecen a otros contenidos y no se modifican.
- El área operativa original se conserva para navegación (proporcionalidad → Matemáticas A; ecuaciones → Matemáticas B). El módulo externo `js/curriculum-r164.js` registra por ID el alcance curricular y la evidencia normativa: proporcionalidad → `A`; ecuaciones → `A/B` con referencia expresa a D.4.4.2 y D.4.4.3. Ningún objeto de pregunta, respuesta o explicación se modifica.
- Esta revisión resuelve la alerta de ruta curricular de estos 120 registros. No acredita por sí sola la adecuación curricular completa de los 35.997 registros ni cierra las actuaciones generales 8–18.
