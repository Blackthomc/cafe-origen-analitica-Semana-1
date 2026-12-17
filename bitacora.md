# Bitácora — Café Origen

## Día 1 — Base del motor (MiniRetos 1 al 4)

### MiniReto 1: conocer los datos

Cada objeto representa una venta. Sus propiedades son:

| Propiedad | Tipo | Significado |
|---|---|---|
| id | number | Identificador de la venta |
| fecha | string | Día de la compra en formato AAAA-MM-DD |
| cliente | string | Código del cliente |
| producto | string | Nombre del producto |
| ciudad | string | Ciudad registrada |
| cantidad | number | Unidades compradas |
| precio | number | Precio unitario en pesos |

Casos de calidad detectados:
- La ciudad del registro 5 aparece como `medellín`; la normalizo al comparar para que no quede como otra ciudad.
- La venta 8 tiene cantidad cero; se conserva en la fuente, pero no cuenta como compra válida para el ticket promedio.
- Hay clientes repetidos, lo cual es normal porque una persona puede comprar varias veces. Se usa el código de cliente para reconocerlos.
- El arreglo conserva los datos originales; la normalización se aplica al análisis, no modifica la fuente.

### MiniReto 2: indicadores con ciclos

Plan de trabajo:
- `valorVenta`: multiplicar cantidad por precio.
- `totalVendido`: recorrer ventas y acumular cada valor.
- `unidadesVendidas`: recorrer y sumar cantidades.
- `ventaMayor`: recorrer y conservar el registro con mayor valor de venta.
- `ticketPromedio`: sumar solo ventas con cantidad mayor que cero y dividir entre el número de ventas válidas.
- `ventasPorCiudad`: normalizar ciudad buscada y ciudad de cada registro antes de comparar.

Resultados comprobados:
- Total vendido: $985.000.
- Medellín, incluyendo la escritura en minúscula: $261.000.
- `ventaMayor([])` devuelve `null`; los acumuladores de arreglos vacíos devuelven cero.

### MiniReto 3: métodos y agrupaciones

Se agregaron versiones con `map`, `filter` y `reduce`, y se compararon con las versiones de ciclos. `verificar.js` debe mostrar OK para cada par. Los nombres de ciudad se normalizan antes de agrupar. El ranking ordena una copia, así que no cambia el arreglo original.

### MiniReto 4: reporte v0.1

El primer reporte reúne resumen general, ventas por ciudad, unidades por producto y top tres por valor. Se agregaron resúmenes de un día con ventas y otro sin ventas. El día sin registros muestra ceros y no produce `NaN`.

---

## Día 2 — Medición y diagnóstico (MiniRetos 5 al 8)

### MiniReto 5: ¿cuánto cuesta cada reporte?

Se creó un generador que produce exactamente n registros con la misma estructura de la muestra. Los clientes, productos, ciudades y cantidades se eligen al azar. El precio corresponde al producto elegido.

Predicción escrita antes de medir:
- `totalVendido`: si n se multiplica por 10, las visitas se multiplican por 10.
- `ventaMayor`: se visita cada venta y se compara su valor; espero cerca de 10 veces más operaciones.
- `totalPorCiudad`: recorre las ventas una vez y acumula por ciudad; espero cerca de 10 veces más operaciones.
- `primeraVenta`: solo consulta el primer elemento; espero el mismo número de operaciones.

La instrumentación cuenta una operación por visita en `totalVendido`; en `ventaMayor` cuenta visita y comparación; en `totalPorCiudad` cuenta visita y normalización. Por eso los contadores no tienen por qué ser iguales entre funciones, pero sí permiten observar cómo crecen.

Clasificación:
- `totalVendido`: O(n), un recorrido.
- `ventaMayor`: O(n), un recorrido con una comparación por registro.
- `totalPorCiudad`: O(n), un recorrido y acceso promedio constante al diccionario.
- `primeraVenta`: O(1), no depende del tamaño del arreglo.

### MiniReto 6: clientes recurrentes

La versión inicial compara cada venta con las que vienen después. Con cinco ventas, las parejas revisadas son: (1,2), (1,3), (1,4), (1,5), (2,3), (2,4), (2,5), (3,4), (3,5), (4,5): 10 comparaciones.

