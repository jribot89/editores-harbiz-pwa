# Editores Harbiz v6.5.11 — Informe de actualización

Fecha: 12 de diciembre de 2026. Revisión: `6.5.11-global1`. Estado: **preparada para revisión y publicación manual por Juan**. No publicada por el asistente.

## Base y número de versión

Se utiliza la última candidata v6.5.9 que elaboramos, incluyendo prioridades independientes y su distribución horizontal compacta. Se comprobó el HTML actual de `main`: es v6.5.9, revisión `6.5.9-priority-layout3`, y coincide **byte por byte** con la base utilizada (blob Git `9e53d4b447c4b2b76dcfda5c5ffef2b94f9ed85b`). El documento remoto `VERSION-VIGENTE.md` seguía indicando v6.5.8; se prepara su actualización.

La versión de entrega es **6.5.11**, conforme a la indicación expresa de Juan sobre la próxima edición. Esa decisión prevalece sobre la referencia genérica a 6.5.10 del documento adjunto.

Se realizaron únicamente lecturas de GitHub. No se hicieron publicaciones, commits, cambios de ramas, eliminaciones ni modificaciones remotas. La implementación se preparó fuera del repositorio clonado.

## Cambios implementados

### Programador global del entrenamiento

Se sustituye el selector de semana y el programador de un único periodo por **Programador del entrenamiento**: siete columnas de días y una fila por semana. Se mantienen las casillas vacías y todas las semanas del programa.

Las tarjetas se apilan verticalmente según su prioridad y muestran letra, nombre, indicador de arrastre y menú `⋯`. El nombre abre y enfoca la sesión, mostrando la semana correspondiente en la vista móvil del editor. Los encabezados de días y etiquetas de semanas permanecen fijos durante el desplazamiento. En móvil se conserva la matriz y el desplazamiento horizontal se limita al programador.

En el caso de escritorio probado con cuatro semanas y tres sesiones por casilla, las cuatro filas quedan visibles simultáneamente. Con más semanas o más contenido, el apartado permite desplazamiento vertical. No se fuerza a caber todo a costa de hacer ilegibles las tarjetas.

### Prioridades compactas y sincronizadas

Se conserva la disposición horizontal de las semanas en **Prioridad por día y semana**, con columnas que no saltan a otra fila y desplazamiento interno. Los selectores de varios días comparten fila cuando hay espacio.

Cada prioridad pertenece a `(sessionId, semana, día)`. Las operaciones del calendario recalculan solo las casillas implicadas. El editor y el programador se actualizan inmediatamente desde el mismo contenido del programa. La letra global antigua se conserva por compatibilidad y no sustituye a las prioridades de cada aparición.

### Menú contextual accesible

Cada tarjeta dispone de:

- `↗ Abrir sesión`.
- `↔ Mover sesión`.
- `⧉ Duplicar sesión`.
- `🗑 Eliminar sesión`, en rojo.

El menú funciona mediante clic, toque y teclado. Mover sesión abre controles de semana, día y prioridad. Los controles del calendario mantienen acceso mediante Tab sin tener que activar el modo auxiliar de la tabla de ejercicios. Se conserva la navegación rápida Tab/Mayús+Tab y Alt+Enter/Escape en los ejercicios.

### Arrastre por la matriz

Se puede cambiar de día, semana o ambos, insertar entre tarjetas y reordenar verticalmente dentro de una casilla. Se resalta la casilla de destino y la posición de inserción. Escape, cancelación de puntero/tacto, pérdida de foco o cambio de visibilidad cancelan el gesto sin modificar el programa.

El arrastre de ratón utiliza eventos de puntero; el táctil se inicia mediante pulsación prolongada. Se distingue el gesto de arrastrar de una pulsación normal. Hay desplazamiento automático al acercarse a los bordes del programador. No se depende exclusivamente de HTML5 Drag & Drop.

Si la sesión aparece en otros días/semanas, se conserva el resto de apariciones. Si el destino ya contiene la misma sesión, se solicita resolver la coincidencia: unir con la existente, crear una independiente o cancelar. No se generan dos apariciones con el mismo identificador en una casilla.

### Cargas y movimiento entre semanas

Mover a otra semana traslada la programación correspondiente: valores semanales de cada ejercicio, instrucciones, ejecución de bloques, rondas, SS y referencias internas. Los nombres, descripciones e identificadores originales de ejercicios se conservan.

