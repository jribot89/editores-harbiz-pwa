# Editores Harbiz v6.10.0 — Guía de la versión candidata

Revisión interna: **6.10.0-rc2**. Fecha: 14 de diciembre de 2026.

Esta entrega está preparada para revisión y publicación manual. No se ha publicado ni sustituido la versión estable. Antes de utilizar documentos reales, completa las comprobaciones de Google Drive y dispositivos indicadas al final.

## 1. Probar y actualizar

El HTML completo permite revisar la interfaz, introducir datos, importar JSON y descargar documentos. La instalación PWA y la autenticación de Google requieren un origen HTTPS autorizado; abrir el HTML mediante `file://` no valida esas funciones.

Descomprime el paquete. **Se sube el contenido de `publicar`, no la carpeta contenedora**. En la raíz del repositorio sustituye los archivos del mismo nombre. Añadir una segunda copia con otro nombre no actualiza la aplicación.

Archivos de ejecución que deben ir juntos:

- `index.html`.
- `harbiz-sw.js`.
- `harbiz.webmanifest`.
- `harbiz-icon-192.png`.
- `harbiz-icon-512.png`.

Sube también los documentos incluidos en `publicar`. No subas `respaldo`, `desarrollo`, `verificacion` ni los ejemplos a la raíz de la PWA. Conserva los demás archivos existentes del repositorio salvo que revises expresamente su eliminación. Esta entrega no necesita borrados masivos.

Para probar sin reemplazar la estable, puedes colocar primero estos archivos en una subcarpeta candidata del mismo GitHub Pages. La caché del Service Worker se separa por ruta. **La base local y la cuenta de Drive siguen compartidas por origen**: cierra la aplicación estable y trabaja con copias de prueba de nombres distintos. Una subcarpeta no es un aislamiento de datos.

Tras una actualización autorizada, espera a que termine GitHub Pages, abre la PWA y acepta «Guardar y actualizar» cuando aparezca. Confirma v6.10.0 y build 6.10.0-rc2; comprueba el guardado y la reapertura antes de trabajar con clientes. No borres los datos del navegador para actualizar: contienen la recuperación local.

## 2. Programas y Workouts de clientes

Selecciona **Destino: Cliente**, el cliente y un nombre. El editor conserva los cambios localmente y agrupa las escrituras a Drive con un debounce aproximado de 1,4 segundos. Reutiliza la carpeta del cliente o la crea cuando corresponde.

El documento en edición utiliza un único archivo:

`Nombre del documento - Borrador.json`

Renombrarlo actualiza el mismo borrador. Si cambias el cliente, su ubicación se ajusta; el archivo definitivo anterior permanece intacto hasta que exportes. Con varios clientes, el borrador de trabajo se guarda en la carpeta del primero y los definitivos se exportan a cada cliente confirmado.

El indicador permanente distingue Guardando, Guardado en Google Drive, Cambios pendientes, Sin conexión, Error de guardado y Conflicto de sincronización. Un guardado local no equivale a un guardado confirmado en Drive. Conserva la pestaña abierta hasta que finalice la sincronización; en iOS el sistema puede suspender una aplicación en segundo plano.

**Exportar JSON** descarga el archivo local y crea o actualiza el definitivo de Drive. Solo tras verificar el contenido remoto se envía a la papelera su borrador de trabajo. Un fallo de Drive conserva el borrador, aunque la descarga local haya terminado. Si falla únicamente la limpieza, vuelve a exportar: se reutiliza el definitivo.

Después de exportar, no se crea otro borrador hasta modificar el documento. Al volver a editar un definitivo, los cambios van a su borrador; el definitivo solo cambia con una nueva exportación.

**Exportar PDF** descarga el PDF y guarda o actualiza el PDF completo en la carpeta del cliente. No elimina el borrador. Una selección parcial de páginas se descarga localmente y conserva el PDF completo de Drive.

## 3. Plantillas y categorías

