# Informe de rendimiento — Café Origen

## Alcance y método

Las mediciones se generan con Node.js y `performance.now()` o `console.time`. Los datos aleatorios cambian en cada ejecución, por lo que los milisegundos son evidencia de una ejecución concreta, no una garantía para todos los equipos. Las operaciones instrumentadas cuentan visitas y comparaciones según la definición de cada función.

## Complejidad de las funciones

| Función | Qué hace | Tiempo | Espacio adicional | Justificación |
|---|---|---:|---:|---|
| `valorVenta` | Multiplica cantidad por precio | O(1) | O(1) | Operación aritmética directa |
| `totalVendido` | Suma el valor de cada venta | O(n) | O(1) | Un recorrido y un acumulador |
| `unidadesVendidas` | Suma cantidades | O(n) | O(1) | Un recorrido |
| `ventaMayor` | Busca el registro de mayor valor | O(n) | O(1) | Revisa cada registro una vez |
| `ticketPromedio` | Promedia ventas válidas | O(n) | O(1) | Un recorrido y dos acumuladores |
| `ventasPorCiudad` | Suma ventas de una ciudad | O(n) | O(1) | Un recorrido, sin arreglo auxiliar |
| `totalPorCiudad` | Agrupa ingresos por ciudad | O(n) | O(c) | Un Map/objeto con c ciudades |
| `unidadesPorProducto` | Agrupa unidades por producto | O(n) | O(p) | Diccionario de p productos |
| `topProductosPorValor` | Ordena productos por ingresos | O(n + p log p) | O(p) | Agrupa y ordena p productos |
| `totalVendidoInstrumentado` | Suma y cuenta visitas | O(n) | O(1) | Un recorrido |
| `ventaMayorInstrumentada` | Busca máximo y cuenta comparaciones | O(n) | O(1) | Un recorrido |
| `totalPorCiudadInstrumentado` | Agrupa ciudades y cuenta operaciones | O(n) promedio | O(c) | Un recorrido y diccionario |
| `primeraVenta` | Lee el primer registro | O(1) | O(1) | Acceso por índice |
| `clientesRecurrentes` | Compara ventas por parejas | O(n²) a O(n³) peor caso | O(n) | Ciclos anidados y `includes` lineal |
| `clientesRecurrentesSet` | Detecta clientes repetidos | O(n) promedio | O(n) | Set de vistos y Set de repetidos |
| `comprasPorCliente` | Cuenta compras por cliente | O(n) promedio | O(n) | Map de frecuencias |
| `clientesRecurrentesMap` | Devuelve clientes con frecuencia > 1 | O(n) promedio | O(n) | Conteo y filtrado del Map |
| `totalCiudadCadena` | Normaliza, filtra, transforma y suma | O(n) | O(n) | Cuatro recorridos y arreglos intermedios |
| `totalCiudadUnaPasada` | Suma una ciudad en un ciclo | O(n) | O(1) | Un recorrido, sin arreglos intermedios |
| `comboRegaloBruta` | Prueba todos los pares | O(n²) | O(1) | Dos ciclos |
| `comboRegalo` | Busca el complemento con Map | O(n) promedio | O(n) | Una pasada y precios vistos |
| `productoEstrellaPorCiudad` | Cuenta apariciones por ciudad y producto | O(n) promedio | O(n) | Map anidado de frecuencias |
| `primerClienteUnico` | Cuenta y busca el primer cliente único | O(n) promedio | O(n) | Dos recorridos y Map |
| `mejorSemanaBruta` | Recalcula cada bloque | O(nk) | O(1) | Suma k elementos por cada inicio |
| `mejorSemana` | Actualiza una ventana al avanzar | O(n) | O(1) | Cada día entra y sale una vez |
| `parMasCercano` | Ordena y busca pareja con dos punteros | O(n log n) | O(n) | Copia ordenada más recorrido lineal |

## Operaciones instrumentadas

Ejecutar:

```bash
node src/medir.js
```

En una ejecución de referencia, los resultados fueron:

| n | totalVendido | ventaMayor | totalPorCiudad | primeraVenta |
|---:|---:|---:|---:|---:|
| 100 | 100 | 200 | 200 | 1 |
| 1.000 | 1.000 | 2.000 | 2.000 | 1 |
| 10.000 | 10.000 | 20.000 | 20.000 | 1 |
| 100.000 | 100.000 | 200.000 | 200.000 | 1 |

Al multiplicar n por 10, los contadores lineales también se multiplican por 10. `primeraVenta` conserva una operación.

## Clientes recurrentes: medición y proyección

Ejecutar:

