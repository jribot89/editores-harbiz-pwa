# Editores Harbiz v6.10.0 — Informe de la candidata

**Build:** 6.10.0-rc2. **Fecha:** 14 de diciembre de 2026. **Estado:** candidata completa para revisión; no publicada y no autorizada como estable.

## Base y conservación

Se verificó la revisión publicada de `jribot89/editores-harbiz-pwa`, rama `main`: **6.9.1-drive2**, blob de index `2c305e49191c8b962999ea3db8d8e6b8c7b42dba`. SHA-256 del HTML base: `5bef1a428e2db0cd9ed3264320043a973a233f4c13ca2a8c36c6688337178a17`.

Antes de modificarla se conservaron los diez archivos publicados de aplicación/documentación y el repositorio completo descargado (43 entradas, 12.651.854 bytes). Se comprobó que el index del archivo completo coincide byte a byte con la base. No se utilizó una revisión antigua como punto de partida. Se conserva su historial en CHANGELOG.

No se han hecho publicaciones, commits ni cambios remotos en GitHub. No se ha sustituido ni comprobado una PWA remota v6.10.0: tal comprobación requiere la futura publicación manual autorizada.

## Funcionalidades implementadas

### Ciclo de documentos y Drive

- Borradores distribuidos en carpetas de clientes o bibliotecas/categorías; sin carpeta general nueva de borradores.
- Nombre definitivo más ` - Borrador`, sin fecha ni sufijos de copia. IDs internos persistentes, renombrado y traslado del mismo archivo.
- Recuperación local IndexedDB, guardado de cada cambio local, debounce de Drive (~1,4 s), serialización por documento y reintento al volver la conexión.
- Índice remoto con caché de 30 s; apertura de borradores/visibilidad invalida el índice. Cada actualización de archivo comprueba su revisión real.
- Un borrador de trabajo para documentos multicliente en el primer cliente; definitivos JSON/PDF en cada carpeta confirmada. Cambiar de cliente no borra un definitivo de otro cliente.
- Exportación JSON mediante actualización por ID, recuperación por identidad/nombre exacto en la carpeta correcta, verificación del contenido y limpieza posterior del borrador. No se elimina por una descarga local exitosa.
- PDF binario guardado/actualizado por ID y verificado mediante SHA-256, sin retirar borrador. Los PDF parciales son descarga local para no reemplazar un documento completo por uno incompleto.
- Edición de definitivos en un borrador separado. No se recrea borrador tras exportar sin nuevos cambios.
- Plantillas finalizadas desde Guardar plantilla; versiones confirmadas disponibles durante una edición. Las nuevas pendientes se excluyen de los buscadores de inserción.
- Historial y revisiones anteriores de plantillas, duplicación, copia, categorías, etiquetas y bloques conservados.
- Las eliminaciones de borradores generan marcadores técnicos en la carpeta de historial ya existente; esta no almacena nuevos borradores de trabajo.

### Protección de integridad y conflictos

La causa de los fallos de duplicación era la mezcla entre la identidad del documento, sus exportaciones y un guardado basado en crear archivos. La nueva lógica separa las asociaciones de borrador, JSON definitivo y PDF. Reutiliza IDs, distingue POST de PATCH, reserva IDs para reintentos de creaciones inciertas y verifica lecturas posteriores. Un cambio de nombre no cambia la identidad; una copia independiente sí.

La actualización comprueba la revisión de origen, el ETag y el contenido conocido. Si encuentra varios candidatos no elige ninguno arbitrariamente. Si falta la revisión de origen de un archivo recuperado en otro dispositivo, solicita confirmación antes de sustituirlo. El editor conserva por separado la revisión que mostraba: refrescar el índice no autoriza a sobrescribir con contenido de una pestaña antigua. Sus cambios se guardan en una recuperación local separada.

Un error mantiene el editor y la recuperación. La limpieza del borrador se condiciona a un definitivo verificado y a que no haya nuevas modificaciones ni una revisión remota posterior. Si falla solo la limpieza, el reintento reutiliza el definitivo. Una plantilla pendiente mantiene su asociación para que un reintento no cree otra entrada. Los equipos con copias sincronizadas detectan borradores ya retirados y conservan una recuperación local, sin reactivarlos automáticamente.

