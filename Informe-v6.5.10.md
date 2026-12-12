# Editores Harbiz v6.5.9 — Informe de entrega para revisión

Fecha: 12 de diciembre de 2026. Revisión integrada: `6.5.9-priority-layout3`. Estado: **candidata para pruebas personales; no publicada**.

Base: rama `main` del repositorio `jribot89/editores-harbiz-pwa`, commit `d235555` (publicación estable v6.5.8). Se clonó y leyó el código estable antes de editar. El repositorio clonado permanece sin modificaciones; los cambios se prepararon fuera de él. No se crearon ramas, commits, pull requests ni publicaciones remotas.

## Cambios y causas identificadas

| Área | Causa en v6.5.8 | Cambio en v6.5.9 |
|---|---|---|
| Orden PDF | `pdfPages()` recorría `plan.days` en el orden de creación; el selector repetía ese recorrido. | Primera aparición cronológica por semana, día y prioridad. Identidad original como destino de enlace. Selector en el mismo orden y una página por sesión. |
| JSON bloqueado | `preflight()`, `reviewJSON()` y `exportObject()` detenían la descarga ante incompatibilidades de Harbiz. Había requisitos de cliente adicionales en la exportación desde borradores. | Solo los defectos estructurales bloquean exportar. No se requiere guardar ni conectar Drive, ni seleccionar un cliente para descargar. La selección de cliente sigue siendo obligatoria para el guardado manual de programas. |
| Mutación al exportar | El flujo podía resolver IDs, sustituir el contenido del editor y capturar un borrador durante la comprobación previa. | Se parte de una copia. No se resuelven ni sustituyen IDs al exportar. |
| Descansos | Gramáticas diferentes entre los editores y el contrato de Harbiz; el descanso vacío en SS se trataba como error. | Analizador común de segundos/minutos, comillas tipográficas y notación mixta. Vacío equivale a cero al exportar, conservándose vacío en editor y PDF. |
| Actividad | El calendario recorría días asignados sin comprobar las cargas. La normalización a cero podía convertir una fila vacía en aparentemente activa. | Criterio común basado en series, objetivo, descanso e instrucciones semanales. Nombre, descripción y días no bastan para activar una sesión. |
| Duplicación | Usaba prioridades intermedias, conservaba el nombre y reutilizaba identificadores derivados de grupos. | Copia nombrada, IDs nuevos de sesión, filas y grupos, referencias remapeadas e inserción tras la original en cada semana y día. |
| Pendientes | Existía una lista y un desplegable de asignación separado que incluía todas las sesiones. | Solo sesiones activas sin día válido. Desaparece si está vacío. Asignación directa de uno o varios días y posición, además del arrastre. |
| Subir/Bajar | El calendario usaba botones separados y prioridades distintas de las etiquetas globales. | Tarjetas compactas con prioridad A/B/C, arrastre entre días y posiciones, y controles alternativos en `⋯`. |
| Prioridad bidireccional | El campo global del editor no representaba prioridades distintas de una sesión multidía. La reordenación podía propagarse a otras semanas. | Controles independientes por sesión, semana y día; actualización inmediata en ambos sentidos y desplazamiento de las demás sesiones del mismo día. Las prioridades existentes de otros días/semanas se conservan. |
| Avisos excesivos | La comprobación de cada sesión/semana incorporaba de nuevo incidencias globales y las mostraba individualmente. | Eliminación de duplicados y agrupación por categoría, severidad y mensaje, con contador y detalle de rutas. |

## Comportamiento implementado

### PDF

Se utiliza la primera aparición de cada sesión en el calendario activo de todas las semanas. Dentro de un día se respeta la prioridad semanal. Se incluyen sesiones que comienzan más tarde sin duplicarlas si aparecen varias veces. Las sesiones activas pendientes de día conservan una página individual al final, pero no se colocan en un día inventado del planning.

El planning y sus enlaces usan el índice estable de la sesión, mientras la numeración y los destinos se calculan sobre las páginas finalmente seleccionadas. No se modificó el motor gráfico: se conservan formato apaisado, logotipo, colores, enlaces a vídeo, ajuste de texto y presentación de SS. El descanso vacío de una fila activa queda visualmente vacío.

### JSON y descansos

