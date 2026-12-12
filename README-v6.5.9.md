# Prueba personal de Editores Harbiz v6.5.9

Esta entrega es la candidata de revisión `6.5.9-priority2`, con prioridades bidireccionales por día y semana. La aplicación publicada sigue en v6.5.8.

1. Descarga el HTML y ábrelo con Safari o Firefox en el Mac. Confirma que el título muestra v6.5.9.
2. Desde la aplicación estable exporta un programa de prueba en JSON. Conserva ese archivo original y abre una copia en la candidata. Los datos del sitio publicado no aparecen automáticamente en el archivo local.
3. Crea tres sesiones en orden diferente a sus días: Fuerza día 4, Carrera día 1 B y Bicicleta día 1 A. Añade cargas. El PDF debe ordenar Bicicleta, Carrera y Fuerza; el selector debe coincidir y los nombres del planning deben enlazar a la página correcta.
4. Deja una sesión vacía en semanas 1/2 y rellénala en semanas 3/4. Debe desaparecer del programador y del planning en 1/2, conservándose en el editor.
5. Deja descansos vacíos; prueba también `1'30"`, `3m` y una anotación. Exporta JSON sin guardar ni conectar Drive. El vacío debe ser `"0"`; al reabrir el JSON debe volver a verse vacío, sin activar semanas inactivas. Comprueba también un Workout.
6. Duplica Fuerza con otra sesión B y C en su día. Revisa que la copia quede después y las siguientes se desplacen. Comprueba cargas y agrupaciones originales.
7. Arrastra una tarjeta a un día vacío y entre otras dos. Arrastra una aparición multidía y comprueba que la otra permanezca. Pulsa Escape durante un arrastre: no debe cambiar la programación.
8. Pulsa el nombre sin arrastrar: debe abrir la sesión. Con teclado, entra en `⋯`, cambia los días y la posición y pulsa Aplicar.
9. En una sesión activa deja sin asignar días mediante `⋯`: debe aparecer en Pendientes. Asigna varios días allí y comprueba que desaparezca el apartado cuando quede vacío.
10. En semana 3 crea una asignación independiente de días. Cambiar la asignación de días en semana 1 debe conservar esa independencia posterior. **Reordenar la prioridad dentro de un día solo debe cambiar ese día y esa semana**, incluidas las letras de las demás sesiones afectadas. Añade una semana y revisa que herede la configuración de la anterior.
11. Guarda un borrador con cliente seleccionado, cierra y vuelve a abrir el HTML en el mismo navegador y ruta. Comprueba los días, posiciones y cargas; prueba también exportar desde Mis borradores.
12. Para iPhone, sirve la candidata en un origen HTTP/HTTPS de prueba y ábrela con Safari. Verifica toque normal, pulsación prolongada, arrastre, desplazamiento de página y controles `⋯`. La previsualización de un HTML descargado puede no ejecutar la aplicación.

## Contenido del ZIP

La carpeta `publicar` contiene la aplicación para GitHub Pages. **No la subas todavía**: su publicación requiere tu aprobación expresa.

Para servir esa carpeta localmente en un Mac con Python 3 disponible:

```bash
cd /ruta/a/publicar
python3 -m http.server 8765
```

Abre `http://localhost:8765` en el navegador. Drive requiere además que ese origen esté autorizado en Google OAuth. Abrir mediante `file://` permite editar/exportar, pero no conectar Google.

La revisión automatizada cubre la lógica y los controles simulados; las pruebas físicas de macOS/iPhone, sincronización real y actualización de una PWA instalada están pendientes. Consulta el informe para el detalle.

## Comprobación de prioridad bidireccional

1. Programa Fuerza y Carrera los días 1, 3 y 5 durante cuatro semanas.
2. En «Prioridad por día y semana», configura Fuerza como A/B/A y Carrera como B/A/B para esos tres días.
3. En el programador de la semana 1, arrastra Fuerza detrás de Carrera únicamente en el día 1. Los selectores deben actualizarse inmediatamente a B/A en ese día. Día 3, día 5 y semanas 2/3/4 deben conservar sus letras.
4. Desde el selector del editor de Fuerza, cambia su prioridad en el día 3 de la semana 2 a A. El programador de esa semana debe mostrar Fuerza A y Carrera B en el día 3; los demás días y semanas permanecen iguales.
5. En una tarjeta multidía abre `⋯` y cambia la posición del día indicado. Comprueba que sus otras apariciones conservan la prioridad.
6. Guarda y abre el borrador desde «Mis borradores». Comprueba las letras de cada día y semana, exporta JSON, reimpórtalo y revisa el planning PDF.
7. Con una cuenta autorizada, repite el guardado y reapertura desde Drive. Esta comprobación real con tu cuenta sigue pendiente; la prueba automatizada ejercita el almacén local y la reapertura del borrador.

No hay un campo global editable de prioridad. Cada día de cada semana tiene su propio selector. Esta regla de aislamiento de prioridades prevalece sobre la propagación que contemplaba la primera candidata v6.5.9.
