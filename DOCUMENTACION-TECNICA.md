# Documentación técnica — Biblioteca de Workouts v6.6.0

El módulo `window.HarbizTemplates`, integrado al final del HTML, separa contenido de entrenamiento, registros de biblioteca, sincronización y diálogos. Reutiliza `Harbiz65`, `HarbizCalendar`, `HarbizBridge`, la sesión OAuth y los almacenes existentes. No añade dependencias de ejecución ni una pestaña principal.

## Operaciones principales

- `cleanWorkout`: conserva los datos de entrenamiento admitidos y excluye metadatos de cliente y planificación.
- `fromSession(plan, sessionId, week)`: extrae una semana de ejercicios y ejecución sin mezclar progresiones.
- `rekey`: copia profunda, nuevos IDs de filas/grupos, remapeo de miembros y descansos por ejercicio.
- `insert`: crea una sesión independiente o rellena una sesión vacía; integra el motor de planificación y sus reglas de prioridad.
- `saveTemplate`, `duplicate`, `importTemplate`, `exportTemplate`, `remove`: operaciones de biblioteca. Las importaciones son copias nuevas, nunca sustituciones implícitas por nombre.
- `createCategory`, `renameCategory`, `reorderCategory`, `deleteCategory`: clasificación por ID persistente.
- `sync`, `resolve`: cola por revisión, reconciliación y elección expresa de conflictos.

## Persistencia y comunicación

IndexedDB `harbiz-v6`, almacén `settings`, prefijo `workout-library-v1:`. El cuerpo público de cada JSON usa `harbiz-workout-library`, esquema 1. Los metadatos locales `fileId`, `baseRev`, `allocatedId`, `pending`, `seed` y `conflict` no se exportan como contenido del entrenamiento. Los respaldos de conflictos se guardan con un prefijo independiente y no vuelven a sincronizarse como nuevas plantillas.

La carpeta de Drive es una configuración fija verificada; no existe una rutina para crearla. Las propiedades de archivos contienen `harbizLibrary: workouts-v1`, `harbizId` y `harbizRevision`, compartibles entre instalaciones. La sincronización pagina los listados. Los borrados lógicos y sus destinos de categoría se reconcilian antes de subir.

Una subida nueva reserva un ID de Drive y lo conserva antes del POST. Una actualización exige revisión base coincidente y ETag/If-Match. Después de cada escritura se lee el contenido para verificarlo. No se retira `pending` antes de esa confirmación. El control de revisiones evita sustituir un archivo modificado desde otro dispositivo; no proporciona un bloqueo distribuido de nombres.

## Interfaz y compatibilidad

Los cambios permanentes en Programas son los tres botones solicitados. El botón existente Añadir entrenamiento se sitúa con + Insertar Workout en el encabezado del programador. Los selectores y la gestión de biblioteca/categorías aparecen en diálogos. Los paneles y la programación continúan utilizando los identificadores existentes del motor.

Las revisiones antiguas de agrupaciones se conservan y requieren la migración asistida anterior antes de insertar. El cambio no introduce TXT ni acciones de creación/asignación en Harbiz. Las comprobaciones automáticas dejan de invocar `syncOne` para clientes/ejercicios; sus controles manuales se mantienen.

El Service Worker cambia solo el shell. La aplicación conserva el nombre y versión de IndexedDB y las claves de la biblioteca entre actualizaciones. Los tokens siguen en memoria y la autorización comprueba la cuenta propietaria del archivo ancla, sin publicar su correo.

Consulta Informe-v6.6.0.md para resultados, límites de concurrencia y validaciones reales pendientes.
