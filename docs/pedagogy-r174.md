# CURIMON R174 — propuesta curricular priorizada D/E/F

Repositorio: `JMRB92/CURIMON` · rama `validation/final-bank-r95`  
HEAD de partida: `5ef8a3b7c89bd7c0a5d7263359c3fe22f5e55359`  
Código funcional de referencia: `fb48683f4c28da351283249bae98ec7b898e7245`  
Base: informe R173 y auditoría individual de los 502 IDs activos de Física de 1.º Bachillerato.

**Alcance estricto:** propuesta curricular y especificación. No se crean, editan ni eliminan preguntas, respuestas o explicaciones. No se cambia el banco ni su clasificación.

## 1. Inventario de referencia

| Indicador | Recuento |
|---|---:|
| Física y Química activa en 1.º Bachillerato | 821 |
| Física activa | 502 |
| Química activa | 319 |
| Inventario total: 35.897 preguntas activas + 100 en incubación | 35.997 |
| Registros históricos retirados | 120 |
| Explicaciones históricas | 2.258 |

Distribución temática R173: Cinemática 175; Movimiento 81; Dinámica 124; Energía 41; Conservación de energía 80; Mecánica clásica 1.

R173 detectó ausencia de evidencia suficiente en composición de movimientos, momento de fuerza, impulso/momento lineal, potencia y termodinámica. Vectores, movimiento circular y equilibrio solo tienen antecedentes parciales. Trabajo mecánico tiene un único caso directo, muy limitado. La conservación energética tiene 80 registros directos y 41 parciales, pero la cifra está inflada por repetición: 80 variantes de una plantilla de caída (`depth14-*`) y 40 de cálculo de energía cinética (`bach12-*`).

**Criterio editorial:** una coincidencia de términos o un prerrequisito no acredita el saber completo. Las variantes numéricas de una plantilla no cuentan como diversidad de razonamiento.

## 2. Orden de prioridad

| Orden | Bloque | Saber | Prioridad y razón |
|---:|:---:|---|---|
| 1 | D/E | Vectores y descomposición | P0: prerrequisito transversal para velocidades y fuerzas. |
| 2 | D | Movimiento circular | P1: falta cinemática angular y relación lineal-angular. |
| 3 | D | Composición de movimientos | P1: no hay evidencia de análisis simultáneo por ejes. |
| 4 | E | Equilibrio traslacional y rotacional | P1: los antecedentes solo cubren fuerza neta nula. |
| 5 | E | Momento de fuerza y pares | P1: sin evidencia localizada; necesario para equilibrio rotacional. |
| 6 | E | Momento lineal e impulso | P1: sin evidencia localizada de interacciones y choques. |
| 7 | F | Trabajo mecánico | P1: un único caso de trabajo nulo. |
| 8 | F | Potencia y rendimiento | P1: sin evidencia suficiente. |
| 9 | F | Conservación y balances energéticos | P1: demasiada repetición y poca variedad de sistemas. |
| 10 | F | Termodinámica | P1: sin evidencia suficiente de variables y transferencias térmicas. |

P0 indica dependencia estructural; P1 indica brecha que debe abordarse en la primera ampliación curricular. No es una jerarquía de importancia normativa.

## 3. Especificación por saber

Cada saber incluye objetivos, familias de ejercicios, progresión de dificultad y reutilización estrictamente acotada de IDs existentes.

### 3.1 D/E — Vectores y composición vectorial

**Objetivos:** distinguir escalares y vectores; interpretar módulo, dirección y sentido; representar vectores con escala; obtener componentes cartesianas; sumar/restar vectores; descomponer fuerzas y velocidades; interpretar módulo y dirección de una resultante.

**Familias de ejercicio:** lectura de diagramas; suma/resta gráfica y analítica; descomposición en ejes; resultante de varias fuerzas; elección razonada de ejes.

**Progresión:** N1 identificar módulo/dirección/sentido; N2 obtener componentes o resultante de dos vectores; N3 combinar varios vectores y justificar signos; N4 transferir a fuerzas o velocidades en contexto nuevo.

