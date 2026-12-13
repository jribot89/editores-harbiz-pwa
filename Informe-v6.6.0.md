# Informe — Editores Harbiz v6.6.0

13 de diciembre de 2026 · Revisión `6.6.0-templates1` · **Candidata, no publicada**.

## Base verificada y decisión de publicación

Se descargó en modo lectura la revisión de `main` de `jribot89/editores-harbiz-pwa`. Su HTML declara `6.5.12-panels3`; coincide byte por byte con la copia anterior conservada, SHA-256 `0ed2d0533cf15b62c55ff5f737033a57a709c4701e93c6dbfdea6672e13421a4`. Incluye ordenación física de paneles completos y vacíos, días habituales y excepciones semanales. No se encontró una revisión posterior en el HTML leído del repositorio.

La candidata no sustituye la versión de uso: faltan la validación real de Drive desde la PWA, Safari/macOS, iPhone y el despliegue. No se han realizado commits, pushes, cambios ni publicaciones en GitHub. No se afirma que la PWA pública sirva v6.6.0.

## Funcionalidades implementadas

- Biblioteca de plantillas independiente de clientes, fechas y programas, con caché persistente en IndexedDB y JSON por plantilla en la carpeta existente de Drive.
- Botones Guardar como plantilla y Mis plantillas en Workouts, conservando los controles existentes.
- Diálogos para guardar, actualizar con confirmación o crear una copia; nombre editable, categorías, Sin categoría y creación rápida.
- Búsqueda combinada por nombre y categoría, vista previa, apertura, edición, duplicado, nombre/categoría, importación/exportación JSON y eliminación confirmada.
- Gestión de categorías dentro de Mis plantillas: altas, renombrado, orden, recuento y eliminación con traslado. Once propuestas iniciales, editables y sin límite fijo de categorías.
- + Insertar Workout junto a Añadir entrenamiento en el encabezado del programador. Configuración de nombre, semanas, días y prioridades; excepciones por semana y panel completo ordenado.
- Inserción en sesiones vacías, sin una sesión adicional y conservando su planificación. Se bloquea la inserción sobre sesiones con ejercicios o parámetros ya introducidos.
- Extracción de una semana concreta de una sesión a plantilla, también con ejercicios todavía sin carga.
- Copias profundas con regeneración de IDs locales y referencias de agrupación. Se mantienen los IDs de ejercicios, vídeos, orden, bloques, valores de series/objetivos/descansos/instrucciones y otros parámetros de filas y ejecución.
- Cola local, revisiones, lectura posterior de verificación, control optimista de escritura, errores honestos y resolución expresa de conflictos con respaldo local.
- Actualización de versión visible y de exportación, manifest y caché del Service Worker. Sin cambios de almacenes ni borrado de IndexedDB.
- Clientes/ejercicios quedan bajo actualización manual. Los disparadores automáticos mantienen borradores y plantillas, sin ejecutar descargas de esas bibliotecas.

## Archivos

`Editores-Harbiz-v6.6.0.html` y `publicar/index.html` son idénticos y autocontenidos. El módulo de plantillas está integrado en ese HTML; no necesita un JavaScript adicional. También se actualizan `harbiz-sw.js`, `harbiz.webmanifest`, README, historial, versión preparada, configuración y documentación técnica; se mantienen los dos iconos.

El ZIP contiene todo el sitio dentro de `publicar`, la copia anterior dentro de `respaldo-v6.5.12-panels3` y los resultados de pruebas en `verificacion`. Los informes y la guía se entregan también individualmente.

## Estructura JSON

Los documentos de biblioteca usan `format: "harbiz-workout-library"`, `schemaVersion: 1`, `kind`, `id`, `name`, `createdAt`, `updatedAt`, `rev` y `parent`. Una plantilla añade `categoryId` —o null— y `content`, con el Workout compatible con los editores. Una categoría añade `order`; su ID no cambia al renombrar. La estructura de Programas/Workouts existente sigue usando el sobre `harbiz-editor`, versión 3, con `exportedWith: "6.6.0"`.

```json
{
  "format": "harbiz-workout-library",
  "schemaVersion": 1,
  "kind": "template",
  "id": "uuid-plantilla",
  "name": "Fuerza",
  "categoryId": "uuid-categoria",
  "createdAt": "2026-12-13T12:00:00.000Z",
  "updatedAt": "2026-12-13T12:00:00.000Z",
  "rev": "uuid-revision",
  "parent": null,
  "content": {
    "name": "Fuerza",
    "description": "Indicaciones de entrenamiento",
    "executionModel": "block-ss-v3",
    "rows": [{
      "rowId": "uuid-fila", "code": "A1", "block": "A",
      "exercise": "Sentadilla", "exerciseId": "id-original-harbiz",
      "videoUrl": "https://www.youtube.com/watch?v=ejemplo",
      "values": ["3", "8", "90", "Controlar el descenso"]
    }],
    "execution": {"blocks": {}, "groups": []}
  }
}
```

