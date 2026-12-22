# Informe de versión candidata v6.11.0-rc3 — 22/12/2026

## Base y alcance

- Main verificado: a0988694f2ea8cd29c49c0b20522e9828dffff5a; HTML SHA-256 996eef08a06dc27b568f7bbcb09fdfad35af87ca324122bbb40373e25302f243, coincidente con la entrega v6.10.2-rc2 recuperada.
- Rama local de desarrollo: feature/v6.11.0-session-editor. Respaldo Git completo verificado con git bundle verify. No se ha modificado GitHub ni Pages.
- No se ha abordado la evolución multiusuario; Workouts y el formato de exportación Harbiz se mantienen como base.

## Implementación

- Programador de siete días, lunes–domingo, semanas apiladas, fechas naturales, múltiples sesiones por día, tarjetas de altura natural, sin columna de métricas de rendimiento. Contenido de la semana concreta, agrupación cromática de la paleta existente, cargas, descansos, instrucciones, rondas y sumatorio de series.
- El DOM del editor no contiene paneles de sesiones en la vista principal; se genera un único panel al entrar en edición. Se conserva la tabla original, con adaptación compacta para 4 semanas a partir de 1350 px y desplazamiento local en pantallas más estrechas o programas largos.
- El botón Añadir sesión abre las dos opciones solicitadas. Las apariciones del calendario abren toda la sesión con la semana de contexto indicada.
- La inserción de Workout reutiliza el buscador y el asistente de correspondencias; el resultado provisional se entrega como copia profunda al editor. No se contabiliza un uso de plantilla durante una inserción provisional.
- La barra de sesión permite confirmar o descartar. Las operaciones de prioridad, edición de campos y vaciado se aplican al modelo provisional. Las acciones de calendario modifican el programa confirmado.
- El programa provisional no pasa a la cola Drive de borradores hasta confirmar. La recuperación temporal se almacena en una clave separada de localStorage, con copia base y copia en trabajo. No cambia el esquema de Harbiz ni el esquema de IndexedDB. Guardar usa el mecanismo existente de capture y comprueba la presencia del contenido en IndexedDB antes de volver. Ante una revisión divergente, el sistema conserva la recuperación en lugar de sobrescribir silenciosamente.
- Se limita el cambio de pestaña durante la edición mediante aviso de descarte. Se utiliza beforeunload y recuperación temporal para la navegación fuera de la aplicación; la disponibilidad del aviso nativo depende del navegador.
- La corrección del ETag de v6.10.2-rc2 se conserva en el código de base. La comunicación real con Drive no se ha probado en esta revisión.

## Pruebas ejecutadas

Entorno: Chromium headless Linux con Playwright, datos sintéticos, sin cuenta Google real.

| Prueba | Resultado |
| --- | --- |
| JavaScript: parseo de scripts raíz y editores integrados | Correcto |
| Vista 1440 × 900: programas 1, 4, 6, 8, 12 semanas | Correcto |
| Vista 390 × 900: mismos programas, calendario y editor | Correcto (viewport emulado, no iPhone real) |
| Fecha que cruza diciembre/enero, ejercicios, cargas diferentes por semana, total, color | Correcto |
| Apertura de sesión, panel único, sin paneles en calendario | Correcto |
| Guardar, descartar, No, creación contextual y cancelación | Correcto |
| Aislamiento del borrador de IndexedDB durante edición | Correcto |
| Guardado local sin conexión y cambio pendiente de Drive | Correcto |
| Plantilla final simulada: seleccionar, copiar, editar y descartar sin afectar origen | Correcto |
| Recuperación de edición tras recarga | Correcto |
| Tab y Tab+Intro desde identificadores: creación única de fila, foco y mayúsculas | Correcto |
| Fallo local simulado de guardado: editor permanece abierto | Correcto |
| Cambiar pestaña: aviso y descarte | Correcto |
| Service Worker instalado, caché v6.11.0, recarga sin conexión | Correcto |
| Tarjetas SS/circuito: rondas, descansos, instrucciones, series | Correcto |
| Mover aparición mediante menú y conservar resto de semanas | Correcto |
| Vaciar semana, deshacer y conservar semanas posteriores | Correcto |
| Modelo de páginas PDF con cuatro ejercicios después de mover | Correcto; no se renderizó PDF completo |

