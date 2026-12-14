# Corrección de almacenamiento · v6.9.1-drive2

Candidata del 14 de diciembre de 2026. Integra la revisión pdf1 completa; no publicada. No se ha descargado GitHub como base. Respaldo previo incluido en `respaldo-v6.9.1-pdf1/publicar`.

## Resultado y causa

La exportación del editor usaba una descarga local y llamaba al guardado de borrador, sin mantener un JSON exportado independiente. La sincronización creaba revisiones inmutables de borradores y, en Programas, un documento activo adicional. Se ha conectado el botón real de exportación al nuevo escritor estable y eliminado su llamada al guardado del borrador.

Ahora cada borrador y cada exportación poseen claves distintas. Borradores de Programas y Workouts se actualizan por ID; JSON de Programas se guarda por identidad de programa y cliente en la carpeta correspondiente. El exportado no actualiza el borrador y el guardado no actualiza el exportado. No se han modificado ejercicios ni cargas, vaciado/herencia, PDF o biblioteca.

## Escritura y seguridad

Se diferencia POST inicial y PATCH del mismo ID. El PATCH no cambia nombre, padres, permisos ni enlaces; conserva el nombre remoto aunque cambie el título interno del programa. La fecha de modificación la actualiza Drive. Se verifica el contenido completo por lectura después de escribir. Las claves y los ID están en IndexedDB; las identidades y revisiones también se guardan como propiedades del archivo para recuperación entre equipos.

La búsqueda se limita a la carpeta del documento; no hay búsqueda global por nombre para escribir. Se reutilizan las carpetas de clientes; se bloquean coincidencias múltiples. Las operaciones de una misma carpeta/archivo se serializan dentro de la pestaña. Antes de actualizar se compara la revisión remota y se exige ETag para enviar If-Match. Si otro equipo ha cambiado el archivo, se rechaza la escritura y se indica volver a abrir la versión de Drive. No hay fusión automática de cambios.

Se reserva y persiste un ID antes del POST. Si se pierde la respuesta, el reintento consulta ese mismo ID y verifica su contenido; no genera otro. Si falta ETag, hay errores HTTP o falla la verificación, se conserva el contenido del editor y el archivo previo; no se presenta éxito remoto.

El lector admite las revisiones antiguas y las propiedades de los archivos actualizados. Se adopta el borrador anterior cuando su ID/revisión previa se identifica sin ambigüedad. No se eliminan los respaldos históricos ni duplicados antiguos: se bloquean los conflictos para revisión. Si un JSON con nombre exacto carece de vínculo local, se comprueba identidad y cliente y se solicita confirmación antes de adoptar. Si pertenece a otro documento, se requiere otro nombre.

## Uso

Guardar borrador actualiza el trabajo de Programas o Workouts. Exportar JSON en Programas guarda el archivo para Harbiz en la carpeta del cliente y descarga una copia. Si Drive no está disponible, se permite la descarga local y se muestra expresamente el error de Drive; no implica sincronización. Reintenta Exportar JSON al recuperar conexión: las exportaciones no tienen una cola automática en segundo plano. Los borradores conservan su cola local anterior.

El nombre remoto se conserva en las siguientes exportaciones/guardados. Cambiar cliente utiliza otra clave y carpeta para exportar, sin tocar el archivo del cliente anterior. Un programa independiente debe conservar una identidad nueva. Si hay un archivo de otro documento con igual nombre, la operación se bloquea, nunca se sustituye arbitrariamente.

Al migrar puede existir un antiguo documento activo de borrador en la carpeta del cliente con el mismo nombre que el JSON. No se adopta como exportado para proteger la separación. Se avisa y es necesario elegir otro nombre para el JSON. Esta revisión no elimina ni reorganiza archivos antiguos automáticamente.

## Pruebas de esta corrección

19 pruebas de escritor con API Drive simulada: creación y actualización, identidad, nombre y carpeta, recuperación de caché, conflictos, separación borrador/exportado, programa independiente, clientes distintos, movimiento, duplicados, falta ETag, HTTP/reintento, integridad, offline, borradores Workout/Programa, adopción por nombre y respuesta perdida.

