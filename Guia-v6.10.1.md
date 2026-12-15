# Editores Harbiz v6.10.1 — Guía de la candidata

**Revisión:** 6.10.1-rc1. **Fecha:** 15 de diciembre de 2026. No publicada ni declarada definitiva.

## Probar la actualización

El HTML completo permite revisar los editores y trabajar con JSON local. Para probar Google Drive y la PWA necesitas HTTPS en el origen OAuth autorizado. Abrir el archivo con `file://` no valida OAuth, Service Worker ni sincronización de la PWA.

Antes de actualizar, exporta una copia de seguridad desde Configuración de la versión anterior y conserva los JSON pendientes. **No borres los datos del navegador ni IndexedDB para actualizar**. La aplicación conserva las mismas bases y claves de la v6.10.0; al iniciarse guarda una instantánea local recuperable de los borradores y eliminaciones anteriores, sin migrarlos destructivamente.

Para ensayar en una subcarpeta candidata de GitHub Pages, usa copias de prueba y cierra la estable. La caché del shell se separa por ruta, pero la base local se comparte por origen: una subcarpeta no aísla los datos ni la cuenta de Drive.

## Qué cambia visualmente

Cabecera oscura y compacta con el logo original, versión, pestañas Programas/Workouts, Sincronización ↻, Herramientas ⋯ y Configuración ⚙. Fondo claro, tarjetas y campos blancos, paneles secundarios grises y texto oscuro. Inter está incrustada con licencia SIL OFL y funciona sin red; si no carga, se usan fuentes del sistema. Los campos conservan al menos 16 px para evitar el zoom de introducción en iOS.

Las tablas de escritorio y el selector de semanas móvil se mantienen. En iPhone, la configuración de sesión se distribuye verticalmente; las prioridades por semana conservan su desplazamiento interno. La identificación A–Z mantiene sus 26 colores originales y las líneas de 4 px. No convierte ejercicios individuales en superseries. Los PDF mantienen íntegramente el diseño oscuro corporativo.

## Un único estado para el documento activo

| Estado | Qué debes hacer |
| --- | --- |
| Guardando… | Esperar a que termine la operación |
| Guardado en Drive | La revisión de trabajo está confirmada en Drive |
| Guardado local | Completar nombre y destino si faltan; hay copia local |
| Pendiente de Drive | Hay cambios locales por enviar |
| Sin conexión | Puedes editar; reabre y conecta para sincronizar |
| Conectar Google | Autoriza o renueva la sesión mediante el botón |
| Error de sincronización | Consulta el detalle y reintenta la operación |
| Conflicto | Conserva las versiones y decide cuál continuar |

Un borrador antiguo incompleto ya no convierte el estado del documento activo en «pendiente». El indicador se refiere principalmente al documento de trabajo; los errores de PDF, exportación, biblioteca o limpieza se consultan en Sincronización. Una copia local no equivale a una confirmación de Drive.

Los avisos extensos pasan al panel de detalles o se muestran transitoriamente; no ocupan permanentemente la cabecera. La ayuda de teclado queda disponible en Ayuda del editor.

## Conectar Google Drive

Pulsa ↻ y **Conectar Google laboral**. Se mantiene la comprobación de la cuenta laboral y de las bibliotecas originales. No se amplían los permisos de OAuth.

Si Google aún no se ha cargado, el primer toque lo prepara y pide pulsar de nuevo. Así la apertura de la autorización conserva una acción directa del usuario, especialmente relevante para los bloqueadores de ventanas emergentes. Si cancelas, caduca el token o falta un permiso, el documento permanece local y el panel explica el motivo.

Los tokens son de sesión y no se guardan en los archivos públicos ni en la base de recuperación. Al cerrar y reabrir puede ser necesario volver a conectar. Al volver al primer plano o recuperar la conexión, la aplicación comprueba la autorización y reanuda los cambios pendientes cuando es válida. No depende de que iOS mantenga tareas activas en segundo plano.

## Cómo se guardan los documentos

Se mantiene la estructura de la v6.10.0:

`App Editores Harbiz / Programación Entrenamientos / Clientes y Programas / Cliente /`

- `Documento - Borrador.json` para el trabajo.
- `Documento.json` como definitivo editable exportado.
- `Documento.pdf` como documento completo.

La carpeta se reutiliza por ID de cliente y por nombre normalizado, ignorando diferencias de mayúsculas y espacios. Un conflicto con varias carpetas no se resuelve arbitrariamente. Renombrar conserva el ID. Copiar un documento crea una identidad independiente.

El guardado local protege cada modificación; Drive agrupa cambios con debounce. La cola da prioridad al documento activo. Otro documento fallido, una lectura remota o una eliminación pendiente no tienen que resolverse antes de guardar un documento válido. Las operaciones incompatibles sobre el mismo archivo siguen serializadas.

«Exportar JSON» actualiza por ID, verifica el cuerpo y su ubicación y solo después retira su borrador. Una descarga local exitosa no autoriza a retirarlo si Drive falló. Si solo falla la limpieza, se conserva el definitivo y puede reintentarse esa retirada desde el diagnóstico.

«Exportar PDF» actualiza el PDF completo y comprueba su SHA-256 sin retirar el borrador. Los PDF parciales siguen siendo descarga local para no reemplazar el completo.

