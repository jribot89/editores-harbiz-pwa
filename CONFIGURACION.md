# Configuración v6.10.1

Se conserva la conexión de Google Drive y la comprobación de cuenta laboral mediante el archivo ancla. El ID de cliente OAuth es público; nunca introducir secretos, contraseñas ni tokens. No se añade el permiso amplio drive ni una segunda conexión.

Drive/OAuth y la instalación PWA no funcionan desde file://. Con Python puede servirse esta carpeta en http://localhost:8765; el iPhone necesita el origen HTTPS autorizado. Si GIS aún no está preparado, el primer toque lo carga y se pide pulsar Conectar Google nuevamente para abrir la autorización desde un gesto directo.

Se conservan las carpetas e IDs de v6.10.0. Se verificó Clientes y Programas y un ensayo técnico de archivos mediante el conector laboral. Esto no sustituye la validación del cliente OAuth de la PWA, sus permisos por archivo y ETag/CORS. Las librerías Harbiz mantienen la actualización manual.

Sincronización incluye diagnóstico y reintentos. Configuración conserva copias de seguridad y permite exportar la recuperación anterior a la actualización. No borrar datos locales para actualizar. No declarar estable hasta validar los dispositivos reales y obtener aprobación.