```bash
node src/medir-clientes.js
```

El script mide con `console.time` la versión original, Set y Map. La versión original se ejecuta hasta 10.000 ventas para evitar dejar el equipo ocupado durante demasiado tiempo. Las versiones Set y Map llegan a 100.000 ventas.

Para estimar un tamaño mayor se usa la mediana o promedio de varias ejecuciones y la relación observada entre n y tiempo. En la versión cuadrática, si se duplica n, el trabajo teórico se multiplica aproximadamente por cuatro; pasar de 10.000 a 1.000.000 multiplica n por 100 y el término cuadrático por 10.000. Para Set y Map, pasar de 100.000 a 1.000.000 multiplica el trabajo aproximadamente por 10.

## Comparación v0.1 y v1.0

Ejecutar:

```bash
node src/benchmark.js
```

En una ejecución se midió el reporte base v0.1 en 5,035 ms con 10.000 ventas y 28,227 ms con 100.000. El reporte v1.0 completo tardó 8,504 ms y 87,866 ms respectivamente. La versión v1.0 añade análisis comerciales, por lo que no es una comparación de funciones idénticas: ejecuta más trabajo y aun así queda por debajo de cinco segundos con 100.000 ventas.

## Proyección a 1.000.000 de ventas

Para una función lineal, se puede estimar el tiempo multiplicando por 10 el tiempo medido con 100.000 ventas. Para la versión original de clientes recurrentes, la medición de 10.000 ventas fue 358,594 ms. La proyección cuadrática a 100.000 es 35.859 ms (35,86 s) y a 1.000.000 es 3.585.940 ms (59,8 min). Es una proyección basada en el término cuadrático; el `includes` puede empeorar el peor caso. Para Set, la medición de 100.000 fue 21,488 ms y la proyección lineal a 1.000.000 es aproximadamente 214,88 ms. Para Map, 39,679 ms a 100.000 proyectan aproximadamente 396,79 ms a 1.000.000. Son aproximaciones, no garantías.

El reporte v1.0 evita la versión cuadrática de clientes recurrentes y utiliza Set/Map, por lo que sus análisis principales crecen linealmente en promedio. El tiempo total proyectado debe calcularse con la salida de `node src/benchmark.js` en el equipo donde se vaya a desplegar.

| Reporte / función | Medición base | Proyección a 1.000.000 |
|---|---:|---:|
| Reporte base v0.1 | 28,227 ms con 100.000 | 282,270 ms (282,27 s), crecimiento lineal estimado |
| Reporte completo v1.0 | 87,866 ms con 100.000 | 878,660 ms (878,66 s), crecimiento lineal estimado |
| Clientes recurrentes con Set | 21,488 ms con 100.000 | 214,880 ms (214,88 s) |
| Clientes recurrentes con Map | 39,679 ms con 100.000 | 396,790 ms (396,79 s) |
| Clientes recurrentes original | 358,594 ms con 10.000 | 3.585.940 ms (59,8 min), proyección cuadrática mínima |

La proyección del reporte completo es una aproximación conservadora de escalado lineal usando el tiempo de 100.000 registros. El reporte incluye agrupaciones y ordenamientos sobre catálogos pequeños; el comportamiento real puede variar con la cardinalidad de clientes y productos.

## Riesgos, de mayor a menor

1. `clientesRecurrentes` original: comparación por parejas y búsquedas con `includes`; riesgo cuadrático o cúbico en el peor caso.
2. `comboRegaloBruta`: prueba todos los pares; cuadrático, aunque el catálogo actual es pequeño.
3. `mejorSemanaBruta`: repite sumas para cada ventana; O(nk).
4. `topProductosPorValor` y `parMasCercano`: ordenan; O(n log n) respecto al número de elementos que ordenan.
5. Funciones lineales con Map/Set: crecen proporcionalmente al historial y requieren memoria adicional.
6. `primeraVenta`: acceso directo, O(1).

## Plan de optimización

La prioridad es retirar `clientesRecurrentes` del camino del reporte. El trabajo repetido es comparar una venta con muchas otras para averiguar si el cliente ya apareció. En lugar de buscar otra vez, se guarda cada código de cliente en un Set; si ya está, se registra como recurrente. La alternativa con Map guarda el número de compras. Así se cambia tiempo cuadrático por tiempo lineal promedio, a cambio de memoria O(n).

## Evidencia de ejecución

Las tablas de tiempos se obtuvieron ejecutando `node src/medir-clientes.js` y `node src/benchmark.js` en el entorno de construcción. Los tiempos pueden variar en otro computador; los comandos permiten repetir las mediciones.
