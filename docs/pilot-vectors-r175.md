# CURIMON R175 — lote piloto de vectores y composición vectorial

- Repositorio: `JMRB92/CURIMON`
- Rama de trabajo: `validation/final-bank-r95`
- HEAD de partida: `0c9821e7ed54f1b5b5921a38808343d5881280c9`
- Código funcional de referencia: `fb48683f4c28da351283249bae98ec7b898e7245`
- Especificación: `docs/pedagogy-r174.md`
- Estado: propuesta didáctica piloto; **no integrada en el banco**.

## Alcance y criterios

Primer lote de 12 ítems para Física de 1.º de Bachillerato, distribuidos en cuatro niveles progresivos (tres ítems por nivel). Se alternan lectura conceptual, componentes cartesianas, representación a escala, suma gráfica/analítica, signos, resultante y transferencia a fuerzas y velocidades.

Todos los valores se han elegido para permitir comprobación exacta o mediante Pitágoras y razones trigonométricas conocidas. Las opciones son mutuamente excluyentes; cada solución explica el procedimiento y no solo da la letra.

Los identificadores `pilot-vec-r175-01` a `pilot-vec-r175-12` son **claves locales de esta propuesta**, no IDs del banco CURIMON. No deben importarse ni reservarse como IDs definitivos sin una futura revisión editorial.

## Lote de preguntas