Si quedan apariciones de la sesión en origen, se mantiene su carga semanal. Si se mueve la última, se vacía esa carga y se elimina su asignación en origen, evitando dejar un pendiente involuntario. La operación se calcula sobre una copia completa y solo se aplica cuando está resuelta.

Cuando el destino tiene una carga diferente se ofrecen las cuatro decisiones solicitadas:

1. Usar la carga existente de destino.
2. Sustituir por la carga de origen, indicando los días de destino afectados.
3. Crear una sesión nueva e independiente con la carga trasladada.
4. Cancelar.

La comparación incluye los valores semanales y la configuración efectiva de ejecución, ignorando identificadores internos de grupo y marcas de herencia que no cambian la carga. Si las cargas son iguales no se muestra conflicto de cargas. Una coincidencia de aparición puede requerir una decisión separada, aunque las cargas sean iguales.

Elegir explícitamente «Usar destino» significa utilizar esa carga para la aparición trasladada. Si no quedan apariciones en origen, su carga se retira de esa semana, tal como se advierte en el diálogo.

### Duplicación

Desde el programador se crea una sesión nueva, con «(copia)», únicamente en el día y semana seleccionados e inmediatamente después de la original. Las demás prioridades de esa casilla se desplazan. La copia contiene la carga y agrupaciones de esa semana; las demás quedan inactivas y sin asignación.

Se generan IDs nuevos de sesión, filas y grupos, remapeando referencias. Los IDs de ejercicios de Harbiz permanecen iguales. La copia puede moverse o eliminarse sin modificar la original. En pendientes, duplicar crea otra sesión pendiente independiente de esa misma semana.

El botón de duplicar del editor individual conserva su comportamiento anterior: copiar la sesión completa con todas sus semanas y días.

### Eliminación y deshacer

Se ofrecen los tres alcances solicitados, junto con Cancelar:

- Una aparición concreta.
- Todas las apariciones y cargas de la sesión en esa semana.
- La sesión completa del programa.

Antes de aplicar la eliminación se informa del alcance y se pide confirmación. Cuando desaparece la última aparición semanal, se elige entre conservar su carga como pendiente o eliminar también la carga. Ninguna acción elimina elementos de la biblioteca ni entrenamientos asignados en Harbiz.

«Deshacer eliminación» recupera IDs, cargas, agrupaciones, instrucciones, días y prioridades. Se conservan cambios posteriores no relacionados, incluso en otras semanas de la misma sesión. También se conserva una semana añadida posteriormente: una sesión que se recupera tras haberse eliminado completamente no se activa artificialmente en esa semana nueva.

La recuperación compara el estado anterior, posterior y actual. Si encuentra cambios posteriores relacionados que pudieran sobrescribirse, se bloquea con un mensaje; no aplica una restauración parcial silenciosa. Si se han quitado semanas, se bloquea por seguridad. El historial de Deshacer es temporal, por programa y dentro de la sesión abierta de la aplicación; no se guarda en el JSON ni sobrevive a reiniciar.

### Actividad y pendientes

Se conserva el criterio común de actividad: contenido en series, objetivo, descanso o instrucciones. Nombre, descripción, ejercicios o días sin carga no bastan. El cero generado al exportar un descanso vacío no activa filas.

Los pendientes se agrupan identificando su semana. Se muestran solo cargas activas sin días asignados. Pueden arrastrarse, moverse a otra semana o asignarse a uno o varios días con prioridades. El apartado desaparece cuando no quedan pendientes.

## Decisiones técnicas y compatibilidad

- Las operaciones del calendario son funciones inmutables: preparan una copia, validan el destino y devuelven un resultado completo o un conflicto, sin alterar el original.
- El calendario modifica solo apariciones concretas. No propaga movimientos, duplicaciones o eliminaciones a otras semanas.
- La propagación de cargas desde los editores individuales se conserva. Las cargas modificadas por el calendario se marcan como independientes con los mecanismos existentes.
- Se utiliza la estructura existente: `weekDays`, `weekUnscheduled`, `dayOrders`, `scheduleOverrides`, cargas y configuraciones de ejecución. **No se cambia el contrato JSON 3 ni se requiere una migración destructiva.** Los contratos anteriores siguen utilizando el flujo de importación y revisión existente.
- Se conservan el normalizador de descansos, `restWasEmpty`, exportación local sin guardar previamente y validación de compatibilidad no bloqueante al exportar.
- No se cambia el motor gráfico PDF ni la relación entre identidad estable y destinos de página. Una sesión repetida sigue teniendo una sola página de entrenamiento.
- Se conserva el flujo de captura, IndexedDB y revisiones completas de borradores para Drive. Cada operación válida pasa por el puente habitual de edición, render y guardado automático.
- Se evita reconstruir innecesariamente la matriz cuando no cambian los datos, para conservar el desplazamiento y la estabilidad del foco.
- Los cambios solo preparan entrenamientos para Harbiz; nunca realizan escrituras en Harbiz automáticamente.

