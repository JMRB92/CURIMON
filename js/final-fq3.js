const source = 'Decreto 110/2022 de Extremadura · Física y Química';
const course = '3.º ESO';
const area = 'Física y Química';

export const fisicaQuimica3 = [
  {
    id: 'final-fq3-diagrama-termico', subject: 'Física', topic: 'Materia y cambios de estado',
    fact: 'Mientras hierve agua pura a presión constante, el aporte de energía permite el cambio de estado sin elevar su temperatura.',
    prompt: 'En el laboratorio, dos vasos con agua pura hierven a la misma presión. Uno recibe más energía por segundo. ¿Qué diferencia cabe esperar mientras quede agua líquida en ambos?',
    options: ['El vaso más calentado hierve a mayor temperatura', 'En el vaso más calentado puede pasar más agua a vapor por segundo', 'El agua del vaso más calentado deja de hervir'], answer: 1,
    explanation: 'A igual presión, los dos vasos hierven a la misma temperatura. La energía adicional permite que más agua cambie de estado en el mismo tiempo.',
    type: 'choice', difficulty: 2
  },
  {
    id: 'final-fq3-medida-presion', subject: 'Física', topic: 'Fuerzas y presión',
    fact: 'La presión es el cociente entre la fuerza perpendicular y la superficie sobre la que se reparte.',
    prompt: 'Una caja apoya toda su cara de 0,25 m² sobre el suelo y ejerce una fuerza perpendicular de 50 N. ¿Qué presión media ejerce, en pascales?',
    options: [], answer: 200,
    explanation: 'La presión vale 50 N ÷ 0,25 m² = 200 Pa. El pascal equivale a un newton por metro cuadrado.',
    type: 'number', difficulty: 2
  },
  {
    id: 'final-fq3-tableta-efervescente', subject: 'Química', topic: 'Reacciones químicas e investigación',
    fact: 'Al comparar la velocidad de dos reacciones hay que mantener constantes las condiciones que no son objeto del estudio.',
    prompt: 'Quieres investigar si triturar una pastilla efervescente reduce el tiempo que dura el burbujeo. ¿Qué condiciones deberías mantener? Elige todas las correctas.',
    options: ['La temperatura inicial del agua', 'El volumen de agua', 'El tamaño de los trozos de pastilla', 'La masa inicial de pastilla'], answer: [0, 1, 3],
    explanation: 'La temperatura, el volumen y la masa inicial deben ser iguales. El tamaño de los trozos es la variable que se modifica para medir su efecto.',
    type: 'multi', difficulty: 3
  }
].map(question => ({course, area, stage: 'ESO', source, ...question}));
