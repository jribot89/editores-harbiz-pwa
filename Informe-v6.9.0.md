# Informe — Editores Harbiz v6.9.0

13 de diciembre de 2026 · Biblioteca avanzada de programación · **Candidata `6.9.0-library1`, no publicada**.

## Base y alcance

Durante el desarrollo se volvió a leer GitHub a indicación del usuario. La versión actual de `main` es **6.6.0 — 6.6.0-templates1**. Su HTML coincide exactamente con la candidata 6.6 reutilizada: SHA-256 `a27dfa7626f0c6d7da9ab5d6aa790642a234a63266d8d3137235d40d1e0257ad`; blob GitHub `e2d6d72cda06fe1b84962c6ab46347915aca3398`. Se conservan las correcciones de `6.5.12-panels3` incluidas en esa base. No se han realizado commits ni modificaciones del repositorio.

Se incorporan las seis fases funcionales solicitadas, con pruebas por grupos y puntos internos de recuperación. La entrega permanece candidata porque no se han probado OAuth de la PWA con Drive, macOS/iPhone físicos, Safari ni la actualización instalada. Tampoco se ha desplegado o comprobado una PWA pública 6.9. No se sustituye la versión de uso.

## Funcionalidades

| Fase | Incorporación |
| --- | --- |
| 6.6.0 | Reutilización de plantillas Workouts, guardado desde sesiones, inserción, categorías, caché y copias independientes |
| 6.6.1 | Varias categorías, etiquetas, favoritos, búsqueda combinada y ordenación por uso/fechas |
| 6.6.2 | Combinación en sesiones con contenido, posición, semanas, sustitución confirmada, vista previa y deshacer |
| 6.7.0 | Biblioteca de bloques, selección, extracción e inserción en ambos editores; SS y circuitos nativos |
| 6.8.0 | Programas completos, creación independiente, progresiones de Workouts/bloques y correspondencia de semanas |
| 6.9.0 | Historial, recuperación, comparación legible, protección, limpieza confirmada, conflictos y optimización del índice |

Se mantienen JSON/PDF, programación relativa, días habituales y excepciones, prioridades, ordenación física incluso de sesiones vacías, duplicación, IDs originales, vídeos, ejercicios y parámetros. Solo Programas y Workouts son pestañas principales; Ejercicios se conserva en Herramientas, accesible mediante teclado. No se introduce una pestaña de plantillas ni un flujo TXT o de API directa de Harbiz.

Las inserciones utilizan copias profundas, nuevos IDs locales y remapeo de grupos y descansos. Una plantilla no queda vinculada al contenido insertado. La combinación reorganiza letras de bloque sin separar SS/circuitos ni modificar cargas de los ejercicios previos; la planificación de una sesión existente se conserva. Deshacer compara el antes/después con el documento actual: conserva cambios ajenos y bloquea modificaciones relacionadas que pudieran perderse.

## Arquitectura y archivos modificados

El HTML es autocontenido. Se mantienen los motores del editor base y se añaden tres capas: transformaciones comunes, biblioteca/persistencia/sincronización y diálogos compartidos. Se reutilizan las funciones 6.6 de limpieza y extracción, reforzadas con serialización segura.

Archivos de ejecución: `publicar/index.html`, `harbiz-sw.js`, `harbiz.webmanifest`, `harbiz-icon-192.png`, `harbiz-icon-512.png`. Se actualizan README, configuración, guía, informe, historial de cambios, documentación técnica y VERSION-VIGENTE. La caché nueva es `harbiz-shell-v6.9.0-20261213-library1`. El instalador comprueba título y revisión y no borra IndexedDB.

La entrega incluye los cuatro archivos solicitados, las copias de las versiones anteriores, fuentes de las extensiones y resultados finales. `Editores-Harbiz-v6.9.0.html` es idéntico a `publicar/index.html`.

## Esquema JSON común

```json
{
  "format": "harbiz-library",
  "schemaVersion": 2,
  "kind": "template",
  "templateType": "workout",
  "id": "uuid-estable",
  "name": "Fuerza",
  "description": "Descripción opcional",
  "categoryIds": ["uuid-categoria-1", "uuid-categoria-2"],
  "tagIds": ["uuid-etiqueta"],
  "favorite": true,
  "createdAt": "2026-12-13T12:00:00.000Z",
  "updatedAt": "2026-12-13T12:00:00.000Z",
  "lastUsedAt": null,
  "useCount": 0,
  "revision": 1,
  "rev": "uuid-revision",
  "parent": null,
  "content": {
    "name": "Fuerza",
    "description": "Indicaciones de entrenamiento",
    "executionModel": "block-ss-v3",
    "rows": [{"rowId":"uuid-fila","code":"A1","exercise":"Ejercicio","exerciseId":"id-original-harbiz","values":["3","8","90","Control"]}],
    "execution": {"blocks":{"A":{"type":"individual"}},"groups":[]}
  }
}
```

