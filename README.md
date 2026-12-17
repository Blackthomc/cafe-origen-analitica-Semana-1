# Café Origen — Motor de analítica v1.0

Motor académico de análisis de ventas construido con JavaScript y Node.js. Permite revisar la muestra original de Café Origen o generar historiales más grandes para medir cómo crece el trabajo de los algoritmos.

## Requisitos

- Node.js 18 o superior.
- Git (opcional, para el historial de versiones).
- No requiere dependencias externas.

## Instalación y ejecución

```bash
npm test
node src/explorar.js
node src/verificar.js
node src/reporte.js
node src/reporte.js 100000
node src/medir.js
node src/medir-clientes.js
node src/benchmark.js
```

También se pueden usar los comandos `npm run explorar`, `npm run verificar`, `npm run reporte`, `npm run medir` y `npm test`.

## Qué preguntas responde

- ¿Cuánto se vendió y cuántas unidades salieron?
- ¿Cuál fue la venta individual de mayor valor y cuál es el ticket promedio?
- ¿Cuánto se vendió por ciudad y qué productos generaron más ingresos?
- ¿Qué clientes compraron más de una vez?
- ¿Cuál es el producto más frecuente en cada ciudad?
- ¿Qué dos productos suman el valor exacto de una tarjeta regalo?
- ¿Quién fue el primer cliente que compró una sola vez?
- ¿Cuál fue la mejor racha de siete días?
- ¿Cuántas operaciones realizan las funciones al crecer el historial?

## Estructura

- `src/datos.js`: las 12 ventas originales, conservadas tal como fueron entregadas.
- `src/analitica.js`: indicadores, agrupaciones, rankings y funciones instrumentadas.
- `src/generador.js`: generación de ventas aleatorias.
- `src/medir.js`: conteo de operaciones para el MiniReto 5.
- `src/clientes.js`: clientes recurrentes en versión original, Set y Map.
- `src/medir-clientes.js`: medición de las versiones de clientes recurrentes.
- `src/ciudades.js`: comparación de cadena de métodos y recorrido único.
- `src/catalogo.js` y `src/comercial.js`: catálogo, combos y frecuencias.
- `src/ventanas.js`: ventana deslizante y dos punteros.
- `src/reporte.js`: reporte integrado v1.0.
- `src/benchmark.js`: comparación de rendimiento.
- `bitacora.md`: proceso, predicciones, trazas, resultados y conclusiones.
- `RENDIMIENTO.md`: complejidad temporal y espacial, proyecciones y prioridades.

## Datos

La muestra original conserva los valores entregados, incluido el registro con cantidad cero y la ciudad escrita como `medellín`. Los reportes normalizan las ciudades para agruparlas correctamente. Los datos generados son ficticios y sirven para probar el comportamiento con distintos tamaños.

## Decisiones

La versión final usa Set y Map para evitar búsquedas repetidas de clientes. Para el total por ciudad se deja el recorrido único: mantiene el código sencillo y evita arreglos intermedios. Las mediciones pueden variar según el equipo y la carga del sistema.
