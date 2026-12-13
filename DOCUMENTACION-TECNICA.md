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