3 pruebas con botones reales en Chromium y Drive simulado: exportación sin cambiar borrador; segunda exportación mantiene ID y actualiza parámetros; ausencia de errores JavaScript.

Regresión reejecutada: 21 casos de vaciado/herencia, 22 de interfaz/vaciado/PDF/móvil emulado y 8 de geometría/contenido PDF. Los resultados detallados están en verificacion. También se han reejecutado 10 casos de paneles, 16 de días habituales y 17 de interfaz/biblioteca. Total de comprobaciones reejecutadas: 116. Los demás resultados pdf1 son históricos y se conservan identificados como respaldo de la revisión anterior; no se presentan como reejecutados.

No se ha realizado OAuth real de la PWA ni se ha escrito en el Drive laboral real. No se han probado Safari de macOS, iPhone físico, PWA desplegada ni concurrencia entre dos dispositivos reales. Las pruebas Drive simuladas no validan permisos OAuth, CORS/ETag ni la visibilidad de archivos heredados en esa cuenta. Debe validarse antes de sustituir la estable.

## Validación pendiente

En entorno HTTPS de pruebas, conectar Drive laboral, abrir una copia de programa real y exportar dos veces; comprobar el mismo ID y nuevos parámetros. Guardar/abrir/editar/guardar un borrador de cada editor y comprobar ID, ubicación y última programación. Confirmar que Mis borradores se actualiza. Repetir tras cerrar la PWA, offline y reconexión. Desde otro equipo, abrir la última versión; introducir un cambio remoto y comprobar que el primer equipo no lo sobrescribe. Revisar especialmente la migración de archivos anteriores y el acceso a ETag. Si se bloquea, conservar datos y no publicar hasta resolver.

## Archivos para GitHub (publicación manual)

Sustituir en la raíz del sitio exactamente: `index.html`, `harbiz-sw.js`, `harbiz.webmanifest`, `harbiz-icon-192.png`, `harbiz-icon-512.png`, `README.md`, `CHANGELOG.md`, `DOCUMENTACION-TECNICA.md`, `VERSION-VIGENTE.md`, `CONFIGURACION.md`. Todos están en `publicar/`. Iconos, manifest y configuración se conservan; se incluyen para una entrega completa. No subir los respaldos como aplicación ni la carpeta publicar como un nivel adicional.

Build: 6.9.1-drive2. Caché: harbiz-shell-v6.9.1-20261214-drive2. El Service Worker comprueba título y build antes de instalar. No se han realizado commits ni publicación y no se ha verificado un servidor remoto sirviendo drive2. El ZIP incluye un único sitio completo en publicar, fuentes específicas, pruebas, documentación, PDF y los respaldos.

Referencias técnicas: https://developers.google.com/workspace/drive/api/reference/rest/v3/files/update y https://developers.google.com/workspace/drive/api/guides/create-file .

---

# Documentación conservada de pdf1 (histórica)

# Editores Harbiz v6.9.1 — candidata

# Guía de Editores Harbiz v6.9.1

Fecha: 14 de diciembre de 2026. Candidata 6.9.1-pdf1; no publicada.

## Vaciar una semana

En cada sesión, pulsa «Vaciar semana», inmediatamente a la izquierda de «Semana X». Confirma para vaciar únicamente los cuatro campos semanales de todos sus ejercicios. Los ejercicios y la sesión permanecen. El botón individual «Vaciar solo semana X, ejercicio Y» sigue disponible y usa la misma lógica.

Los valores anteriores y posteriores se conservan, incluso los campos vacíos. Los nuevos datos introducidos en la semana vaciada no se propagan a las siguientes. La herencia normal continúa en los tramos que no se han separado mediante vaciado. Las rondas, descansos e instrucciones de los bloques conservan sus valores y quedan separados en el límite del vaciado. Los días y excepciones de planificación no se borran.

