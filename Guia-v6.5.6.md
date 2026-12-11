# Guía de Editores Harbiz v6.5.6

## Abrir, editar y exportar

Programas: Nuevo programa, Abrir programa, Mis borradores, Guardar borrador, Exportar JSON y Exportar PDF. Workouts ofrece las mismas acciones para un workout. Abrir acepta únicamente JSON del editor correspondiente, también si ha sido generado por ChatGPT conforme al contrato documentado. Arrastrar JSON y la apertura mediante el sistema conservan la detección del editor.

La biblioteca sigue en Ejercicios. Insertar workouts guardados y reutilizar semanas/sesiones se encuentran en Herramientas de edición. Todos los controles de programación y agrupación permanecen.

Las comprobaciones se ejecutan al abrir JSON o borrador y antes de exportar. Los indicadores permiten resolver ejercicios y consultar rutas de los errores. Un ID original válido tiene prioridad; si falta el ID y existe un único nombre exactamente igual se recupera su ID sin cambiar el ejercicio. Un ID desconocido, un nombre no encontrado o varias coincidencias requieren selección manual. No se inventan IDs. La biblioteca debe estar disponible para verificar la compatibilidad.

Un borrador incompleto puede guardarse; los errores de compatibilidad impiden la exportación destinada a Harbiz. Las advertencias pueden aceptarse. Importar o exportar nunca crea ni asigna un entrenamiento.

## Drive: migración y papelera

Al conectar Google se solicitará también `drive.file`. El acceso a las bibliotecas continúa siendo de solo lectura. El permiso nuevo permite crear y gestionar los archivos de borradores creados por esta aplicación.

La app crea una carpeta privada normal llamada «Editores Harbiz · Mis borradores» (en el entorno de pruebas, «Editores Harbiz · Borradores de pruebas»). Copia las revisiones antiguas de appDataFolder y verifica su contenido antes de utilizarlas. Las copias antiguas permanecen como respaldo, puesto que Google no permite enviarlas a la papelera ni moverlas entre espacios. No se borran permanentemente.

Mis borradores muestra una sola entrada por identidad/revisión. Borradores distintos con el mismo nombre se conservan; los conflictos entre dispositivos se muestran por separado para no perder información.

Para eliminar, pulsa la papelera individual o marca varios borradores y utiliza Eliminar seleccionados. Seleccionar todos afecta a todos los resultados de la búsqueda, incluidas otras páginas. La confirmación enumera los afectados. Se elimina su copia local y se envían a la papelera las revisiones migradas a la carpeta normal, conservando una marca sincronizada que impide su reaparición. No se eliminan carpetas ni elementos de Harbiz.

Sin conexión, la eliminación se registra localmente y queda pendiente. Al recuperar la conexión, con Google autorizado, se ejecuta y se comprueba la respuesta de Drive. Si falla, el estado indica el error y vuelve a intentarlo. El borrador activo eliminado se cierra; sus guardados automáticos atrasados no pueden recrearlo.

La marca de eliminación permanece en la carpeta para impedir que otro dispositivo antiguo recupere el respaldo oculto. No la borres manualmente. Para recuperar un borrador de la papelera de Google, restaura/descarga su JSON e impórtalo como una copia nueva. No utilices simultáneamente versiones anteriores que ignoran estas marcas.

En pruebas se conserva el espacio `harbiz-test65` de versiones anteriores y se utiliza una carpeta separada: no se migran ni eliminan borradores de producción. La promoción a producción requiere aprobación y utilizará la base normal preservada.

## Actualización y funcionamiento sin conexión

Usa «Nueva versión disponible · Guardar y actualizar»: primero guarda las instantáneas locales y después solicita el cambio de service worker. Se conservan las claves e IndexedDB anteriores. Las bibliotecas privadas y los borradores nunca se incluyen en la caché pública del shell.

La sincronización requiere conexión y una autorización Google vigente. La aplicación no puede ejecutar acciones de Drive si iOS o macOS la tienen cerrada ni renovar una autorización caducada sin intervención. La comprobación de las 05:00 Madrid se mantiene cuando la app está activa y autorizada.

## PDF y versiones anteriores

Se conserva la combinación vertical de Sets con SS y rondas, el tamaño uniforme, Reps y Rec separados, colores corporativos, enlaces, planning y páginas. Las expresiones como `2x8 1x6(12)EQI` permanecen literales en los datos.

Los JSON anteriores siguen admitidos. Las agrupaciones antiguas incompatibles requieren la revisión ya existente y conservan el original. No se altera el contrato de Harbiz ni se crean entrenamientos durante la revisión.
