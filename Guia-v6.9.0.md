# Guía — Editores Harbiz v6.9.0

13 de diciembre de 2026 · Biblioteca avanzada de programación · Revisión `6.9.0-library1`.

**Candidata de revisión, no publicada.** Parte de la v6.6.0 actual de GitHub e incorpora las fases solicitadas hasta 6.9.0. Conserva antes tus copias privadas y JSON. No sustituir todavía la versión de uso: faltan OAuth desde la PWA y pruebas en dispositivos físicos.

## Abrir la candidata

Abre `Editores-Harbiz-v6.9.0.html` para probar los editores localmente. Desde `file://` funcionan la edición, la caché y JSON/PDF; Google OAuth y la instalación como PWA requieren HTTPS o un origen localhost autorizado. En iPhone, la apertura de HTML desde Archivos puede ser una vista previa sin JavaScript: utiliza un origen HTTPS de pruebas para probar la aplicación completa.

El ZIP contiene todo el sitio en `publicar`, copias anteriores, código de las extensiones y resultados de pruebas. No se ha modificado GitHub. Un despliegue de pruebas en una subcarpeta del mismo origen comparte IndexedDB con otras rutas de ese origen. Usa otro perfil de navegador si quieres aislar los datos locales de la PWA de uso.

## Navegación

Las dos pestañas principales son **Programas** y **Workouts**. La edición de **Ejercicios** continúa disponible en el menú secundario **Herramientas**. Las flechas recorren solo las dos pestañas principales. Se mantiene la navegación rápida de campos mediante Tab/Shift+Tab y el modo de controles auxiliares existente.

En **Workouts**, utiliza **Guardar como plantilla**, **Mis plantillas**, **Insertar bloque** y **Guardar bloque como plantilla**. En **Programas** dispones también de **Mis plantillas de Programas** y **Guardar programa como plantilla**. Las bibliotecas aparecen en diálogos cuando las solicitas.

## Guardar y clasificar

Al guardar una plantilla, indica nombre, descripción opcional, una o varias categorías, etiquetas separadas por comas y favorito. Puedes dejarla sin categoría. **+ Nueva categoría** permite crearla sin abandonar la edición y queda seleccionada. Las etiquetas permiten texto libre y reutilizan las existentes mediante sugerencias. Crear una categoría o etiqueta es una operación propia: se conserva aunque canceles después el guardado de la plantilla.

Desde **Mis plantillas**, el selector **Biblioteca** permite elegir Workouts, Bloques o Programas. Puedes buscar por nombre, descripción y etiquetas; combinar varias categorías y etiquetas; filtrar favoritos o utilizados recientemente; ordenar por nombre, creación, modificación, último uso o número de usos. Los filtros seleccionados deben cumplirse conjuntamente.

La búsqueda presenta inicialmente 40 resultados y permite **Mostrar más**. Abrir la biblioteca no descarga los ejercicios de todas las plantillas. **Vista previa**, editar e insertar cargan únicamente el contenido solicitado. **Descargar para usar sin conexión** permite preparar explícitamente toda una biblioteca.

Las acciones secundarias se agrupan en **Más acciones**: nombre y clasificación, duplicar, exportar JSON, historial y eliminar con confirmación. Un duplicado o una importación crea una copia independiente. **Editar plantilla** modifica su original solo tras confirmar un nuevo guardado; **Guardar como copia** conserva ambos. Si la plantilla cambió desde que la abriste, guarda una copia o vuelve a abrir la revisión actual.

## Categorías y etiquetas

En la biblioteca abre **Gestionar categorías** o **Gestionar etiquetas**. Puedes crear, renombrar y trasladar asociaciones; las categorías también pueden reordenarse. Se muestra el número de plantillas asociadas. Al eliminar una clasificación, elige otra o deja los contenidos sin ella. Nunca se eliminan sus Workouts, bloques o programas.

Una plantilla puede pertenecer simultáneamente a varias categorías. Los nombres se comparan ignorando mayúsculas y espacios repetidos. Renombrar conserva el ID de clasificación. Las 23 propuestas iniciales no son un límite fijo y las eliminadas no se regeneran en cada actualización.

## Insertar Workouts y bloques

En el encabezado del programador pulsa **+ Insertar Workout**, junto a **Añadir sesión**, para crear una sesión completa. En cada sesión puedes utilizar **Insertar Workout** o **Insertar bloque**. Una sesión vacía se rellena conservando su ID y su planificación, sin crear otra ni mantener una fila de relleno.