**IDs reutilizables como diagnóstico/prerrequisito:**
- `cases18-24`: parcial; relaciona dirección de aceleración y fuerza neta.
- `academy-38`: parcial; fuerza neta nula y velocidad constante.
- `workshop17-46`: parcial; relaciona fuerza neta, cambio de rapidez/dirección y acción-reacción.

No acreditan descomposición ni suma vectorial operativa.

### 3.2 D — Movimiento circular

**Objetivos:** distinguir posición/desplazamiento angular, velocidad y aceleración angular; relacionar periodo y frecuencia; vincular magnitudes angulares y lineales mediante el radio; interpretar direcciones tangencial y radial; distinguir cambio de dirección y cambio de rapidez.

**Familias:** lectura de diagramas; conversión periodo-frecuencia; relación velocidad angular-lineal; aceleración centrípeta; comparación de radios y velocidades.

**Progresión:** N1 reconocer vectores tangencial/radial; N2 calcular una magnitud angular o lineal; N3 combinar radio, periodo/frecuencia y aceleración centrípeta; N4 explicar cómo cambian las magnitudes al variar radio o rapidez.

**ID:** `reason16-60`, puente parcial: trabajo nulo de la fuerza centrípeta en movimiento circular uniforme. Es evidencia directa solo para ese caso de trabajo, no para cinemática angular. No hay ID localizado de periodo, frecuencia o velocidad angular.

### 3.3 D — Composición de movimientos

**Objetivos:** separar el movimiento por ejes; combinar movimiento horizontal uniforme y vertical acelerado cuando proceda; interpretar trayectoria, tiempo, altura, alcance y velocidad; justificar hipótesis del modelo.

**Familias:** descomposición de velocidad inicial; tiro horizontal; tiro oblicuo por etapas; comparación de lanzamientos; detección de errores al mezclar ecuaciones de ejes distintos.

**Progresión:** N1 identificar aceleración por eje; N2 resolver una componente; N3 combinar ejes para una magnitud; N4 resolver e interpretar un lanzamiento completo.

**Reutilización:** los registros existentes de Cinemática/MRUA pueden actuar como prerrequisito. R173 no identificó un ID concreto que acredite composición de movimientos. Las 81 preguntas del tema almacenado Movimiento son una zona de revisión futura, no cobertura acreditada.

### 3.4 E — Equilibrio traslacional y rotacional

**Objetivos:** distinguir equilibrio estático de velocidad constante; construir diagramas de cuerpo libre; identificar fuerzas externas; aplicar resultante nula por ejes; añadir momento resultante nulo en sólidos rígidos.

**Familias:** diagramas de cuerpo libre; equilibrio en uno/dos ejes; tensiones y reacciones; sólidos apoyados o suspendidos; diagnóstico de la condición de equilibrio incumplida.

**Progresión:** N1 reconocer fuerzas y estados; N2 equilibrio en un eje; N3 equilibrio en dos ejes; N4 equilibrio de sólido rígido con fuerzas y momentos.

**IDs:** `academy-38` y `workshop17-46` como antecedentes de fuerza neta; `cases18-24` como interpretación de fuerza/aceleración. Ninguno cubre diagramas completos ni equilibrio rotacional.

### 3.5 E — Momento de fuerza y pares

**Objetivos:** identificar pivote, línea de acción y brazo perpendicular; determinar sentido y signo; relacionar momento con fuerza, distancia y ángulo; analizar pares y equilibrio rotacional.

**Familias:** comparación de fuerzas a distintas distancias; momento con fuerza perpendicular/oblicua; suma de momentos horarios y antihorarios; palancas; fuerza neta nula con momento no nulo.

**Progresión:** N1 identificar pivote/brazo/sentido; N2 calcular un momento; N3 sumar varios momentos; N4 combinar equilibrio traslacional y rotacional.

