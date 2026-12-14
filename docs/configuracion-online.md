# CURIMON · Preparación del acceso y la arena

Estado de pruebas: la configuración web pública de curimon-94262 está incorporada. La partida local sigue disponible y el acceso en línea está desactivado hasta que se verifiquen el backend y el correo. La rama de pruebas no se publica desde GitHub Pages.

## Configuración

1. Abrir el proyecto `curimon-94262` en la consola con una cuenta autorizada. Verificar Authentication, crear Firestore en la región elegida y confirmar Blaze antes de desplegar funciones en `europe-west1`. Seleccionar el proyecto de forma explícita con `--project curimon-94262`.
2. La configuración pública del navegador ya está en `js/online-config.js`. Mantener `enabled: false` hasta que estén probadas las funciones. Para usar la interfaz contra el emulador, crear una configuración temporal con `projectId: 'demo-curimon'` tanto en el objeto exterior como en `firebase`, `enabled: true` y `emulator: true`.
3. Verificar el dominio de envío en Resend. Configurar como secretos de Functions `CURIMON_OTP_KEY` (valor aleatorio de al menos 32 bytes) y `CURIMON_MAIL_KEY` (clave de la API de correo). Configurar el parámetro `CURIMON_MAIL_FROM` con el remitente verificado. Mantener los secretos fuera del repositorio y de la PWA.
4. Instalar dependencias de `functions`, copiar el banco con `npm --prefix functions run prepare:data` y ejecutar el emulador. El proveedor de correo requiere una clave de pruebas válida para comprobar la entrega real.
5. Con el proyecto de pruebas seleccionado en Firebase CLI, desplegar `firestore:rules,functions`. Cargar la web de pruebas y verificar el recorrido siguiente antes de pasar a producción.

## Prueba local con cuentas de demostración

Ejecutar desde la raíz con Java instalado:

```sh
npm --prefix functions ci
npm --prefix functions run prepare:data
npx --yes firebase-tools@15.39.0 emulators:exec --project demo-curimon --only auth,firestore "node functions/test-emulator.mjs"
```

La prueba crea dos cuentas ficticias en Authentication, intercepta el correo en memoria, canjea y verifica los tokens, y usa Firestore con sus reglas reales. Comprueba el uso único del código y el límite de un envío por correo cada 10 minutos, incluso después de usar el código, la recuperación de XP desde otro identificador de dispositivo, el acceso a la sala limitado a sus participantes y el abono y borrado en un duelo. Esta prueba no envía correos ni comprueba el proveedor real.

## Verificación con dos móviles o perfiles de navegador

- Pedir un código de seis caracteres, comprobar recepción, rechazo de códigos usados o caducados y recuperación de la sesión al recargar.
- Vincular una copia de partida, ganar XP, apagar la conexión y volver a conectarla. Comprobar la XP y las evoluciones desde otro dispositivo. Confirmar que el reinicio al 50 % sucede al iniciar una sesión nueva y que una criatura que necesita revivir conserva ese estado.
- Crear sala con dos cuentas, comprobar que ambas ven la misma pregunta y que los clientes no pueden leer la solución almacenada en el servidor. Verificar KO, empate, cierre a 60 segundos, las diez preguntas, el golpe visual y abandono con o sin daño.
- Confirmar el premio en ambos dispositivos, repetir la confirmación y comprobar el borrado de la sala. Comprobar que una sala caducada deja de ser accesible al cumplir sus diez minutos. La limpieza física de documentos se ejecuta en segundo plano cada minuto.
- Confirmar que monedas e historial quedan en el dispositivo y que la partida habitual sigue funcionando sin conexión.

## Datos

Authentication mantiene el correo. Firestore guarda la colección por UID, XP acumulada, evoluciones, estado de huevo y reanimación y un marcador técnico por dispositivo para enviar XP sin duplicarla. Las salas y vistas de salas son temporales. Cada correo solo puede solicitar un código por cada 10 minutos. Tras utilizarlo, se elimina el verificador y se conserva únicamente la caducidad para mantener el límite hasta que se cumpla el plazo. Las monedas y el historial de duelos se guardan en la partida local.

Las reglas cierran por defecto las colecciones privadas. Las funciones validan el usuario y el reparto de puntos, resuelven rondas con hora de servidor y habilitan la lectura del duelo únicamente para sus participantes. Al estar las monedas en local, Firebase puede garantizar el resultado del combate, pero no certificar un saldo local manipulado.

La XP se sincroniza al confirmar cada guardado local. Los incrementos pendientes se reintentan con conexión. La importación inicial conserva las criaturas locales y añade las recuperadas. Una partida que ya esté vinculada a un correo conserva ese vínculo para evitar que se copie a otra cuenta por accidente.
