# Informe de Editores Harbiz v6.5.6

Fecha: 11 de diciembre de 2026. Destino: entorno de pruebas. Producción permanece en 6.5.5.

## Base y alcance

Se cotejó el HTML publicado de producción con la base 6.5.5: SHA256 07a5b9b04a14923dc3b94a789c44db6d06adfb283edce1d8423632283d31b96a. Se trabajó sobre esa base y se conserva su respaldo. No se publica ninguna biblioteca, cliente, token o credencial privada.

Se simplificaron las acciones de Programas y Workouts, se integraron las comprobaciones en la apertura/exportación y se añadieron indicadores con detalles. Se añadió la eliminación confirmada individual y múltiple con persistencia local, marcas sincronizadas y reintentos. La migración a carpeta normal de Drive fue elegida expresamente por el usuario.

No se reimplementó el PDF: el archivo pdf-workout.js es idéntico al de 6.5.5 (SHA256 cbb7d57487878e8cc827e3274dc5f5d06b1d28170f9b4eec3ac0864efb79d718), y se conserva el renderizador de Programas. No se cambia el contrato JSON ni la conversión nativa a Harbiz.

## Comprobaciones ejecutadas

- Pruebas unitarias ejecutadas con Node: 23 de validación/bibliotecas, 8 de bloques nativos/límite 25 y 11 de duplicación/calendario. Superadas.
- Interacción real con Chromium: duplicación, independencia, calendario por semana, controles SS, cambios de semanas y PDF en vistas de escritorio y móvil; 16 comprobaciones superadas. Los datos son ficticios y los tamaños de pantalla emulados.
- Pruebas de borradores/importación en Chromium con IndexedDB real y Google Drive/OAuth simulados: migración verificada, preservación del respaldo, sincronización entre dos contextos, no duplicación, papelera individual/múltiple, cola sin conexión, reintento tras HTTP 403, marcas persistentes, bloqueo de autosave eliminado, importación de JSON antiguo/ChatGPT, rechazo de JSON corrupto/tipo incompatible, conservación de EQI, resolución manual de ID desconocido y apertura de programa multisemana. Los resultados detallados se incluyen en verificacion/drafts-results.json.
- Actualización real del service worker en servidor local: 6.5.5 → 6.5.6 mediante Guardar y actualizar; borrador, ID original y EQI intactos; caché propia actualizada, caché ajena intacta y recarga sin conexión. Superada.
- Se generaron nueve PDF reales desde los dos editores: SS de 2, 3, 4 y 5 ejercicios, notas extensas, filas desiguales y programa con semanas individuales/SS alternadas. Comprobación instrumentada de cada fragmento: fuente global uniforme, límites de tinta dentro de las celdas, Sets combinado sin subdivisiones y SS/rondas centrados. Superada. Se comprobó el tamaño apaisado y una página por sesión (además del planning en programas), y se revisaron visualmente muestras renderizadas.
- Importación y reexportación reales en Chromium de los seis ejemplos JSON 3 (EQI, French Contrast, programa multisemana, readaptación, SS y workout), migración anterior con aprobación/cancelación, rechazo de miembros/rondas dañados en distintas semanas y ausencia de llamadas a Harbiz: superadas. Se corrigió el filtro de la prueba para distinguir un ejemplo de payload nativo de un documento importable del editor.
- Comprobación adicional del tamaño uniforme en filas de bloques: superada.

## Funcionalidades conservadas

Los tres editores, selección móvil de ejercicios, almacenamiento y autoguardado, cliente obligatorio para guardar programas, bibliotecas privadas, funcionamiento sin conexión, Guardar y actualizar, propagación semanal, duplicación profunda de sesiones, agrupaciones, nomenclatura, métodos personalizados, JSON anteriores y exportación de PDF con su diseño y enlaces.

## Limitaciones y pruebas pendientes

La migración y el envío a la papelera se han probado contra una simulación de Google Drive; no se ha ejecutado ni verificado una migración o eliminación en la cuenta laboral real. No se ha eliminado ningún borrador real. La nueva autorización drive.file y la configuración del consentimiento deberán comprobarse en la cuenta real. Si falta autorización, el borrado queda pendiente con la copia local protegida por su marca.

Google impide enviar a la papelera archivos de appDataFolder. Se conservan esos respaldos y solo se envían a la papelera las copias verificadas en la carpeta normal. La app conserva marcas de eliminación para impedir recuperaciones involuntarias desde dichos respaldos.

No se ha probado en dispositivos físicos iPhone/macOS ni motores Safari/WebKit; las pruebas móviles/escritorio utilizan Chromium. No se han creado ni asignado entrenamientos ni se ha probado la escritura real en Harbiz. La compatibilidad se verifica localmente con el convertidor y sus límites existentes.

La aplicación cerrada no puede garantizar tareas a las 05:00 ni sincronizar con una autorización caducada. Ese comportamiento existente no se presenta como una automatización de servidor.

Los PDF muy densos conservan el algoritmo de 6.5.5 y pueden necesitar letra pequeña; esta actualización no cambia su legibilidad ni amplía la página. Los enlaces se conservan; no se ha comprobado la disponibilidad externa de todos los vídeos.

## Entrega

HTML y publicar/index.html del ZIP son idénticos. El ZIP incluye el código fuente, respaldo 6.5.5, documentación, esquemas/ejemplos existentes, pruebas y resultados. El despliegue de pruebas usa su espacio separado para no tocar producción. Las copias HTML descargables usan la base normal de la aplicación.