En general, los pares son n(n-1)/2, por lo que el ciclo doble es O(n²). Hay además un costo oculto: `includes` busca en el arreglo de recurrentes. Si este arreglo crece con n, esa búsqueda puede costar O(n), y el peor caso teórico de toda la función puede llegar a O(n³). El problema principal ya aparece con las comparaciones por parejas.

Se mide con `console.time` y `console.timeEnd` para tamaños crecientes. Las estimaciones para tamaños mayores se calculan usando la razón entre el tiempo medido y n², no como una promesa exacta: el equipo, la carga y el azar afectan el resultado.

Conclusión para la gerente: el reporte compara muchas ventas entre sí para descubrir si pertenecen al mismo cliente. Cuando el historial crece, también crece muchísimo la cantidad de comparaciones. No es que el computador esté fallando; el método hace trabajo repetido que podemos evitar.

### MiniReto 7: tiempo y memoria

`totalCiudadCadena` usa cuatro recorridos completos: map, filter, map y reduce. Crea tres arreglos intermedios: el primer map, el filter y el segundo map. Su tiempo es O(4n), que se simplifica a O(n), y su espacio adicional es O(n).

`totalCiudadUnaPasada` visita cada venta una vez y no crea arreglos intermedios: tiempo O(n), espacio adicional O(1).

Se deja la versión de una pasada para el motor porque entrega el mismo total con menos recorridos y menos memoria. La cadena puede ser expresiva, pero en este caso el historial puede ser grande y el recorrido único es sencillo de mantener.

Complejidad espacial de las funciones principales:
- O(1): `valorVenta`, `totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio`, `ventasPorCiudad`, `primeraVenta` y `totalCiudadUnaPasada`.
- O(c): `totalPorCiudad`, donde c es el número de ciudades distintas.
- O(p): `unidadesPorProducto` y `topProductosPorValor`, donde p es el número de productos distintos; el ranking además crea una lista para ordenar.
- O(n): `totalCiudadCadena`, `clientesRecurrentesSet`, `clientesRecurrentesMap`, `productoEstrellaPorCiudad` y `primerClienteUnico`, por sus estructuras auxiliares.
- La versión original de clientes recurrentes puede crecer aún más por el arreglo de recurrentes y sus búsquedas repetidas.

### MiniReto 8: informe v0.2

El detalle de complejidad, mediciones, proyecciones y riesgos queda en `RENDIMIENTO.md`. El mayor riesgo es la versión original de clientes recurrentes, porque compara pares de ventas y además consulta `includes`. El plan es guardar los clientes ya vistos en una estructura de búsqueda directa y contar repeticiones sin volver a comparar el historial completo.

Revisión entre compañeros: no se recibió una observación real de un compañero en esta sesión. Para no inventar una revisión, queda pendiente solicitarla y registrar aquí la observación recibida y la respuesta.

---

## Día 3 — Optimización e integración (MiniRetos 9 al 12)

### MiniReto 9: clientes recurrentes con Set y Map

Método aplicado:
1. Entender: entra una lista de ventas y sale una lista de códigos de clientes con más de una compra.
2. Ejemplos: lista vacía devuelve []; un solo cliente una vez no es recurrente; dos ventas del mismo cliente sí lo son.
3. Fuerza bruta: comparar pares; O(n²), con el costo adicional de `includes`.
4. Optimizar: guardar clientes vistos en un Set y clientes repetidos en otro Set; como alternativa, contar compras con Map.
5. Implementar: `clientesRecurrentesSet` y `clientesRecurrentesMap`.
6. Probar: comparar los resultados ordenados con la versión original en la muestra y con datos generados.

Set y Map usan memoria O(n) en el peor caso, pero evitan el trabajo cuadrático. Sus operaciones de búsqueda e inserción son O(1) promedio, por eso el recorrido total es O(n) promedio.

### MiniReto 10: combos y frecuencias

`comboRegaloBruta` prueba todos los pares y es O(n²). `comboRegalo` guarda precios vistos en un Map y busca el complemento en cada paso: O(n) promedio y O(n) espacio.

