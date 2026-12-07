# CURIMON: fase local y fase online

## Fase 1
PWA estática, sin registro ni base remota. Partidas locales y copias JSON. El modo individual permanecerá disponible sin conexión.

## Fase 2 (propuesta, no implementada)
- Acceso online voluntario, alias y salas privadas mediante código. Sin chat libre, sin clasificación académica pública ni datos personales innecesarios.
- Duelos por turnos: ambos reciben retos equivalentes del mismo nivel; cada acierto permite una acción. Explicación educativa tras el intento. Ninguna criatura muere ni se pierde.
- Habilidades equilibradas por afinidades, recompensas cosméticas, cooperación y torneos amistosos opcionales.
- Firebase Authentication y Firestore o Realtime Database para identidad y salas. La resolución competitiva debe validarse en un servicio de confianza; nunca aceptar resultados ni XP local editables como autoridad. Evaluar costes y límites antes de activar.
- Vinculación opcional de cuenta y migración sin sobrescribir partidas. Privacidad de menores, permisos mínimos, caducidad de salas, eliminación de datos y pruebas de seguridad antes del despliegue.