### Interfaz y herramientas

- Paleta oscura nueva, foco visible, diálogo y buscador adaptados; tablas y densidad de edición conservadas.
- Barra principal con Nuevo, Abrir, Mis borradores, Mis plantillas y exportaciones del cliente. Guardar plantilla es la acción de finalización de bibliotecas.
- Acciones secundarias para copia, duplicación, nombre, historial y descargas de plantillas. Configuración reúne almacenamiento, copias y compatibilidad.
- Guardar borrador se conserva como recuperación secundaria, fuera de la barra principal, hasta completar la validación real de autoguardado de la PWA.
- Abrir con documentos recientes locales/búsqueda y selector de JSON. Mis borradores con filtros por nombre, cliente, tipo y categoría y orden por modificación.
- Acceso principal a reutilización mediante bibliotecas; recuperación/inserción antigua permanece disponible en herramientas secundarias.
- Retirados los botones Heredar bloque; se conserva su lógica automática y el sistema de copia.
- Copia de semanas con campos configurables y varios destinos; copia de una sesión a varias semanas en una única sesión nueva.
- Vaciado rápido habitual más selección secundaria de campos y deshacer, protegiendo fronteras de herencia.
- Tab horizontal y Mayús+Tab conservados. Tab seguido de Intro recuerda el campo de origen y salta al grupo del siguiente ejercicio/misma semana; crea una sola fila vacía al final mediante el procedimiento existente. En SS/CIR con series compartidas accede a rondas.
- Normalización de códigos de bloque a mayúsculas en edición, recuperación y exportación sin alterar nombres ni instrucciones.

### PDF e identidad visual

Una sola paleta A–Z compartida por editor y PDF; líneas laterales en bloques con al menos dos ejercicios, independiente de la superserie funcional. Las filas aisladas no llevan línea. No convierte Individual a SS ni cambia la estructura funcional Harbiz.

Cliente como título, nombre interno del programa y prioridades internas omitidos del contenido visible. Logo, lema corporativo, dos tonos de fondo, códigos, vídeos, circuitos, superseries y tipografía uniforme conservados.

Calendario real por semanas naturales de lunes a domingo que contienen la fecha de inicio, según la respuesta de Juan. Dos semanas por fila, hasta seis por página, encabezados de mes/año divididos y enlaces actualizados. Las sesiones siguen en A4 vertical y por orden semana/día/prioridad. Workouts conserva su orientación horizontal. Los contenidos excepcionales no se recortan: se informa y pide autorización de continuación; nombres excesivos del calendario generan un error explícito.

Se generaron siete PDF sintéticos incluidos en `ejemplos`: programas de 1, 4, 8 y 12 semanas, sesión extensa, 26 bloques y Workout. Total: **88 páginas**, revisadas visualmente mediante hojas de contacto y páginas representativas a mayor tamaño; se revisaron también los calendarios definitivos tras ajustar su distribución.

## Compatibilidad y esquema de datos

Se conserva `harbiz-editor` versión 3 para Programas/Workouts y el modelo previo de planificación, bloques, excepciones y fronteras de herencia. No se crea un formato funcional Harbiz nuevo. Las plantillas conservan el esquema avanzado de biblioteca 2 y sus migraciones desde formatos anteriores.

Los borradores internos añaden `_templateContext610` (tipo, categoría persistente, plantilla/revisión y semana de origen) cuando procede. Las asociaciones Drive y las revisiones de origen se guardan en configuración local; las versiones remotas de trabajo conservan identidad/revisión. Ese contexto no forma parte del contenido limpio de una plantilla destinada a Harbiz.

La biblioteca mantiene documentos independientes con `id`, `kind`, `templateType`, `name`, `categoryIds`, `tagIds`, `createdAt`, `updatedAt`, `rev`, `parent`, `revision` y contenido. Las categorías mantienen sus IDs persistentes y se sincronizan mediante el mecanismo de biblioteca existente; las carpetas de categoría guardan su ID técnico para sobrevivir a renombrados. La primera categoría define la carpeta, sin eliminar las clasificaciones adicionales.

Se conserva la importación antigua, el guardado y recuperación, superseries/circuitos, librerías de ejercicios/clientes, IDs Harbiz, descansos, vídeos, ordenación y herencia. No se reactiva la descarga automática de las librerías de Harbiz. No se recuperan funciones TXT ni se añaden herramientas de sustitución masiva o edición masiva.

