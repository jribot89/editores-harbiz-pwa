# Informe de Editores Harbiz v6.5.8

12 de diciembre de 2026. Publicación de uso autorizada por Juan si las pruebas disponibles resultaban satisfactorias.

## Base y alcance

Se descargó la versión estable publicada 6.5.7 y se comparó con la base: SHA256 b37ad1699b159a565d40982ece00522aa4c953aa20dda5162f374ad481bdd1da. El marcador de GitHub también identifica esa versión. Se conserva como respaldo junto con su service worker.

Se añade un único módulo keyboard-navigation.js de interfaz. No se modificaron los archivos internos programas.html, workouts.html o pdf-workout.js respecto a 6.5.7. La versión visible y el service worker pasan a 6.5.8; las claves y carpetas de almacenamiento anteriores se mantienen.

## Comportamiento implementado

Tab y Mayús+Tab recorren los campos de texto o valores visibles de las tablas, incluidos código/ejercicio y rondas cuando corresponde. Saltan Individual/SS, botones, arrastre y otras acciones auxiliares. Se respeta el orden visual del DOM y solo se utiliza la semana visible en móvil.

El contenido se selecciona al entrar mediante Tab, sin alterar el comportamiento de clic/toque. El foco presenta borde y contorno azul. El desplazamiento contempla columnas/cabeceras fijas para evitar que oculten la casilla.

Alt+Enter (Opción+Intro en Mac) activa la navegación habitual de controles; Escape vuelve al campo o a uno disponible. No se crea una trampa de teclado en los extremos. La ayuda explica y anuncia el modo. Se conservan los listeners originales y el acceso táctil/con ratón.

Las filas y controles nuevos se detectan automáticamente. Se contemplan campos que se recrean al confirmar rondas, recuperar el foco tras ese render y excluir instrucciones de bloques cerrados aunque el navegador devuelva coordenadas para ellas. Los controles numéricos utilizan temporalmente presentación de texto al acceder mediante Tab para permitir selección completa; se mantienen su valor, restricciones y validadores originales y se recupera su tipo al salir. No se dispara un input artificial ni se guarda ningún estado del modo en los borradores.

## Pruebas ejecutadas

Todas las pruebas utilizan datos ficticios. No se ha creado ni asignado ningún entrenamiento en Harbiz ni eliminado un borrador real.

- 24 comprobaciones de interacción en Chromium real, repetidas en escritorio con agente de usuario Mac y móvil táctil emulado con teclado automatizado. Superadas: Tab/Mayús+Tab, orden visible, selección y sustitución, borde azul, Alt+Enter/Escape, Individual/SS por teclado, rondas y continuidad de foco tras recrear filas, nuevas filas/semanas/sesiones, desplazamiento horizontal y vertical (incluida tabla de 15 ejercicios), ausencia de trampa, clic sin selección total, biblioteca con flechas/Enter, offline, Workouts y ausencia de errores JavaScript.
- Exportación real JSON antes/después, con la misma programación, en Programas y Workouts y ambos perfiles: igualdad completa con 6.5.7. El recorrido con Tab sin editar tampoco cambia la instantánea del programa. Superada.
- Regresión del contador y sesiones: recálculo, SS, propagación, duplicación, valores parciales, importación anterior y borradores. Superada.
- PDF reales de Programas y Workouts comparados byte a byte con 6.5.7 para la misma programación: idénticos. Superada.
- Nueve PDF de regresión con SS de 2 a 5 ejercicios, notas extensas y semanas mixtas: fuente uniforme, Sets combinado, geometría y paginación conservados. Superada.
- Actualización real del service worker en servidor local con despliegue simulado 6.5.7 → 6.5.8: Guardar y actualizar conserva borrador, ID original y EQI, caché ajena y recarga offline. Superada.
- Regresión Node: 23 pruebas de validación/bibliotecas, 8 de bloques nativos, 11 de sesiones/calendario y 17 de cálculo de series. Superadas.

Se incluyen las salidas y JSON comparados en verificacion. Los editores y PDF originales se conservan; no se modifica la estructura JSON, los datos de programación ni la conversión a Harbiz.

## Límites de la verificación

No hay acceso a un Mac físico ni a un iPhone/iPad con teclado externo físico en este entorno. Un perfil Mac sobre Chromium no demuestra funcionamiento en macOS real ni Safari/WebKit. Esa validación sigue pendiente; no se da por superada. El atajo usa Alt/Opción+Intro y depende de que el sistema no lo haya reasignado.

No se repitieron operaciones reales de Drive o Harbiz, puesto que esta actualización no cambia sus integraciones. Persisten las limitaciones ya documentadas de sincronización con autorizaciones caducadas o app cerrada. Los borradores reales y las bibliotecas no se utilizan en las pruebas.

## Entrega

El HTML y publicar/index.html del ZIP se generan desde la misma base y se cotejan byte a byte. Se conserva el historial y un respaldo exacto 6.5.7. El ZIP incluye fuente, guía, pruebas y resultados sin datos privados. La publicación de uso responde a la autorización posterior del usuario, condicionada a superar las pruebas disponibles.
