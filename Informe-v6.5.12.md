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

# Editores Harbiz v6.5.12 — candidata de revisión

Fecha: 13 de diciembre de 2026. Compilación original: `6.5.12-clientdrive1`.

**Estado: preparada para revisión; almacenamiento de Drive pendiente de validación real. No se ha publicado ni migrado ningún programa real.**

## Base y cambios

La base se descargó de `main` y corresponde a v6.5.11 con la modificación posterior de guardado por clientes (`jsonfolders1`). Se conserva el programador global, movimientos, prioridades, duplicación, eliminación y Deshacer. No se realizaron escrituras, commits ni publicaciones en GitHub.

### PDF

Se verificó que la descripción general ya estaba excluida del PDF publicado. Se mantiene esa exclusión sin reservar espacio y se comprobó interceptando las llamadas reales de dibujo: una marca privada en la descripción no se dibuja; sí se dibujan la descripción de sesión y las instrucciones del ejercicio. La descripción profesional sigue editable, en el borrador y en el JSON. No se cambia el motor corporativo ni los enlaces.

### Orden del editor

Las secciones del editor se colocan por la primera aparición activa en semana, día y prioridad. Cada sesión se representa una sola vez. Después aparecen las sesiones que no tienen ninguna aparición programada, incluidas pendientes e inactivas.

Se ordenan los nodos visibles, conservando el orden interno del contenido JSON, IDs, cargas y referencias. El render habitual aplica la ordenación al abrir/importar/restaurar o modificar la programación. Se conserva el foco y se compensa el desplazamiento del campo activo para reducir saltos. El programador mantiene sus reglas independientes.

### Nombres JSON

Los programas exportados utilizan el nombre introducido más `.json`, conservando apóstrofos y sin truncar arbitrariamente a 100 caracteres. Solo se adaptan caracteres de archivo incompatibles, nombres reservados y terminaciones no válidas. El mismo generador se utiliza para los archivos activos de Drive y la exportación desde Mis borradores.

Ejemplo: `Nico Petros - Cluster Method Dic '26.json`.

### Guardado por cliente en Drive

Se incorpora un adaptador para los documentos activos de Programas:

- Cuenta esperada: `juan.ribot.serrano@gmail.com`.
- Carpeta raíz: `1tt4d5XGNEkudsO6ezlQPR57DIYi0_nYg`.
- Se localiza la carpeta por ID de cliente en metadatos; se conserva el nombre visible del cliente. Si no está identificada, se admite una coincidencia de nombre única y sin ambigüedad.
- Una carpeta existente se reutiliza; una inexistente se crea. La asociación se almacena localmente para posteriores consultas, verificando el padre.
- El archivo activo utiliza el nombre del programa. Las siguientes revisiones actualizan el mismo ID cuando existe y no hay conflicto.
- Guardar y exportar pasan por la misma identidad interna y sincronización. No se utiliza la descarga local al Mac como mecanismo de almacenamiento de Drive.
- «Guardar borrador» informa de guardado local, sincronización pendiente o confirmada. La exportación sigue produciendo un archivo descargable.
- Con varios clientes se solicita consentimiento para crear una copia vinculada en cada carpeta seleccionada; no se elige una carpeta arbitraria. Se conserva un archivo por programa/cliente.
- Los cambios de nombre modifican el nombre del documento identificado por metadatos; no crean otro documento por el mero cambio de nombre.

La nueva cuenta y carpeta se utilizan para Programas. Se conservan los mecanismos anteriores de Workouts/Ejercicios.

## Revisiones, integridad y conflictos

Los archivos activos no sustituyen el historial: antes de actualizar se conserva y verifica la revisión inmutable mediante el mecanismo anterior. Los respaldos siguen fuera de las carpetas de los clientes; sus nombres técnicos históricos se mantienen. El archivo visible del cliente no lleva UUID ni prefijo de borrador.