Capturas de escritorio y viewport móvil en `pruebas/`.

## Límites / validaciones pendientes

- No se ha conectado la cuenta laboral, probado un iPhone/iPad real, Mac Safari real, Windows ni Android real. La verificación de Drive, conflictos reales entre dispositivos, cierre o suspensión de iOS, actualización desde una PWA ya instalada y recuperación ante falta de espacio real siguen pendientes.
- La recuperación temporal depende de localStorage; ante una cuota de almacenamiento agotada, se avisa, pero el cierre podría perder lo que no pudo escribirse. No sustituye a una sesión confirmada. Se mantiene una edición temporal recuperable a la vez.
- Se conserva el motor PDF y la exportación JSON; las pruebas integrales visuales de todos los PDF, regresión completa de importaciones y sincronización real, movimientos por arrastre táctil, zoom y todos los caminos de historial/plantillas requieren validación adicional.
- No se afirma que todas las funciones anteriores estén libres de regresiones. Esta versión debe considerarse candidata, no producción.

## Archivos

- index.html: HTML completo, programa/Workouts integrados y estilos.
- harbiz-sw.js: nueva caché y comprobación del build.
- harbiz.webmanifest: identificación de versión.
- README.md, CHANGELOG.md, DOCUMENTACION-TECNICA.md, VERSION-VIGENTE.md, guía, informe y SHA256-entrega.json.
- desarrollo/: constructor sobre la base exacta y pruebas Playwright.
- respaldo/: bundle completo de la anterior versión.
- pruebas/: capturas con datos sintéticos.

Sustituir todos los archivos de publicar/ juntos después de autorización y validación. Ver la guía para revertir. No se ha publicado automáticamente.

## Corrección adicional rc2: scroll sobre los días y tarjetas

Diagnóstico reproducido en Chromium a 900 y 390 px: la regla original `overscroll-behavior:contain` bloqueaba la propagación vertical cuando el calendario requería desplazamiento horizontal. La rc1 sobrescribía únicamente el eje X, dejando Y contenido. En 1440 px, donde el calendario cabía horizontalmente, el fallo no se reprodujo en ese mismo navegador.

Solución: `overscroll-behavior:contain auto!important` conserva la gestión horizontal y devuelve la vertical al documento. Una segunda prueba de rueda diagonal (15 px horizontales, 240 verticales) mostró un bloqueo de desplazamiento vertical incluso con el CSS corregido; un manejador acotado a eventos cancelables de rueda con predominio vertical y componente horizontal redirige esa delta al documento. No intercepta la rueda puramente vertical, los gestos principalmente horizontales ni los eventos con Ctrl/Meta/Shift.

Pruebas reales automatizadas en Chromium Linux headless:
- Antes: rueda vertical de 320 px sin desplazamiento sobre tarjeta y celda vacía a 900 px; mismo bloqueo sobre tarjeta a 390 px.
- Después: avance de 320 px, retroceso de 200 px y avance diagonal de 240 px, sobre tarjeta y celda vacía a 900 y 1440 px; sobre tarjeta a 390 px.
- Desplazamiento horizontal local a 390 px: avance de 260 px, sin cambio vertical.
- Regresión del calendario/editor a 1440 y 390 px: superada (1/4/6/8/12 semanas, contenido, colores, guardar y descartar, creación contextual).
- PWA: instalada, caché rc2 y recarga offline verificadas.
- Trackpad físico de Mac y Safari/iPhone reales no disponibles: se requiere validación manual. El gesto diagonal fue simulado con eventos de rueda de dos ejes.
- No se ha modificado la programación, el formato de datos, Drive o el PDF. Las limitaciones de validación descritas para rc1 continúan vigentes.

No se publica en GitHub. Se entrega como revisión de la candidata v6.11.0.