**Reutilización:** R173 no localizó IDs directos ni parciales. Los IDs de fuerza neta solo son prerrequisitos; no deben presentarse como ejercicios de torque.

### 3.6 E — Momento lineal e impulso mecánico

**Objetivos:** interpretar el momento lineal como vector; relacionar masa y velocidad con signo; interpretar impulso como cambio del momento; aplicar conservación en sistemas aislados; distinguir choque elástico e inelástico en conservación de momento y energía cinética.

**Familias:** comparación de momentos; inversión/modificación de velocidad; impulso por fuerza-tiempo o variación de momento; gráficas fuerza-tiempo; choques unidimensionales.

**Progresión:** N1 dirección/comparación cualitativa; N2 cálculo de momento o impulso; N3 relacionar impulso, fuerza media y tiempo; N4 resolver choque y justificar conservaciones.

**Reutilización:** R173 no localizó IDs suficientes. Los ejercicios de Newton pueden servir de base de fuerza, pero no se contabilizan como cobertura de impulso/choques.

### 3.7 F — Trabajo mecánico

**Objetivos:** relacionar trabajo con fuerza, desplazamiento y ángulo; determinar signo; distinguir trabajo motor, resistente y nulo; calcular trabajo neto; relacionar trabajo neto y variación de energía cinética cuando proceda.

**Familias:** clasificación del signo; fuerzas paralelas/oblicuas/perpendiculares; trabajo de varias fuerzas; comparación de ángulos; relación trabajo-energía cinética.

**Progresión:** N1 signo y casos límite; N2 trabajo de una fuerza; N3 suma y trabajo neto; N4 proceso con varias fuerzas y lectura energética.

**ID:** `reason16-60` acredita el caso particular de trabajo nulo por perpendicularidad. No cubre ángulos generales, signo variable ni trabajo neto.

### 3.8 F — Potencia y rendimiento

**Objetivos:** interpretar potencia como rapidez de transferencia de energía/trabajo; relacionar trabajo y tiempo; comparar máquinas; calcular rendimiento como salida útil/entrada; distinguir potencia, trabajo y energía.

**Familias:** potencia media; mismo trabajo en tiempos distintos; comparación de máquinas; rendimiento con pérdidas; unidades y órdenes de magnitud.

**Progresión:** N1 distinguir conceptos; N2 cálculo de potencia media; N3 rendimiento con pérdidas; N4 comparación y justificación de eficiencia.

**Reutilización:** no hay IDs directos/parciales suficientes. Energía cinética y caída son prerrequisitos, no cobertura de potencia.

### 3.9 F — Conservación y balances energéticos

**Objetivos:** distinguir energía cinética, potencial y mecánica; definir sistema y estados; aplicar conservación mecánica con fuerzas conservativas; incluir trabajo no conservativo/disipación; diferenciar conservación total y conservación mecánica.

**Familias:** transformaciones potencial-cinética; estados inicial/final; rozamiento y balance; diagramas de barras/tablas energéticas; trabajo externo y disipación.

**Progresión:** N1 identificar formas/transformaciones; N2 calcular energía en un estado; N3 balance de dos estados conservativo; N4 balance con rozamiento/trabajo externo y explicación del sistema.

**IDs reutilizables:**
- `depth14-3`, `depth14-22`, `depth14-41`, `depth14-60`: representantes de la familia de caída desde el reposo. Hay 80 variantes de la misma plantilla; elegir un representante, no contar 80 modelos.
- `bach12-6`, `bach12-31`: representantes de la familia de cálculo de energía cinética. Hay 40 variantes de una plantilla común.
- `curr-15`: antecedente conceptual de la dependencia cuadrática de la energía cinética con la velocidad.

No acreditan balances con rozamiento, trabajo externo ni diversidad de sistemas.

### 3.10 F — Variables termodinámicas y transferencias de energía

**Objetivos:** diferenciar temperatura, energía interna y calor transferido; interpretar equilibrio térmico; relacionar masa, calor específico y cambio de temperatura; aplicar balances térmicos sencillos; interpretar cualitativamente el primer principio con convención de signos explícita.