`templateType` admite workout, block y program. Workouts/bloques con progresión usan `content: {"mode":"multi","weekCount":N,"weeks":[workout,null,workout]}`; null conserva una semana sin carga. Un programa conserva el modelo relativo del editor, con cliente y fecha vacíos, sin metadatos de asignación. Al crear un programa nuevo se regeneran sesión/fila/grupo y referencias, sin modificar IDs de ejercicios de Harbiz.

Las categorías y etiquetas usan el mismo sobre con `kind: category/tag`, IDs persistentes y orden en categorías. La configuración de conservación usa `kind: settings`. El historial se almacena como `kind: history`, con templateId, snapshot anterior, revisión, motivo, nota opcional, protección y fecha. Recuperar produce una revisión nueva.

El contenido de entrenamiento se valida independientemente de los metadatos de biblioteca. Se rechazan formatos futuros no admitidos y estructuras incompletas sin sobrescribir las existentes. Los JSON de entrenamiento exportados mantienen `harbiz-editor`, versión 3, con `exportedWith: 6.9.0`; los metadatos de biblioteca no se incorporan al programa para Harbiz.

## Carpetas y acciones reales en Drive

Se inspeccionó el padre existente **App Editores Harbiz / Programación Entrenamientos** antes de crear carpetas. Se reutilizaron Workouts y Programas. Solo faltaban y se crearon:

- Plantillas Bloques: `1_UfioFP8cIffLimqNi-X6_keiuG_5QmN`.
- Historial de versiones: `1tGsKooqVh0cbAFalgcpAJaBFOguMstQh`.

Se verificaron sus IDs y padre mediante lectura posterior. La aplicación utiliza esos cuatro IDs existentes; no necesita crear carpetas en tiempo de ejecución. No se tocaron carpetas ni archivos de clientes.

Se realizó una prueba real con `_QA_Editores_Harbiz_v6.9.0_temporal.json`: creación en Historial, lectura de metadatos/contenido, sustitución por una segunda revisión, comparación SHA-256 y envío a la papelera. La huella modificada fue `32e9a39de8f39c0a2f3b478be71d5f5b292963f6840f8c139107284b930402f3`, coincidente con los bytes locales. Se volvió a listar Historial y no quedó un archivo activo de prueba. Estas operaciones se hicieron mediante el conector; **no validan los permisos ni OAuth de la PWA**.

## Índice, caché y migración

La base existente `harbiz-v6` permanece para editores y borradores. La biblioteca avanzada usa `harbiz-library690`, versión de esquema IndexedDB 2, con almacenes meta, bodies, history, outbox y config. El nombre se conserva para futuras actualizaciones; no es una orden de crear una base distinta en cada versión. `history.byTemplate` evita leer el historial completo al abrir una plantilla.

El índice meta mantiene únicamente metadatos. Los cuerpos se guardan por ID y revisión y se cargan al consultar, editar, insertar o descargar explícitamente para uso sin conexión. Las operaciones pendientes se escriben en la misma transacción que los metadatos y cuerpos. El historial conserva referencias a cuerpos ya guardados para evitar duplicarlos innecesariamente en cada entrada.

La migración 6.6 conserva IDs, clasificación y contenido, crea revisiones nuevas y conserva el original. Se probó con una caché 6.6 real generada en Chromium, seguida de apertura en 6.9 y recarga. Una marca de migración evita cargar después los cuerpos de la caché antigua en cada apertura.

Los archivos remotos de esquema 1 se conservan para no modificar la biblioteca de la versión 6.6 durante las pruebas de la candidata. El esquema 2 se guarda por separado con el mismo ID lógico y se prefiere en 6.9. La duplicidad de formatos es una copia de compatibilidad explícita; no produce dos entradas visibles. No hay sincronización de nuevas funciones hacia atrás a 6.6 ni limpieza automática de esos originales. Se recomienda no editar ambas versiones en paralelo.

La copia general y la copia de biblioteca incluyen plantillas, taxonomía y cuerpos del historial. Importar una copia reconstruye plantillas independientes y su historial; no reutiliza IDs de archivo remoto ni sustituye las plantillas existentes. No se promete recuperación de datos que hayan sido eliminados del navegador sin una copia local/remota disponible.

## Sincronización, integridad y conflictos

Se reutiliza la sesión OAuth existente. No se guardan tokens ni secretos. La cuenta sigue validándose contra el propietario del archivo ancla; no se publica una dirección de correo personal.

La sincronización lista metadatos ligeros —incluida una descripción JSON de índice en Drive— por páginas, detecta revisiones y descarga cuerpos solo cuando hacen falta. Una creación reserva un ID de Drive antes del POST. Si se pierde la respuesta, el reintento reconoce la revisión ya guardada y verifica el contenido en vez de crear otro archivo.

