# Editores Harbiz v6.10.1 — Informe de candidata

**Build:** 6.10.1-rc1. **Fecha:** 15/12/2026. **Estado:** candidata para revisión; no publicada ni validada como definitiva.

## Base y respaldo

Se leyó `index.html` de `jribot89/editores-harbiz-pwa`, rama `main`, y se confirmó **v6.10.0, build 6.10.0-rc2**. Blob: `7d42ff6c8a4d234c36991ebddf1d692583836525`; SHA-256: `106093f4c0283bef8ff6b1e12ba0aeb761c65719c9a4230820fa89758e12c6be`. Se volvió a comprobar el blob al cerrar el desarrollo y seguía siendo el mismo.

Se conservó el repositorio completo y los archivos publicados antes de modificarlo. El HTML del ZIP de respaldo se verificó contra la base. No se ha partido de la v6.9.1 ni reconstruido la aplicación desde cero. El código de la v6.10.0 se conserva y se aplican transformaciones focalizadas; no hay commits ni modificaciones de GitHub.

## Diagnóstico respaldado por el código

| Hallazgo comprobado | Evidencia y consecuencia |
| --- | --- |
| Lectura remota anterior al guardado | `syncDrafts` de la base espera `V6.readCloudDrafts()` antes de subir el primer documento. Un fallo de índice o de una ubicación antigua impide llegar a la escritura válida. |
| Un catch para todo el lote | El bucle de borradores y `V6.flushDeletedDrafts()` comparten un try/catch exterior. Un archivo problemático interrumpe los siguientes. |
| Reintento general sin límite efectivo de ciclos | Se limita el crecimiento del contador, pero se vuelve a programar mientras haya pendientes. La cola puede seguir produciendo avisos sin resolver el archivo que falla. |
| Indicadores agregados incompatibles | `renderDraftStatus`, `status610` y chips del editor consultan conjuntos distintos. Los incompletos y las eliminaciones afectan al mensaje de un documento válido. |
| Token presente no equivale a token vigente | `status610` usa la presencia de `token` para el éxito general; no exige por sí solo vigencia ni confirmación de la revisión activa. El token sí es temporal y las peticiones pueden caducar. |
| Autorización después de una espera | `connectGoogle` espera a cargar GIS antes de abrir la ventana. Esa espera puede perder la activación del usuario en navegadores que exigen gesto directo. |
| Estilos residuales | El tema oscuro añadido convive con CSS original, estilos dinámicos y estilos inline de componentes de distintas revisiones. Cambiar solo el body no controla fondos ni textos específicos. |

Estos son defectos reales del código publicado. **No se ha podido determinar cuál fue el error HTTP exacto de la sesión de Juan en iPhone**, ni inspeccionar sus siete borradores locales. No se atribuye el incidente exclusivamente a iOS. Los permisos concretos del cliente OAuth de la PWA y la disponibilidad de ETag/CORS requieren el diagnóstico de esa sesión.

## Corrección de sincronización

Se sustituye el lote monolítico por colas coordinadas: guardado activo, otros borradores, lectura/recuperación, eliminaciones y plantillas. El documento activo se envía antes de explorar el índice remoto. Un trabajo antiguo lento sobre otro documento no retiene un nuevo guardado activo; las operaciones sobre el mismo archivo permanecen serializadas.

Cada documento mantiene estado, fecha, intentos y error propio. Los incompletos quedan locales y fuera de la subida repetitiva. Las eliminaciones mantienen su registro y fallan de forma independiente. La cola de biblioteca aísla errores de sus escrituras pendientes y conserva la entrada fallida; una incoherencia del índice/clasificación de biblioteca puede exigir resolución manual, sin bloquear los borradores del cliente.

Las peticiones Drive tienen un máximo de 20 s, incluyendo la recepción del cuerpo. Se clasifican 401, 403, 409/412, 429, fallos de conexión, precondición, almacenamiento y ejecución. Los errores transitorios admiten tres intentos automáticos con espera progresiva; los demás requieren intervención. Se conserva el cuerpo y la identidad para reintentar sin crear otra copia.

Se verifica la vigencia antes de iniciar operaciones. Los 401 invalidan la autorización. GIS comprueba los permisos existentes de lectura y escritura por archivo; no se añade el permiso amplio `drive`. Si GIS aún no está preparado, se solicita un segundo toque para abrir el consentimiento desde una acción directa. Un fallo conserva la edición local.