```json
[
  {
    "id": "pilot-vec-r175-01",
    "level": 1,
    "representation": "situacion verbal",
    "topic": "Magnitudes escalares y vectoriales",
    "prompt": "Un dron se desplaza 12 m hacia el este. ¿Qué descripción representa correctamente su desplazamiento?",
    "options": [
      "12 m",
      "12 m hacia el este",
      "12 m/s hacia el este",
      "12 s hacia el este"
    ],
    "answerIndex": 1,
    "expected": "12 m hacia el este",
    "explanation": "El desplazamiento es vectorial: necesita módulo, dirección y sentido. «12 m» solo expresa una longitud; «12 m/s» sería una velocidad y «12 s» una magnitud temporal.",
    "verification": "La opción correcta incluye módulo (12 m), dirección (este-oeste) y sentido (este)."
  },
  {
    "id": "pilot-vec-r175-02",
    "level": 1,
    "representation": "diagrama textual",
    "topic": "Dirección y sentido",
    "prompt": "En un plano, el eje x apunta al este y el eje y al norte. Una flecha apunta verticalmente hacia abajo. ¿Qué sentido tiene su componente y?",
    "options": [
      "Positivo",
      "Negativo",
      "Nulo",
      "No se puede determinar"
    ],
    "answerIndex": 1,
    "expected": "Negativo",
    "explanation": "El norte se ha definido como sentido positivo del eje y. La flecha apunta al sur, por lo que su componente y es negativa.",
    "verification": "Convención explícita: norte = +y; sur = -y."
  },
  {
    "id": "pilot-vec-r175-03",
    "level": 1,
    "representation": "comparacion de magnitudes",
    "topic": "Módulo de un vector",
    "prompt": "Dos desplazamientos tienen el mismo módulo, 5 m. El primero apunta al norte y el segundo al este. ¿Qué afirmación es correcta?",
    "options": [
      "Son el mismo vector porque tienen igual módulo",
      "Tienen distinto módulo y distinta dirección",
      "Tienen igual módulo, pero son vectores distintos",
      "No son vectores porque solo se conoce el módulo"
    ],
    "answerIndex": 2,
    "expected": "Tienen igual módulo, pero son vectores distintos",
    "explanation": "La igualdad de módulos no basta para que dos vectores sean iguales. También deben coincidir dirección y sentido. Norte y este son direcciones distintas.",
    "verification": "Igual módulo (5 m); distinta dirección."
  },
  {
    "id": "pilot-vec-r175-04",
    "level": 2,
    "representation": "componentes cartesianas",
    "topic": "Componentes",
    "prompt": "Un vector tiene componentes A_x = 6 y A_y = 8. ¿Cuál es su módulo?",
    "options": [
      "2",
      "10",
      "14",
      "48"
    ],
    "answerIndex": 1,
    "expected": "10",
    "explanation": "El módulo se calcula con Pitágoras: |A| = √(A_x² + A_y²) = √(6² + 8²) = √100 = 10.",
    "verification": "6² + 8² = 36 + 64 = 100; √100 = 10."
  },
  {
    "id": "pilot-vec-r175-05",
    "level": 2,
    "representation": "vector y angulo",
    "topic": "Descomposición",
    "prompt": "Una fuerza de 10 N forma 30° con el eje x positivo. ¿Qué componentes aproximadas tiene? Usa cos 30° = 0,866 y sen 30° = 0,5.",
    "options": [
      "F_x = 5 N; F_y = 8,66 N",
      "F_x = 8,66 N; F_y = 5 N",
      "F_x = -8,66 N; F_y = 5 N",
      "F_x = 10 N; F_y = 0 N"
    ],
    "answerIndex": 1,
    "expected": "F_x = 8,66 N; F_y = 5 N",
    "explanation": "Como el ángulo se mide desde +x y está en el primer cuadrante: F_x = F cos 30° = 10·0,866 = 8,66 N; F_y = F sen 30° = 10·0,5 = 5 N.",
    "verification": "8,66² + 5² ≈ 75 + 25 = 100; el módulo es aproximadamente 10 N."
  },
  {
    "id": "pilot-vec-r175-06",
    "level": 2,
    "representation": "tabla de componentes",
    "topic": "Suma de vectores",
    "prompt": "Se conocen A = (4, 2) y B = (3, -2), en unidades del SI. ¿Qué vector resulta de A + B?",
    "options": [
      "(7, 0)",
      "(1, 4)",
      "(7, 4)",
      "(-7, 0)"
    ],
    "answerIndex": 0,
    "expected": "(7, 0)",
    "explanation": "Se suman por separado las componentes del mismo eje: R_x = 4 + 3 = 7 y R_y = 2 + (-2) = 0. Por tanto, R = (7, 0).",
    "verification": "Componente x: 7; componente y: 0."
  },
  {
    "id": "pilot-vec-r175-07",
    "level": 3,
    "representation": "desplazamientos sucesivos",
    "topic": "Composición de desplazamientos",
    "prompt": "Una persona camina 3 m al este y después 4 m al norte. ¿Cuál es el módulo de su desplazamiento resultante desde el punto de partida?",
    "options": [
      "1 m",
      "5 m",
      "7 m",
      "12 m"
    ],
    "answerIndex": 1,
    "expected": "5 m",
    "explanation": "Los desplazamientos son perpendiculares. La resultante tiene componentes (3, 4), así que su módulo es √(3² + 4²) = √25 = 5 m.",
    "verification": "3² + 4² = 25; √25 = 5 m."
  },
  {
    "id": "pilot-vec-r175-08",
    "level": 3,
    "representation": "diagrama de flechas a escala",
    "topic": "Suma gráfica y analítica",
    "prompt": "En un dibujo a escala 1 cm = 2 N, una flecha de 3 cm apunta al este y otra de 4 cm al norte. ¿Cuál es el módulo de la fuerza resultante?",
    "options": [
      "5 N",
      "7 N",
      "10 N",
      "14 N"
    ],
    "answerIndex": 2,
    "expected": "10 N",
    "explanation": "Las fuerzas representadas valen 6 N al este y 8 N al norte. Al ser perpendiculares, R = √(6² + 8²) = √100 = 10 N.",
    "verification": "Escala: 3 cm·2 N/cm = 6 N; 4 cm·2 N/cm = 8 N; módulo = 10 N."
  },
  {
    "id": "pilot-vec-r175-09",
    "level": 3,
    "representation": "suma de tres vectores por ejes",
    "topic": "Resultante de varios vectores",
    "prompt": "Actúan tres fuerzas: F₁ = (8, 0) N, F₂ = (0, 6) N y F₃ = (-8, 0) N. ¿Cuál es la resultante?",
    "options": [
      "(16, 6) N",
      "(0, 6) N",
      "(0, 14) N",
      "(8, 6) N"
    ],
    "answerIndex": 1,
    "expected": "(0, 6) N",
    "explanation": "En x: 8 + 0 - 8 = 0 N. En y: 0 + 6 + 0 = 6 N. La resultante es vertical hacia +y y vale 6 N.",
    "verification": "ΣF_x = 0 N; ΣF_y = 6 N."
  },
  {
    "id": "pilot-vec-r175-10",
    "level": 4,
    "representation": "diagrama de fuerzas descrito",
    "topic": "Transferencia a dinámica",
    "prompt": "Sobre una caja actúan una fuerza de 10 N hacia el este y otra de 6 N hacia el oeste. No actúan otras fuerzas horizontales. ¿Cuál es la fuerza neta horizontal?",
    "options": [
      "16 N hacia el este",
      "4 N hacia el este",
      "4 N hacia el oeste",
      "0 N"
    ],
    "answerIndex": 1,
    "expected": "4 N hacia el este",
    "explanation": "Tomando el este como positivo: F_neta = +10 - 6 = +4 N. El signo positivo indica que la resultante apunta al este.",
    "verification": "10 N - 6 N = 4 N; sentido este."
  },
  {
    "id": "pilot-vec-r175-11",
    "level": 4,
    "representation": "velocidad por componentes",
    "topic": "Transferencia a cinemática",
    "prompt": "Un móvil lleva velocidad v = (6, 8) m/s. ¿Qué distancia recorre en línea recta durante 2 s si mantiene esa velocidad constante?",
    "options": [
      "10 m",
      "14 m",
      "20 m",
      "28 m"
    ],
    "answerIndex": 2,
    "expected": "20 m",
    "explanation": "El módulo de la velocidad es |v| = √(6² + 8²) = 10 m/s. En 2 s, la distancia recorrida es d = |v|·t = 10·2 = 20 m.",
    "verification": "|v| = 10 m/s; d = 10 m/s·2 s = 20 m."
  },
  {
    "id": "pilot-vec-r175-12",
    "level": 4,
    "representation": "eleccion razonada de ejes",
    "topic": "Modelización vectorial",
    "prompt": "Se estudia un objeto que se desplaza por una rampa recta inclinada. Se quiere descomponer su peso en una componente paralela y otra perpendicular a la rampa. ¿Qué elección de ejes simplifica el análisis?",
    "options": [
      "Ejes horizontal y vertical en cualquier problema, sin excepción",
      "Un eje paralelo a la rampa y otro perpendicular a ella",
      "Dos ejes paralelos entre sí",
      "Un eje en la dirección del peso y otro sin relación geométrica"
    ],
    "answerIndex": 1,
    "expected": "Un eje paralelo a la rampa y otro perpendicular a ella",
    "explanation": "Elegir ejes alineados con la superficie separa directamente las componentes tangencial y normal. Esto simplifica la descomposición del peso y la identificación de fuerzas de contacto. Los ejes deben seguir siendo perpendiculares entre sí.",
    "verification": "Los ejes propuestos son ortogonales y están alineados con las direcciones física y geométricamente relevantes."
  }
]
```

## Revisión didáctica pendiente antes de integrar

- Confirmar el vocabulario y la notación con el currículo y el nivel real del grupo.
- Revisar si el formato de opción múltiple es el adecuado para cada familia; algunos ítems pueden transformarse en respuesta construida sin cambiar el objetivo.
- Añadir diagramas gráficos reales en una futura iteración si el motor y los recursos visuales lo permiten. En este piloto se usan descripciones textuales para que la solución sea autónoma.
- Revisar distractores con alumnado o profesorado: son plausibles como errores típicos, pero todavía no hay datos empíricos de dificultad.
- No incorporar estas preguntas al banco hasta una actuación posterior aprobada y una validación de esquema, referencias curriculares, calidad y duplicados.

## Límites

Esta propuesta no modifica el inventario ni los datos históricos. No contiene altas en `js/content.js`, ni altera preguntas, respuestas, explicaciones, IDs o registros retirados. La actuación 43 permanece validada y la actuación 50 permanece bloqueada.
