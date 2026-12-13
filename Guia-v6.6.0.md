# Guía — Editores Harbiz v6.6.0

13 de diciembre de 2026 · Candidata `6.6.0-templates1`. No publicada ni aprobada como versión de uso.

## Abrir y probar

Abre `Editores-Harbiz-v6.6.0.html` en un navegador de escritorio para revisar los editores y las nuevas funciones. En `file://` puedes editar, usar la caché y exportar/importar JSON y PDF; Google OAuth y la instalación como PWA requieren HTTPS o un origen localhost autorizado. La primera consulta sin conexión solo puede mostrar lo que ese dispositivo ya haya guardado o descargado.

No sustituyas todavía los archivos de la PWA de uso. La sincronización real desde la aplicación y Safari/iPhone siguen pendientes. El ZIP contiene una carpeta `publicar`, una copia anterior en `respaldo-v6.5.12-panels3` y resultados de pruebas en `verificacion`.

Para validar sin sustituir la aplicación de uso, se puede servir una copia de `publicar` en un origen de pruebas autorizado en Google OAuth. Si decides subirla manualmente a una subcarpeta de GitHub Pages, usa una ruta separada de la PWA de uso. IndexedDB se comparte por origen: conserva antes tus borradores y exportaciones; una subcarpeta no constituye un aislamiento de datos. Para máxima separación utiliza otro perfil del navegador. La configuración OAuth actual admite el origen de GitHub Pages y `http://localhost:8765`; no se incluyen secretos ni tokens.

## Guardar y reutilizar Workouts

En **Workouts**, crea o abre un entrenamiento. Pulsa **Guardar como plantilla**, introduce un nombre y elige una categoría, **Sin categoría** o **+ Nueva categoría**. No necesitas seleccionar cliente ni fecha. Crear una categoría es una operación propia: la categoría se conserva aunque después canceles el guardado del Workout.

En **Mis plantillas** puedes combinar la búsqueda por nombre y el filtro de categoría, consultar una vista previa, abrir para editar, duplicar, renombrar, cambiar categoría, importar/exportar JSON y eliminar con confirmación. Al abrir una plantilla y volver a guardar, puedes actualizarla —con confirmación expresa— o crear otra copia. Abrir otro Workout limpia ese contexto de edición.

Una importación crea una plantilla independiente con un ID nuevo. Si el ID de categoría importado no existe en este dispositivo, se deja sin categoría para que elijas una clasificación local. Los JSON de versiones futuras no admitidas se rechazan conservando los archivos anteriores.

## Categorías

Abre **Mis plantillas → Gestionar categorías**. Puedes crear, renombrar, subir, bajar y eliminar categorías, viendo cuántas plantillas contienen. Al eliminar una categoría, selecciona el destino o **Sin categoría** y confirma; los Workouts no se eliminan. La clasificación utiliza IDs persistentes: renombrar una categoría no rompe sus asociaciones.

Las once categorías iniciales se crean una sola vez. No se regeneran al actualizar o al cerrar la sesión de Drive. Los nombres se comparan ignorando mayúsculas y espacios repetidos. Si aparecen nombres duplicados creados concurrentemente desde dispositivos desconectados, la sincronización se detiene y pide renombrar antes de continuar.

## Insertar en Programas

En el encabezado del **Programador del entrenamiento**, junto a **Añadir entrenamiento**, pulsa **+ Insertar Workout**. Busca y selecciona una plantilla. Ajusta el nombre, los días habituales, las semanas seleccionadas, los días de cada semana y sus prioridades. Para varios días escribe, por ejemplo, `1,3,5`; las prioridades se indican en ese mismo orden, por ejemplo, `A,B,A`. Una sola letra se utiliza como valor inicial para todos los días de esa semana. Las posiciones se ajustan al número real de sesiones del día.

La aplicación crea una sesión completa, la coloca físicamente en su posición y recalcula las prioridades de las apariciones afectadas. Puedes continuar modificando toda su programación con los controles habituales.

En una sesión vacía, **Insertar Workout** aparece junto a **Añadir ejercicio**. Rellena esa sesión sin crear otra, conservando el identificador, las semanas habilitadas, los días, las excepciones y las prioridades de su planificación. Las semanas excluidas continúan sin carga. Una sesión con ejercicios o con parámetros de entrenamiento ya introducidos no ofrece este botón. Si todas las semanas están excluidas, primero habilita las semanas de la sesión.