El foco, pageshow, visibilidad y recuperación de conexión reanudan trabajo autorizado. No hay promesa de actividad con iOS suspendido ni aplicación cerrada. Los tokens siguen en memoria y no se guardan en archivos o diagnóstico. El guardado local fallido se detecta y no se etiqueta como protegido; la prueba con fallo de IndexedDB demuestra recuperación sin quedar en «Guardando».

### Integridad de los archivos

Se mantiene la estructura de clientes y bibliotecas de v6.10.0. Las carpetas se reutilizan por ID y nombre normalizado; la creación local por cliente se serializa. Archivos separados para borrador, JSON definitivo y PDF. La coincidencia ambigua no se sobrescribe arbitrariamente.

Se conservan POST/PATCH diferenciados, IDs reservados, revisiones de origen y verificación de bytes. Exportar JSON verifica el definitivo antes de retirar el borrador. Las retiradas añaden precondición ETag y comprobación de identidad/revisión. Si no puede comprobarse la precondición, se conserva el archivo y se registra una limpieza pendiente.

PDF conserva su SHA-256, ubicación y actualización por ID, sin eliminar borrador. Guardar plantilla mantiene su confirmación y última revisión disponible para insertar. Las plantillas son copias profundas, sin vínculos de edición con programas.

### Estado y diagnóstico

Un único indicador compacto refleja principalmente el documento activo. Los contadores generales no sustituyen su confirmación. Sincronización muestra conexión, autorización/cuenta, fechas, documento, copia local, estado Drive, pendientes/incompletos/eliminaciones/errores/conflictos. Cada fallo tiene tipo, código/categoría, descripción, intentos y reintento. JSON, PDF y retirada también se registran; una retirada puede reintentarse sin volver a crear el definitivo.

Copiar diagnóstico excluye tokens y oculta el correo; no incorpora contenidos de entrenamiento. Las exportaciones de otro documento exigen abrir ese documento antes de reintentar.

## Renovación visual

Auditoría de estilos de shell e iframes: se retiran propiedades de color, fondo y tipografía de las reglas heredadas y de estilos inline, incluidas reglas !important y componentes generados posteriormente. Se aplica una hoja central común. Se conserva la geometría funcional, visibilidad condicional y navegación. Esta adaptación se hace sobre CSSOM del editor y no sobre colores o fuentes del canvas PDF.

| Elemento | Color |
| --- | --- |
| Cabecera | #18181B |
| Fondo | #F4F4F5 |
| Tarjetas/campos | #FFFFFF |
| Panel secundario | #E8E8EC |
| Texto | #18181B |
| Texto secundario | #52525B |
| Bordes | #D4D4D8 |
| Azul corporativo | #438BD8 |
| Azul para texto/fondo con contraste | #2464A8 |
| Confirmación | #238B57 |
| Advertencia, variante oscura | #9B6417 |
| Error | #DC2626 |

Colores centralizados en `--ui-*`. Inter variable incrustada, alternativa del sistema y licencia SIL OFL incluida. Títulos 600–650, etiquetas/botones 500, campos 400; campos mínimos 16 px. Cabecera compacta con logo original, iconos accesibles y controles conservados; ayuda extensa plegable y estados largos fuera de la cabecera.

Se adaptan programador, prioridades, configuración de sesión, semanas, campos, ejecución SS/CIR, menús y diálogos. Las semanas se mantienen horizontales en escritorio y las prioridades conservan su desplazamiento interno. En móvil se reorganizan los campos sin forzar desbordamiento de toda la página; iPad aprovecha el ancho.

La paleta original A–Z se mantiene sin oscurecer colores. Las líneas son decorativas y el código textual sigue identificando el bloque; no se utiliza el color como único medio. Las líneas no modifican las superseries ni el JSON. La especificación reutilizable se conserva separada de las variables del documento PDF.

## Protección de la actualización

No se vacía IndexedDB, localStorage ni el almacenamiento de documentos. Se guarda una instantánea local completa de borradores y eliminaciones en `migration-backup611` la primera vez. La instantánea puede descargarse desde Configuración con «Exportar recuperación de la actualización» sin restaurar ni borrar documentos. Las claves y formatos anteriores se mantienen. No se borran incompletos ni se hacen limpiezas masivas.

