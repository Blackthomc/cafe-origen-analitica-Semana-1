function clientesRecurrentes(ventas) {
  const recurrentes = [];
  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (ventas[i].cliente === ventas[j].cliente && !recurrentes.includes(ventas[i].cliente)) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }
  return recurrentes;
}

function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();
  for (const venta of ventas) {
    if (vistos.has(venta.cliente)) recurrentes.add(venta.cliente);
    else vistos.add(venta.cliente);
  }
  return [...recurrentes];
}

function comprasPorCliente(ventas) {
  const compras = new Map();
  for (const venta of ventas) compras.set(venta.cliente, (compras.get(venta.cliente) || 0) + 1);
  return compras;
}

function clientesRecurrentesMap(ventas) {
  return [...comprasPorCliente(ventas)]
    .filter(([, cantidad]) => cantidad > 1)
    .map(([cliente]) => cliente);
}

module.exports = { clientesRecurrentes, clientesRecurrentesSet, comprasPorCliente, clientesRecurrentesMap };