El esquema valida formato, versión, tipos básicos y los cuatro parámetros de cada fila. Las importaciones incompatibles se rechazan sin sustituir datos existentes. Se conservan parámetros adicionales de entrenamiento de filas/ejecución para no descartarlos por desconocidos; esto no garantiza que una futura versión del editor pueda ejecutarlos sin revisión. Los circuitos y agrupaciones del formato anterior conservan su JSON y requieren la migración existente antes de insertarse; no se convierten silenciosamente.

No se incluyen en el Workout de la plantilla los campos raíz de cliente, fecha, programación, prioridades, días ni excepciones. El contenido textual de instrucciones y observaciones se conserva tal como lo introduce el usuario.

## Categorías y almacenamiento

Cada categoría se guarda como `category-<id>.json` y cada plantilla como `workout-<id>.json`, dentro de la carpeta existente. Se verifica su ID, nombre, tipo y carpeta padre antes de sincronizar. No se crea ninguna carpeta de plantillas. La clasificación se resuelve por `categoryId`, por lo que un cambio de nombre se refleja sin reescribir los entrenamientos.

Las categorías iniciales tienen IDs deterministas y se inicializan una sola vez. Las personalizadas utilizan UUID. La comparación de nombres normaliza espacios y mayúsculas. Se detectan colisiones de nombres entre dispositivos y se detiene la escritura hasta renombrarlas. El borrado es lógico, mediante `deleted: true`; una categoría eliminada incluye `movedTo` para reconciliar plantillas de dispositivos desconectados. Estos registros ocultos evitan resurrecciones; no equivalen a borrado físico permanente de los JSON.

La caché utiliza entradas individuales `workout-library-v1:<id>` en el almacén `settings` de `harbiz-v6`. Guarda el documento, revisión base, archivo remoto, estado pendiente y, si corresponde, ambas copias del conflicto. Ni actualizar la caché del Service Worker ni desconectar Drive elimina estas entradas.

## Sincronización

Se reutiliza la sesión OAuth existente, sin tokens persistidos ni autenticación paralela. Al guardar se confirma primero IndexedDB; solo después de subir y releer el JSON íntegro se retira el estado pendiente de Drive. Una importación o duplicación crea IDs nuevos y no sobrescribe por coincidencia de nombre.

Antes de crear un archivo se preasigna y conserva un ID de Drive con `files.generateIds`, lo que permite reintentar una misma subida sin crear otro archivo por un fallo de respuesta. Las actualizaciones comprueban `harbizRevision` y exigen ETag/If-Match. Si la revisión cambia o no se recibe ETag, no se sobrescribe el remoto. Se conservan cambios producidos mientras una subida está en curso. Los archivos duplicados con un mismo ID interno se detectan y bloquean la sincronización; no se elige uno arbitrariamente.

Si dos dispositivos modifican la misma revisión, se conservan las dos versiones para elegir explícitamente. No hay fusión automática de ejercicios. Al sustituir Drive se guarda antes un respaldo local del conflicto. Los estados distinguen Sincronizado, Cambios pendientes, Sin conexión y Error. Los errores no se presentan como guardado en Drive correcto.

## Pruebas ejecutadas

**168 comprobaciones automatizadas superadas.** Los fixtures son ficticios. Las pruebas de navegador se ejecutaron en Chromium real automatizado, sobre archivos locales. Las pruebas de Drive utilizaron una API simulada: no constituyen una prueba de OAuth o escritura real en Google.

| Grupo | Comprobaciones | Entorno |
| --- | ---: | --- |
| Plantillas, categorías, copias, caché y UI básica | 27 | Chromium + IndexedDB real, datos ficticios |
| Inserción por UI, categorías, extracción, JSON, PDF, tacto emulado | 10 | Chromium escritorio y contexto móvil emulado |
| Drive: subida, actualización, verificación, recuperación, conflictos, ETag y duplicados | 12 | API simulada en Chromium |
| Ordenación física, paneles vacíos/con cargas y foco | 10 | Chromium |
| Días habituales, excepciones, prioridades y persistencia | 16 | Chromium |
| Programador, arrastre, teclado, borradores, JSON, PDF y móvil | 39 | Chromium escritorio/móvil emulado |
| Modelo y compatibilidad: descansos, SS, duplicación y programación | 49 | Node, modelo sin interfaz |
| Instalación/activación y coherencia de caché PWA | 5 | Service Worker simulado |

Se generaron y abrieron los PDF de un programa con plantilla insertada y del Workout: dos páginas —planificación y una sesión— y una página, respectivamente. Se verificaron enlaces URI y destinos internos; se inspeccionó su representación visual, con fondo corporativo, Sets/Reps/Rec y SS. No equivale a comprobar impresión física o Safari.