Identificación del archivo activo mediante propiedades de Drive: `harbizActive`, `harbizDraftId`, `harbizClientId`, `harbizRevision`. Dentro del JSON se añade `draftMetadata` con `id`, `revision`, `parent`, `updatedAt` y `active`. El contenido sigue siendo un `harbiz-editor`, contrato 3 de Programa. Los IDs no dependen del nombre.

Antes de actualizar un archivo se compara su revisión con la base conocida. Para la actualización existente se exige una precondición HTTP ETag/If-Match. Si falta, o si cambió la revisión, el programa permanece localmente pendiente y no se sobrescribe el remoto. Se verifica después el contenido y la revisión descargándolos de nuevo.

Si hay un programa independiente con el mismo nombre, esta candidata **bloquea la sobrescritura y solicita cambiar el nombre**. No incluye todavía una opción de sobrescritura manual de otro programa homónimo. Es una limitación respecto a la confirmación de sobrescritura solicitada; se ha priorizado no perder información.

Se conservan revisiones ante conflictos. Un archivo externo con revisión nueva frente a cambios locales pendientes se incorpora como copia local de conflicto cuando se detecta. No hay fusión automática de cargas. Para conservar ambas variantes, abre/duplica la variante deseada y dale un nombre distinto antes de guardarla. Los conflictos remotos no se presentan como una actualización exitosa del archivo activo.

**Limitación de concurrencia:** Drive no impone unicidad de nombre ni de estas propiedades. Dos primeros guardados exactamente simultáneos pueden crear una ambigüedad; las siguientes consultas bloquean la actualización si encuentran dos activos para el mismo programa. No se ha validado una exclusión distribuida del primer guardado entre dispositivos.

## Mis borradores e índice

Se conserva la sección existente. Se consultan metadatos de archivos activos marcados con propiedades públicas y se comprueba que su carpeta pertenece a la raíz configurada. Las revisiones ya observadas se recuperan de caché local, sin volver a descargar su contenido. No se recorren las carpetas de todos los clientes para cada apertura.

La compatibilidad antigua conserva la lectura del historial y su caché. La primera incorporación de un historial antiguo puede requerir descargar revisiones que el dispositivo aún no conoce. Esta parte no constituye todavía un índice remoto único que elimine todo coste de primera carga histórica.

La eliminación confirmada desde Mis borradores mantiene las marcas de borrado y envía el documento activo a la papelera mediante el flujo adaptado. No se ha ejecutado esta acción sobre archivos reales durante el desarrollo.

## Migración gradual

Se contempla explícitamente la carpeta anterior `18ZssWqJhbYtPZ26iVzGzRr_2ytpsw1tk`, además de los mecanismos históricos de descubrimiento.

1. Leer y comprobar las revisiones antiguas y conservar sus IDs/contenido.
2. Mantenerlas visibles en Mis borradores.
3. Al guardar/exportar el borrador seleccionado, activar su almacenamiento por clientes.
4. Reutilizar o crear carpeta y documento activo, preservando el historial.
5. Descargar el resultado y verificar contenido e identidad antes de darlo por guardado.
6. Si falla, conservar la copia local pendiente y todos los originales.

**No se borra automáticamente la carpeta antigua ni sus originales como parte de esta migración. No se ha realizado una migración real.** No se activa una migración masiva de todos los borradores antiguos sin guardarlos. Las modificaciones nuevas continúan usando la cola de sincronización habitual.

## Futura integración con ChatGPT

Los archivos externos deben tener envoltorio compatible, identidad/revisión y las propiedades de índice descritas. Se utilizan propiedades públicas `properties` para el índice de archivos activos, evitando depender exclusivamente de `appProperties`, que pertenecen a una aplicación concreta.

Los permisos actuales combinan lectura de Drive y `drive.file`. Este último no garantiza escribir un archivo creado por otra autorización OAuth: normalmente el archivo debe haber sido creado/abierto por la aplicación o seleccionado con Picker. La lectura no equivale a permiso de actualización. No se implementa aún un nuevo Picker ni se amplían scopes en esta candidata.

Por tanto, **la edición directa ChatGPT → Drive → PWA no queda confirmada**. Falta probar las autorizaciones reales y el acceso de escritura. Referencia oficial: https://developers.google.com/workspace/drive/api/guides/api-specific-auth

