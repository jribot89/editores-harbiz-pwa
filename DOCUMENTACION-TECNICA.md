# Documentación técnica — v6.10.0-rc2

## Construcción

Desde el directorio `desarrollo`, `python work610/build.py` reconstruye el HTML a partir de la copia 6.9.1 y módulos incrementales. Los scripts originales extraídos se conservan como soporte de las transformaciones; no sustituir únicamente una extracción HTML esperando que el build la lea. El constructor mantiene el payload JSON de los iframes separado al transformar el PDF.

En el paquete de desarrollo la ruta original `work610/` se conserva dentro de `desarrollo/work610/`: ejecuta desde `desarrollo` con `python work610/build.py`. Genera `entregar610` dentro de ese directorio. Los tests tienen sus rutas de sesión originales y requieren ajustar la ruta absoluta antes de ejecutarlos en otra máquina. Dependencias de verificación: Node, Playwright, Chromium, Python, PyMuPDF y Pillow; no se necesitan para usar la aplicación.

## Fuentes

| Archivo en desarrollo/work610 | Responsabilidad |
| --- | --- |
| build.py | Composición y parches de compatibilidad |
| pdfpatch.py | Transformación del renderizador y editor incrustados |
| visual.js | Paleta A–Z única, tema y agrupación visual |
| navigation.js | Secuencia Tab/Intro y foco |
| model.js | Normalización de códigos |
| calendar.js | Calendario UTC de semanas naturales y enlaces |
| storage.js | Ciclo borrador/final/PDF, carpetas, estados y finalización |
| conflicts.js | Revisión que muestra el editor, recuperación y elección de borrador |
| tools.js | Copia y vaciado selectivo |
| drafts-ui.js | Filtros, recientes y reorganización |
| template-edit.js | Fragmento fuente JS de apertura de edición |

## Persistencia y sincronización

IndexedDB previa conservada; settings por identidad para asociaciones `draft-stable691-`, `export-stable691-`, `pdf610-`, `editor-base610-` y `finalized610-`. El sufijo histórico 691 de ciertas claves se conserva para no romper asociaciones. La revisión local no depende del nombre visible. El contexto `_templateContext610` se utiliza solo para trabajo y clasificación.

Las actualizaciones Drive usan PATCH por ID y validación If-Match/ETag. Creaciones con IDs reservados reducen duplicados ante respuesta incierta. JSON se verifica por lectura del cuerpo; PDF por SHA-256 binario. Las búsquedas de recuperación se restringen a la carpeta correcta y a la identidad/tipo. Se bloquean candidatos múltiples.

El índice de borradores usa metadatos y caché temporal de 30 s. No se descargan las librerías Harbiz automáticamente. Las categorías persistentes de biblioteca conservan sus IDs; carpetas clasificadas identificadas con `harbizCategory610`.

Las plantillas pendientes conservan `confirmed` con la última revisión confirmada; los buscadores de inserción la consultan en lugar del contenido de edición. Los cuerpos por revisión y el historial permiten recuperarla sin referencia compartida. Un borrador finalizado no se elimina hasta verificar definitivo y revisión vigente; una nueva modificación conserva su recuperación.

## Seguridad y actualización

Los tokens siguen siendo de sesión y no se incorporan a estos archivos. El identificador OAuth público de la configuración previa no es un secreto. No se incluyen credenciales ni datos de los clientes en las pruebas sintéticas. Las comprobaciones reales de Drive utilizaron únicamente dos archivos técnicos retirados después.

La caché del shell incluye la ruta; protege candidata y estable en subcarpetas diferentes. IndexedDB continúa compartida por origen: esto exige copias de prueba y cerrar la otra versión para comparar. El SW valida build y título antes de aceptar el shell. La activación no borra datos de usuario.

## Compatibilidad

Conservados modelos Harbiz/JSON y esquema 2 de biblioteca. Se mantienen los vaciados seguros: copias de valores efectivos y límites explícitos de herencia antes de modificar una semana. Deshacer restaura datos y fronteras. Colores no modifican SS/CIR. Plantillas insertadas se copian profundamente y reasignan IDs internos de edición conservando IDs de ejercicio Harbiz.

Consulta el informe para pruebas y límites; OAuth/CORS/ETag PWA, instalación y dispositivos físicos están pendientes y no se declaran superados.