En una sesión con ejercicios puedes insertar al principio, al final, antes o después de un bloque, o sustituir el contenido de las semanas seleccionadas. La sustitución exige una confirmación adicional. Las inserciones conservan los ejercicios previos y mantienen juntas las superseries y circuitos. La numeración se reorganiza para evitar códigos repetidos; esto puede cambiar las letras de bloques existentes, pero conserva sus ejercicios, cargas y agrupaciones.

Selecciona las semanas de destino y revisa **Vista previa de la inserción**. El programa solo cambia al pulsar **Confirmar inserción**. Si modificaste el entrenamiento mientras el diálogo estaba abierto, cancela y vuelve a configurarlo. **Deshacer última inserción** recupera el estado previo y conserva cambios posteriores no relacionados; si modificaste precisamente lo que se pretende deshacer, se bloquea para no perder ese trabajo.

El número de usos aumenta por cada operación confirmada de inserción o creación desde plantilla, no por cada semana de destino. Consultar una vista previa o cancelar no cuenta como utilización.

## Guardar bloques y progresiones

**Guardar bloque como plantilla** permite seleccionar una o varias letras de bloque. La opción **Sin código (Individual)** permite guardar ejercicios individuales todavía sin código. Se conserva el conjunto del bloque para no separar involuntariamente una superserie. En Programas puedes seleccionar la semana de referencia o la progresión completa.

**Guardar como plantilla de Workout** desde una sesión permite guardar una semana individual o toda la progresión. No incluye cliente, fechas, días, prioridades ni excepciones de asignación. Una progresión puede contener semanas sin carga; se conservan como tales.

Al insertar una progresión puedes elegir:

- Completa, un intervalo de semanas de origen, una semana concreta o correspondencia manual.
- Semana de inicio y semanas de destino.
- Solo semanas disponibles, repetir la última semana, repetir el ciclo o ampliar el programa con confirmación.

Para correspondencia manual escribe, por ejemplo, `1:2,2:4`: semana 1 de origen a semana 2 de destino y semana 2 a semana 4. Si el destino manual supera la duración actual, elige Ampliar programa y confirma el cambio; también puedes añadir antes las semanas mediante el control habitual. No se amplía silenciosamente la duración.

En Workouts, un bloque multisemana se inserta utilizando la semana de origen que selecciones: ese editor sigue representando un Workout individual. En Programas, se conserva la correspondencia multisemana.

## Circuitos

El selector de ejecución de un bloque admite Individual, SS y Circuito. Para circuitos se muestran las rondas y los descansos entre ejercicios y entre rondas. Se conservan en plantillas, combinación, JSON y PDF. La columna Rec utiliza el descanso efectivo del circuito y su representación en Sets se identifica con CIR; las SS conservan su representación anterior.

Las agrupaciones del formato antiguo que requieren migración no se convierten silenciosamente. Conserva su original y revisa el asistente de compatibilidad antes de insertarlas. No se envían automáticamente circuitos ni ningún otro contenido a Harbiz.

## Programas completos

Desde Programas guarda una plantilla completa con semanas, sesiones, planificación relativa, excepciones, prioridades y progresiones. Se excluyen cliente, fecha de inicio concreta y metadatos de asignación anterior.

En **Mis plantillas de Programas** se distinguen:

- **Editar plantilla**: abre su contenido para modificar la plantilla original al volver a guardarla.
- **Crear programa desde plantilla**: genera un programa independiente, permite elegir cliente, fecha, nombre y número de semanas. Los cambios de duración se confirman. Se regeneran IDs locales, manteniendo los IDs originales de ejercicios de Harbiz.

Modificar o eliminar una plantilla no modifica programas ya creados ni sesiones o bloques insertados.

## Historial y recuperación

Abre **Más acciones → Historial de versiones**. Cada cambio conserva la revisión anterior. Puedes consultar su fecha y motivo, comparar entrenamiento y clasificación, recuperar como nueva revisión o crear otra plantilla desde ella. Recuperar no elimina el historial posterior.

La propuesta inicial es conservar 20 revisiones. Puedes cambiar el límite, proteger revisiones indefinidamente y revisar las antiguas para eliminarlas con confirmación. El límite selecciona candidatas a limpieza: no borra automáticamente revisiones intermedias ni protegidas. La preferencia se sincroniza como configuración de biblioteca.

El historial descargado puede consultarse sin conexión. Una revisión remota todavía no descargada requiere conexión. Las copias completas de biblioteca e historial incluyen los cuerpos; si alguno no está disponible, el guardado de la copia no se presenta como correcto.

## Drive, caché y sincronización

Se utiliza únicamente la conexión laboral existente y estas carpetas:

- Plantillas Workouts.
- Plantillas Bloques.
- Plantillas Programas.
- Historial de versiones.