## Pruebas ejecutadas

**101 comprobaciones superadas:** 49 de lógica de regresión, 39 en navegador, 8 simuladas del adaptador de Drive y 5 simuladas de service worker. Se comprobó también la sintaxis de los diez scripts principales y embebidos.

### Navegador real de pruebas

Chromium 158 con datos ficticios. Se ejecutaron las 35 comprobaciones del programador de v6.5.11: matriz de 1/4/6/8/12 semanas, menús, conflictos de cargas, duplicación, eliminación, Deshacer, prioridades, teclado, arrastre de ratón, pulsación prolongada emulada, bordes, persistencia, JSON sin conexión y PDF con enlaces/vídeos. Se añadieron:

- Orden del editor distinto del orden interno/creación del JSON.
- Reordenación inmediata después de mover una aparición.
- Nombre de descarga exacto con apóstrofo y descripción privada conservada en JSON.
- Dibujo real del PDF sin la nota profesional, con descripción de sesión e instrucciones.

Se utilizaron tamaños de escritorio y móvil emulado. No se prueba así Safari ni un iPhone físico.

### Drive simulado

Pruebas con un servidor Drive sustituido por objetos ficticios, **no con la cuenta del usuario**:

1. Creación de carpeta/documento y nombre exacto.
2. Segundo guardado con mismos IDs y sin duplicados en el caso secuencial.
3. Cambio de nombre conservando ID.
4. Revisión remota distinta bloquea sobrescritura.
5. Programas independientes homónimos no se sobrescriben.
6. Varios clientes requieren consentimiento.
7. Cuenta incorrecta no guarda.
8. Lectura e indexación de un archivo externo y recuperación posterior desde caché.

Estas pruebas no demuestran permisos OAuth, semántica real de ETag/If-Match, conflictos simultáneos, papelera real ni migración real. Esas comprobaciones están pendientes.

### PWA

Nueva versión, compilación y caché coherentes; rechazo de shell antiguo y activación controlada. Se conservan el ID de instalación, el alcance y las claves de IndexedDB/localStorage. La caché no borra borradores ni bibliotecas.

## Límites y pasos pendientes antes de uso habitual

- Validación real de creación, reutilización, renombrado, actualización condicional y borrado en Drive con la autorización de esta PWA.
- Comprobar si Drive proporciona el ETag necesario: en su ausencia se bloquea la actualización existente de forma segura.
- Ensayar migración y sincronización entre dos dispositivos con borradores ficticios antes de usar programas reales.
- Completar una resolución guiada de sobrescritura de homónimos si se desea; ahora se exige nombre distinto.
- Comprobar archivos creados por ChatGPT con otra autorización; puede requerir Picker u otro ajuste de permisos.
- Safari macOS, iPhone físico y actualización de una PWA ya instalada con los datos reales.

El HTML local permite edición/exportación, pero Google OAuth no funciona en `file://`. Para probar Drive hace falta un origen HTTP/HTTPS autorizado. No se han ampliado permisos ni modificado credenciales.

## Archivos de publicación manual

El ZIP contiene `publicar`. Subir su **contenido a la raíz** del repositorio cuando Juan lo decida:

- `index.html`.
- `harbiz-sw.js`.
- `harbiz.webmanifest`.
- `harbiz-icon-192.png` y `harbiz-icon-512.png`.
- `README.md`, `VERSION-VIGENTE.md`, `CHANGELOG.md`.
- `Guia-v6.5.12.md`, `Informe-v6.5.12.md` y `SHA256-v6.5.12.json`.

No hay archivos históricos que deban eliminarse. No se incluyen bibliotecas privadas, borradores, perfiles de navegador ni datos de pruebas. Los identificadores de carpetas de destino suministrados por Juan son configuración, no credenciales de acceso.

No se ha publicado esta candidata. La v6.5.11 permanece disponible hasta que Juan decida actualizarla. El asistente no escribirá en GitHub en esta ni en futuras actualizaciones sin petición expresa.
