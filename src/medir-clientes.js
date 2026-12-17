const { generarVentas } = require("./generador");
const { clientesRecurrentes, clientesRecurrentesSet, clientesRecurrentesMap } = require("./clientes");

function medir(nombre, fn, ventas) {
  const etiqueta = `${nombre} - ${ventas.length}`;
  console.time(etiqueta);
  const resultado = fn(ventas);
  console.timeEnd(etiqueta);
  return resultado.length;
}

const resultados = [];
for (const n of [1000, 10000, 100000]) {
  const ventas = generarVentas(n);
  const fila = { n };
  fila.set = medir("Set", clientesRecurrentesSet, ventas);
  fila.map = medir("Map", clientesRecurrentesMap, ventas);
  if (n <= 10000) fila.original = medir("Original", clientesRecurrentes, ventas);
  resultados.push(fila);
}
console.table(resultados);
console.log("La versión original compara pares; Set y Map recorren una vez y usan memoria adicional para registrar clientes.");