## Pruebas ejecutadas

**90 pruebas superadas:** 49 de lógica, 35 de navegador, 5 de service worker y 1 de cierre completo/reinicio de navegador. Además, sintaxis de los nueve scripts y revisión adicional de enlaces PDF.

### Lógica — 49 pruebas

Se ejecutaron 25 pruebas de regresión de descansos, actividad, exportación inmutable, compatibilidad, duplicación completa, prioridades por aparición e herencia de semanas. Se añadieron 24 pruebas del nuevo calendario, cubriendo:

- Movimiento entre días sin propagación.
- Conflictos inmutables; uso de destino, sustitución y sesión independiente.
- Cargas iguales y coincidencia de la misma sesión en destino.
- Cancelación sin sustitución de contenido.
- Movimiento de la última aparición y ausencia de pendientes involuntarios.
- Duplicación de una aparición y edición independiente.
- SS con IDs nuevos, referencias remapeadas e IDs de biblioteca conservados.
- Eliminación de aparición, semana y sesión completa.
- Elección de mantener/eliminar carga al quitar la última aparición.
- Deshacer exacto y preservación de cambios posteriores no relacionados.
- Detección de cambios posteriores relacionados sin sobrescritura.
- Asignación multidía de pendientes y traslado entre semanas.
- Exportación/reimportación conservando prioridades y actividad.
- Deshacer tras añadir una semana.
- Movimiento al mismo día de otra semana sin duplicar la aparición existente.
- Movimiento y eliminación de una copia conservando la original.
- Recuperación exacta de SS, instrucciones y sus identificadores.

### Navegador — 35 pruebas

Chromium 158.0.8127.0, abriendo el HTML real con `file://`, utilizando exclusivamente datos ficticios.

| Grupo | Comprobaciones |
|---|---|
| Escritorio | Programas de 1, 4, 6, 8 y 12 semanas; siete días horizontales; prioridades compactas; cuatro semanas visibles en el caso probado; sin ensanchar la página. |
| Menús | Acciones completas, eliminación roja, apertura sin arrastre accidental. |
| Movimiento | Alternativa por menú, cambio de día, conflicto entre semanas, cancelación y las tres resoluciones de cargas. |
| Duplicación | Copia de una sola aparición con desplazamiento de prioridades. |
| Eliminación | Aparición, semana, programa, última aparición, confirmaciones, cancelación y Deshacer. |
| Pendientes | Identificación de semana y asignación simultánea a varios días. |
| Sincronización | Actividad al introducir carga, prioridad desde el editor y reflejo en la matriz. |
| Teclado | Menú accesible sin modo auxiliar, Enter, Tab y conservación del recorrido de ejercicios. |
| Arrastre | Ratón real entre casillas, diagonal entre semanas, reordenación vertical dentro de la casilla y cancelación con Escape. |
| Persistencia | Recarga y reapertura del borrador conservando sus días, cargas e IDs. |
| JSON | Descarga real sin conexión y reimportación con confirmación de la aplicación. |
| PDF | Descarga real del PDF completo con planning, enlaces internos, vídeos y una página por sesión. |
| Móvil emulado | 1, 4, 6, 8 y 12 semanas; desplazamiento interno, etiquetas/cabeceras fijas y sin desbordamiento de página. |
| Interacción móvil | Menús con toque, movimiento alternativo y pulsación prolongada con eventos táctiles de Chromium. |
| Bordes | Desplazamiento automático durante el arrastre y cancelación sin cambios. |
| Ejecución | Sin errores JavaScript registrados. |

Se inspeccionaron visualmente el calendario de escritorio, el calendario móvil y el planning PDF. El PDF generado tiene cuatro páginas; se verificaron sus **24 destinos internos contra las referencias reales de las páginas**, y se comprobaron las URI de vídeo.

### PWA — 5 pruebas simuladas

Instalación del shell coherente, rechazo de HTML anterior, conservación de caché previa ante fallo, limpieza limitada a cachés de shell y activación explícita. Se comprueba también el rechazo de una candidata sin la identificación de revisión correcta. El service worker no borra IndexedDB ni localStorage.

