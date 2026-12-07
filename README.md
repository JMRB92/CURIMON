# CURIMON · 1.0 RC 1

Aprender es crecer. Juego educativo de mascotas virtuales basado en la RC 1 de CURIOMON. PWA individual, gratuita, sin registro, sin Firebase ni publicidad. 60 especies, 4.303 actividades, 30 minijuegos, 12 mundos, 144 expediciones, 69 misiones y 109 objetos. Los contenidos requieren revisión académica independiente.

## Ejecutar
Publicar la raíz de main en GitHub Pages o servir la carpeta con `python -m http.server 8000`. Abrir `index.html` desde HTTP/HTTPS. El archivo `CURIMON-JUGAR.html` es una copia autónoma para jugar localmente; no registra service worker. El icono de instalación web usa SVG.

## Partidas
IndexedDB y alternativa localStorage; se mantienen la clave histórica `curiomon_alpha01`, esquema 1 y formatos docentes históricos para no invalidar copias. Si se cambia de origen, exportar la partida JSON e importarla en el nuevo juego. No hay sincronización entre dispositivos.

## Próxima etapa
Consulta [el diseño de la fase online](docs/FASE-ONLINE.md). No está implementada ni requiere configuración de Firebase ahora.

## Comprobaciones
`npm test` ejecuta la prueba de inventario y motor incluida en este repositorio. La RC 1 original y el paquete modular renombrado superaron 15 pruebas locales; la prueba en navegador real y la instalación PWA quedan pendientes. No declarar publicación efectiva hasta verificar GitHub Pages.
