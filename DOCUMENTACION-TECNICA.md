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

# Informe de Editores Harbiz v6.9.1

14 de diciembre de 2026 · build 6.9.1-pdf1 · CANDIDATA, NO PUBLICADA.

## Continuidad y alcance

Se ha continuado la revisión 6.9.1 existente. La corrección adicional de herencia está integrada en ella, sin otro número de versión. Base comprobada: GitHub `jribot89/editores-harbiz-pwa`, index.html v6.9.0, build 6.9.0-library1; blob 495864bde3f907d55866f51d107a9ab43992d2a0. SHA-256 del respaldo HTML: cf2871940aef29cba31fc24bfa80ff8a07b5e7318d883d7ae53b67fbe35caa52 (véase SHA256SUMS para el valor calculado exacto). Se conserva una copia completa anterior fuera de publicar.

No se han añadido herramientas de sustitución masiva de ejercicios ni edición masiva de parámetros. No se han realizado commits ni publicaciones.

## Causa y corrección de integridad

El vaciado anterior borraba los valores de la semana sin establecer una frontera completa para las semanas que heredaban sus parámetros. Campos posteriores sin override seguían recibiendo los cambios. Además, marcar solo campos con contenido deja escapar notas o descansos nuevos hacia campos antes vacíos; arrays compartidos pueden amplificar el problema.

Ambos botones llaman ahora a `clearRowWeek691`. Antes de modificar, se copian profundamente los valores efectivos de cada semana y sus configuraciones de ejecución. Se reconstruyen las marcas de cada campo sin referencias compartidas. Se independizan los cuatro campos en la semana elegida y en la siguiente, incluidos los vacíos. Se separa también el bloque afectado en la configuración semanal, con las marcas de compatibilidad `blockOverrides` y `executionOverrides`. Después se sustituyen únicamente los cuatro valores elegidos por cadenas vacías.

El vaciado completo aplica esa misma operación por ejercicio dentro de una transacción, con una única copia de configuración por sesión. Conserva IDs, ejercicios, configuración SS/circuito, rondas, descansos específicos, instrucciones y planificación. No borra los metadatos estructurales del bloque. Las semanas posteriores mantienen sus valores efectivos y sus cambios propios. La herencia habitual sigue funcionando donde no hay separación.

Deshacer utiliza una comparación de tres estados: anterior, posterior al vaciado y actual; restaura valores y herencia, conserva cambios no relacionados y rechaza conflictos sobre datos editados posteriormente. También está disponible para el vaciado individual. No persiste como historial tras cerrar el programa.

Se mantienen las reglas previas de normalización de programación: al desaparecer cargas puede recalcularse la actividad, el orden derivado o la referencia habitual. No se eliminan días explícitos, excepciones, sesiones ni ejercicios; no debe interpretarse la ausencia de una semana vacía en el PDF como pérdida de la sesión.

## PDF y diseño

Planificación horizontal conservada. Comparación de la imagen JPEG de su lienzo contra 6.9.0, usando el mismo contador total: identidad exacta. La numeración total y las anotaciones de destino se actualizan necesariamente.

Entrenamientos en A4 vertical (595,28 × 841,89 puntos), una aparición semana/día/prioridad por página; orden cronológico por semana y prioridades. Se conserva el día real para destinos y planificación. Los días de entrenamiento visibles se numeran correlativamente como Sesión N. Una sesión repetida en varios días tiene páginas y enlaces propios. Solo aparecen sesiones programadas y activas, con las reglas previas de carga.

Fondo por bloque visible con #343a3d y #171c1e, sin nuevos tonos, incluidas celdas combinadas. Conservación de la identidad corporativa, vídeo, notas y objetivos compuestos. Texto con fuente uniforme por sesión. Si no cabe a 8 puntos se solicita continuar; grupos se mantienen juntos cuando caben, filas se dividen solo mediante páginas de detalle íntegras si son excepcionalmente grandes. No se recorta contenido silenciosamente. Workouts conserva su formato horizontal y recibe el cambio de fondos.

## Persistencia y compatibilidad