El esquema existente exige cuatro **textos** por carga. Por ello, cero se exporta como `"0"`, no como número. Se admiten vacío, `0`, `15"`, `30"`, `45s`, `60`, `1'`, `1'30"`, `90"`, `2'`, `3m`, `3 min`, `4'`, `5'` y comillas curvas o primas. Las anotaciones no convertibles permanecen literales y requieren revisión antes de crear en Harbiz.

Se añade `restWasEmpty` a cada fila: un booleano en Workouts o una lista por semana en Programas. Distingue un cero generado de un cero escrito intencionadamente. La actividad ignora ese cero generado y la importación recupera el vacío. La conversión se realiza sobre una copia y no cambia las cargas visibles ni el borrador original. `exportedWith: "6.5.9"` identifica la versión que produjo el archivo. Se mantienen los contratos 1/2/3 y la revisión de agrupaciones antiguas cuando corresponde.

Se conservan IDs de ejercicios, clientes y fechas, así como campos adicionales, agrupaciones, instrucciones y datos semanales. La exportación no realiza llamadas a Harbiz. La preparación de un envío sigue comprobando IDs, vídeos, límites y SS antes de generar un payload utilizable.

Los errores técnicos de exportación producen texto visible y un aviso de diálogo. Desde Mis borradores se utiliza el mismo normalizador de salida.

### Programador y duplicación

Los siete días se mantienen verticales, con sesiones horizontales por prioridad. Pulsar el nombre abre y enfoca la sesión. El arrastre utiliza eventos de puntero para ratón y eventos táctiles con pulsación prolongada; muestra el destino, permite insertar entre tarjetas y se cancela con Escape. Una aparición movida no elimina las demás; un destino que ya contiene la misma sesión se consolida sin duplicarla.

`⋯` permite cambiar días y posición mediante controles de formulario. En pendientes aparecen directamente esos controles. Se recalculan prioridades activas de los días afectados y se guardan mediante el flujo existente.

Se incorpora `scheduleOverrides` para distinguir la independencia de la asignación de días. La asignación de días mantiene la propagación hacia delante hasta una semana independiente. **Por la ampliación solicitada, cambiar una prioridad solo modifica su día y semana: nunca se propaga a otras semanas existentes.** Las semanas nuevas heredan la configuración de la inmediatamente anterior. Copiar explícitamente una semana y duplicar una sesión siguen siendo acciones de copia de configuración; quitar y deshacer una semana conserva sus marcas.

Duplicar copia días habituales, días específicos, cargas, instrucciones y agrupaciones. Inserta la copia tras la original en cada día/semana y desplaza prioridades posteriores. Solo los identificadores internos de la copia cambian; se mantienen los de la biblioteca de Harbiz.

### Prioridad bidireccional por aparición

El editor de cada sesión muestra **Prioridad por día y semana**: una fila por semana y un selector de letra para cada día asignado. Se eliminó el campo global de prioridad de la interfaz. Cada selector identifica una aparición mediante `(sessionId, semana, día)` y utiliza el mismo modelo que el programador.

Al cambiar una letra desde el editor, la sesión se inserta en esa posición y se desplazan las demás del mismo día/semana. El programador se redibuja inmediatamente en el evento de actualización; no depende del guardado ni de un temporizador. El arrastre actualiza los selectores de todas las sesiones afectadas en esa misma operación.

En una tarjeta multidía, el control alternativo de posición de `⋯` afecta a la aparición cuyo día indica la etiqueta. No asigna esa posición indiscriminadamente a los demás días. Cambiar explícitamente la lista de días sigue siendo una operación diferente.

Las prioridades se guardan en `days[].dayOrders[semana][día]`, ya utilizado por la versión anterior. Los rangos activos se normalizan a posiciones únicas y consecutivas. `scheduleWeeks` se deriva de esa misma fuente, con las letras A/B/C de cada aparición. La letra global `order` se conserva en JSON únicamente para compatibilidad con documentos antiguos; no se edita al reordenar una aparición ni se presenta como prioridad única de una sesión multidía.

Se mantienen intactos los IDs de sesión y ejercicios, filas, cargas, agrupaciones, nombres, descripciones e instrucciones al cambiar una prioridad. Los archivos antiguos sin posiciones específicas se inicializan respetando el orden que representaban. Las revisiones de borrador conservan `dayOrders` dentro de su contenido completo; el flujo existente de Drive serializa esa revisión sin eliminar estas propiedades.

Ejemplo comprobado, semana 1:

