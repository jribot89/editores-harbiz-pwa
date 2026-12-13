# Configuración de la candidata v6.6.0

Se reutiliza Configuración → ID de cliente OAuth de la app. El ID de cliente es público; nunca introduzcas un secreto de cliente ni un token. La sesión se autoriza con la cuenta laboral propietaria del archivo ancla existente.

Drive no funciona desde file://. Para probar en Mac con Python instalado, abre Terminal en esta carpeta y ejecuta `python3 -m http.server 8765`; después abre http://localhost:8765. No expongas ese servidor a Internet. Para iPhone, utiliza un despliegue HTTPS de pruebas autorizado, separado de la versión de uso.

La candidata apunta a la carpeta existente Plantillas Workouts. No cambia carpetas de clientes ni crea otra carpeta de plantillas. Los alcances de autorización siguen siendo los existentes; la escritura real sobre la carpeta y ETag/If-Match necesitan validación.

Clientes y ejercicios mantienen sus ID de archivo de Drive configurados y solo se actualizan manualmente. Las comprobaciones automáticas se limitan a borradores y plantillas. Consulta la guía y el informe antes de conectar datos reales.
