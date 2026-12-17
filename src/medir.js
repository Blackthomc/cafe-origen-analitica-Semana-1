const { generarVentas } = require("./generador");
const {
  totalVendidoInstrumentado, ventaMayorInstrumentada,
  totalPorCiudadInstrumentado, primeraVenta
} = require("./analitica");

const resultados = [];
for (const n of [100, 1000, 10000, 100000]) {
  const ventas = generarVentas(n);
  const total = { operaciones: 0 };
  const mayor = { operaciones: 0 };
  const ciudad = { operaciones: 0 };
  const constante = { operaciones: 0 };

  totalVendidoInstrumentado(ventas, total);
  ventaMayorInstrumentada(ventas, mayor);
  totalPorCiudadInstrumentado(ventas, ciudad);
  primeraVenta(ventas, constante);

  resultados.push({
    n,
    totalVendido: total.operaciones,
    ventaMayor: mayor.operaciones,
    totalPorCiudad: ciudad.operaciones,
    primeraVenta: constante.operaciones
  });
}
console.log("Predicción: al multiplicar n por 10, las funciones lineales harán cerca de 10 veces más operaciones. primeraVenta se mantiene constante.");
console.table(resultados);
console.log("Clasificación: totalVendido O(n), ventaMayor O(n), totalPorCiudad O(n), primeraVenta O(1).");