| Sesión | Día 1 antes → después | Día 3 | Día 5 |
|---|---|---|---|
| Fuerza | A → B | B → B | A → A |
| Carrera | B → A | A → A | B → B |

Las semanas 2, 3 y 4 permanecen como estaban. También se comprobó el cambio en sentido inverso desde los selectores del editor.

## Optimización visual de «Prioridad por día y semana»

Las semanas se muestran de izquierda a derecha, en columnas independientes que no saltan a otra fila. El encabezado de cada semana queda sobre los días programados. Sus selectores se distribuyen horizontalmente y se ajustan dentro de la propia columna cuando hay varios días.

Se reducen márgenes, rellenos, separaciones y altura de los controles de escritorio. Los selectores móviles conservan una altura mínima de 44 px. Cuando faltan anchura o hay muchas semanas, el desplazamiento horizontal pertenece únicamente al apartado; no ensancha la página.

Esta ampliación modifica **solo el CSS del apartado**. Se comparó automáticamente el código anterior y el nuevo: los scripts principales, los scripts de los editores y su marcado son idénticos al excluir las hojas de estilo. No se modifican el contrato JSON, los datos de borradores, las reglas de programación ni las prioridades. Se cambia además la identificación de revisión y de caché para distribuir correctamente el nuevo aspecto como v6.5.9.

En el caso de escritorio comprobado, con cuatro semanas y tres días programados, el apartado pasa de 237,6 a 105,7 px de alto: una reducción aproximada del 55,5 %.

### Pruebas de esta revisión visual

**20 comprobaciones superadas con Chromium 158.0.8127.0 real en modo de pruebas**, abriendo el HTML ejecutable mediante `file://`. Se utilizaron datos ficticios, sin acceder a cuentas ni bibliotecas privadas.

| Configuración | Semanas | Días por semana | Resultado |
|---|---:|---:|---|
| Escritorio, 1440 × 1000 | 4 | 3 | Una fila de columnas; días horizontales; sin desbordamiento de página. |
| Escritorio, 1280 × 900 | 12 | 3 | Una fila y desplazamiento dentro del apartado. |
| Móvil emulado, 390 × 844 | 4 | 3 | Desplazamiento interno, controles de al menos 44 px y sin desbordamiento de página. |
| Móvil estrecho emulado, 320 × 740 | 12 | 7 | Semanas sin salto de fila; días ajustados dentro de cada columna. |
| Móvil emulado, 390 × 844 | 52 | 3 | Todas las semanas horizontales y desplazamiento limitado al apartado. |

Se comprobaron también la reducción de altura frente al CSS anterior, la invariancia de los datos al cambiar de estilo, la edición de prioridad desde los controles, la actualización del programador, el aislamiento de otros días/semanas y la descarga e importación efectiva del JSON en los escenarios de escritorio y móvil. La importación se verificó esperando la confirmación de la aplicación. No se registraron errores JavaScript de ejecución. Se inspeccionaron visualmente capturas del apartado en ambos tamaños.

Se repitieron las cinco comprobaciones simuladas del service worker y el análisis de sintaxis de los nueve scripts; también pasaron. Las 57 pruebas funcionales de la revisión anterior se detallan a continuación como historial: no se presentan como una nueva ejecución completa en navegador de esta revisión puramente visual.

**Alcance móvil:** se ha probado Chromium con viewport y pantalla táctil emulados. No se ha probado esta distribución en un iPhone físico ni en Safari de iOS/macOS.

## Pruebas funcionales de la revisión anterior


**57 pruebas automáticas superadas: 25 de lógica, 27 de integración DOM y 5 del service worker.** Además, análisis de sintaxis de los nueve scripts principales y embebidos, y revisión de PDF generado.

Entorno: Node.js, máquina virtual JavaScript, JSDOM, IndexedDB simulado, eventos de ratón/táctiles simulados, lienzo nativo `@napi-rs/canvas` y lectura del PDF con PyMuPDF. Todas las pruebas utilizaron datos ficticios. El entorno de integración se configuró sin conexión, con las peticiones de red fallando.

### Lógica — 25 pruebas