Traza para $87.000:
- Origen Nariño $26.000: busco $61.000; todavía no está.
- Origen Huila $42.000: busco $45.000; todavía no está.
- Origen Sierra $45.000: busco $42.000; ya apareció Origen Huila.
- Resultado: Origen Huila 500 g + Origen Sierra 500 g.

`productoEstrellaPorCiudad` cuenta apariciones por ciudad y producto con Map. Si hay empate, conserva el producto que apareció primero en los datos. `primerClienteUnico` cuenta clientes en un primer recorrido y encuentra el primero con frecuencia uno en el segundo. Las tres soluciones son O(n) promedio; las estructuras auxiliares usan O(n) espacio.

### MiniReto 11: mejor semana y presupuesto

La versión por fuerza bruta vuelve a sumar cada bloque: O(nk), que para k proporcional a n puede ser O(n²). La ventana deslizante suma la primera ventana y después solo suma el valor que entra y resta el que sale: O(n).

Los primeros bloques de siete días de septiembre son:
- Días 1–7: 3.230 miles.
- Días 2–8: 3.210 miles.
- Días 3–9: 3.090 miles.

`parMasCercano` ordena una copia por precio y usa dos punteros. El ordenamiento cuesta O(n log n) y el recorrido O(n), por lo que el total es O(n log n). Nunca modifica el catálogo original.

### MiniReto 12: lanzamiento v1.0

El reporte final integra indicadores, ciudades, productos, clientes recurrentes, producto estrella, combo de regalo, primer cliente de compra única y mejor semana. Acepta un número de ventas como argumento, por ejemplo `node src/reporte.js 100000`.

La documentación del producto está en `README.md`; las mediciones y el análisis de complejidad están en `RENDIMIENTO.md`. Se ejecutaron las pruebas automatizadas antes de empaquetar.

## Cierre

Durante la semana se pasó de revisar una muestra pequeña a construir un motor que puede generar y analizar historiales grandes. La estrategia fue empezar con soluciones fáciles de seguir, medir su crecimiento, localizar el trabajo repetido y reemplazarlo por estructuras o técnicas adecuadas: Set, Map, ventana deslizante y dos punteros.


### Mediciones registradas en esta ejecución

En `node src/medir.js` los contadores fueron exactos:

| n | totalVendido | ventaMayor | totalPorCiudad | primeraVenta |
|---:|---:|---:|---:|---:|
| 100 | 100 | 200 | 200 | 1 |
| 1.000 | 1.000 | 2.000 | 2.000 | 1 |
| 10.000 | 10.000 | 20.000 | 20.000 | 1 |
| 100.000 | 100.000 | 200.000 | 200.000 | 1 |

En una ejecución de `node src/medir-clientes.js`, los tiempos fueron:

| n | Original | Set | Map |
|---:|---:|---:|---:|
| 1.000 | 5,147 ms | 0,423 ms | 1,619 ms |
| 10.000 | 358,594 ms | 3,821 ms | 7,580 ms |
| 100.000 | No ejecutada | 21,488 ms | 39,679 ms |

La versión original pasó de 5,147 ms a 358,594 ms cuando n se multiplicó por 10: creció unas 69,7 veces en esta ejecución. La medición no sigue exactamente el factor teórico porque también interviene `includes`, el contenido aleatorio y el motor de JavaScript. Para 100.000 ventas no se ejecutó la versión original: la proyección cuadrática desde 10.000 ventas es aproximadamente 35,86 segundos. Para 1.000.000, la proyección cuadrática desde 10.000 ventas es aproximadamente 3.585,94 segundos (59,8 minutos). Como `includes` puede añadir otro recorrido, el peor caso podría ser todavía más costoso.

Las versiones optimizadas sí procesaron 100.000 ventas: Set tardó 21,488 ms y Map 39,679 ms en esta ejecución.

En `node src/benchmark.js`, el reporte base v0.1 tardó 5,035 ms con 10.000 ventas y 28,227 ms con 100.000. El reporte v1.0 completo tardó 8,504 ms y 87,866 ms respectivamente. v1.0 incluye más análisis, así que el tiempo mayor no significa que la optimización haya empeorado; se están ejecutando más funciones.