Selecciona **Destino: Plantilla** y su categoría. «+ Nueva categoría» permite crearla sin abandonar la edición. La carpeta de trabajo corresponde a la biblioteca y a la primera categoría del documento; las demás clasificaciones se conservan. Cambiar esta categoría traslada el mismo borrador.

La acción principal es **Guardar plantilla**. Confirma el JSON de biblioteca en Drive y después retira el borrador asociado. Sin conexión, los cambios permanecen como borrador y debes volver a finalizar cuando puedas conectar. Un fallo después de crear una entrada local conserva su identidad para reintentar sin generar otra plantilla.

Los buscadores de inserción ofrecen las versiones definitivas confirmadas: una plantilla nueva pendiente no aparece y una plantilla que se está modificando mantiene disponible su última versión confirmada. La gestión de la biblioteca permite ver los estados pendientes y los conflictos.

«Mis plantillas» mantiene categorías, etiquetas, favoritos, vistas previas, duplicación, importación y exportación, historial y recuperación. Las descargas adicionales JSON/PDF del documento en edición están en las acciones secundarias. Insertar una plantilla siempre crea contenido independiente; no se vinculan las cargas ni la planificación con la plantilla original.

Los bloques reutilizables y las progresiones multisemana mantienen su funcionamiento. Al editar una semana de una plantilla multisemana, las demás se conservan.

## 4. Abrir, recuperar y conflictos

«Abrir» ofrece búsqueda entre documentos recientes locales y la apertura de un archivo JSON. «Mis borradores» reúne los borradores distribuidos, la recuperación local y las ubicaciones antiguas compatibles; permite buscar por nombre y cliente, filtrar por tipo/categoría y continuar la edición. Se ordena por última modificación.

Los borradores antiguos no se eliminan automáticamente. Al recuperarlos se utiliza la nueva ubicación y se conservan las copias históricas antiguas; revisa su limpieza manualmente. No hay migración destructiva masiva.

Si el archivo abierto y su borrador difieren, elige entre recuperar el borrador, abrir el archivo seleccionado o cancelar. Si otro equipo ha cambiado una revisión, se bloquea su sustitución silenciosa. Una edición obsoleta se conserva como recuperación local en «Mis borradores»; abre la revisión actual o usa «Guardar como copia» para mantener ambas.

No se elige arbitrariamente entre archivos/carpetas duplicados. Si aparecen varios candidatos, resuelve la ambigüedad antes de reintentar. Las copias independientes reciben identidad nueva; cambiar únicamente el nombre mantiene la identidad del documento.

El guardado manual se ha retirado de la barra principal y se conserva en **Más acciones del documento** como recuperación secundaria mientras se valida el flujo real de la PWA. También encontrarás duplicación, cambio de nombre e historial cuando corresponda. Almacenamiento y copias de seguridad se encuentran en Configuración.

## 5. Programación y herramientas

Se mantienen los días habituales, excepciones, prioridades por día/semana y la ordenación física de paneles, incluidas sesiones vacías. Insertar Workouts, añadir/eliminar ejercicios, duplicar y mover sesiones, superseries, circuitos y deshacer siguen disponibles.

«Copiar semana» permite elegir destinos y campos: series, objetivos, recuperaciones, instrucciones, ejecución de bloques y programación/prioridades. «Copiar sesión» permite varios destinos y crea una única sesión nueva con esas semanas.

El vaciado habitual rápido se conserva. Junto a la semana aparece «⋯» para vaciar campos seleccionados y deshacer ese vaciado. Ambas modalidades protegen las demás semanas: capturan los valores efectivos y separan las fronteras de herencia. Los botones «Heredar bloque» se han retirado; la herencia inicial automática y las copias siguen funcionando.

## 6. Teclado

