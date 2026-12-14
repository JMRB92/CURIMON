# CURIMON · Preparación del acceso y la arena

Estado inicial: la web mantiene la partida local y ofrece el modo en línea cuando se completa el archivo de configuración. No se ha desplegado Firebase ni la web.

## Configuración

1. Crear un proyecto de Firebase para CURIMON, habilitar Authentication y crear Firestore en la región elegida. Las funciones se han preparado para `europe-west1`. El despliegue de Cloud Functions exige Blaze. Usar proyectos de pruebas y producción separados.
2. Registrar una aplicación web en Firebase. Copiar su configuración pública en `js/online-config.js`, con esta forma: `export const onlineConfig = {projectId: 'ID', firebase: {apiKey: 'CLAVE_WEB', authDomain: 'DOMINIO_AUTH', projectId: 'ID', appId: 'ID_APP'}};`. En el emulador, añadir `emulator: true`. Conservar `null` en la versión local hasta configurar el proyecto.
3. Verificar el dominio de envío en Resend. Configurar como secretos de Functions `CURIMON_OTP_KEY` (valor aleatorio de al menos 32 bytes) y `CURIMON_MAIL_KEY` (clave de la API de correo). Configurar el parámetro `CURIMON_MAIL_FROM` con el remitente verificado. Mantener los secretos fuera del repositorio y de la PWA.
4. Instalar dependencias de `functions`, copiar el banco con `npm --prefix functions run prepare:data` y ejecutar el emulador. El proveedor de correo requiere una clave de pruebas válida para comprobar la entrega real.
5. Con el proyecto de pruebas seleccionado en Firebase CLI, desplegar `firestore:rules,functions`. Cargar la web de pruebas y verificar el recorrido siguiente antes de pasar a producción.

## Verificación con dos móviles o perfiles de navegador

- Pedir un código de seis caracteres, comprobar recepción, rechazo de códigos usados o caducados y recuperación de la sesión al recargar.
- Vincular una copia de partida, ganar XP, apagar la conexión y volver a conectarla. Comprobar la XP y las evoluciones desde otro dispositivo. Confirmar que el reinicio al 50 % sucede al iniciar una sesión nueva y que una criatura que necesita revivir conserva ese estado.
- Crear sala con dos cuentas, comprobar que ambas ven la misma pregunta y que los clientes no pueden leer la solución almacenada en el servidor. Verificar KO, empate, cierre a 60 segundos, las diez preguntas, el golpe visual y abandono con o sin daño.
- Confirmar el premio en ambos dispositivos, repetir la confirmación y comprobar el borrado de la sala. Comprobar que una sala caducada deja de ser accesible al cumplir sus diez minutos. La limpieza física de documentos se ejecuta en segundo plano cada minuto.
- Confirmar que monedas e historial quedan en el dispositivo y que la partida habitual sigue funcionando sin conexión.

## Datos

Authentication mantiene el correo. Firestore guarda la colección por UID, XP acumulada, evoluciones, estado de huevo y reanimación y un marcador técnico por dispositivo para enviar XP sin duplicarla. Las salas y vistas de salas son temporales. Los retos de acceso y límites de envío caducan. Las monedas y el historial de duelos se guardan en la partida local.

Las reglas cierran por defecto las colecciones privadas. Las funciones validan el usuario y el reparto de puntos, resuelven rondas con hora de servidor y habilitan la lectura del duelo únicamente para sus participantes. Al estar las monedas en local, Firebase puede garantizar el resultado del combate, pero no certificar un saldo local manipulado.

La XP se sincroniza al confirmar cada guardado local. Los incrementos pendientes se reintentan con conexión. La importación inicial conserva las criaturas locales y añade las recuperadas. Una partida que ya esté vinculada a un correo conserva ese vínculo para evitar que se copie a otra cuenta por accidente.
