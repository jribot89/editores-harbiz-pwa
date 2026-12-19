# Editores Harbiz v6.10.2-rc2 — Informe de correcciones

Fecha: 18 de diciembre de 2026. Estado: candidata para validación manual; no publicada. Alcance exclusivo: estabilidad de scroll, foco y edición. No hay renovación estética ni evolución multiusuario en esta revisión.

## Ampliación rc2 — 19 de diciembre de 2026

Se continúa sobre la candidata rc1 de este espacio, sin descargar otra base ni publicar. Se conserva una copia completa de sus archivos públicos dentro del respaldo. Sigue utilizándose la misma rama local. La versión comercial permanece 6.10.2; identificación interna 6.10.2-rc2 y caché `harbiz-shell-v6.10.2-20261219-rc2@<ruta>`.

### ETag: causa técnica y corrección

El aviso aportado por Juan coincide exactamente con la comprobación de document691: al actualizar un archivo existente, se exige `response.headers.get('etag')`. Se reprodujo el bloqueo de la base eliminando esa cabecera en el simulador y llamando al escritor original dos veces sobre el mismo archivo. Esto acredita la causa del bloqueo en el código; no acredita el motivo por el que la respuesta real del navegador no incluía/exponía la cabecera, que no se ha capturado en directo.

La referencia oficial de Google indica que `Files.etag` está en API v2 y no en el JSON de v3. La aplicación confundía ausencia de una cabecera accesible con imposibilidad absoluta de actualizar con precondición. Las pruebas previas simulaban siempre ETag en cabecera, por lo que omitían el caso observado.

`drive-guard.js` centraliza una vía alternativa: si v3 no presenta ETag, obtiene por ID una única respuesta v2 que contiene ETag y metadatos de esa misma revisión. Traduce nombre, padres, papelera y propiedades públicas/privadas a los contratos internos actuales. La escritura protegida se realiza con If-Match y **en v2 también**: PUT multipart para JSON/PDF, PATCH para metadatos. No se envía un ETag obtenido con v2 a una escritura v3. No se sustituye por fechas, un UUID de revisión, comodines ni una escritura incondicional.

Se conservan las comprobaciones previas de identidad, ubicación, revisión y contenido; las verificaciones posteriores leen el archivo guardado con v3 como antes. Se preservan las propiedades ajenas a la modificación y los bytes binarios del PDF. El control se aplica a borradores/JSON, PDF, plantillas, movimiento/renombrado y papelera, incluyendo el escritor antiguo conservado para compatibilidad. Si tampoco hay ETag válido en v2, se conserva el bloqueo seguro y los cambios locales. Un cambio concurrente debe producir HTTP 412; no se reintenta como escritura sin condición.

Pruebas nuevas: **24 comprobaciones de integración con Drive simulado sin ETag v3**, incluidas creación/actualización, IDs conservados, plantillas, PDF, traslados, papelera, conflicto entre lectura/escritura y ETag ausente también en v2; todas satisfactorias. **9 comprobaciones unitarias** del adaptador, incluyendo conservación exacta de bytes no ASCII de un PDF, propiedades privadas/públicas, IDs incorrectos, ETag inválido y errores HTTP; satisfactorias.

Fuentes oficiales consultadas:

- https://developers.google.com/workspace/drive/api/reference/rest/v2/files — campo etag y estructura de metadatos.
- https://developers.google.com/workspace/drive/api/guides/v2-to-v3-reference — Files.etag no tiene equivalente JSON en v3.
- https://developers.google.com/workspace/drive/api/reference/rest/v2/files/update — actualización multipart con PUT, semántica parcial e historial.

La vía alternativa es candidata: falta verificar desde el origen real de la PWA que OAuth, CORS, el ETag JSON y la precondición se comportan como espera el adaptador. No se ha escrito en Drive real ni se afirma solucionada la sincronización en dispositivos físicos.

### Variaciones de A1–C1 y elección de sustitución

En la grabación se observan valores distintos en Objetivos de semanas posteriores en B1/C1; otros ejercicios reflejan la escritura de semana 1. El código detiene la propagación de un campo al encontrar una máscara `row.overrides[semana][campo]`. Es coherente con variaciones propias o semanas independizadas. Sin el JSON de ese documento no puede demostrarse qué acción creó cada máscara; no se han modificado ni inferido automáticamente sus datos privados.