Antes de actualizar un archivo activo se sincroniza el historial pendiente. La escritura exige revisión base y ETag/If-Match; después se relee el JSON íntegro. Si no puede confirmarse, no se presenta como sincronizado. Se serializan cambios locales y confirmaciones; las respuestas atrasadas no sustituyen una revisión local más reciente ni una elección de conflicto ya realizada. Una edición durante una subida queda como nueva operación pendiente.

Los conflictos de plantillas, categorías y etiquetas permiten local, Drive o ambas copias. El historial dispone de resolución equivalente y respaldo local. Las eliminaciones son marcas persistentes y las revisiones protegidas no se limpian automáticamente. La preferencia de conservación se sincroniza. Los resultados distinguen comprobado sin cambios y actualizado con cambios, junto al estado sincronizado; pendientes, desconexión, conflicto y error se muestran por separado.

Los reintentos se producen tras guardar con sesión válida, recuperar conexión, volver a la app/comprobaciones existentes o solicitar sincronización manual. No se garantiza ejecución con la PWA suspendida por iOS. Los errores persistentes requieren intervención; no se promete una cola ejecutándose indefinidamente en segundo plano.

La sincronización de clientes y ejercicios continúa siendo exclusivamente manual. Ninguna fase añade descargas automáticas de Harbiz ni acciones de creación/asignación mediante su API.

## Resultados de pruebas

**209 comprobaciones automatizadas superadas**, contadas una vez por caso final; repetir un grupo no aumenta el recuento. Los datos son sintéticos.

| Grupo | Casos | Entorno |
| --- | ---: | --- |
| Modelo y datos de las seis fases | 46 | Chromium e IndexedDB reales, fixtures sintéticos |
| Botones, diálogos, búsqueda, circuitos, PDF/JSON y teclado | 17 | Chromium escritorio y contexto móvil/táctil emulado |
| Cola, conflictos, historial, pérdidas de respuesta y ediciones durante subida | 21 | Drive API simulada en Chromium |
| Migración de caché 6.6 y carga posterior | 2 | Dos versiones reales del HTML en el mismo contexto Chromium |
| Orden físico de paneles completos, vacíos/con cargas y foco | 10 | Chromium |
| Días habituales, excepciones y persistencia | 16 | Chromium |
| Programador, arrastre, borradores, PDF/JSON y móvil | 39 | Chromium escritorio y táctil emulado |
| Regresión de modelo previo | 49 | Node |
| Service Worker y coherencia de caché | 5 | Entorno simulado |
| Tamaños de biblioteca y carga diferida | 4 | Chromium, bibliotecas sintéticas locales |

Se generaron PDF reales, se verificaron sus enlaces y estructura y se inspeccionó su representación visual. Los circuitos se identifican con CIR, conservan rondas y muestran el descanso efectivo; las superseries conservan sus celdas combinadas. El PDF de programa conserva planificación y una página por sesión. La navegación del editor y la ordenación previa siguen pasando sus grupos de regresión.

Se probaron realmente las operaciones de Drive mediante el conector descritas antes, sin contabilizarlas como OAuth de la PWA. No se ha probado intercambio entre Mac/iPhone físicos, Safari real, expulsión de almacenamiento en iOS, actualización PWA instalada o despliegue 6.9.

## Rendimiento

Mediciones individuales en Chromium headless de la nube, con datos ficticios y cuerpos ya presentes en IndexedDB. Apertura incluye dos frames de renderizado; búsqueda mide el índice; inserción incluye transformación y actualización real del editor. No incluyen latencia de Drive ni garantizan el mismo tiempo en un iPhone. No son percentiles ni una campaña estadística.

| Plantillas | Apertura ms | Búsqueda ms | Inserción ms | Cuerpos cargados al abrir |
| ---: | ---: | ---: | ---: | ---: |
| 100 | 30.0 | 0.3 | 40.9 | 0 |
| 500 | 13.2 | 0.5 | 24.7 | 0 |
| 1,000 | 15.8 | 0.5 | 53.7 | 0 |
| 5,000 | 20.0 | 3.0 | 42.2 | 0 |

En los cuatro tamaños se dibujaron inicialmente 40 resultados y se cargaron cero cuerpos al abrir. No se impone un límite fijo al número de plantillas, categorías o etiquetas; se aplican las restricciones de almacenamiento, memoria, campos de Drive y semanas del editor. La prueba no mide 5.000 descargas reales ni miles de revisiones remotas simultáneas.

## Problemas detectados y corregidos

