# CURIMON en Firebase Spark · pruebas privadas

CURIMON 2.0 usa el proyecto `curimon-94262`, Firebase Authentication con Google y la base de datos gratuita de Firestore. El acceso es opcional: solo se carga al abrir la cuenta o al reanudar una cuenta vinculada. La rama de versión es un candidato hasta superar las pruebas.

1. En Firebase Console, confirmar **Spark** sin cuenta de facturación y activar el proveedor **Google** en Authentication. Usar un correo de soporte autorizado.
2. Añadir solo el host que sirva la web de pruebas a **Authorized domains**. Para una prueba local, añadir `localhost` únicamente mientras haga falta y quitarlo al terminar. No activar correo con enlaces, SMS, Functions, TTL ni acceso anónimo para el modo Spark.
3. Crear Firestore en región europea si no existe, con reglas cerradas inicialmente. Revisar las reglas activas: si hay otras colecciones, conservarlas y añadir solo el bloque de CURIMON. En un proyecto nuevo y vacío, desplegar exclusivamente `firestore.spark.rules` con `firebase deploy --config firebase.spark.json --only firestore:rules --project curimon-94262`. Nunca utilizar el comando de Functions de la otra rama.
4. Probar primero en los emuladores con `demo-curimon` en los dos campos de ID del proyecto y `emulator: true`, luego con dos cuentas de prueba: titular que recupera su partida y cuenta distinta que no puede leerla ni escribirla. Confirmar recarga, juego sin conexión, recuperación tras borrar solo la copia local de prueba y compatibilidad móvil. No publicar la rama antes de estas pruebas.

Authentication mantiene el correo. Firestore solo conserva ID de criatura, especie, nombre, XP, evoluciones, huevo e hibernación en una colección privada por UID. Monedas, historial y respuestas se quedan en el dispositivo. Entre dispositivos se conserva el mayor total de XP y se reúnen las evoluciones, sin sumar avances en paralelo. Los códigos de correo y los duelos con premios de la rama anterior siguen intactos allí; no se activan en Spark. El cliente no es juez fiable para un duelo que otorgue premios.

## Duelos y premios de CURIMON 2.0

El módulo queda desactivado mientras se prepara la puesta en marcha: `duelsEnabled: false`. Para activarlo, publicar las reglas Spark ampliadas, cargar las dieciséis barajas y sus claves privadas como administrador y pasar las pruebas de dos cuentas. Nunca subas las claves al repositorio ni a la web.

Firebase valida los cierres de ronda contra las respuestas privadas y las marcas de tiempo. Hasta diez rondas de seis segundos, con sala de diez minutos, 20 puntos de atributos y respuestas no visibles al rival hasta cerrar cada ronda. Victoria 10, empate 2, derrota y abandono propio 0; el rival que se queda recibe la parte proporcional al daño que causó. Se guarda un identificador local por resultado antes de confirmarlo en Firebase. La app borra la sala cuando ambos lo confirman; Firestore Spark impide leer una sala caducada, pero no garantiza el borrado físico si nadie vuelve a cerrarla.

El saldo sigue siendo local, no una cartera central. Los premios de un duelo verificado no dan XP académica y no cambian el juego individual ni sus monedas.

Para subir la primera baraja real, usa Cloud Shell con tu propia sesión de administrador. Sube allí el script `scripts/seed-spark-duels.py` y el JSON privado entregado por separado; después ejecuta `python3 seed-spark-duels.py barajas-curimon-privadas.json --project curimon-94262`. El script solo crea las 16 barajas públicas para cuentas verificadas y sus 16 claves privadas en un lote atómico; no sobrescribe documentos. No compartas el JSON privado ni guardes credenciales en el repositorio.