Se comprobó realmente mediante el conector de Google Drive que existe la carpeta indicada, con su padre esperado, y que estaba vacía. Esta fue una lectura real, sin crear carpetas ni archivos de prueba. **No se ha probado la escritura desde la PWA ni la sincronización real Mac/iPhone.**

Los JSON de resultados están en `verificacion`. No se da por superada ninguna comprobación pendiente: OAuth real, permisos de escritura, Drive en dos dispositivos, conservación tras instalación real de una actualización PWA, Safari/macOS, iPhone físico y comprobación del despliegue no están validados.

## Problemas detectados y corregidos

- Los días de una excepción al insertar se sumaban a la base: se establece primero la programación exacta de cada semana y después sus posiciones.
- La planificación de una sesión vacía debía conservarse al rellenarla: se sustituye únicamente contenido de entrenamiento y nombre/descripción.
- Contexto de edición de plantilla residual al abrir otro Workout: se limpia al restaurar otro documento.
- Referencias de agrupación y descansos por ID al duplicar: se regeneran filas, grupos, listas de miembros y claves de descansos individuales.
- Posible pérdida de una edición local durante una subida: se conserva la revisión más reciente como pendiente.
- Los vídeos de plantillas dependían de tener la biblioteca cargada: el PDF admite su URL portable validada como alternativa.
- Fallo heredado de `panels3`: al activar una sesión antes vacía, el selector de prioridad conservaba solo las opciones de inactivas. Ahora se actualizan las opciones sin reconstruir el panel ni interrumpir la escritura.
- Una sesión vacía reimportada con el cero de descanso generado se confundía con contenido introducido. Se utiliza el mismo criterio de actividad y su marca `restWasEmpty`.
- Se retiró del código público una dirección de correo laboral escrita literalmente; se conserva la validación existente mediante la cuenta propietaria del archivo de autorización. No se incluyeron tokens, secretos ni datos de clientes en el paquete público.

## Compatibilidad y límites pendientes

Se mantiene el editor y la exportación actual, la planificación por día/semana, las excepciones, la ordenación, las superseries por bloques, el flujo JSON/PDF, la biblioteca local de ejercicios/clientes y el almacenamiento anterior. No se introduce TXT. Las plantillas son una extensión separada; no se cambia el formato raíz de los borradores ni se migran destructivamente sus datos.

La validación de IDs originales antes de preparar un envío a Harbiz continúa exigiendo la biblioteca actual, aunque el PDF pueda utilizar vídeos guardados en la plantilla. No se crean ni asignan entrenamientos en Harbiz durante estas pruebas.

Pendiente de validación real: alcance `drive.file` sobre la carpeta ya creada, visibilidad de ETag por CORS y escritura condicional, permisos al reconectar, conflictos entre dispositivos físicos, carpetas de clientes y Service Worker instalado. Un fallo en esos controles deja datos pendientes, sin fingir sincronización.

La creación simultánea del mismo nombre de categoría estando ambos dispositivos desconectados no puede impedirse antes de que compartan datos: se detecta al reconciliar y se requiere renombrar. Si dos dispositivos inicializan al mismo tiempo las categorías base, Drive podría admitir dos archivos con el mismo ID interno antes de su siguiente lectura; la biblioteca los detecta y bloquea escrituras, pero no los elimina automáticamente. Este caso requiere validación y, si aparece, resolución explícita antes de declarar estable la versión. No se promete exclusión transaccional entre dispositivos basada solo en nombres de archivos de Drive.

Los conflictos conservados y borrados lógicos ocupan almacenamiento. Las copias locales dependen del navegador: no hay garantía frente al borrado manual de sus datos o la expulsión del almacenamiento. Exportar plantilla JSON es una copia independiente; la copia privada general incluye también plantillas y categorías. Al restaurarla se añaden copias independientes, se conservan las existentes y se reutilizan las categorías con el mismo nombre normalizado; las eliminadas no se reactivan.

## Actualización y publicación

Consulta la guía para probar en un origen autorizado y conservar copias. Solo después de validar los pendientes debe sustituirse el contenido de `publicar`: HTML principal, Service Worker, manifest, iconos y documentación. La caché nueva es `harbiz-shell-v6.6.0-20261213-templates1`; el instalador exige título y marca de revisión coherentes, y conserva la caché anterior si la instalación falla. No borra IndexedDB.

El archivo VERSION-VIGENTE distingue la candidata preparada de la versión desplegada. Esta entrega no afirma un cambio de versión de uso. Tras publicar, deberá comprobarse la respuesta real de GitHub Pages, la revisión del HTML y la caché activa. Hasta entonces, el estado es **candidata pendiente de validación real**.