No se añaden campos obligatorios al JSON de Harbiz. Se reutilizan las marcas de herencia existentes. Los nuevos datos PDF son transitorios. Los borradores anteriores siguen admitidos y el JSON conserva las fronteras. Se han probado localmente guardar/reabrir, exportar/importar y guardar/reinsertar una plantilla con progresión. La exportación PDF no modifica el programa.

La biblioteca, categorías, buscador, copias independientes, sincronización y migraciones de 6.9.0 permanecen. No se cambia su esquema ni el almacenamiento de categorías. No se reactivan descargas automáticas de librerías. Drive usa el mecanismo previo; no se han creado carpetas ni archivos en el Drive real para estas pruebas.

## Pruebas y evidencias

Los JSON de `verificacion` contienen el resultado individual, no solo un resumen. Pruebas con fixtures sintéticos en Chromium real automatizado; la vista móvil emula 390 × 844 con capacidad táctil y no constituye una prueba en iPhone físico.

| Grupo | Casos |
|---|---:|
| Interfaz, vaciado, PDF y móvil emulado | 22 |
| Herencia, fronteras, SS/circuito, deshacer y persistencia | 21 |
| Geometría PDF, contenido y portada | 8 |
| Modelo de biblioteca | 49 |
| Datos y exportaciones | 46 |
| Sincronización simulada | 21 |
| Migración de caché | 2 |
| Paneles y orden físico | 10 |
| Días habituales y excepciones | 16 |
| Navegador y programación | 39 |
| Interfaz de biblioteca y teclado | 17 |
| Service Worker simulado | 5 |
| PDF final analizado con PyMuPDF | 4 |
| Total | 260 |

La validación de herencia incluye primera/intermedia/última semana, vaciados consecutivos y separados, semanas heredadas y propias, arrays inicialmente compartidos, campos vacíos, reedición sin propagación, conservación de semanas propias, vaciado individual/completo, SS/circuitos, deshacer y recuperación de herencia normal. Transporte Drive y otro dispositivo se simulan con el sobre JSON existente y otro contexto de navegador: no equivalen a sincronización real.

PDF real: 13 páginas para 4 semanas/3 apariciones; 12 enlaces internos con referencia y rectángulo correctos; 72 enlaces externos de vídeo; formato A4 y píxeles de fondos comprobados en todas las páginas de entrenamiento. Ejemplos adicionales de multidía, excepciones, vaciado, contenido extenso y nota de 400 repeticiones. Inspección visual de las 58 páginas de los ocho PDF sintéticos, mediante hojas de contacto y páginas ampliadas. La tabla extensa mantiene legibilidad mínima de 8 puntos; es preferible revisar estos casos antes de entregar a un cliente.

## Pendiente antes de sustituir la estable

No se han realizado: autenticación OAuth Drive real, guardado y reapertura desde Drive en dos equipos físicos, conflictos reales entre dispositivos, actualización de la PWA desplegada, Safari real en macOS, iPhone físico ni impresión física. No se considera publicada ni certificada para estos entornos. El análisis del shell y las pruebas de sincronización son automatizados/simulados.

Para validar: abrir una copia de programa real en entorno HTTPS de pruebas, vaciar y reeditar una semana, sincronizar, reabrir desde el segundo equipo y comparar otras semanas, SS y circuitos; probar offline/reconexión. Revisar PDF en Vista Previa y Archivos, enlaces y continuaciones. Confirmar cache/build nuevos tras actualización. No sustituir la versión estable hasta cerrar estos puntos.

## Archivos

Modificados: index.html (embebidos Programas y renderizadores), harbiz-sw.js, harbiz.webmanifest, CHANGELOG.md, README.md, DOCUMENTACION-TECNICA.md y VERSION-VIGENTE.md. Iconos y CONFIGURACION.md se conservan de la base. Se añaden HTML autónomo, guía, informe, ejemplos, SHA256SUMS, scripts específicos y resultados.

Paquete: `publicar/` es el sitio preparado para Pages; `respaldo-v6.9.0/` conserva la base; `ejemplos-pdf/` contiene datos sintéticos; `verificacion/` resultados; `desarrollo/` fuentes de los cambios y pruebas específicas. No incluye credenciales, tokens ni datos de clientes reales. La configuración pública OAuth existente se conserva; no es un secreto de usuario.

