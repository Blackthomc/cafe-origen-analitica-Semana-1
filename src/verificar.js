const { ventas } = require("./datos");
const {
  totalVendido, totalVendidoM, unidadesVendidas, unidadesVendidasM,
  ventasPorCiudad, ventasPorCiudadM
} = require("./analitica");

const verificaciones = [
  ["Total vendido", totalVendido(ventas), totalVendidoM(ventas)],
  ["Unidades vendidas", unidadesVendidas(ventas), unidadesVendidasM(ventas)],
  ["Ventas Medellín", ventasPorCiudad(ventas, "Medellín"), ventasPorCiudadM(ventas, "Medellín")]
];

for (const [nombre, ciclo, metodo] of verificaciones) {
  console.log(`${nombre}: ${ciclo === metodo ? "OK" : "DIFERENTE"} (${ciclo} / ${metodo})`);
}
