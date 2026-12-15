# CURIMON 2.0 en Firebase Spark

[Versión pública](https://jmrb92.github.io/CURIMON/) · Proyecto `curimon-94262` · [Reglas de Firestore](https://console.firebase.google.com/project/curimon-94262/firestore/rules).

- GitHub Pages sirve la aplicación. Firebase Spark ofrece acceso opcional con Google, copia privada de criaturas y XP, contador de jugadores y duelos. No necesita Functions ni una cuenta de facturación.
- Para reproducir la configuración: activa Google en Authentication, autoriza `jmrb92.github.io` y publica `firestore.spark.rules` desde la consola. No sustituyas esas reglas por `firestore.rules`, que pertenece a otra configuración. En el proyecto activo las reglas ya fueron publicadas por el administrador.
- El modo individual funciona sin cuenta y, una vez guardados los recursos, sin conexión. Entre dispositivos se conserva el mayor total de XP y se reúnen las evoluciones, sin sumar avances en paralelo. Las monedas, el historial y el armario son locales. No borres datos de la app para actualizarla.
- La vista de pruebas conserva su propio guardado. Se retiró el canje temporal y las partidas antiguas que lo usaron siguen aisladas del progreso normal y de los duelos.

## Duelos y premios

- Se sincroniza al abrir Duelos. Si faltan conexión o sincronización, no se puede crear sala ni unirse. Ambos jugadores confirman antes de empezar.
- Hasta diez rondas, con diez segundos de respuesta y cuatro de corrección. La sala caduca a los veinte minutos o se cierra cuando salen ambos. En Spark no se garantiza el borrado físico al minuto veinte si nadie vuelve a la sala.
- Ataque, defensa y vida suman 20 al nacer y ganan un punto total cada cinco niveles. Se muestra la vida restante, el daño y el resumen. Ganar da 10 monedas, empatar 2 y perder 0. El abandono propio no da premio; el premio rival depende del daño que ya causó.
- Firestore valida los cierres de ronda contra las claves privadas y las marcas de tiempo. No subas las claves al repositorio ni a la web. El saldo es local, no una cartera central.

## Solo para una instalación nueva

Para subir la primera baraja real, usa Cloud Shell con tu propia sesión de administrador. Sube allí el script `scripts/seed-spark-duels.py` y el JSON privado entregado por separado; después ejecuta `python3 seed-spark-duels.py barajas-curimon-privadas.json --project curimon-94262`. El script solo crea las 16 barajas públicas para cuentas verificadas y sus 16 claves privadas en un lote atómico; no sobrescribe documentos. No compartas el JSON privado ni guardes credenciales en el repositorio.