### Reinicio completo — 1 prueba

Se guardó un programa ficticio, se cerró por completo Chromium y se volvió a iniciar con el mismo perfil persistente. Se recuperó el borrador mediante el flujo de apertura existente y se compararon cargas, IDs, días y prioridades con el estado anterior al cierre. Coincidieron.

## Pruebas pendientes y límites

- Safari en macOS, trackpad físico e iPhone físico. La emulación táctil de Chromium no demuestra el comportamiento de Safari iOS.
- Sincronización real con la cuenta de Google Drive, conflictos entre dispositivos y recuperación de revisiones reales. Se conserva su flujo y estructura; no se ha conectado una cuenta ni modificado datos privados para probarlo.
- Actualización de una PWA ya instalada desde la versión anterior con los borradores y bibliotecas reales de Juan. El service worker se ha probado con sustitutos, no en esa instalación real.
- Creación/asignación real en Harbiz: no se realizó ninguna escritura.
- El diálogo de conflictos compara valores y configuraciones exactos: anotaciones distintas se tratan como diferencias aunque el usuario pudiera considerarlas equivalentes.
- Deshacer no cruza una reducción del número de semanas ni sobrescribe cambios posteriores relacionados. Su historial temporal se pierde al cerrar la aplicación; los borradores y el programa sí permanecen guardados.
- Con muchas sesiones por casilla puede ser necesario desplazarse verticalmente; en móvil se mantiene la matriz horizontal, sin convertir días en una lista vertical.

## PWA y almacenamiento

Interfaz, título, código, manifiesto, exportación y comprobación de shell utilizan v6.5.11. Caché: `harbiz-shell-v6.5.11-20261212-global1`. Identificación del HTML: `6.5.11-global1`.

Se mantienen el ID de instalación, el alcance, la URL, las claves de almacenamiento y el mecanismo de «Guardar y actualizar». No se cambian bases de datos, bibliotecas ni preferencias. El archivo local es un origen distinto de la PWA HTTPS: importa una copia JSON para probar con un programa existente. Google OAuth no conecta desde `file://`; la edición y exportación local sí funcionan.

## Archivos para subir manualmente a GitHub

El ZIP contiene todo dentro de `publicar`. Sube **el contenido de esa carpeta a la raíz del repositorio**, sin crear otro nivel `publicar` en la URL de acceso.

| Archivo | Acción preparada |
|---|---|
| `index.html` | Sustituir la aplicación. |
| `harbiz-sw.js` | Sustituir el service worker. |
| `harbiz.webmanifest` | Sustituir el manifiesto con v6.5.11, conservando identidad y alcance. |
| `harbiz-icon-192.png` | Incluir/conservar el icono. |
| `harbiz-icon-512.png` | Incluir/conservar el icono. |
| `VERSION-VIGENTE.md` | Actualizar la referencia a v6.5.11 al realizar la publicación. |
| `README.md` | Actualizar las instrucciones de la versión. |
| `CHANGELOG.md` | Añadir v6.5.11 conservando el historial anterior. |
| `Informe-v6.5.11.md` | Añadir este informe. |
| `Guia-v6.5.11.md` | Añadir la guía de comprobación. |
| `SHA256-v6.5.11.json` | Añadir sumas de comprobación de la entrega. |

**Archivos obsoletos que deban borrarse: ninguno.** No es necesario eliminar versiones anteriores ni su documentación para que funcione esta actualización. Mantenerlas conserva los respaldos e historial. No se incluyen borradores, bibliotecas privadas ni los datos ficticios de las pruebas.

La dirección se conserva: https://jribot89.github.io/editores-harbiz-pwa/

## Comprobación personal

La guía adjunta detalla los pasos. Antes de publicar, descarga el HTML e importa una copia de programa. Prueba movimientos, conflictos, duplicación, eliminación y Deshacer. En Safari/macOS verifica también trackpad y teclado. En iPhone, sirve la candidata en un origen HTTP/HTTPS de prueba: la vista previa de un HTML descargado puede no ejecutar la aplicación.

Tras publicar manualmente, acepta «Guardar y actualizar» en la PWA y comprueba tus borradores y bibliotecas. No borres los datos del sitio como parte de una actualización normal.

## Regla permanente de publicación

Juan realiza la publicación manual. El asistente no realizará publicaciones, commits, cambios de ramas, eliminaciones de archivos ni ninguna escritura en GitHub sin una petición expresa. Esta regla se aplica a todas las futuras actualizaciones.