Una prueba real de navegador cargó primero v6.10.0 y después v6.10.1 en el mismo origen, usando sus IndexedDB/localStorage: conservó el borrador, su revisión/contenido, siete incompletos, una categoría y una eliminación pendiente. El Service Worker se verificó por separado; no se usó ese ensayo para fingir instalación física.

## Pruebas y resultados

**272 comprobaciones positivas**, de las cuales 13 corresponden a operaciones técnicas de Drive real mediante conector. El resto utiliza el código real con Chromium/Node/PyMuPDF y servicios controlados cuando se indica. Son casos de prueba con varias aserciones; no equivalen a 272 dispositivos ni a 272 pruebas humanas.

| Evidencia en verificacion/ | Casos positivos |
| --- | ---: |
| data-results.json | 46 |
| drive-results.json | 20 |
| habitual-results.json | 16 |
| inheritance-results.json | 21 |
| model-results.json | 49 |
| panels-results.json | 10 |
| pdf-artifact-results.json | 4 |
| pdf-preserved-results.json | 7 |
| pdf-results.json | 8 |
| queue-results.json | 14 |
| real-drive-results.json | 13 |
| results.json | 16 |
| sw-results.json | 5 |
| sync-results.json | 22 |
| template-ui-results.json | 3 |
| tools-results.json | 6 |
| upgrade-results.json | 3 |
| visual-results.json | 9 |

### Interfaz y contraste

Se comprobaron shell, Programas/Workouts, programador, prioridades, semanas, SS/CIR, biblioteca, Configuración, diagnóstico y estilos dinámicos. La muestra de contraste de texto/campos revisada incluye 9 elementos del shell, 983 de Programas y 36 de Workouts, sin infracciones calculadas de los umbrales AA aplicables. No es una certificación integral de accesibilidad ni de los controles nativos de iOS.

Se verificaron ancho de página, tamaños de campos, fuente sin red y cabecera móvil compacta con vistas 390×844, 820×1180 y 1180×820. Son emulaciones Chromium Linux, no iPhone/iPad físicos.

### Drive simulado

Pruebas del código de aplicación: activo con siete incompletos, lectura fallida, otro borrador fallido/lento, autorización caducada, 401/403, timeout, tres reintentos, eliminación fallida, recuperación al foco, fallo de IndexedDB, actualización entre versiones, carpeta por nombre normalizado, borradores y JSON/PDF por ID, verificación, limpieza posterior, conflictos y plantillas confirmadas/pendientes.

Las regresiones conservan orden físico de paneles/sesiones vacías, días habituales y excepciones, prioridades, teclado por grupos y nueva fila, vaciado independiente y deshacer, herencia sin vaciado, copias, categorías, historial, progresiones y exportación/importación JSON.

### Drive laboral real

Se verificó la carpeta existente Clientes y Programas. Dentro se creó únicamente la carpeta técnica `VALIDACION v6.10.1 - tecnico`. Su búsqueda devolvió una sola carpeta. Se crearon y actualizaron un borrador y un JSON definitivo, conservando IDs/ubicación y comprobando SHA-256 contra cuerpos generados por la aplicación. Se almacenó y releyó una plantilla esquema 2 sin cliente; su SHA-256 se verificó. Se creó y actualizó un PDF binario por el mismo ID y se verificó su SHA-256.

Solo tras verificar el definitivo se retiró el borrador técnico; un listado directo conservó JSON, PDF y plantilla sin duplicados. Después se enviaron a la papelera los cuatro archivos técnicos. La carpeta quedó vacía y permanece identificable: la operación de papelera del conector rechazó su URL de carpeta. No se recurrió a eliminarla permanentemente ni se tocaron carpetas/documentos reales de clientes.

**Estas operaciones usan el conector autorizado, no el token OAuth ni CORS de la PWA.** No demuestran que Safari/iOS permita exactamente la misma operación desde esta aplicación. Las evidencias y hashes están en `real-drive-evidence.json`; algunos archivos de fixtures se regeneran en las suites y no comparten sus UUID con los archivos del ensayo real.

### PDF

Se generaron siete PDF (1/4/8/12 semanas, extenso, 26 bloques y Workout), 88 páginas. Se revisó su representación y los enlaces/formato/paleta con PyMuPDF. **Los siete son idénticos byte a byte a sus homólogos de v6.10.0**: el rediseño claro no cambió el documento corporativo. Se conservan fondo oscuro, logo/lema, tipografía clara, calendario real, cliente, Sets/Reps/Rec, bloques, superseries/circuitos, vídeos y enlaces internos. Los casos extensos mantienen su aviso/continuación explícita de la base.

