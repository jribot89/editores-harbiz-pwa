# Guía de revisión — Editores Harbiz v6.5.11

La entrega no ha sido publicada por el asistente. La publicación y cualquier escritura en GitHub corresponden a Juan, salvo petición expresa en sentido contrario, también para futuras actualizaciones.

## Probar el HTML en el Mac

1. Descarga el HTML y ábrelo con Safari o Firefox. El título debe indicar v6.5.11.
2. Exporta una copia JSON de un programa desde tu PWA actual y ábrela en la candidata. El archivo local no accede automáticamente a los datos del sitio HTTPS. Conserva el JSON original.
3. Comprueba **Programador del entrenamiento**: siete días en columnas y todas las semanas en filas. Los días vacíos deben seguir presentes y las sesiones se apilan por A/B/C.
4. Comprueba las prioridades compactas del editor: semanas de izquierda a derecha con desplazamiento interno.

## Movimientos y conflictos

1. Arrastra una sesión a un día vacío; después, entre otras dos tarjetas de la misma casilla. Revisa las letras y el editor individual.
2. Mueve una aparición a otra semana con carga diferente. Prueba primero Cancelar. Después prueba cada decisión con copias del programa: usar destino, sustituir origen y crear independiente.
3. Con una sesión repetida en dos días, mueve solo una aparición: la otra debe conservarse, con su carga.
4. Mueve la última aparición de una semana a una semana vacía: la carga se traslada y no debe quedar un pendiente involuntario en origen.
5. En `⋯`, usa «Mover sesión» como alternativa y selecciona semana, día y prioridad.
6. Pulsa Escape durante un arrastre: el programa no debe cambiar. Con trackpad comprueba desplazamiento horizontal dentro de la matriz y los encabezados fijos.

## Duplicación

- Desde `⋯`, duplica una tarjeta: la nueva sesión debe aparecer justo después en ese día/semana y llamarse «(copia)». No debe aparecer activa en el resto de semanas.
- Cambia su nombre o carga, muévela y elimínala: la sesión original debe conservarse.
- Desde el botón del editor individual, comprueba la duplicación completa de semanas y días. Ambos métodos tienen distinto alcance intencionadamente.

## Eliminación y Deshacer

1. Elige «Eliminar sesión» y revisa los tres alcances; prueba Cancelar.
2. Elimina una aparición cuando quedan otras y verifica que conservan sus cargas.
3. Elimina la última aparición: prueba conservar carga como pendiente y, en otra copia, eliminarla también.
4. Elimina una semana o una sesión completa y usa «Deshacer eliminación». Deben recuperarse IDs, carga, días, letras y agrupaciones.
5. Antes de deshacer, edita una nota de otra semana o el nombre de otra sesión: ese cambio debe mantenerse. Los cambios posteriores relacionados se protegen mediante un aviso, sin sobrescribirlos.
6. El historial de Deshacer dura mientras esté abierto ese programa; no se conserva al reiniciar. La programación y los borradores sí se guardan.

## Persistencia y exportaciones

1. Introduce carga en una semana vacía y comprueba que la tarjeta aparece. Vacíala y debe desaparecer de esa semana, conservándose la sesión en el editor.
2. Para un pendiente, asigna varios días o arrástralo a una semana distinta. Revisa las prioridades.
3. Guarda un borrador con cliente seleccionado, cierra y vuelve a abrir la aplicación; ábrelo desde «Mis borradores» y comprueba los movimientos.
4. Exporta JSON sin conexión y sin guardar manualmente antes. Reimpórtalo y revisa días, letras, cargas y grupos.
5. Exporta PDF: planning, enlaces, orden por primera aparición, una página por sesión, vídeos y numeración.
6. Con Drive autorizado, comprueba el guardado y la apertura en otro dispositivo. Esta comprobación real con tu cuenta sigue pendiente.

## Prueba física en iPhone

La candidata se comprobó en Chromium con emulación táctil; falta esta prueba física:

1. Sirve la carpeta `publicar` en un origen HTTP/HTTPS de prueba accesible desde el iPhone y abre Safari. La previsualización de un HTML descargado puede no ejecutar la aplicación.
2. Desplaza horizontalmente la matriz: no debe ensancharse toda la página; las etiquetas de semana deben permanecer visibles.
3. Un toque en el nombre abre la sesión. Una pulsación prolongada permite arrastrar; prueba casillas vacías, otra semana y los bordes con desplazamiento automático.
4. Abre `⋯` mediante toque y prueba Mover, Duplicar, Eliminar, Cancelar y Deshacer.
5. Comprueba que navegar/arrastrar no abre sesiones o menús accidentalmente.

## Publicación manual

Cuando decidas publicarla, sube a la raíz de `jribot89/editores-harbiz-pwa` **el contenido** de la carpeta `publicar` del ZIP. La relación completa de archivos está en el informe. No hace falta borrar versiones anteriores.

La dirección sigue siendo https://jribot89.github.io/editores-harbiz-pwa/. En la PWA instalada, acepta «Guardar y actualizar» cuando aparezca y verifica los borradores y bibliotecas. No borres los datos del sitio.

Para servir la carpeta localmente en un Mac con Python 3 disponible:

```bash
cd /ruta/a/publicar
python3 -m http.server 8765
```

Abre `http://localhost:8765`. Google Drive requiere un origen autorizado en OAuth; desde `file://` se puede editar/exportar, pero no conectar Google.
