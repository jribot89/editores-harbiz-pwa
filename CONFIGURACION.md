# Configuración v6.9.0

Se utiliza la conexión de Google Drive existente y la cuenta laboral verificada mediante su archivo ancla. El ID de cliente OAuth es público; no introducir secretos ni tokens. No se necesita una segunda conexión para las nuevas bibliotecas.

Drive no funciona desde file://. Con Python disponible, se puede servir esta carpeta localmente con `python3 -m http.server 8765` y abrir http://localhost:8765, origen previsto en la configuración existente. Para iPhone utilizar HTTPS autorizado. La primera consulta sin conexión solo dispone de lo previamente guardado o descargado.

Las cuatro carpetas se comprobaron y sus IDs están incorporados. Las bibliotecas de clientes/ejercicios mantienen la configuración anterior y sus controles manuales. Los permisos reales de drive.file y ETag por CORS necesitan validación en la PWA. Un fallo no se presenta como sincronización correcta.

No sustituir la versión de uso mientras queden validaciones pendientes. Consultar la guía para copias, pruebas y actualización.