## Corrección adicional rc3: portada de calendario A4 vertical
Base local exacta: HTML v6.11.0-rc2 ya entregado. Se conserva respaldo de rc2 completo y se integra el cambio sin descargar una base anterior. La portada anterior distribuía dos paneles a lo ancho y usaba PDF apaisado; ahora todas las páginas son A4 verticales. Siete columnas iguales, semana centrada en banda, encabezados LUN–DOM, fecha con mes abreviado y fondo alternado según mes. Nombre de cliente y nombre del programa, intervalo con ambos años, mismo logotipo y lema. Los colores identifican directamente los nombres, por lo que se omite una leyenda redundante. No se modifican los datos de planificación, JSON, Drive ni el generador de Workouts.

### Validación técnica real de PDF (Chromium Linux automatizado)
Se generaron nueve PDFs mediante el motor de producción; el primer caso se exportó además con el botón real (interceptando únicamente la entrega local para evitar Drive). Se validó que ambos resultados fueran idénticos. Datos ficticios. Nueve PDFs, 98 páginas verificadas A4 vertical, 88 destinos internos comprobados por referencia PDF y 266 anotaciones URI de vídeo ficticias verificadas. Se revisaron las diez portadas renderizadas y muestras de página de sesión y de superseries/circuitos. No se abrieron páginas web de vídeo ni se probó interacción en todos los visores/dispositivos.

| Caso | Resultado |
|---|---|
| Febrero 2027, cuatro semanas dentro del mes | 1 portada, 12 sesiones |
| 18 ene–14 feb 2027, nombres largos | 1 portada, 12 sesiones, nombres íntegros |
| 22 mar–18 abr 2027, cambio a mitad de semana, variación semanal, vaciado y prioridad | 1 portada, 11 sesiones, días/orden verificados |
| 21 dic 2026–17 ene 2027 | 1 portada, cambio de año |
| Febrero 2028 bisiesto | 29 FEB presente |
| Inicio miércoles 20 ene | Calendario desde lunes 18 ene hasta domingo 14 feb (criterio previamente elegido) |
| Duración 1 semana | 1 portada |
| Duración 12 semanas | 2 portadas con semanas 1–9 y 10–12 antes de las sesiones, según densidad |
| Superseries/circuitos (2 semanas) | 1 portada, páginas de sesión con SS, CIR, rondas e instrucciones |

Comparación de regresión contra el PDF generado desde rc2 con el mismo programa: las 12 páginas de entrenamiento son idénticas píxel a píxel, con las mismas anotaciones URI. En programas con más páginas de calendario cambia la numeración, necesariamente. Se conservó la generación directa. La selección de solo portada no crea enlaces a páginas ausentes. La caché rc3 se comprobó instalando el service worker y recargando sin conexión.

### Límites
- El caso extremo de un nombre que no quepa completo ni en una página produce un error explícito; no se corta contenido. La continuidad de semanas con densidad extraordinaria se implementó pero no se ensayó exhaustivamente.
- Los nombres largos pueden dividirse dentro de una palabra para conservar todos los caracteres. En programas de inicio no lunes el intervalo refleja la semana natural, no un intervalo móvil de 28 días.
- No se ha probado Google Drive real, iOS/Safari real ni trackpad físico en esta revisión; nada de ello se modifica aquí. Las validaciones pendientes de las candidatas anteriores siguen pendientes.
- La revisión visual fue de todas las portadas y muestras de sesión, no de las 98 páginas individualmente; verificación programática de todas las páginas y enlaces sí realizada.
- No se ha publicado ni fusionado en GitHub. Revisar PDFs y autorizar explícitamente antes de sustituir la versión estable.

Archivos de implementación: index.html, harbiz-sw.js, documentación y versionado. Procedimiento reproducible y pruebas en desarrollo/. Respaldo anterior en respaldo/. Las muestras se entregan por separado.

Regresión rc3 adicional: Chrome/Chromium a 1440 y 390 px, duración variable, calendario, guardar y descartar sesiones, contexto de creación: superada. Prueba de grupos, movimiento de aparición, independencia semanal, vaciado y deshacer: superada. No sustituye la validación real en dispositivos.