En una sesión con ejercicios pulsa **Guardar como plantilla de Workout** y selecciona la semana de origen. Se conserva solo el entrenamiento de esa semana. Las sesiones con ejercicios todavía sin carga también se pueden guardar. No se guardan cliente, fechas, días, prioridades ni excepciones.

## Copias independientes

Al insertar se copian profundamente los ejercicios y los parámetros y se regeneran los IDs locales de filas y agrupaciones. Los IDs de ejercicios de Harbiz y los vídeos se conservan. Modificar, renombrar o eliminar la plantilla no modifica ninguna sesión ya insertada, y editar el programa no modifica la plantilla.

Las agrupaciones antiguas conservan su información. Si requieren migración, abre primero la plantilla en Workouts y revisa la conversión existente de bloques. No se insertan ni convierten silenciosamente circuitos antiguos pendientes de revisión.

## Google Drive y trabajo sin conexión

Se utiliza la carpeta existente **App Editores Harbiz / Programación Entrenamientos / Plantillas Workouts**. La aplicación no crea carpetas de plantillas. Cada plantilla y categoría dispone de un JSON independiente. Los archivos eliminados se conservan como registros marcados, ocultos de la biblioteca, para que un dispositivo desconectado no los vuelva a crear.

Los cambios se escriben primero en IndexedDB. **Guardada en la caché local** no significa guardada en Drive. En Mis plantillas consulta:

- **Sincronizado**: revisiones confirmadas mediante lectura posterior desde Drive.
- **Cambios pendientes de sincronización**: existe información local todavía no confirmada en Drive.
- **Sin conexión**: puedes consultar y modificar la copia local.
- **Error de sincronización**: revisa el mensaje; los cambios pendientes se conservan.

Pulsa **Sincronizar con Drive** para reintentar. También se reintenta al recuperar conexión, en las comprobaciones de la app y después de guardar si existe una sesión autorizada. Si la autorización ha caducado, vuelve a conectar Google. No se inicia sesión por sí sola ni se guardan tokens en los archivos.

Ante un conflicto, **Revisar copias** muestra ambas versiones y permite elegir Drive o sustituirlo expresamente por tu copia. Se conserva una copia local de seguridad del conflicto. La copia privada general incluye también plantillas y categorías; al restaurarla se crean copias independientes sin sobrescribir las existentes. Exporta las plantillas importantes como JSON antes de limpiar los datos del navegador. La persistencia local está sujeta al almacenamiento disponible y a las políticas del navegador.

Clientes y ejercicios solo se actualizan con sus controles manuales. Las comprobaciones automáticas no vuelven a descargar estas bibliotecas.

## Comprobaciones pendientes antes de publicar

1. Conectar la candidata por HTTPS con la cuenta laboral y verificar lectura y escritura reales en la carpeta existente. Confirmar que los permisos `drive.file` permiten escribir en ella. Si Google lo deniega, no se mostrará un guardado en Drive como correcto.
2. Crear una plantilla y categoría en el Mac, abrirlas en el iPhone y repetir en sentido contrario.
3. Modificar sin conexión, cerrar y abrir, reconectar y comprobar el JSON real de Drive.
4. Provocar un conflicto desde dos dispositivos y probar ambas resoluciones. Comprobar ETag/If-Match reales; sin precondición de escritura la app conserva el archivo remoto y deja pendiente la actualización.
5. Probar los diálogos, teclado, gestos y PDF en Safari/macOS e iPhone físicos; probar los borradores y carpetas de clientes con la autorización real.
6. Verificar instalación y actualización reales de la PWA. Tras una publicación expresamente autorizada, comprobar que el HTML servido, el Service Worker y la caché corresponden a `6.6.0-templates1`.

## Sustitución manual cuando se apruebe

Copia **el contenido de `publicar`** en la raíz correspondiente de GitHub Pages. Archivos de ejecución: `index.html`, `harbiz-sw.js`, `harbiz.webmanifest`, `harbiz-icon-192.png`, `harbiz-icon-512.png`. Se incluyen también guía, informe, configuración, documentación técnica, historial, README, versión preparada y sumas SHA-256.

No subas `respaldo-v6.5.12-panels3` ni `verificacion` como parte de la aplicación pública. No copies el HTML individual encima de otro archivo distinto de `index.html` salvo que quieras archivarlo como descarga adicional.

Conserva el mismo origen y no borres IndexedDB al actualizar. Usa el mecanismo existente **Guardar y actualizar** cuando la nueva revisión esté esperando. No se han realizado commits ni cambios en GitHub en esta entrega.
