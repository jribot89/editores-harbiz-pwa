# Corrección de ordenación física — v6.5.12

Revisión `6.5.12-panels3`. No publicada en GitHub.

## Qué se corrige

La ordenación anterior utilizaba el listado de sesiones activas del PDF y añadía las vacías al final en orden de creación. Ahora el editor tiene un criterio propio:

1. Sesiones con carga: primera semana activa con día asignado, primer día y prioridad de esa aparición.
2. Sesiones sin ninguna carga: primera semana con días configurados y su prioridad, aunque no figuren en el programador.
3. Sesiones sin ninguna aparición programada: al final, con desempate estable.

Se reordenan los nodos completos `section` que contienen encabezado, selectores y tabla. No se altera el orden interno del array de sesiones del JSON ni sus IDs. El PDF sigue excluyendo sesiones sin carga.

Las prioridades entre sesiones vacías se recalculan sin activarlas ni introducirlas en el calendario. Se ha corregido también la localización por ID al añadir ejercicios y crear sesiones: ya no depende de la posición visual del panel. En el render se conserva el foco, la selección de texto y la posición del campo activo cuando es posible.

Se mantienen las correcciones anteriores de días habituales, excepciones, programación, privacidad PDF y nombres JSON. No se cambia el adaptador de Drive ni se amplían sus garantías: siguen pendientes sus pruebas reales y las limitaciones detalladas en la documentación anterior.

## Pruebas de esta revisión

26 pruebas de navegador: 10 específicas de paneles completos y 16 de regresión de días habituales. Chromium real, datos ficticios.

- Caso exacto: crear día 1, duplicar, cambiar original a día 3; la copia queda físicamente arriba. Comprobado con y sin ejercicios/carga.
- Cambio B → A desplaza el panel completo y recalcula la otra prioridad, tanto vacío como con carga.
- Se comprobaron la secuencia de nodos y sus coordenadas verticales, incluyendo la posición de las tablas; no solo los valores internos.
- Primera semana activa, sesiones multidía y pendientes al final.
- Apertura de borrador e importación JSON conservan IDs/datos y recuperan el orden visual.
- Añadir ejercicio tras reordenar actúa sobre la sesión correcta.
- Crear y eliminar mantienen el orden; crear enfoca la sesión recién añadida.
- El render conserva foco y texto durante edición.
- Sin errores JavaScript.
- Regresión de días habituales: cambio de cuatro semanas, varios días, excepciones, cancelar, semanas sin carga, referencia común, JSON, PDF, duplicación, semana nueva y recuperación de borrador.

Las pruebas físicas de Safari/macOS e iPhone y la sincronización con Drive real siguen pendientes.

## Prueba personal

1. Crea una sesión vacía en día 1 y duplícala.
2. Cambia la original a día 3: la copia debe subir con todos sus controles y tabla.
3. Repite con ejercicios/carga y después cambia una prioridad B a A.
4. Añade un ejercicio a un panel que haya cambiado de posición y comprueba su sesión.
5. Exporta/reimporta JSON y reabre un borrador.

## Publicación

Sustituye manualmente el contenido de `publicar` en la raíz cuando lo decidas. Se conservan versión 6.5.12, datos almacenados e identidad PWA; la nueva compilación y caché distinguen esta corrección. No se requieren eliminaciones de archivos históricos. El asistente no ha escrito en GitHub.

---

## Documentación anterior y límites heredados

# Corrección de días habituales — v6.5.12

Compilación `6.5.12-habitual2`. No publicada en GitHub.

## Comportamiento corregido

- El campo «Días habituales» utiliza el modelo común, en lugar de una referencia errónea al contenedor del control.
- Cambiarlo actualiza las semanas que heredan la base y recalcula sus prioridades, el calendario y el orden del editor.
- Si hay variaciones semanales activas se ofrece una elección: **1** conservar excepciones; **2** aplicar a todas las semanas activas; Cancelar no cambia nada.
- Las semanas inactivas heredadas pueden actualizar sus días de referencia, pero no se les añade carga ni se activan.
- Cuando todas las semanas activas tienen los mismos días, el campo muestra esos días. Si difieren, conserva la base y muestra un indicador con las variaciones por semana.
- Los movimientos del calendario afectan solo a la aparición seleccionada. No se convierte una excepción en un cambio global.
- No se añaden campos al esquema: se conservan `number`, `weekDays`, `weekUnscheduled`, prioridades y marcas semanales. No se modifican ejercicios, cargas, progresiones ni IDs.

## Verificación de esta corrección

16 pruebas nuevas en Chromium real: cuatro semanas, varios días, excepción individual, conservación de excepciones, aplicación a todas las activas, cancelación, semanas sin carga, base común tras movimientos, JSON/importación, planning PDF, duplicación, semana nueva, reapertura de borrador, orden cronológico, actualización de semanas inactivas heredadas y ausencia de errores.

La recuperación de borradores se probó con el almacenamiento de la aplicación y su flujo real de apertura. No se ha comprobado el transporte real con Google Drive ni un iPhone/Safari físico. El guardado conserva las mismas propiedades de programación y pasa por el adaptador existente; se mantienen sus limitaciones pendientes, detalladas abajo.

## Cómo comprobarlo

1. Abre una copia del programa de cuatro semanas y cambia «Días habituales» a `4`: revisa las cuatro filas del programador.
2. Cambia a `1,3,5` y comprueba los tres días y sus selectores de prioridad.
3. Mueve solo una aparición de la semana 2 al día 7: el campo mantiene la referencia y muestra la variación.
4. Cambia los habituales: escribe **1** para preservar la excepción o **2** para aplicar a todas las semanas activas. Prueba Cancelar en otra copia.
5. Exporta/reimporta JSON y reabre el borrador. Comprueba días, prioridades y planning PDF.
6. Tras una prueba con datos ficticios en un origen OAuth autorizado, verifica también la ida y vuelta por Drive. No está validada esa prueba real.

