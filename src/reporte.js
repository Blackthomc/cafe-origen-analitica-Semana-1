const { ventas: ventasBase } = require("./datos");
const { generarVentas } = require("./generador");
const {
  totalVendido, unidadesVendidas, ventaMayor, ticketPromedio,
  totalPorCiudad, unidadesPorProducto, topProductosPorValor, ventasDelDia
} = require("./analitica");
const { clientesRecurrentesSet } = require("./clientes");
const { productoEstrellaPorCiudad, comboRegalo, primerClienteUnico } = require("./comercial");
const { catalogo } = require("./catalogo");
const { mejorSemana } = require("./ventanas");

const argumento = process.argv[2];
const ventas = argumento === undefined ? ventasBase : generarVentas(Number(argumento));
const pesos = valor => `$${valor.toLocaleString("es-CO", { maximumFractionDigits: 0 })}`;

console.log("\n==============================================");
console.log("          CAFÉ ORIGEN | ANALÍTICA v1.0");
console.log("==============================================");
console.log(`Registros analizados: ${ventas.length.toLocaleString("es-CO")}`);

console.log("\nRESUMEN GENERAL");
console.table([{
  ventas: ventas.length,
  unidades: unidadesVendidas(ventas),
  ingresos: pesos(totalVendido(ventas)),
  ticketPromedio: pesos(ticketPromedio(ventas)),
  ventaMayor: ventaMayor(ventas) ? pesos(ventaMayor(ventas).cantidad * ventaMayor(ventas).precio) : pesos(0)
}]);

console.log("\nVENTAS POR CIUDAD");
console.table(Object.entries(totalPorCiudad(ventas)).map(([ciudad, total]) => ({ ciudad, total: pesos(total) })));

console.log("\nUNIDADES POR PRODUCTO");
console.table(Object.entries(unidadesPorProducto(ventas)).map(([producto, unidades]) => ({ producto, unidades })));

console.log("\nTOP 3 PRODUCTOS POR VALOR");
console.table(topProductosPorValor(ventas, 3).map(p => ({ producto: p.producto, valor: pesos(p.total) })));

console.log("\nCLIENTES RECURRENTES");
const recurrentes = clientesRecurrentesSet(ventas);
console.log(`Clientes con más de una compra: ${recurrentes.length}`);
console.log(recurrentes.slice(0, 20).join(", ") || "No hay clientes recurrentes.");

console.log("\nPRODUCTO ESTRELLA POR CIUDAD");
console.table(Object.entries(productoEstrellaPorCiudad(ventas)).map(([ciudad, dato]) => ({
  ciudad, producto: dato.producto, apariciones: dato.apariciones
})));

console.log("\nCOMBO DE REGALO DE $87.000");
const combo = comboRegalo(catalogo, 87000);
console.log(combo ? combo.map(p => p.producto).join(" + ") : "No hay combinación exacta.");

console.log("\nPRIMER CLIENTE CON UNA SOLA COMPRA");
console.log(primerClienteUnico(ventas) || "No hay clientes con una sola compra.");

console.log("\nMEJOR SEMANA (7 DÍAS CONSECUTIVOS)");
const diarios = new Map();
for (const venta of ventas) diarios.set(venta.fecha, (diarios.get(venta.fecha) || 0) + venta.cantidad * venta.precio);
const calendario = Array.from({ length: 30 }, (_, i) => {
  const fecha = `2026-09-${String(i + 1).padStart(2, "0")}`;
  return { fecha, total: diarios.get(fecha) || 0 };
});
const resultado = mejorSemana(calendario.map(d => d.total), 7);
console.log(`Inicio: ${calendario[resultado.inicio].fecha} | Total: ${pesos(resultado.total)}`);

if (argumento === undefined) {
  console.log("\nRESUMEN DE DÍAS DE LA MUESTRA");
  console.table([
    ventasDelDia(ventasBase, "2026-09-01"),
    ventasDelDia(ventasBase, "2026-09-30")
  ]);
}
