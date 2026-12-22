# Editores Harbiz v6.11.0 · candidata rc2

**No publicada.** Parte de v6.10.2-rc2 (main a0988694f2ea8cd29c49c0b20522e9828dffff5a).

## Trabajar con el calendario

- Configura el cliente, nombre, fecha y semanas como antes. El Programador ocupa el final de la vista.
- Cada fila es una semana natural; las siete columnas son lunes–domingo. Si la fecha inicial es miércoles, la primera fila comienza el lunes de esa semana.
- Las tarjetas incluyen los ejercicios activos de esa semana, cargas, descansos, instrucciones, grupos y total de series. No hay resumen lateral de rendimiento.
- En móvil, desplaza el calendario horizontalmente dentro de su área; el documento se desplaza verticalmente.
- Pulsa el título o el contenido de una tarjeta para editar esa sesión completa. El menú ⋯ conserva las acciones de calendario. Arrastra desde el icono de agarre; las prioridades y la planificación se mantienen por semana y día.
- Una sesión guardada sin cargas queda en «Sesiones pendientes o sin carga», no se programa como entrenamiento activo.

## Añadir y editar

1. Pulsa **Añadir sesión**, o el + de un día.
2. Elige **Insertar Workout** (biblioteca existente, selección y correspondencia de semanas), o **Crear desde cero**.
3. Edita en la página de sesión: días habituales, prioridades, semanas, ejercicios, series, objetivos, recuperaciones, instrucciones y agrupaciones.
4. **Guardar sesión** confirma el borrador local del programa y regresa al calendario. La sincronización Drive sigue el mecanismo existente; estar guardado localmente no significa que Drive lo haya confirmado.
5. **Volver al programador** pregunta «¿Quieres salir sin guardar?». Sí descarta; No continúa.
6. Si la aplicación se cierra durante la edición, el botón **Recuperar sesión sin guardar** aparece cuando hay una recuperación. Abre el programa correcto si se solicita; no se sobrescribirá una revisión distinta.
7. Añadir/quitar semanas completas del programa son acciones del programador. Vaciar semana, edición de ejercicios y deshacer permanecen en la sesión.

Tab, Shift+Tab y Tab+Intro mantienen la navegación de la versión anterior. Los indicadores cromáticos corresponden a los bloques A–Z.

## Probar sin publicar

Abre el HTML completo para una primera revisión. Para PWA y persistencia equivalente a un origen web, extrae el ZIP, entra en `publicar` y sirve esa carpeta por HTTP local:

```sh
python3 -m http.server 8000
```

Abre http://localhost:8000. El OAuth real puede requerir el origen HTTPS ya autorizado en Google; no modifiques sus permisos para probar localmente. Usa datos ficticios.

## Actualización manual (solo tras validar)

En GitHub sustituye los archivos homónimos de `publicar/` en la raíz Pages; añade la guía e informe nuevos. No subas `respaldo/`, `desarrollo/` ni `pruebas/`. Nunca borres IndexedDB, localStorage ni borradores para forzar la actualización. Si la PWA ofrece actualizar, guarda o descarta la sesión antes de aceptarlo. El service worker comprueba la versión del HTML.

## Recuperar v6.10.2

El bundle de respaldo contiene el historial completo y el commit exacto de main. Puedes abrirlo con `git clone Respaldo-v6.10.2-main.bundle` y recuperar los archivos públicos del commit indicado. Conserva los documentos locales y los de Google Drive. No sustituir automáticamente la versión estable.


## PDF vertical — revisión rc3
En Programas, selecciona «Programa completo» y exporta el PDF como siempre. El calendario de portada se distribuye en siete columnas iguales y semanas apiladas, con fechas reales, nombres completos y una banda de color por sesión. Pulsa una sesión para ir a su página de entrenamiento. La primera página y todas las páginas posteriores son A4 verticales. La opción de exportar solo la planificación no tiene páginas de sesión a las que enlazar.

El intervalo usa semanas naturales: si escoges un miércoles, la primera semana empieza el lunes de esa semana, tal como acordamos para el programador. Las semanas desactivadas/vaciadas no muestran sus sesiones. El número de hojas de calendario se ajusta al contenido; cuatro semanas de carga normal caben en la primera. Pueden necesitarse hojas adicionales si hay muchas sesiones o textos largos. Si ni siquiera un nombre de sesión cabe a la escala mínima, se informa en vez de recortarlo.

Los nombres están directamente identificados por su color en las tarjetas; no hace falta una leyenda aparte que duplique la información.

## Gestión de semanas de un Workout (misma candidata rc3)

1. En el programador pulsa **Añadir workout**. Selecciona **Insertar workout guardado** (abre la biblioteca y revisas la copia antes de incorporarla) o **Crear nuevo workout** (vacío, con todas las semanas del programa). **Cancelar** no cambia el programa.
2. En el editor independiente, cada columna empieza con **SEMANA X**, el menú ⋯ y el total de series. En móvil se mantiene el selector de semana existente.
3. En ⋯ puedes **Vaciar semana**, **Copiar semana** o **Pegar semana**. Vaciar exige confirmación; Copiar no modifica datos. Pegar está desactivado sin copia; se pide confirmación si el destino tiene datos. El portapapeles temporal pertenece a ese Workout.
4. Si editas manualmente una serie, objetivo, descanso o instrucción semanal, cambia solo ese campo en esa semana y en todas las posteriores activas, aunque sus valores fueran distintos. Para crear una progresión, trabaja de la semana 1 hacia la última.
5. Una semana expresamente vaciada o desactivada queda protegida al editar semanas anteriores. Puedes reactivarla introduciendo cargas o pegando otra semana (si estaba desprogramada, asigna también sus días). Pegar datos no cambia por sí solo ninguna otra semana. Un vaciado individual sigue protegiendo la fila afectada.
6. Para duplicar todas las semanas de un Workout, abre ⋯ en su tarjeta del calendario y elige **Duplicar workout completo**. La opción de duplicar una sola aparición se conserva.
7. Pulsa **Guardar sesión** para incorporar los cambios al programa. **Volver al programador** permite descartarlos. El PDF conserva el calendario A4 vertical.

Ejemplo: si las series son 3/3/3/3, cambia la semana 1 a 4 → 4/4/4/4; la semana 2 a 5 → 4/5/5/5; la semana 3 a 6 → 4/5/6/6; la semana 4 a 3 → 4/5/6/3. Si vacías la semana 2 y editas la semana 1 a 7, resulta 7/vacía/7/7.

### Cabeceras compactas
En cada semana, el total de series está a la izquierda y el campo Día(s) a la derecha, debajo del título. La programación de días se mantiene sin cambios.

### Guardar sesión también como plantilla de Workout

Marca la casilla junto a Guardar sesión y pulsa el botón habitual. Tras guardar la sesión, confirma nombre, clasificación y contenido en el formulario habitual de la biblioteca. Puedes cancelar ese formulario sin perder la sesión guardada. La casilla empieza desmarcada para cada edición.