## Pruebas ejecutadas

**233 comprobaciones positivas registradas**, incluidas 8 comprobaciones con archivos técnicos en Drive laboral real mediante conector. Las restantes se ejecutaron con código real en Chromium/Node/PyMuPDF y almacenamiento o API controlados cuando se indica. Un caso de prueba puede cubrir varias aserciones; no son 233 dispositivos ni 233 sesiones humanas de prueba.

| Suite | Comprobaciones | Positivas | Evidencia en verificacion/ |
| --- | ---: | ---: | --- |
| Interfaz, teclado, identidad y calendario | 16 | 16 | results.json |
| Ciclo de documentos con Drive simulado | 20 | 20 | drive-results.json |
| Edición de plantillas y diálogos | 3 | 3 | template-ui-results.json |
| Herramientas, filtros y emulación móvil | 6 | 6 | tools-results.json |
| Vaciado, herencia, deshacer y persistencia | 21 | 21 | inheritance-results.json |
| Ordenación física de paneles | 10 | 10 | panels-results.json |
| Días habituales y excepciones | 16 | 16 | habitual-results.json |
| Bibliotecas, categorías, historial e independencia | 46 | 46 | data-results.json |
| Modelos, programación y exportación | 49 | 49 | model-results.json |
| Sincronización de biblioteca simulada | 21 | 21 | sync-results.json |
| Service Worker y caché en entorno simulado | 5 | 5 | sw-results.json |
| Generación efectiva de PDF en Chromium | 8 | 8 | pdf-results.json |
| Análisis de PDF generado con PyMuPDF | 4 | 4 | pdf-artifact-results.json |
| Archivos técnicos en Drive laboral real (conector) | 8 | 8 | real-drive-results.json |

### Drive real

Se crearon exclusivamente dos archivos técnicos sin datos de clientes en la carpeta laboral existente Programación Entrenamientos. Se actualizó el JSON conservando ID/ubicación y se verificó su SHA-256 remoto. Se repitió con un PDF binario. Tras verificar, se enviaron solo esos archivos de prueba a la papelera. No se modificaron documentos reales de clientes ni se crearon carpetas de prueba duplicadas.

Estas comprobaciones validan la API mediante el conector. **No prueban el cliente OAuth de la PWA, sus permisos CORS ni la exposición de ETag en Safari/Chrome**, que son bloqueantes para considerar estable esta revisión. Si falta ETag, la aplicación conserva la copia y bloquea la actualización insegura.

### Entornos simulados y automatizados

Los flujos de borrador/exportación/limpieza/error, conflictos de dispositivos, renombrados, carpetas y actualización binaria ejecutan las funciones reales de la aplicación con una API Drive en memoria. Las pruebas de teclado e interfaz usan Chromium real y las de móvil/iPad usan tamaños y eventos emulados; no dispositivos físicos. La pérdida de conexión, fallos de red y conflictos se provocaron de forma controlada.

Las pruebas de regresión cubren orden físico, sesiones vacías, días habituales, excepciones, prioridades, biblioteca, independencia, copia, vaciados individuales/completos/consecutivos/no consecutivos, rondas, descansos y deshacer de herencia, JSON/reapertura, plantilla con progresión/reinserción. Se comprobó que sin vaciar permanece la propagación automática.

Los PDF se generaron realmente con la aplicación. PyMuPDF verificó paginación, formatos, destinos internos, rectángulos/URLs y presencia de los 26 colores. La comprobación del calendario incluye inicios intermedios, cambio de año y horario estacional.

### Incidencias detectadas y corregidas durante las pruebas

