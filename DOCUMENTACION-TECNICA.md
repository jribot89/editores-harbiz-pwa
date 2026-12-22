# Revisión v6.10.2-rc2

Desde desarrollo ejecutar `python harbiz612/build.py`: parte de base.html verificado, aplica editing.js y al final guard-build.py. Este último incorpora drive-guard.js y week-choice.js. No requiere dependencias adicionales para ejecutar el HTML.

Drive: usar respuesta v3 si ofrece ETag; de lo contrario leer metadatos/ETag por ID en v2. La escritura v2 preserva If-Match, metadatos y bytes multipart. No se rebaja la protección a una comparación previa de fechas ni a una escritura sin condición. El adaptador solo transforma escrituras marcadas como v2; las creaciones v3 conservan su flujo existente. No se amplían scopes.

La elección de copia es exclusivamente por sessionId, rowId, campo y destinos explícitos. Conserva máscaras, barreras y datos no seleccionados. Se accede desde el menú semanal existente; no sustituye la herencia automática.

Pruebas: mock-drive.js es el simulador inicial; mock-drive-no-etag.js añade cabeceras ausentes, ETag JSON y precondición/race. guard-unit.cjs verifica traducciones y binarios; week-choice-tests.cjs verifica modelo/UI en ambos motores. Los resultados son simulados para Drive. Leer las limitaciones detalladas en el informe.

## Documentación conservada de rc1

# Revisión v6.10.2-rc1 — Estabilidad de edición

Base verificada: main 44c9a452, v6.10.1-rc1. El paquete contiene `desarrollo/harbiz612/build.py`, `editing.js`, `base.html`, `base-sw.js` y `base-manifest.json`. Desde desarrollo ejecutar `python harbiz612/build.py`; genera los tres archivos de ejecución en harbiz612/repo. Python/Node no son necesarios para usar la aplicación.

La firma de render del calendario solo representa su topología. Cambiar el nombre actualiza sus etiquetas, conservando el contenedor. Los paneles de ejecución se conservan para cambios de valores. La validación visual derivada se aplaza durante input/textarea sin aplazar el guardado ni la validación real de exportación. `HarbizEdit612` agrupa actualización de paneles, conservación del área del calendario y revelado condicional para navegación explícita.

Las operaciones estructurales conservan el desplazamiento horizontal, semana móvil y selección; se retira la compensación scrollBy redundante. No se desactiva el scroll de la página. La restricción de scroll anchoring se limita al calendario dinámico y no oculta contenido. Al redimensionar se libera su altura conservada.

No se cambia IndexedDB, formato JSON, OAuth, colas ni diseño PDF. El Service Worker conserva la estrategia anterior y solo cambia identificación/cache. Consultar Informe-v6.10.2.md para medidas y límites.

## Documentación conservada de la revisión base

# Documentación técnica — v6.10.1-rc1

Desde `desarrollo`, ejecutar `python work6101/build.py`. El constructor usa exclusivamente el HTML v6.10.0 publicado verificado, los módulos de esta revisión y el shell respaldado. No depende de work610 de la sesión original para construir. La ejecución pública necesita únicamente el HTML y shell PWA; no requiere Node/Python.

## Módulos

- `network.js`: autorización previa, máximo 20 s con AbortController, lectura de cuerpo y errores HTTP estructurados. No guarda tokens.
- `sync.js`: cola activa independiente, otros borradores, recuperación, eliminaciones y plantilla; log persistente por operación, reintentos y diagnóstico. Serialización previa por archivo conservada. Exportación/PDF/limpieza instrumentados preservando contratos de error.
- `ui.css`: variables UI, tipografía y componentes; los 26 colores de bloques se conservan en HarbizVisual610 del motor base.
- `ui.js`: auditoría CSSOM/inline de shell/iframes y componentes dinámicos, aplicación del tema y cabecera. Excluye la hoja nueva y no modifica las funciones de canvas PDF.
- `build.py`: transformaciones focalizadas de la base, asociación de carpetas normalizada, OAuth/GIS, aislamiento de outbox y versiones.

## Estado persistente

