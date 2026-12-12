# Informe de Editores Harbiz v6.5.7

12 de diciembre de 2026. Destino: pruebas. Producción se mantiene en 6.5.6.

## Base comprobada

El marcador VERSION-VIGENTE.md de jribot89/editores-harbiz-pwa identifica 6.5.6 como versión de uso habitual. Se descargó el HTML servido por GitHub Pages y se cotejó con la base local: SHA256 a9aa2c77a9661548cd827798db62b010132a2d9c341fc611db48940c0136e20a. Se conserva ese HTML y su service worker como respaldo.

## Cambios

Se añadió un único módulo visual series-counter.js con el cálculo y la representación para ambos editores. Programas muestra el total de cada sesión/semana en la cabecera, sobre Series, conforme a la referencia. Workouts lo muestra sobre Series y adapta su posición sobre las tarjetas cuando el diseño móvil oculta el encabezado.

Los individuales suman sus series; las SS suman las rondas por cada miembro activo, ignorando las series individuales almacenadas. Vacíos, encabezados y semanas sin programación suman cero. Los valores especiales y rondas no válidas dejan un total parcial con las filas afectadas en la descripción accesible. Nunca se reinterpretan ni modifican los datos originales.

El contador escucha los eventos de edición y los cambios de estructura de las tablas, sin botones, datos persistidos ni cambios de programación. Se actualizó la versión visible y la caché a 6.5.7. Se conservaron las claves de almacenamiento y la carpeta de borradores anterior.

## Pruebas ejecutadas

Todas las pruebas utilizaron datos ficticios. No se creó ni asignó ningún entrenamiento ni se eliminó ningún borrador real.

- 17 pruebas de cálculo en Node: individuales, SS 2×3, 3×4, 4×3 y 5×4, mezcla, vacíos, inactivos, cero, encabezados, valores ambiguos, rondas inválidas, semanas independientes y ausencia de mutación. Superadas.
- Interacción en Chromium real: actualización inmediata al editar series y rondas, propagación hacia semanas posteriores, cambios Individual/SS, aviso parcial, vaciar/añadir/eliminar ejercicios, duplicar sesiones, añadir/quitar/copiar semanas, importación anterior y apertura de borrador, Workouts, funcionamiento sin conexión y ausencia de errores JavaScript. Superadas.
- Escritorio 1440 px y móvil 390 px emulado: indicador visible y contenido dentro de la cabecera, sin invadir el título. Se inspeccionaron imágenes del componente y la cabecera móvil. Superadas. No se trata de pruebas en dispositivos físicos.
- Exportación real de JSON en 6.5.6 y 6.5.7 con la misma programación: igualdad completa en Programas y Workouts, incluidos IDs, cargas, texto EQI y agrupaciones. SHA256 programa: dc554f911a11bdacd16fbef7970cfe22b7896f9b8aa439b6e751050d9e5248bf; workout: 6317cbe43a84b8ba322114ed5c7eeda0b89dad122353f84fe58df78a7cee6b5f. Superada.
- PDF reales de Programas y Workouts comparados con 6.5.6: idénticos byte a byte; el contador no aparece en ellos. Superada.
- Regresión PDF: nueve documentos reales con SS de 2 a 5 ejercicios, notas extensas y semanas mixtas. Fuente global, celdas combinadas, límites de tinta y paginación conservados. Superada.
- Actualización real del service worker en servidor local, con despliegue simulado 6.5.6 → 6.5.7: Guardar y actualizar conserva borrador, IDs y EQI, mantiene cachés ajenas y permite recargar sin conexión. Superada.
- Regresión Node: 23 comprobaciones de validación/bibliotecas, 8 de bloques nativos/límite del conector y 11 de duplicación/calendario. Superadas.

Los resultados y ejemplos comparados están incluidos en el ZIP, en verificacion.

## Funcionalidades conservadas

No se modificaron los editores internos, el cálculo de propagación, el modelo de superseries, los esquemas JSON ni la conversión a Harbiz. Los archivos programas.html y pdf-workout.js son idénticos a los de la base. Se conserva el resto de la 6.5.6: tres editores, selección de ejercicios, diseño, borradores y sus operaciones, Drive, offline, Guardar y actualizar, PDF y enlaces, cliente obligatorio y archivos anteriores.

## Limitaciones

Los valores de series especiales no se analizan como fórmulas ni metodologías: se contabiliza únicamente la parte inequívoca y se indica parcial. Los enteros mayores que Number.MAX_SAFE_INTEGER tampoco se suman.

Las pruebas móviles usan Chromium emulado; no se ha probado en iPhone, Safari/WebKit ni macOS físicos. No se ha repetido una sincronización real con la cuenta laboral ni una escritura en Harbiz, puesto que no se modifica esa integración. Las limitaciones ya documentadas de 6.5.6 sobre autorización de Drive y tareas con la app cerrada continúan vigentes.

## Entrega

El HTML y publicar/index.html del ZIP se generan desde la misma base y se cotejan byte a byte. El ZIP incluye fuente, respaldo 6.5.6, documentación, pruebas y resultados, sin bibliotecas privadas ni clientes reales. Se publica exclusivamente en https://jribot89.github.io/editores-harbiz-pruebas/.