1. Tabla completa de notaciones y descanso personalizado.
2. Actividad por carga, incluso si falta nombre de ejercicio para revisar.
3. Inactividad en semanas 1/2 y actividad en semanas 3/4.
4. Pendientes exclusivamente activos sin día válido.
5. Exportación inmutable, cero textual, ID conservado e inactividad tras reimportar.
6. Conservación de anotaciones y metadatos adicionales.
7. Exportación repetida sin activar filas vacías.
8. Duplicación A/B/C y conservación de cargas originales.
9. Duplicación de una sesión sola y multidía con variaciones semanales.
10. Duplicación SS con IDs y referencias remapeados.
11. Reordenación horizontal y etiquetas recalculadas.
12. Movimiento vertical y consolidación de apariciones sin duplicación.
13. Propagación hacia delante, semanas independientes y semana nueva.
14. Orden cambiado en semana posterior sin modificar anteriores.
15. Avisos agrupados y compatibilidad no bloqueante.
16. Rechazo de estructura de carga corrupta.
17. Exportación de Workout con descanso cero sin mutación.
18. Ejemplo exacto multidía con independencia entre días y semanas.
19. Edición de prioridad en la sesión, con desplazamiento de sus compañeras.
20. Conservación de cargas, instrucciones e identificadores al reordenar.
21. Prioridades independientes tras exportar e importar JSON.
22. Coincidencia de la prioridad por aparición en la preparación para Harbiz.
23. Compatibilidad con la antigua letra global al inicializar prioridades específicas.
24. Herencia de prioridad al añadir una semana, sin cambiar las existentes.
25. Ausencia de prioridades numéricas duplicadas entre sesiones activas del mismo día/semana.

### Integración DOM — 27 pruebas

1. Arranque y controles sin errores de ejecución.
2. Filtrado de actividad y pendientes del programador.
3. PDF y selector según primera aparición.
4. Permanencia de los controles alternativos abiertos durante su edición.
5. Escritura y vaciado de cargas mediante controles, con actualización del programador.
6. Archivo JSON desde editor sin guardado previo, cliente o red.
7. Reimportación mediante el flujo de archivos, con recuperación de vacíos e IDs.
8. Cambio de semana conservando siete destinos.
9. Asignación de pendiente a varios días y ocultación del apartado.
10. Actualización tras añadir y retirar carga semanal.
11. Movimiento con eventos de ratón simulados a un día vacío.
12. Cancelación con Escape sin cambios.
13. Pulsación prolongada y movimiento con eventos táctiles simulados.
14. Persistencia de días/prioridades en localStorage e IndexedDB simulado.
15. Archivo JSON desde Mis borradores.
16. Generación de PDF completo con enlaces internos y a vídeo.
17. Exportación de PDF individual con una página.
18. Mensaje visible al provocar un fallo técnico de descarga.
19. PDF de 28 ejercicios y SS con una página de sesión y otra de planning, pese a incompatibilidades de Harbiz.
20. Editor de Workouts: vacío visible, conversión mixta a 90 segundos e inmutabilidad.
21. Dos sesiones multidía muestran 24 controles independientes de prioridad; desaparece el campo global.
22. Arrastre simulado actualiza inmediatamente las letras de ambas sesiones solo en la aparición afectada.
23. Cambiar el selector de la sesión actualiza inmediatamente el programador y la otra sesión afectada.
24. El control alternativo de una tarjeta multidía no cambia las prioridades de sus otras apariciones.
25. Guardado en el almacén de borradores y reapertura mediante «Mis borradores» → «Abrir borrador» conservan prioridades e IDs.
26. Exportación y reimportación por el flujo real de archivos del editor conservan las prioridades específicas.
27. Planning PDF y preparación para Harbiz coinciden en cada aparición multidía; PDF real de tres páginas generado.

Los enlaces de descarga se interceptaron para inspeccionar los objetos File: esta prueba verifica el archivo producido y la llamada de descarga, **no el diálogo de descarga de un navegador real**.

### PWA — 5 pruebas simuladas

1. Instalación de shell coherente v6.5.9 con cinco recursos.
2. Rechazo de HTML antiguo y conservación de la caché anterior ante instalación fallida.
3. Activación elimina únicamente cachés de shell antiguas, conservando otros cachés; el service worker no accede a IndexedDB ni localStorage.
4. Se conserva la activación explícita mediante `SKIP_WAITING`.
5. Se rechaza una candidata v6.5.9 anterior que no incluya la nueva identificación de revisión.

La clave nueva es `harbiz-shell-v6.5.9-20261212-priority-layout3`. Se conservan el identificador de instalación, el alcance y las claves de almacenamiento existentes.