Se comprobó la estructura antes de actuar. Workouts y Programas ya existían; se crearon únicamente Bloques e Historial. No se modificaron carpetas de clientes.

Los cambios se confirman primero en IndexedDB y quedan en una cola persistente. **Guardado local** no significa guardado en Drive. Se intenta sincronizar tras guardar con autorización, al recuperar conexión, en las comprobaciones existentes y con **Sincronizar**. Si falla, la cola se conserva; reintenta manualmente o vuelve a conectar Google. No se garantiza ejecución en segundo plano cuando iOS suspende o cierra la PWA.

Estados: Sincronizado, Comprobado sin cambios, Actualizado con cambios, Cambios pendientes, Sin conexión, Conflicto de sincronización y Error de sincronización. Los dos resultados de comprobación se muestran junto a Sincronizado. Una actualización remota exige revisión base y ETag/If-Match; si Google no expone la precondición, no se sobrescribe y permanece pendiente.

Ante conflictos puedes conservar local, Drive o ambas copias. Para el historial también se conserva un respaldo local de la resolución. La eliminación de plantillas o clasificaciones utiliza marcas persistentes; evita que un dispositivo desconectado las vuelva a crear. No constituye borrado físico permanente de todos los archivos.

Las bibliotecas de clientes y ejercicios solo se actualizan con sus controles manuales. Estas nuevas sincronizaciones no reactivan sus descargas automáticas.

## Migración y copias

Se importa la caché 6.6 conservando IDs, contenido y clasificación; se conserva el original. Las aperturas posteriores utilizan el índice ligero de la biblioteca nueva. Los JSON individuales antiguos también pueden importarse.

La migración remota crea archivos de esquema 2 sin sustituir los originales de esquema 1: se conservan expresamente para compatibilidad con 6.6. Si existen ambos formatos con el mismo ID lógico, la biblioteca 6.9 prefiere el esquema 2 y no los muestra dos veces. No son dos plantillas nuevas ni un reintento duplicado. Las modificaciones posteriores de 6.9 no se trasladan a la biblioteca antigua de 6.6; evita editar ambas versiones en paralelo. No se limpian automáticamente esos originales de compatibilidad.

**Exportar biblioteca e historial** y la **copia privada general** permiten guardar un JSON de seguridad. Al importarlo se añaden copias independientes, se conservan las plantillas existentes, se reutilizan clasificaciones con el mismo nombre normalizado y se reconstruye el historial de las copias. La restauración completa puede requerir conexión si el historial de la copia todavía no se había descargado al exportar.

Conserva una copia externa antes de limpiar los datos del navegador. La caché puede estar sujeta a expulsión por falta de espacio; IndexedDB no sustituye una copia de seguridad externa.

## Validación personal pendiente

Antes de considerar estable esta versión:

1. Servir la candidata en un origen HTTPS/localhost autorizado, sin sustituir la PWA de uso, y conectar Google laboral.
2. Verificar los JSON activos y las revisiones en cada carpeta. Confirmar permisos reales de la PWA sobre las carpetas y ETag/If-Match por CORS.
3. Crear, modificar, insertar y recuperar desde macOS; comprobar los mismos datos en iPhone y repetir en sentido contrario.
4. Trabajar sin conexión, cerrar y abrir, reconectar y verificar los cambios pendientes. Probar conflictos entre dos dispositivos físicos y ambas copias.
5. Probar Safari/macOS, iPhone, teclado, tacto, PDF y actualización de una PWA realmente instalada.
6. Verificar borradores y carpetas de clientes con la autorización real. El flujo Harbiz continúa siendo exportar JSON, crear/asignar mediante ChatGPT, verificar y decidir qué Workouts temporales conservar o eliminar.

Se han probado operaciones reales de Drive mediante el conector con un JSON sintético, posteriormente enviado a la papelera. Eso no equivale a probar OAuth ni el motor de sincronización de la PWA.

## Publicación cuando se valide

Publicar únicamente **el contenido de `publicar`** en la raíz correspondiente de GitHub Pages: `index.html`, `harbiz-sw.js`, `harbiz.webmanifest`, los dos iconos y documentación. No publicar copias de seguridad, resultados ni código de desarrollo como parte del sitio.

Conserva origen e IndexedDB. Utiliza **Guardar y actualizar** cuando haya un Service Worker esperando. Después de una publicación autorizada, comprueba el título v6.9.0, la marca `6.9.0-library1` y la caché `harbiz-shell-v6.9.0-20261213-library1`. No se ha publicado esta candidata ni se declara activa la versión 6.9.