## Publicación

La publicación sigue siendo manual por Juan. Sustituye el contenido de `publicar` en la raíz cuando lo decidas. No es necesario borrar archivos históricos. La nueva caché identifica esta corrección sin cambiar el número visible 6.5.12 ni los almacenes existentes.

---

## Documentación de la candidata base y limitaciones heredadas

# Guía — Editores Harbiz v6.5.12

Candidata para revisión. **No se ha validado todavía el nuevo guardado con tu autorización real de Drive.** No la trates como migración comprobada de tus programas reales.

## Revisión local

1. Abre el HTML en el Mac e importa una copia JSON de un programa. Conserva el original.
2. Revisa el orden de las sesiones debajo del programador: primera semana, día y prioridad; pendientes sin aparición programada al final.
3. Mueve y reordena apariciones; las secciones deben seguir el nuevo orden sin duplicarse ni cambiar sus cargas.
4. Escribe una nota privada en la descripción general. Exporta PDF: la nota no debe aparecer, pero sí las descripciones de sesión e instrucciones de ejercicios.
5. Exporta JSON: debe mantener esa nota y usar el nombre exacto del programa más `.json`, incluyendo apóstrofos.
6. Reimporta el JSON y recupera un borrador para revisar IDs, progresiones y prioridades.

## Guardado por cliente

Desde un origen HTTP/HTTPS autorizado, conecta la cuenta `juan.ribot.serrano@gmail.com`. El HTML abierto con `file://` no permite OAuth.

La raíz está fijada por ID a «App Editores Harbiz / Programación Entrenamientos / Clientes y Programas». No es necesario seleccionar una carpeta del Mac en cada guardado.

- Selecciona cliente y pulsa Guardar borrador. Sin conexión queda guardado localmente y pendiente de Drive.
- La carpeta del cliente se reutiliza si puede identificarse; si falta se crea. El ID de Harbiz ayuda a distinguir nombres iguales.
- El archivo activo usa el nombre del programa. Guardar y exportar el mismo programa utilizan la misma identidad.
- Al renombrar un programa se actualiza el archivo identificado, no se crea uno por el simple cambio de nombre.
- Para varios clientes se pide aceptar una copia vinculada en cada carpeta seleccionada.
- Mis borradores sigue siendo el lugar para abrir, editar y eliminar.

## Primer ensayo de Drive

Utiliza un programa ficticio, antes de migrar reales:

1. Comprueba primer guardado, carpeta correcta e ID del archivo.
2. Cambia una carga y guarda: debe actualizar ese mismo archivo, sin duplicados.
3. Cambia el nombre y vuelve a guardar: debe conservar su ID.
4. Exporta después del guardado y comprueba que no aparezca otro archivo idéntico en la carpeta.
5. Desconecta, cambia una carga y guarda localmente. Recupera conexión/autorización y verifica la sincronización.
6. Abre Mis borradores en otro dispositivo y comprueba la recuperación.
7. Prueba cambios concurrentes solo con datos ficticios. No se sobrescriben revisiones diferentes silenciosamente.

Si aparece «precondición de escritura» o un error 403, el archivo remoto no se modifica: conserva el JSON y revisa la autorización. La candidata exige una actualización condicional para proteger datos. Esa compatibilidad debe comprobarse con Drive real.

## Conflictos

Un nombre ya utilizado por otro programa se bloquea: cambia el nombre para conservar ambos. No se ofrece aún sobrescribir manualmente un programa independiente homónimo.

Una revisión remota distinta conserva la copia local pendiente. Se mantiene el historial y puede aparecer una copia local de conflicto. Para conservar variantes, duplica y renombra la variante deseada. No borres originales para forzar la sincronización.

Dos primeros guardados exactamente simultáneos aún pueden producir ambigüedad: la candidata la bloquea al detectarla; no elimina archivos para resolverla automáticamente.

## Migración

La carpeta anterior `18ZssWqJhbYtPZ26iVzGzRr_2ytpsw1tk` y sus originales se conservan. Abre un borrador antiguo y guárdalo para activar su almacenamiento por clientes. El resultado se verifica antes de confirmar Drive. No autorices borrar la carpeta anterior hasta comprobar la migración real.

## Archivos externos de ChatGPT

Protocolo preparado, integración real pendiente:

- JSON `harbiz-editor`, contrato compatible, tipo `programa` y contenido completo.
- `draftMetadata`: `id`, `revision`, `parent`, `updatedAt`, `active`.
- Propiedades públicas Drive: `harbizActive=true`, `harbizDraftId`, `harbizClientId`, `harbizRevision`.
- Guardar en la carpeta de cliente de la raíz configurada.

Un archivo legible creado por otra autorización no necesariamente es modificable por la PWA con `drive.file`. No está implementado un nuevo Picker en esta candidata. No se confirma todavía el trabajo ChatGPT → Drive sin importación manual hasta probar permisos reales.

## Publicación

Juan sube manualmente el contenido de `publicar` a la raíz del repositorio. La lista completa está en el informe. No hace falta borrar versiones anteriores. El asistente no publica ni hace commits sin petición expresa.

La versión 6.5.11 debe permanecer operativa durante la revisión. Para la prueba física en iPhone, sirve la candidata en un origen HTTPS autorizado y comprueba orden, desplazamiento y controles táctiles; Chromium móvil emulado no sustituye Safari iOS.
