const { normalizar, valorVenta } = require("./analitica");

function totalCiudadCadena(ventas, ciudad) {
  const objetivo = normalizar(ciudad);
  return ventas
    .map(v => ({ ...v, ciudadNormalizada: normalizar(v.ciudad) }))
    .filter(v => v.ciudadNormalizada === objetivo)
    .map(valorVenta)
    .reduce((total, valor) => total + valor, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
  const objetivo = normalizar(ciudad);
  let total = 0;
  for (const venta of ventas) {
    if (normalizar(venta.ciudad) === objetivo) total += valorVenta(venta);
  }
  return total;
}

module.exports = { totalCiudadCadena, totalCiudadUnaPasada };