Las plantillas conservan bibliotecas, categorías, historial y copias independientes. «Guardar plantilla» finaliza la entrada de biblioteca después de verificar Drive y retira únicamente su borrador. Las nuevas pendientes no se ofrecen para insertar; al editar una existente sigue disponible su versión confirmada anterior.

## Sincronización y diagnóstico

En ↻ encontrarás conexión, autorización, cuenta, documento activo, guardado local/Drive, última confirmación, último intento y contadores de pendientes, incompletos, eliminaciones, errores y conflictos.

Cada fallo muestra documento, operación, fecha, código HTTP o categoría y número de intentos. «Reintentar» vuelve a ejecutar la operación afectada. Para una exportación de otro documento, primero debes abrirlo; la aplicación no exporta accidentalmente el documento que esté visible. «Copiar diagnóstico» prepara una versión sin credenciales ni correo completo; revisa el contenido antes de compartirlo.

Los errores de conexión, tiempo de espera y límite de peticiones admiten hasta tres intentos automáticos, con espera progresiva. Los errores de autorización, permisos, precondición o conflicto necesitan intervención y no se repiten indefinidamente. Cada petición de Drive tiene un máximo de 20 segundos y se cancela de forma controlada, incluida la lectura del cuerpo.

Los borradores sin nombre o sin destino válido se conservan localmente y no se intentan subir repetidamente. No se eliminan los siete incompletos de tus pruebas: no se dispone de su almacenamiento de iPhone desde este entorno. Se ha reproducido y verificado un caso equivalente con siete documentos sintéticos. Puedes completarlos o exportarlos individualmente desde Mis borradores.

Si aparece «Permisos», comprueba que la cuenta y el archivo sean los correctos. `drive.file` permite escribir los archivos creados o autorizados para esta aplicación; leer un archivo con `drive.readonly` no garantiza poder modificarlo. No se solicita acceso total a Drive para ocultar este problema.

Si falta ETag o aparece una revisión más reciente, la aplicación bloquea la actualización o retirada insegura y conserva la copia. No se elimina esa protección para hacer desaparecer un mensaje de error.

## Funciones que se conservan

Días habituales, excepciones por semana, prioridades independientes, ordenación física de paneles y sesiones vacías; copia/duplicación/movimiento de sesiones; copia y vaciado selectivo de semanas con deshacer; fronteras de herencia; superseries y circuitos; ejercicios y clientes Harbiz; bibliotecas e historial; exportación/importación JSON; calendario real y enlaces de PDF.

Tab y Mayús+Tab siguen recorriendo los datos. Tab seguido de Intro baja al grupo del ejercicio siguiente y mantiene la semana; en la última fila crea una sola fila vacía. En SS/CIR, las series compartidas corresponden a rondas. Los códigos de bloque se convierten a mayúsculas sin cambiar nombres ni instrucciones.

Las librerías de clientes/ejercicios se actualizan cuando lo solicitas. No se recuperan funciones TXT ni herramientas de sustitución masiva.

## Prueba pendiente en tus dispositivos

Utiliza un cliente/documento de prueba independiente:

1. Abre la candidata HTTPS, conecta Google y consulta el diagnóstico.
2. Edita, espera «Guardado en Drive» y comprueba directamente que existe un solo borrador y que el contenido es el último.
3. Renombra, cierra/reabre y comprueba la recuperación.
4. Exporta JSON dos veces: mismo ID definitivo, contenido nuevo y borrador retirado solo tras verificarlo.
5. Exporta PDF dos veces y comprueba el mismo ID y que conserva el borrador cuando solo exportas PDF.
6. Repite con una plantilla y un cambio de categoría.
7. Pierde conexión, edita y vuelve al primer plano; renueva Google si lo solicita.
8. Repite desde Safari y PWA instalada en iPhone/iPad y desde Mac. Comprueba conflictos reales entre equipos.
9. Si falla, usa Copiar diagnóstico; no borres la recuperación local.

La candidata se ha probado con Chromium y tamaños/tacto emulados, y con archivos técnicos reales mediante el conector de Drive. **No se ha verificado la sesión OAuth de esta PWA en un iPhone o Mac real**. No se declara resuelta la sincronización de iPhone ni se publica como definitiva.

## Publicación manual y recuperación

Tras revisar y autorizar, sustituye juntos los archivos de ejecución de dentro de `publicar`: `index.html`, `harbiz-sw.js`, `harbiz.webmanifest`, `harbiz-icon-192.png` y `harbiz-icon-512.png`. Añade/sustituye la documentación y `Inter-OFL.txt`; `capturas/` acompaña al informe. No subas `respaldo`, `desarrollo`, `verificacion` ni `ejemplos` a la raíz de la aplicación.

No basta con añadir otro HTML con un nombre distinto: debes sustituir `index.html` y actualizar el shell. Espera al despliegue, acepta «Guardar y actualizar» y comprueba v6.10.1/build 6.10.1-rc1 antes de usarla como estable. No se ha realizado ninguna publicación desde esta revisión.

El ZIP conserva el repositorio anterior completo. Para volver atrás, exporta primero los pendientes y restaura conjuntamente los archivos anteriores. No borres IndexedDB ni Drive. La versión anterior puede no interpretar los nuevos registros de diagnóstico, pero se mantienen sus documentos, categorías y esquema de trabajo.