- Un campo opcional undefined procedente de la extracción de sesiones bloqueaba JSON. Se limpian opcionales no definidos y se rechazan parámetros no representables, sin coerciones silenciosas de las cargas.
- Rellenar una sesión vacía dejaba la fila de relleno: se descarta únicamente esa fila vacía, conservando sesión y planificación.
- Una selección de cero semanas podía tomar valores predeterminados: ahora se bloquea sin cambiar el programa.
- Progresiones sin carga reducían su duración: mantienen sus semanas configuradas.
- Las referencias de SS/circuitos, descansos por ID y códigos de bloque requerían remapeo en las combinaciones: se conservan y renumeran coherentemente.
- El PDF rotulaba circuitos como SS y no mostraba su descanso final: usa CIR y descanso efectivo, manteniendo la tipografía y los enlaces.
- Las flechas de pestañas alcanzaban el editor auxiliar de Ejercicios: recorren solo las dos pestañas principales, dejando Ejercicios accesible en Herramientas.
- Metadatos simultáneos podían sustituirse entre sí: escrituras serializadas conservan descripción, favorito y contadores de uso.
- Respuestas de sincronización retrasadas podían reintroducir una cabeza anterior: se comprueba la revisión observada y se conserva la más reciente.
- Proteger o eliminar una revisión necesitaba su propia revisión de sincronización: se asigna un identificador nuevo y se conservan los conflictos.
- Migrar archivos 6.6 en su lugar habría afectado al lector estable: se conservan originales y se crean registros de esquema 2 separados, con preferencia explícita en 6.9.

Los primeros intentos fallidos y las correcciones no se presentan como pruebas superadas: los JSON incluidos son los resultados finales. Las pruebas de servicio se distinguen de las simuladas y de las pendientes.

## Limitaciones y validación pendiente

1. **OAuth/PWA real:** confirmar permisos `drive.file` sobre todas las carpetas y exposición de ETag por CORS. El conector utiliza su propia autorización. Sin precondiciones no se sobrescribe el remoto y la cola queda pendiente.
2. **Dispositivos:** probar Safari/macOS, iPhone y PWA instalada, teclado, tacto, PDF y reanudación tras suspensión. La emulación no los sustituye.
3. **Dos dispositivos reales:** comprobar clasificación, uso, historial, conflictos y reconexión entre Mac/iPhone. Las pruebas automatizadas simulan las revisiones de otro dispositivo.
4. **Datos de clientes:** se conserva el adaptador previo; falta volver a validar sus permisos y guardado real desde esta PWA. No se han creado carpetas de clientes durante las pruebas.
5. **Creación simultánea:** Drive no proporciona exclusión distribuida por nombre. Dos dispositivos pueden crear clasificaciones homónimas mientras están desconectados; se detectan al reconciliar y requieren renombrado. Una inicialización simultánea podría crear más de un archivo para un ID de categoría inicial; se detecta y bloquea, sin elegir ni eliminar uno arbitrariamente. No se considera probado ese caso contra Drive real.
6. **Agrupaciones antiguas:** conservan su original y requieren la revisión existente antes de insertarse; no se atribuye conversión automática a todos los formatos históricos. Los circuitos nativos nuevos sí se han probado.
7. **Almacenamiento:** la caché depende de cuota y políticas del navegador. El historial remoto no descargado requiere conexión. No hay garantía de sincronización con la app cerrada en iOS.
8. **Duración:** se mantiene el límite técnico del editor existente de 104 semanas. Tanto la progresión completa como una correspondencia manual fuera de duración exigen confirmar la ampliación; no hay cambios silenciosos.
9. **Compatibilidad inversa:** 6.9 conserva los archivos de esquema 1, pero sus nuevas clasificaciones y contenidos de esquema 2 no se sincronizan hacia la biblioteca antigua. No editar ambas versiones en paralelo.
10. **Ediciones externas:** los índices y revisiones se mantienen mediante la aplicación. Para cambios manuales de JSON fuera de ella, utilizar la importación validada; no se promete reconciliación de modificaciones arbitrarias que no actualicen sus metadatos de revisión.

Estos límites y comprobaciones pendientes impiden declarar estable o publicada la versión. No se ha sustituido la PWA de uso ni se afirma que sirva 6.9.

## Instalación, actualización y publicación manual

Consulta la guía para probar un origen autorizado y conservar copias. Cuando se apruebe, sustituir únicamente el contenido de `publicar`: HTML principal, Service Worker, manifest, iconos y documentación. Las fuentes y pruebas quedan fuera del sitio público. El ZIP conserva copias de 6.5.12-panels3 y de la 6.6 candidata que coincide con GitHub.

Mantener el mismo origen y no borrar IndexedDB. Tras una publicación expresamente autorizada deberán comprobarse los archivos servidos, la marca de build y la caché activa. **No se ha publicado 6.9 ni se ha modificado GitHub durante este trabajo.**
