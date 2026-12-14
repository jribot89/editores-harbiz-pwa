# Identidad visual reutilizable — Editores Harbiz v6.10.0

La fuente de ejecución es `HarbizVisual610` en `desarrollo/visual.js`, incrustada en el HTML. El editor y el PDF consultan el mismo objeto; esta tabla se genera de esa fuente y no es una segunda configuración de ejecución.

| Uso | Color |
| --- | --- |
| Fondo | #09090B |
| Paneles | #202024 |
| Texto | #F5F5F5 |
| Texto secundario | #A1A1AA |
| Acción | #5685ED |
| Confirmación | #00D99A |
| Advertencia | #E5C84B |

## Bloques

Reconocer `^[A-Z]\d+$`, ignorando mayúsculas/minúsculas y espacios exteriores; normalizar el código a mayúsculas. Contar los ejercicios de cada letra dentro de la sesión visible. Con dos o más, mostrar la línea del color fijo de su letra. Con uno, no mostrar línea. Mantener siempre el código textual, pues el color no es la única identificación.

Línea de 4 px dentro del borde izquierdo de la primera celda en el editor y 3 pt en PDF. No modifica anchura de columnas ni colorea la fila completa. Las filas consecutivas comparten continuidad visual; las separadas conservan su color. Añadir, eliminar, copiar, mover o renombrar un código recalcula la agrupación. El color es independiente de Individual/SS/Circuito y no cambia el JSON de entrenamiento.

| Bloque | Color |
| --- | --- |
| A | #A78BFA |
| B | #38BDF8 |
| C | #2DD4BF |
| D | #E5C84B |
| E | #FB7185 |
| F | #818CF8 |
| G | #84CC16 |
| H | #F59E0B |
| I | #F472B6 |
| J | #60A5FA |
| K | #34D399 |
| L | #FB923C |
| M | #C084FC |
| N | #22D3EE |
| O | #F87171 |
| P | #A3E635 |
| Q | #E879F9 |
| R | #94A3B8 |
| S | #D4A574 |
| T | #4ADE80 |
| U | #7DD3FC |
| V | #FDA4AF |
| W | #C4B5FD |
| X | #BEF264 |
| Y | #FDBA74 |
| Z | #CBD5E1 |

## Reutilización futura

Aplicar estas reglas a las vistas del preparador, consulta de sesiones, tarjetas de ejercicios del cliente y PDF. Cada tarjeta puede conservar una línea de su bloque sin acoplarse a la superserie técnica de Harbiz. Mantener contraste, foco visible y código textual en pantallas táctiles y con teclado. Esta entrega no desarrolla una aplicación de clientes independiente.