1. Identidad nueva creada reiteradamente durante edición: se asigna antes de guardar y clonar.
2. Tab+Intro perdido al reconstruirse el editor: integración en el manejador de teclado existente y recuperación del campo.
3. Foco de Workouts: soporte de sus controles input además de textarea de Programas.
4. Copia a biblioteca que limpiaba un borrador ajeno: finalización restringida al documento propietario.
5. Plantilla pendiente visible para inserción: separación entre metadatos pendientes y versión confirmada.
6. Refresco remoto que confundía la revisión mostrada por el editor: línea base independiente y recuperación de conflicto.
7. Reintento de plantilla fallido que podía perder su asociación: identidad persistida antes de confirmar la nube.
8. Metadatos de asociación cambiados antes de limpiar sin sincronizar su nueva revisión: sincronización y comprobación adicional antes de retirar.
9. Borradores finalizados que podían reaparecer en otro contexto: detección de archivos retirados y conservación solo como recuperación.
10. Diálogos con contraste incorrecto y calendario demasiado espaciado: ajuste de estilos, envoltura de nombres y paginación.

## Pendiente y limitaciones de la candidata

- Autorización real desde la PWA alojada, CORS/ETag y prueba integral con Drive laboral desde esa sesión.
- Dos dispositivos físicos editando el mismo documento; se simuló el conflicto pero no se ejecutó físicamente.
- macOS/Safari, Windows, iPhone, iPad y PWA instalada reales. La máquina de pruebas usa Chromium Linux y emulación táctil.
- Confirmación después de publicación de que GitHub Pages sirve el build correcto y la PWA instalada actualiza sin mezcla de cachés. No se publica para realizarla sin aprobación.
- No hay guardado garantizado en segundo plano con la aplicación cerrada: la recuperación local permanece y sincroniza al volver a abrir y conectar.
- Los recientes son un índice local, no un explorador global de Drive. Los borradores se indexan por metadatos y ubicaciones conocidas compatibles.
- Borradores antiguos se conservan; migración no destructiva al abrir y limpieza antigua manual. No hay eliminación masiva.
- Un PDF parcial es local. Una sesión excepcionalmente extensa requiere continuación expresamente aceptada; puede superar una página para no perder legibilidad/información.
- Guardado manual secundario conservado hasta validar el autoguardado real. No se declara superada ninguna prueba física pendiente.

## Archivos de entrega y modificación

El HTML completo y `publicar/index.html` son idénticos. El ZIP contiene:

- `publicar/`: aplicación lista para sustituir los archivos homónimos del repositorio, Service Worker, manifest, iconos y documentación actualizada.
- `Guia-v6.10.0.md` y este informe.
- `respaldo/archivos-publicados/`: copia anterior exacta; `respaldo/repositorio-main-anterior.zip`: repositorio completo verificado.
- `ejemplos/`: siete PDF de prueba sintéticos.
- `verificacion/`: resultados de pruebas, verificación de respaldo y sumas.
- `desarrollo/`: fuentes de transformación, módulos e instrumentación de prueba para reproducir esta revisión.

Modificados: `index.html`, `harbiz-sw.js`, `harbiz.webmanifest`, `README.md`, `VERSION-VIGENTE.md`, `CHANGELOG.md`, `DOCUMENTACION-TECNICA.md`. Se mantienen los iconos y la configuración previa; se añaden guía, informe y especificación visual. La ejecución sigue siendo un HTML autocontenido más el shell PWA; los módulos fuente no son dependencias externas de ejecución.

Caché: `harbiz-shell-v6.10.0-20261214-rc2@<ruta>`. La instalación exige título y build correctos antes de cachear. Activación elimina otras cachés de shell de la misma ruta, preservando otras candidatas y los datos locales. El botón de actualización conserva primero la recuperación local. Se mantienen manifest e iconos relativos para despliegue en subcarpeta.

## Publicación manual y recuperación

Sube **todos los archivos de dentro de `publicar/`**, sustituyendo los del mismo nombre en la raíz. No basta con añadir un HTML con otro nombre. No es necesario borrar los demás archivos del repositorio ni subir respaldo/desarrollo/ejemplos a la aplicación.

Prueba primero la candidata y completa los pendientes. Tras la autorización, publica y verifica HTML/build, Service Worker y funcionamiento PWA; hasta entonces la versión de uso anterior permanece como referencia. Para recuperar, exporta los cambios pendientes y restaura juntos los archivos anteriores de respaldo; no borres IndexedDB ni Drive. Las versiones antiguas pueden necesitar importación manual de JSON ubicados en las nuevas carpetas.

La especificación de identidad visual reutilizable está en `publicar/IDENTIDAD-VISUAL-v6.10.0.md` y su tabla generada JSON. La guía explica teclado, estados, recuperación y actualización.
