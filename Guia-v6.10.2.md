# Editores Harbiz v6.10.2-rc1 — Guía de revisión

Candidata del 18 de diciembre de 2026. Corrige la estabilidad de la edición sobre la última revisión de main comprobada, v6.10.1-rc1 (44c9a452). No está publicada ni autorizada como versión definitiva.

## Probar el HTML

Abre `Editores-Harbiz-v6.10.2.html` en el navegador para comprobar la edición. El archivo incluye ambos editores. No es necesario instalar Python o Node para utilizarlo. Conserva tus exportaciones y borradores antes de las pruebas.

La autorización de Google y el Service Worker requieren un origen web admitido: el HTML abierto como archivo local sirve para comprobar edición y exportaciones locales, pero no sustituye la prueba de Drive/PWA en HTTPS. Utiliza documentos ficticios para estas comprobaciones.

1. Crea un programa de cuatro semanas con varias sesiones y ejercicios.
2. Sitúa el nombre de la primera sesión en pantalla dejando visible parte del programador encima.
3. Escribe rápido un nombre largo, borra caracteres, pega texto y sustituye una selección intermedia. El campo y el cursor deben permanecer estables y el nombre del programador debe actualizarse.
4. Repite con nombre del programa, descripción, bloques, ejercicios, series, objetivos, descansos e instrucciones. Comprueba también rondas e instrucciones de superseries y descansos de circuitos.
5. Comprueba Tab, Shift + Tab y Tab seguido de Intro desde identificación y cargas de distintas semanas. En la última fila debe crearse exactamente una nueva fila vacía, manteniendo la semana elegida.
6. Desplázate manualmente: el desplazamiento debe seguir funcionando. Usa también campos que queden fuera de pantalla para comprobar la navegación automática necesaria.
7. Guarda, recupera el borrador y comprueba los datos. Repite sin conexión. Tras una recarga, recupera el documento desde Mis borradores; la aplicación conserva su comportamiento anterior de abrir inicialmente un documento nuevo.
8. Repite en Workouts y en una plantilla de prueba.

El programador conserva su altura durante la edición para que el editor situado debajo no se desplace. Los nombres completos y las sesiones siguen disponibles dentro de su zona desplazable; al redimensionar la ventana se recalcula el espacio.

## Archivos de la entrega

- HTML autónomo para probar.
- ZIP completo: `publicar/`, respaldo íntegro, parche, fuentes de construcción, pruebas y registros de posiciones.
- Informe: diagnóstico, resultados y límites de la validación.
- Respaldo: árbol publicado y bundle completo de Git anteriores a la modificación.

## Actualización manual, solo después de autorizarla

No se ha publicado ni fusionado nada. Para revisar sin sustituir la versión estable, utiliza un despliegue de prueba separado. La autorización OAuth de Drive debe admitir su origen; un fallo de origen autorizado no demuestra un fallo de la cola de guardado.

Tras aprobar la candidata, sube el **contenido** de `publicar/` a la raíz del repositorio. Sustituye los archivos homónimos; añadirlos con otro nombre o conservar el index anterior no actualiza la aplicación. Mantén juntos:

- `index.html`
- `harbiz-sw.js`
- `harbiz.webmanifest`
- `harbiz-icon-192.png`
- `harbiz-icon-512.png`
- `Inter-OFL.txt`
- Los documentos incluidos en esa carpeta: README, CHANGELOG, documentación técnica, versión vigente, guía, informe y sumas SHA256.

No subas `respaldo/`, `desarrollo/`, `pruebas/` ni el parche a la raíz pública. No hace falta eliminar los documentos históricos del repositorio.

La candidata utiliza la caché `harbiz-shell-v6.10.2-20261218-rc1@<ruta>`. Usa el procedimiento existente «Guardar y actualizar» cuando se ofrezca la actualización. Comprueba que la versión cargada sea 6.10.2-rc1 y que los borradores locales sigan disponibles. No borres IndexedDB ni los datos del sitio para actualizar.

## Recuperación de la revisión anterior

Conserva una exportación de los cambios recientes. El respaldo contiene el árbol original de main y `Respaldo-main-44c9a452.bundle`, verificado con Git. Puede reconstruirse en otra carpeta mediante `git clone Respaldo-main-44c9a452.bundle recuperacion-harbiz`. El árbol ZIP permite restaurar los archivos originales. No sobrescribas una carpeta de trabajo que contenga cambios sin respaldarlos.

Si fuera necesario volver a desplegar la anterior, restaura conjuntamente HTML, Service Worker y manifest, confirma que se activa el shell anterior y verifica los borradores antes de seguir editando. Conserva el almacenamiento local; no lo vacíes para forzar la reversión.

## Validación pendiente

Falta probar físicamente macOS/Safari/Chrome, PWA instalada, iPhone, iPad y Android, además de OAuth y archivos reales en Google Drive. WebKit automatizado en Linux no equivale a Safari en iPhone. La candidata requiere tu revisión y autorización antes de producción.