## Capturas

Las capturas contienen únicamente datos sintéticos. Están incluidas en `publicar/capturas/` y acompañan al informe.

![Programas en escritorio](capturas/01-programas-escritorio.png)

![Sesión en iPhone emulado](capturas/02-iphone-sesion.png)

![Ejercicios en iPhone emulado](capturas/03-iphone-ejercicios.png)

![Diagnóstico](capturas/04-diagnostico.png)

![Configuración](capturas/05-configuracion.png)

![Biblioteca](capturas/06-biblioteca.png)

![Workouts](capturas/07-workout-iphone.png)

También se incluyen capturas de iPad vertical/horizontal y hojas de contacto de PDF en el paquete de verificación.

## Diferencias de plataforma y pendientes

- iOS puede suspender la aplicación al bloquear el teléfono o cambiar de app. La corrección guarda localmente y comprueba al volver; no presume un servicio de fondo permanente.
- Las ventanas de autorización necesitan gesto directo; se ha adaptado el flujo, pero no se ha ejecutado físicamente en Safari/PWA de iPhone, iPad o Mac.
- No se ha reproducido la sesión original del iPhone ni identificado su HTTP concreto. Debe revisarse con Copiar diagnóstico, sin borrar datos.
- OAuth real del cliente público, permisos por archivo y disponibilidad/contrato de ETag/If-Match en esa PWA están pendientes. Si no hay precondición verificable se bloquea, no se sobrescribe de forma insegura.
- No se ha ensayado edición simultánea con dos equipos físicos. Se simulan las revisiones incompatibles y los 412.
- La serialización local previene carreras dentro de la aplicación; Drive no proporciona unicidad por nombre de carpeta entre creaciones simultáneas desde dos dispositivos. Las ambigüedades detectadas se bloquean; la concurrencia física inicial debe validarse.
- Una incoherencia de índice/categorías puede detener la sincronización de esa biblioteca, mientras los borradores válidos siguen independientes. El panel registra el fallo para resolverlo.
- No se certifica que se hayan agotado todas las combinaciones de estados nativos de Safari. Las mediciones AA y capturas corresponden al entorno documentado.
- No se ha publicado ni verificado un servicio remoto v6.10.1. La versión estable no se reemplaza sin aprobación.

## Archivos y actualización

Ejecución: `index.html`, `harbiz-sw.js`, `harbiz.webmanifest`, iconos existentes. Documentación: guía, informe, README, CHANGELOG, versión vigente, documentación técnica, licencia Inter y especificación visual. El HTML independiente coincide con `publicar/index.html`.

Fuentes nuevas de transformación: `build.py`, `sync.js`, `network.js`, `ui.js`, `ui.css`, Inter/licencia y pruebas. Los módulos quedan incrustados en el HTML y no son dependencias externas de ejecución. La fuente Inter también está incrustada para el HTML sin conexión.

Caché: `harbiz-shell-v6.10.1-20261215-rc1@<ruta>`. Se comprueba build/título antes de aceptar el shell, se conserva la activación explícita y solo se eliminan shell previos de la misma ruta. No se eliminan bases de usuario. Manifest actualizado con colores claros para la superficie y cabecera oscura.

Para GitHub, **sustituir los archivos homónimos de dentro de publicar** y añadir documentación/licencia/capturas. No subir respaldo, desarrollo o los PDF de prueba a la raíz. Esperar al despliegue y comprobar build/Service Worker antes de aceptarla como definitiva.

Para recuperar v6.10.0: exportar primero pendientes y restaurar conjuntamente los archivos del respaldo. Mantener IndexedDB/Drive y no hacer limpieza de caché de datos. El ZIP anterior completo permite recuperar el repositorio; la instantánea local puede consultarse desde las copias de seguridad de Configuración.

## Referencias técnicas de autorización

- Google Identity Services, modelo de token: https://developers.google.com/identity/oauth2/web/guides/use-token-model
- Permisos Drive y alcance de drive.file: https://developers.google.com/workspace/drive/api/guides/api-specific-auth

Estas referencias respaldan los requisitos de autorización; no sustituyen las pruebas pendientes en los dispositivos de Juan.