Para publicación manual, sustituir conjuntamente el contenido de publicar en la raíz servida. No desplegar el respaldo como sitio. Verificar título, build, caché coherente y apertura de programas antes de usar con clientes. Restaurar los archivos del respaldo como conjunto si fuera necesario. No se ha comprobado una PWA remota sirviendo 6.9.1 porque no se ha publicado.


## Documentación de base

# Documentación técnica — Editores Harbiz v6.9.0

## Componentes

`HarbizTemplates` conserva los helpers compatibles de 6.6 para limpieza/extracción y su migración de caché. No instala su antigua interfaz. `HarbizLibraryModel` implementa transformación de bloques/progresiones, copia de programas, renumeración y deshacer mediante comparación de tres estados. `HarbizLibrary` gestiona esquema 2, metadatos, cuerpos, historial y outbox. La capa de interfaz comparte buscador y diálogos entre editores.

Las extensiones están integradas en el HTML; los archivos fuente de desarrollo se entregan aparte para revisión. No son dependencias externas del sitio. El parche de circuitos amplía el modelo de bloques sin modificar las cargas de SS/Individual.

## Persistencia

IndexedDB `harbiz-library690`, versión 2: meta, bodies, history (índice byTemplate), outbox y config. Las operaciones de plantilla, revisión anterior y cola se confirman conjuntamente. Las confirmaciones de Drive y los cambios de metadatos se serializan. Los cuerpos se identifican por `id@rev`; un historial no necesita duplicar un cuerpo ya guardado.

Esquema 2: harbiz-library; template, category, tag, settings e history. templateType distingue workout, block y program. Progresiones usan mode multi con weeks y nulos en semanas sin carga. Los datos de asignación se excluyen al guardar. Al insertar se generan copias profundas y nuevas referencias internas; no hay suscripciones a plantillas originales.

## Drive

Workouts/categorías/etiquetas/preferencias usan Plantillas Workouts. Bloques y programas usan sus carpetas. El historial tiene la suya. Las carpetas se verifican por ID, nombre, tipo y padre; no se crean durante el uso de la biblioteca.

`files.list` pagina metadatos, incluida description como índice JSON sin entrenamiento. properties incluye harbizLibrary advanced-v2, harbizId y harbizRevision. El cuerpo completo se solicita por alt=media bajo demanda. Una creación conserva previamente un ID generado de Drive; una actualización exige revisión base y ETag/If-Match. Se verifica el JSON tras escribir. Un error conserva la cola.

Se preservan archivos workouts-v1 de esquema 1. La lectura avanzada prefiere un archivo advanced-v2 por el mismo ID, pero bloquea duplicados dentro de un mismo formato activo. Esto protege al lector 6.6 mientras se revisa la candidata. Las escrituras de 6.9 se dirigen al esquema 2, no a los originales.

Las revisiones anteriores se suben antes del documento activo. La protección y eliminación lógica del historial usan sus propias revisiones. Las elecciones de conflicto se conservan; una respuesta atrasada no debe sustituir la elección o un cambio local más reciente. No se garantiza un bloqueo global de nombres en Drive.

## Historial y recuperación

Cada modificación conserva el estado anterior, motivo y nota. Recuperar crea otra revisión y mantiene posteriores. El límite predeterminado 20 sirve para proponer limpieza confirmada; no hay borrado automático de protegidas. Las copias completas incluyen cuerpos, clasificación e historial; la importación crea identidades independientes y conserva originales.

## Versiones y compatibilidad

Se mantiene harbiz-v6 para borradores/bibliotecas existentes. El Service Worker solo renueva el shell; no borra bases de datos. El formato Harbiz-editor continúa en versión 3. No se incorpora TXT ni conexión directa a Harbiz. Las descargas de clientes/ejercicios siguen siendo manuales.

El historial de etiquetas/categorías se conserva en el sistema común, pero sus cambios se gestionan desde los diálogos de clasificación. Los permisos reales del navegador, ETag/CORS, dispositivos físicos y despliegue siguen pendientes. Consultar el informe para los límites y resultados exactos; la candidata no se declara versión de uso.
