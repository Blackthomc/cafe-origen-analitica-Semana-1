const { generarVentas } = require("./generador");
const { totalVendido, unidadesVendidas, totalPorCiudad, topProductosPorValor } = require("./analitica");
const { clientesRecurrentesSet } = require("./clientes");
const { productoEstrellaPorCiudad, primerClienteUnico } = require("./comercial");

function medir(fn, datos) {
  const inicio = performance.now();
  fn(datos);
  return Number((performance.now() - inicio).toFixed(3));
}

function reporteBaseV01(ventas) {
  return {
    total: totalVendido(ventas),
    unidades: unidadesVendidas(ventas),
    ciudades: totalPorCiudad(ventas),
    top: topProductosPorValor(ventas, 3)
  };
}

function reporteOptimizadoV10(ventas) {
  return {
    total: totalVendido(ventas),
    unidades: unidadesVendidas(ventas),
    ciudades: totalPorCiudad(ventas),
    top: topProductosPorValor(ventas, 3),
    recurrentes: clientesRecurrentesSet(ventas),
    estrellas: productoEstrellaPorCiudad(ventas),
    primerUnico: primerClienteUnico(ventas)
  };
}

const filas = [];
for (const n of [10000, 100000]) {
  const ventas = generarVentas(n);
  filas.push({
    ventas: n,
    reporteV01_ms: medir(reporteBaseV01, ventas),
    reporteV10_ms: medir(reporteOptimizadoV10, ventas)
  });
}
console.table(filas);
console.log("La comparación usa el mismo conjunto de datos. v1.0 incluye además los análisis comerciales nuevos, por lo que no es una comparación de funciones idénticas.");