Juan eligió expresamente **conservar las variaciones y permitir decidir cuándo sustituirlas**. `week-choice.js` añade esa elección dentro del menú ⋯ semanal existente, sin nuevos controles permanentes en las tablas. El diálogo permite escoger un ejercicio, un dato, origen y destinos explícitos. Solo se reemplaza ese campo en esas celdas, manteniendo las máscaras y las barreras hacia la siguiente semana. Los datos vacíos e independientes no se sustituyen. Cancelar o no elegir destinos no modifica el programa. No se fuerza la propagación global ni se eliminan excepciones existentes.

Se han realizado **7 comprobaciones en Chromium y 7 en WebKit** de la opción: reproducción de herencia y variaciones, cancelación, selección obligatoria, sustitución limitada, conservación del vaciado y persistencia de datos/máscaras en borrador local y JSON; satisfactorias.

### Resultado acumulado y alcance de las pruebas

La entrega registra **353 comprobaciones satisfactorias**, cero fallidas en las ejecuciones finales. Incluye las 306 comprobaciones de rc1 y las 47 nuevas de rc2 (24 + 9 + 14). Se repitieron con rc2 las suites de edición, PWA offline, autoguardado local, colas, datos, modelos, herencia, paneles, herramientas y plantillas; la regresión PDF estructural/binaria de rc1 se conserva como evidencia previa, no como una ejecución nueva de rc2. El motor de generación de PDF no se ha modificado.

Las 74 operaciones de escritura instrumentadas repetidas mantienen máximo desplazamiento medido de 0 px. La prueba de Workouts ahora espera el selector de destino que indica que sus controles iniciales están montados. En un intento iniciado antes de terminar ese montaje se observó un cambio de altura de 127 px al aparecer controles de arranque; este escenario de escritura durante la inicialización temprana **no está corregido ni cubierto por la cifra 0 px**. Queda anotado para comprobarlo en la siguiente validación de arranque. No se oculta un bloqueo de Drive como una prueba de éxito real.

Pendientes: Drive/OAuth/CORS reales, conflicto real entre dispositivos, macOS/Safari/Chrome físicos, iPhone/iPad/Android, instalación de PWA y zoom nativo. WebKit Linux y pantallas táctiles emuladas no equivalen a esos dispositivos. La candidata no se considera definitiva y no se ha publicado.

Los siguientes apartados conservan el diagnóstico y las pruebas de la corrección de scroll original rc1, como historial de esta misma versión.


## Base, respaldo y aislamiento

Se comprobó main de `jribot89/editores-harbiz-pwa`: commit `44c9a4526607e661913bb688a1023c0b2fdc7bba`, árbol `1d726a3e777d0ee045e8d0773cf1759cdf229acd`. El HTML publicado identifica v6.10.1-rc1, blob `5f051419bb9037b29111918f2cf17e7a5aa9070d`, SHA256 `e6f0dedeba02a9f9f077aa3203052f064264940368dc3ef2276af2673c70dd66`.

No se encontró una revisión posterior en las ramas/PR consultadas ni en los archivos de trabajo disponibles. Se conservó el árbol completo publicado y un bundle completo de Git, verificado mediante `git bundle verify`, antes de modificarlo. El desarrollo está aislado en la rama **local** `fix/v6.10.2-scroll-stability`. La creación remota de la rama fue rechazada por GitHub con HTTP 403, «Resource not accessible by integration». No se realizaron commits, pushes, fusiones ni publicaciones; main y GitHub Pages permanecen intactos.

## Causa reproducida y evidencias

Se reprodujo la escritura de un nombre largo con parte del calendario y del editor simultáneamente visibles, cuatro semanas y tres sesiones de ocho ejercicios, en Chromium automatizado a 1440 × 1000.

La clave de caché del calendario era `JSON.stringify(c)` del programa completo. Cada pulsación cambiaba esa clave, reconstruía el calendario y hacía variar la altura de los nombres al ajustarse a las tarjetas. El anclaje automático del navegador al calendario parcialmente visible producía saltos del documento. Los paneles auxiliares de bloques también se destruían y creaban de nuevo ante cambios de valores que no alteraban su estructura.

| Medida en la misma reproducción | Base publicada | Candidata |
| --- | ---: | ---: |
| Variación de scrollY | 79 px | 0 px |
| Variación de posición vertical del campo | 103,5 px | 0 px |
| Variación de altura del calendario | 146,5 px | 0 px |
| Registros de mutación del calendario | 12.883 | 368 |
| Registros de mutación del editor | 2.316 | 0 |
| Render completo del editor durante la escritura | 0 | 0 |
| Llamadas a scrollBy/scrollTo/scrollIntoView | 0 | 0 |