### Revisión del PDF

Se generó un PDF completo de seis páginas, otro denso de dos páginas y otro multidía de tres páginas, además de la selección individual. En el PDF multidía se verificaron los 24 destinos internos contra la matriz de prioridades, comprobando la referencia a la página real de cada sesión. Se verificaron destinos internos dentro del rango correcto y enlaces URI de vídeo. Se revisaron visualmente el planning, una sesión y la sesión de 28 ejercicios: logotipo, fondo oscuro, orientación, numeración y SS combinada conservados, sin recortar esas 28 filas. No se ha comprobado visualmente todo volumen posible de ejercicios/instrucciones.

## Pruebas pendientes y límites

- Safari de macOS e iPhone físico: distribución, arrastre, trackpad, apertura por pulsación, scroll durante arrastre y cancelación fuera del iframe. La nueva distribución, la selección de prioridades y la descarga/importación JSON sí se probaron en Chromium real.
- Pantallas de móvil físicas y Safari iOS. Se comprobaron tamaños móviles en Chromium con emulación táctil; eso no sustituye una prueba en iPhone.
- Reiniciar de verdad navegador/PWA y recuperar datos. Se verificaron escrituras de almacenamiento, reapertura de borrador y reimportación, no el reinicio físico de la aplicación.
- Actualización de una PWA instalada 6.5.8 a 6.5.9 con datos reales. El service worker fue probado con sustitutos, no en un navegador instalado.
- Sincronización real con Google Drive, conflictos entre dispositivos y borradores reales. Se conserva su código, pero no se ha conectado una cuenta ni se han alterado tus datos para probarlo.
- Creación/asignación real en Harbiz: no se realizó ninguna operación.
- Bibliotecas reales, clientes archivados, historial real de borradores y migraciones antiguas que requieren decisiones manuales: no se ejercitaron con tus archivos privados.

En la primera revisión no se disponía de navegador local operativo. Para esta optimización visual se habilitó un Chromium aislado de pruebas y se ejecutaron las comprobaciones reales de escritorio y móvil emulado indicadas arriba. **No se presenta esta candidata como validada físicamente en macOS o iPhone**.

## Compatibilidad y decisiones de uso

El HTML descargado y la PWA publicada son orígenes diferentes: el archivo local no accede automáticamente a los borradores o bibliotecas del sitio HTTPS. Para probar con datos existentes, exporta una copia JSON desde la versión estable y ábrela en la candidata. Conserva el archivo original.

Google OAuth no permite conectar desde `file://`; esta limitación ya existía. La edición y exportación local siguen disponibles. Para comprobar Drive/PWA hace falta un origen HTTP/HTTPS autorizado; no debe sustituirse todavía la aplicación publicada.

Los archivos de contratos anteriores siguen admitidos. Lectores externos que eliminen campos desconocidos podrían perder `restWasEmpty`; si después interpretan cualquier `"0"` como carga, podrían activar filas originalmente vacías. Usa esta versión para reimportar sus archivos y conserva esa marca en cualquier integración externa.

La prioridad se gestiona por sesión, semana y día. El editor, el calendario y `scheduleWeeks` representan la misma prioridad por aparición. La herencia de días y la copia inicial de semanas nuevas se conservan; las reordenaciones de prioridad no se propagan entre semanas ya existentes, conforme a la última ampliación solicitada.

## Entregables y prueba personal

- `Editores Harbiz v6.5.9.html`: aplicación autocontenida para revisión local. El logotipo y los editores están embebidos. Los recursos de instalación PWA están en el ZIP.
- `Editores Harbiz v6.5.9.zip`: contiene `publicar/index.html`, service worker, manifiesto, iconos, documentación y sumas de comprobación.
- Este informe y una guía breve de prueba.

Abre el HTML con Safari o Firefox en el Mac, importa una copia de programa y sigue la guía. No uses los JSON de prueba para asignar entrenamientos reales hasta revisar clientes, fechas e IDs. En iPhone, la vista previa del archivo puede no ejecutar una aplicación HTML: la comprobación completa de iOS requiere servir la candidata por HTTP/HTTPS y abrirla en Safari.

**La publicación manual corresponde a Juan.** Para esta y futuras actualizaciones, el asistente no realizará publicaciones, commits ni modificaciones del repositorio de GitHub sin una petición expresa. No se ha modificado la URL de uso ni la rama `main`.