**Familias:** variables de estado/transferencia; equilibrio térmico; calor sensible; mezclas e intercambios térmicos; interpretación de energía interna, calor y trabajo.

**Progresión:** N1 distinguir temperatura/calor/energía interna; N2 transferencia térmica sencilla; N3 balance entre cuerpos; N4 interpretar un proceso mediante el primer principio.

**Reutilización:** R173 no localizó IDs directos ni parciales suficientes. Rozamiento/disipación puede aportar contexto de transformación, pero no cobertura de termodinámica.

## 4. Política de reutilización

| ID/familia | Uso permitido en futura secuencia | No atribuirle |
|---|---|---|
| `cases18-24` | Diagnóstico de dirección de fuerza/aceleración | Descomposición vectorial completa |
| `academy-38` | Prerrequisito de fuerza neta nula | Equilibrio de sólido rígido |
| `workshop17-46` | Diagnóstico de fuerzas y cambios de velocidad | Torque |
| `reason16-60` | Ancla de trabajo nulo en circular | Cinemática angular o trabajo general |
| `depth14-*` | Un representante de caída y transformación | 80 modelos distintos |
| `bach12-*` | Un representante de energía cinética | 40 modelos distintos ni balances |
| `curr-15` | Discusión conceptual de dependencia cuadrática | Conservación energética general |
| Cinemática/MRUA | Prerrequisitos de movimiento por ejes | Composición sin verificar ID concreto |

Reutilizar no significa copiar, duplicar, renombrar o editar registros. En una fase futura se elegirá un ejemplar de cada familia repetida, conservando su ID.

## 5. Secuencia didáctica recomendada

1. Representación: magnitudes, vectores, ejes, signos y diagramas.
2. Cinemática bidimensional: circular y composición, aplicando componentes.
3. Fuerzas y equilibrio: diagramas de cuerpo libre, equilibrio traslacional y rotacional.
4. Interacciones: momento lineal, impulso y choques.
5. Transferencia mecánica: trabajo con ángulo/signo, potencia y rendimiento.
6. Balances: conservación, fuerzas no conservativas y disipación.
7. Transferencia térmica: temperatura, calor, energía interna y termodinámica.

Se puede alternar D y E para aplicar pronto los vectores a fuerzas y velocidades. F no debe considerarse cubierto sin potencia, rendimiento y termodinámica.

## 6. Criterios de aceptación para una futura ampliación

- Trazabilidad a un saber concreto del RD 243/2022 y del Decreto 109/2022.
- Etiquetado por bloque, saber, nivel y familia de razonamiento.
- Representaciones variadas: texto, esquema/vector, gráfica, tabla y contexto.
- Unidades SI, redondeo, signos y ejes coherentes y explícitos.
- Respuesta comprobada independientemente y explicación física del modelo.
- Distractores plausibles basados en errores conceptuales identificables.
- Detección de duplicados por estructura de razonamiento, no solo por literalidad.
- Revisión individual por ID antes de cualquier reutilización o adaptación.
- Cobertura directa solo tras superar revisión de contenido, no por coincidencia léxica.
- Progresión y diversidad suficiente dentro de cada saber.

## 7. Conservación y restricciones

Invariantes exigidos: 35.897 preguntas activas en el banco consolidado + 100 preguntas de incubación (35.997 elementos en el inventario conjunto); 120 históricos retirados; 2.258 explicaciones históricas; 502 Física + 319 Química = 821 en el área; actuación 43 validada; actuación 50 bloqueada.

R174 es exclusivamente documental. No añade, edita ni elimina preguntas, respuestas, explicaciones, IDs o registros históricos. Cualquier discrepancia de inventario detiene la actuación; no se corrigen datos en R174.

**Operativa:** no tocar `main` ni producción; no fusionar, publicar ni desplegar. Trabajar solo en `validation/final-bank-r95`.