Los 368 registros restantes corresponden a actualizar los textos de las apariciones del nombre en las semanas. El campo activo conserva su nodo, foco y selección. Las trazas originales y corregidas y la gráfica comparativa están incluidas en `pruebas/`.

La instrucción sospechosa de `render()` con `window.scrollBy(...)` **no se ejecutó en esta reproducción** y no era su causa principal. Se retiró como compensación redundante de las operaciones estructurales, que ahora conservan foco mediante preventScroll y selección explícita sin sumar otro desplazamiento.

Se reprodujeron además dos factores secundarios:

- Al salir del campo Rondas, su evento change reconstruía el panel de superserie justo al transferir el foco a Instrucciones. El nuevo campo activo podía ser eliminado y el foco terminaba en el documento. Se conserva el panel cuando solo cambian valores.
- Las insignias de compatibilidad derivadas podían aparecer durante la escritura y añadir 36 px sobre el editor. Su actualización visual se aplaza hasta terminar de editar; la validación de datos/exportación sigue utilizando los valores actuales.

## Correcciones aplicadas

1. La firma del calendario representa su estructura de programación, días, prioridades y sesiones; excluye los nombres y los valores de cargas que no cambian esa estructura. Si únicamente cambia el nombre, se actualizan sus textos y etiquetas accesibles sin reconstruir el calendario.
2. Se conservan el contenedor desplazable y la cabecera del calendario. Su altura se mantiene durante la edición para impedir que el editor inferior cambie de posición; el contenido completo permanece desplazable y se recalcula al redimensionar. Las sesiones pendientes se conservan dentro del mismo contenedor. Se excluye únicamente el calendario del scroll anchoring; no se desactiva el scroll ni el anclaje global de la página.
3. Los paneles de ejecución se reutilizan según bloque, tipo y ejercicios relacionados. Se actualizan selectivamente los controles inactivos; nunca se reemplaza el campo activo por un cambio de valor. Las modificaciones reales de estructura siguen usando el render correspondiente.
4. Los cambios de rondas con el mismo tipo utilizan la edición del bloque sin reconstrucción. Los descansos de circuitos se transmiten al modelo con input y change, protegiendo la última escritura antes de perder el foco.
5. Las opciones del selector de páginas PDF conservan sus nodos cuando solo cambia el texto de una sesión.
6. Las operaciones estructurales conservan el desplazamiento horizontal de tablas, la semana móvil y la dirección de la selección. Los movimientos explícitos de teclado usan focus preventScroll y solo muestran un campo si no es visible, conservando las correcciones existentes para encabezados y columnas fijos.
7. El autoguardado y la cola Drive de v6.10.1 permanecen separados del refresco visual; no se añadió una escritura de red por pulsación ni se cambiaron sus tiempos de debounce. El modelo recibe los cambios inmediatamente.

No se cambian esquemas JSON, ejercicios, IDs, herencia, programación, prioridades, categorías, permisos OAuth ni bibliotecas. No hay limpieza de IndexedDB ni eliminación de borradores. La paleta, tipografía y diseño PDF son los de la base.

## Archivos modificados

| Archivo público | Cambio |
| --- | --- |
| index.html | Actualización selectiva, estabilidad de foco/scroll y versión 6.10.2-rc1 |
| harbiz-sw.js | Identificación y caché v6.10.2-20261218-rc1 |
| harbiz.webmanifest | Nombre v6.10.2; identidad y rutas de instalación conservadas |
| README.md, CHANGELOG.md, VERSION-VIGENTE.md, DOCUMENTACION-TECNICA.md | Estado de candidata, historial e instrucciones |
| Guia-v6.10.2.md, Informe-v6.10.2.md, SHA256-entrega.json | Entrega y comprobación de integridad |

Los iconos y la licencia Inter se incluyen sin cambios. El parche reproduce los cambios contra el commit base. `desarrollo/harbiz612/build.py` y `editing.js` permiten reconstruir el HTML, SW y manifest desde las copias originales verificadas.

## Pruebas ejecutadas

**306 comprobaciones automatizadas registradas, 306 satisfactorias y 0 fallidas** en las ejecuciones finales. El número incluye aserciones de modelo, controles de ausencia de errores y pruebas simuladas; no representa 306 pruebas en dispositivos físicos. Los resultados desglosados se incluyen en JSON.

