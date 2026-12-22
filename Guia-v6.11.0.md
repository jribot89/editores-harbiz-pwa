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