- Tab y Mayús+Tab recorren los campos de datos horizontalmente.
- **Tab seguido de Intro**, sin escribir entre ambas teclas, baja al grupo equivalente del siguiente ejercicio. Es una secuencia, no dos teclas simultáneas; su ventana es de 1,6 segundos.
- Desde bloque o nombre, el destino es el bloque del ejercicio siguiente.
- Desde la programación de una semana, el destino es Series de esa misma semana en el siguiente ejercicio.
- En la última fila se crea una sola fila vacía mediante el procedimiento de «Añadir ejercicio».
- En SS/CIR, Series corresponde al control compartido de rondas cuando no existe una serie individual editable.
- Intro conserva sus usos habituales de búsqueda y texto multilínea cuando no sigue a Tab.
- Alt+Intro permite acceder a controles auxiliares; Esc vuelve a los campos.

Los códigos `a1`, `b2`, etc. se normalizan a mayúsculas. Los nombres y las instrucciones conservan su escritura.

## 7. Identidad visual y PDF

El editor usa la nueva paleta oscura. Los ejercicios con la misma letra A–Z muestran una línea lateral fija si hay al menos dos del bloque. Los aislados no llevan línea. Esto es visual: no convierte ejercicios individuales en superseries de Harbiz.

El PDF conserva logo, lema, vídeos y enlaces internos. Muestra el cliente como identificación principal y omite el nombre interno del programa y las letras internas de prioridad. Conserva nombres de sesión y códigos A1/B1 de los ejercicios.

El calendario utiliza **la semana natural de lunes a domingo que contiene la fecha de inicio**, según la elección de Juan. Si el inicio es miércoles 30/12/2026, la primera semana va del lunes 28/12/2026 al domingo 03/01/2027. Las semanas se muestran en pares horizontales; cada página de calendario contiene hasta seis. Los encabezados de mes se dividen por los días reales y los enlaces llevan a la sesión correspondiente.

Las sesiones de Programas se generan en A4 vertical, una aparición por semana/día y página cuando es legible. Workouts conserva su formato horizontal. Si un contenido excepcional necesita más espacio, se informa y se solicita continuar en páginas antes de generar: no se recorta información silenciosamente. Nombres de sesión demasiado extensos para el calendario generan una indicación para abreviarlos.

## 8. Validación antes del uso real

Prueba únicamente con documentos técnicos o copias independientes:

1. Conecta el Drive laboral desde la candidata HTTPS y comprueba autorización y permisos.
2. Selecciona un cliente de prueba, cambia dos campos y comprueba que solo existe un borrador y mantiene su ID.
3. Renombra, cierra y reabre; comprueba todos los cambios.
4. Exporta JSON dos veces y comprueba contenido, ID único y retirada del borrador solo tras éxito.
5. Exporta PDF dos veces y comprueba ID y contenido sin eliminar el borrador.
6. Repite con una plantilla, cambiando la categoría.
7. Desconecta, edita, reconecta y verifica la recuperación.
8. Abre desde dos dispositivos y fuerza cambios concurrentes; confirma que aparece conflicto y se conservan las versiones.
9. Repite el teclado en macOS/Windows y revisa iPhone/iPad y PWA instalada.

La API de Drive se ha probado realmente mediante el conector con archivos técnicos JSON/PDF. Las pruebas de la PWA con Drive se han hecho con API simulada. **No equivalen a una validación OAuth/CORS/ETag de la PWA ni a pruebas en dispositivos físicos**. Consulta el informe para el alcance exacto.

## 9. Volver a la versión anterior

Conserva el ZIP y exporta primero la recuperación de cambios pendientes. En `respaldo/archivos-publicados` están los diez archivos publicados de referencia; `respaldo/repositorio-main-anterior.zip` conserva el repositorio completo. Para revertir, restaura juntos los archivos anteriores y espera a la publicación y actualización de su Service Worker. No borres la base local ni los archivos de Drive.

Una versión antigua puede no descubrir las nuevas carpetas distribuidas o de categorías: descarga e importa los JSON necesarios antes de volver atrás. Revertir la interfaz no revierte los documentos guardados en Drive.