| Área | Comprobaciones | Entorno y resultado |
| --- | ---: | --- |
| Estabilidad, selección y teclado | 23 por motor | Chromium y WebKit, satisfactorias |
| Autoguardado, recuperación, plantillas y táctil | 6 por motor | Ambos motores, satisfactorias |
| Shell PWA, recarga offline y recuperación | 4 por motor | Service Worker, CacheStorage e IndexedDB reales en HTTP localhost; satisfactorias |
| Datos/plantillas | 46 + 49 + 3 | Modelo y UI automatizados, satisfactorias |
| Drive y colas | 20 + 14 + 22 | API Drive simulada, satisfactorias |
| Días habituales, paneles y herencia | 16 + 10 + 21 | Navegador/modelo, satisfactorias |
| Herramientas, navegación y SW | 6 + 16 + 5 | Navegador y simulación de SW, satisfactorias |
| Generación y estructura PDF | 8 + 4 | PDF reales, enlaces, tamaños, destinos y píxeles, satisfactorias |

**74 operaciones de escritura instrumentadas** entre ambos motores: máximo cambio observado de scroll vertical, horizontal y posición del campo **0 px**, sin llamadas automáticas de desplazamiento durante la escritura. Se registraron también los desplazamientos internos de tablas y calendario, foco y conexión del nodo por frame.

Se probaron escritura continua, borrado, pegado/selección intermedia, nombres largos, campos de Programas y Workouts, SS/circuitos, buscador de plantillas y edición de plantilla. Se comprobaron Tab, Shift + Tab, Tab seguido de Intro, creación de una única fila vacía, conservación de semana y desplazamiento horizontal, y desplazamiento manual.

Tamaños probados: 900, 1100 y 1440 px, además de 390, 820 y 1180 px y contexto móvil táctil emulado de 390 × 844. Se probó escalado CSS 0,8/1/1,25/1,5; esto no equivale al zoom nativo del navegador o del sistema.

El autoguardado se comprobó durante la escritura con IndexedDB real y subida Drive simulada, verificando el contenido recibido, el borrador local y la estabilidad del campo. Se comprobó recuperación después de pagehide/recarga y el shell realmente sin red. La recuperación se hace abriendo el borrador conservado; no se cambia el comportamiento de inicio con documento nuevo.

Los ocho PDF generados —1, 4, 8 y 12 semanas, sesión extensa, 26 bloques, Workout y herencia independiente— son **idénticos byte a byte** a los producidos en las pruebas de v6.10.1. La validación también comprobó enlaces a vídeos, destinos internos, A4 y colores. No se afirma una nueva revisión visual manual de todas sus páginas en esta corrección; su identidad binaria demuestra que no cambió su representación respecto a esa referencia.

Motores usados: Chromium 158 y WebKit 27.2 headless en Linux. El uso de WebKit no acredita Safari en macOS o iOS. Los ficheros `*-results.json` contienen las ejecuciones finales; los intentos fallidos usados para depurar el código o ajustar fixtures no se presentan como pruebas superadas.

## Límites y validaciones pendientes

- No se dispone de ejecución física de macOS, Safari, Chrome de escritorio, iPhone, iPad o Android en esta revisión. Las comprobaciones móviles son emulación de ventana/táctil y WebKit Linux.
- No se ha instalado la PWA en un sistema operativo real. Sí se han ejecutado instalación/activación de su Service Worker, caché y recargas offline en dos motores.
- No se ha probado la autorización OAuth de la PWA ni escrito archivos reales de Drive con esta candidata. Las pruebas de Drive usan respuestas simuladas, incluyendo fallos y conflictos. No se han modificado documentos reales de clientes.
- Quedan pendientes zoom nativo, teclado físico, suspensión/reanudación real de iOS, pestañas concurrentes y sincronización entre dispositivos reales.
- No se considera definitivamente resuelta una incidencia específica de iPhone sin validarla en ese dispositivo. Las garantías se limitan a los escenarios ejecutados y documentados.

## Publicación y recuperación

No se ha sustituido la estable. La guía detalla exactamente los archivos de `publicar/` que deben sustituirse juntos después de la autorización y la recuperación desde el respaldo. No es necesario borrar archivos históricos del repositorio ni los datos locales de la aplicación. Para entregar una prueba sin afectar a producción, usar un origen separado y autorizado para OAuth cuando se compruebe Drive.

Criterio para pasar a definitiva: revisión manual satisfactoria de Juan, validación de sus escenarios en dispositivos reales y Drive, y autorización expresa para publicar. No se ha otorgado ni ejecutado esa publicación.