Se conservan IndexedDB, asociaciones `draft-stable691`, `export-stable691`, `pdf610`, biblioteca esquema 2 y JSON editor versión 3. Nuevos settings: `sync611-<operación>` para intentos/fechas/error; `migration-backup611` con instantánea de documentos/eliminaciones al actualizar; `cleanup611-<id>` para limpieza reintentable. El esquema funcional Harbiz no cambia.

Los trabajos running de una sesión anterior se recuperan como interrumpidos y pueden reintentarse con autorización. No se almacena el token en logs, JSON ni caché. El diagnóstico copiado oculta la cuenta y no incluye ejercicios ni cuerpos.

El índice remoto se recupera separadamente y con caché; el guardado activo no espera ese recorrido. El escritor estable busca dentro de la carpeta de destino, valida revisión/huella y conserva ID. Las eliminaciones usan ETag y verifican identidad/revisión. Sin ETag se registra precondición, no se elimina la protección.

El guardado utiliza debounce de 1,4 s; peticiones máximas de 20 s; tres intentos automáticos transitorios con espera progresiva. Las restricciones y conflictos requieren acción explícita. Los listeners focus/pageshow/visibility/online reanudan; no hay servicio permanente de fondo iOS.

## Verificación

Las suites son Node/Playwright con Chromium y fixtures sintéticos. API Drive en memoria para probar fallos deterministas. PyMuPDF/Pillow para documentos. Se incluyen package.json y scripts; las copias portables ajustan la ruta original al directorio de trabajo. Instalar dependencias de desarrollo antes de ejecutar. Algunas suites PDF de comparación requieren los ejemplos y el directorio baseline incluido.

Los resultados de Drive real son del conector, no del cliente OAuth publicado. No confundirlos con pruebas de iOS/PWA. Consulta Informe-v6.10.1.md para pendientes y recuperación.

## v6.11.0-rc1 — Edición de sesión

`session611.js` se integra en el editor de Programas. `begin611` captura la base y crea una copia profunda. `save()` escribe durante la edición exclusivamente en `harbiz-session-recovery-v611`. El DOM del calendario no contiene paneles activos de edición. `HarbizSession611` intercepta la captura general mientras se edita; `commit611` solicita persistencia en IndexedDB y verifica el contenido antes de confirmar. `finish611` vuelve a la vista principal y restaura el scroll. Se conserva el modelo Harbiz65, los IDs, el formato de exportación y la lógica de sincronización de v6.10.2-rc2. Ver el informe para los límites de recuperación y pruebas pendientes.


## RC3 · PDF de Programas
La modificación está acotada al modelo de portada y a `calendar610`, al envoltorio de `HarbizPdf691.prepare` y a la elección de orientación/MediaBox cuando existe `page.schedules`. La lista de apariciones sale de `sessionsForWeek` sin modificar el motor de planificación. Las páginas de sesión conservan el pipeline de rc2. El calendario usa fechas UTC con lunes como origen, evitando efectos de horario de verano, y distingue meses por la diferencia de meses desde el inicio. La paginación mide nombres con Canvas, ajusta tamaño de texto entre 22 y 16 unidades (aprox. 11–8 pt), y conserva el orden. Las anotaciones PDF usan la clave semana:día:ID y el índice real posterior a paginación. Paleta de sesión independiente de la de bloques. No se toca la estructura JSON ni Drive.

### RC3: programación semanal
`HarbizWeeks611` gestiona copias profundas, vaciado, destino de propagación y marca opcional `executionWeeks[w].cleared611` (sin migración masiva ni nuevo esquema). `weekUnscheduled` sigue representando la programación de días. Las marcas históricas de override dejan de bloquear valores activos durante la edición manual. `Harbiz65.setBlock` conserva la configuración ajena a la propiedad editada; los remapeos de identificadores internos preservan descansos por ejercicio. El portapapeles es exclusivamente temporal, por sesión en edición, y nunca se sincroniza. Se conserva la transacción independiente del editor y el almacenamiento preexistente. Build `6.11.0-rc3-semanas`.

### Compilación rc3-semanas-compacto
Ajuste exclusivamente CSS de .week-heading, .week-title691, .series-total657 y .week-days. Se conserva todo el JavaScript. Caché renovada.