«Deshacer vaciado» recupera el último vaciado, individual o completo, y las marcas de herencia anteriores. Es una acción temporal de la sesión de edición; no un historial persistente. Si después has editado los mismos datos, se impide sobrescribirlos silenciosamente. Los cambios posteriores no relacionados se conservan. La actividad y los órdenes derivados siguen recalculándose con las reglas existentes: una semana sin cargas puede dejar de aparecer como entrenamiento activo en el programador y PDF.

## PDF

La primera página conserva el diseño horizontal de la planificación. Cambian los destinos de sus enlaces y el contador total de páginas. Después se genera una página A4 vertical por aparición de una sesión en una semana y día, en orden semana, día y prioridad. «Sesión N» indica el ordinal del día de entrenamiento visible de esa semana; las prioridades A/B del mismo día comparten ese número. El nombre editable de la sesión figura debajo del título.

Los bloques visibles alternan los mismos dos tonos existentes. Ejercicios del mismo bloque comparten fondo, incluida la celda combinada de Sets. Se conservan vídeos, notas, objetivos en varias líneas, superseries y circuitos. Workouts mantiene su orientación previa y comparte la alternancia por bloques.

Si el contenido no cabe con letra de al menos 8 puntos, se pide permiso para continuar en páginas adicionales. Cancelar no descarga ni modifica el programa. Una fila excepcionalmente extensa tiene su contenido íntegro en páginas de detalle. La tipografía se mantiene uniforme dentro de la sesión y sus continuaciones.

## Probar la candidata

Abre el HTML en un navegador de escritorio. Para instalar la PWA o conectar Google Drive, sirve el contenido de `publicar` mediante HTTPS en un entorno de prueba autorizado. Abrir el archivo local no valida OAuth, Service Worker ni instalación PWA.

Usa primero una copia de un borrador: cuatro semanas 4/8/90; vacía la semana 2 y escribe 3/5/120. Comprueba que 1, 3 y 4 siguen con los valores originales. Repite con ejercicios de SS y circuito, vaciado individual y completo, y Deshacer. Guarda, cierra, reabre, exporta/importa JSON y exporta PDF.

## Validación real pendiente

Probar en Safari de macOS e iPhone físico, uso táctil/teclado, apertura de PDF en Vista Previa y Archivos, instalación/actualización/offline de la PWA, y conexión Drive real en dos dispositivos. Guardar y abrir el mismo borrador con una semana independizada; editarla sin alterar las demás y confirmar la sincronización. No se han dado por superadas estas pruebas.

## Publicación manual y recuperación

No se ha modificado GitHub. No sustituir la estable antes de validar lo pendiente. El ZIP contiene todos los archivos del sitio en `publicar`, ejemplos sintéticos, resultados de pruebas y respaldo exacto 6.9.0. Al publicar manualmente, sustituye los archivos de `publicar` en la raíz correspondiente de GitHub Pages; no subas esa carpeta como un nivel adicional. Conserva tu configuración real de Drive. Comprueba que se sirve el título 6.9.1 y build 6.9.1-pdf1; acepta «Guardar y actualizar» cuando proceda.

El nuevo Service Worker solo instala un shell con versión coherente. No elimina borradores ni cachés de datos. Para volver atrás, restaura conjuntamente HTML, Service Worker, manifest e iconos del respaldo. Conserva siempre los JSON de respaldo de tus programas.


## Historial anterior

# Editores Harbiz v6.9.0 — candidata

Biblioteca avanzada: Workouts, bloques, programas, progresiones, clasificación múltiple, etiquetas, favoritos, uso e historial. Base actual de GitHub: v6.6.0, que incluye panels3.

No publicada. Faltan OAuth/Drive desde la PWA, Safari/macOS, iPhone físicos y actualización instalada. Los resultados y límites están en Informe-v6.9.0.md; la guía explica el uso y la validación personal.

Publicar únicamente el contenido de esta carpeta cuando se apruebe. No borrar IndexedDB. No subir copias anteriores ni fuentes de desarrollo como parte del sitio. Clientes y ejercicios solo se actualizan manualmente.
