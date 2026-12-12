# Guía v6.5.7 · Contador de series

En Programas, cada cabecera semanal muestra su total sobre Series, independiente para cada sesión. En Workouts, aparece sobre Series; en la vista móvil, donde el encabezado tabular está oculto, aparece sobre las tarjetas de ejercicios.

No hay nada que activar ni guardar: se recalcula al editar series o rondas, cambiar Individual/SS, añadir/eliminar ejercicios o semanas, duplicar sesiones, propagar cambios, vaciar la programación y abrir JSON o borradores.

- Individuales: número entero no negativo en Series; los espacios exteriores se ignoran.
- SS: rondas × ejercicios activos de ese bloque en esa semana. Las series individuales que quedan guardadas no se suman otra vez.
- Ejercicio activo: tiene nombre y algún campo de carga/instrucciones de esa semana, conforme al criterio ya utilizado por la aplicación.
- Series vacías: cero. Filas sin ejercicio, encabezados de bloque y semanas con todos sus campos vacíos: cero.
- Valores como 3–4, 3+2, 3x8, decimales, tiempos o enteros fuera del rango seguro no se convierten. Se muestra «N series · parcial» y el indicador enumera en su descripción las filas pendientes de interpretar. No se altera el valor original.
- Una agrupación antigua pendiente de conversión mantiene su aviso y el volumen se marca parcial para no inventar una equivalencia.

El total solo existe en el DOM de la interfaz. No se guarda en borradores, no se exporta como JSON ni PDF y no se envía a Harbiz. Las metodologías y anotaciones permanecen literales.

Actualiza con «Guardar y actualizar», sin borrar datos del navegador. Se conservan las claves anteriores, los borradores, las bibliotecas y la sincronización. Pruebas y producción continúan usando espacios separados.
