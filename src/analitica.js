function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

function normalizar(texto) {
  return String(texto ?? "").trim().toLocaleLowerCase("es-CO");
}

function totalVendido(ventas) {
  let total = 0;
  for (const venta of ventas) total += valorVenta(venta);
  return total;
}

function unidadesVendidas(ventas) {
  let total = 0;
  for (const venta of ventas) total += venta.cantidad;
  return total;
}

function ventaMayor(ventas) {
  if (!ventas.length) return null;
  let mayor = null;
  let valorMayor = -Infinity;
  for (const venta of ventas) {
    const valor = valorVenta(venta);
    if (valor > valorMayor) {
      valorMayor = valor;
      mayor = venta;
    }
  }
  return mayor;
}

function ticketPromedio(ventas) {
  let total = 0;
  let validas = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
      validas++;
    }
  }
  return validas ? total / validas : 0;
}

function ventasPorCiudad(ventas, ciudad) {
  const objetivo = normalizar(ciudad);
  let total = 0;
  for (const venta of ventas) {
    if (normalizar(venta.ciudad) === objetivo) total += valorVenta(venta);
  }
  return total;
}

function ventasDelDia(ventas, fecha) {
  const filtradas = ventas.filter(v => v.fecha === fecha);
  return {
    fecha,
    cantidadVentas: filtradas.length,
    total: totalVendido(filtradas),
    unidades: unidadesVendidas(filtradas)
  };
}

function totalVendidoM(ventas) {
  return ventas.map(valorVenta).reduce((a, b) => a + b, 0);
}

function unidadesVendidasM(ventas) {
  return ventas.map(v => v.cantidad).reduce((a, b) => a + b, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
  const objetivo = normalizar(ciudad);
  return ventas
    .filter(v => normalizar(v.ciudad) === objetivo)
    .map(valorVenta)
    .reduce((a, b) => a + b, 0);
}

function totalPorCiudad(ventas) {
  const totales = {};
  for (const venta of ventas) {
    const ciudad = normalizar(venta.ciudad);
    if (!ciudad) continue;
    totales[ciudad] = (totales[ciudad] || 0) + valorVenta(venta);
  }
  return totales;
}

function unidadesPorProducto(ventas) {
  const unidades = {};
  for (const venta of ventas) {
    unidades[venta.producto] = (unidades[venta.producto] || 0) + venta.cantidad;
  }
  return unidades;
}

function topProductosPorValor(ventas, k = 3) {
  const totales = {};
  for (const venta of ventas) {
    totales[venta.producto] = (totales[venta.producto] || 0) + valorVenta(venta);
  }
  return Object.entries(totales)
    .map(([producto, total]) => ({ producto, total }))
    .sort((a, b) => b.total - a.total)
    .slice(0, k);
}

function totalVendidoInstrumentado(ventas, contador) {
  let total = 0;
  for (const venta of ventas) {
    contador.operaciones++;
    total += valorVenta(venta);
  }
  return total;
}

function ventaMayorInstrumentada(ventas, contador) {
  if (!ventas.length) return null;
  let mayor = null;
  let valorMayor = -Infinity;
  for (const venta of ventas) {
    contador.operaciones++;
    const valor = valorVenta(venta);
    contador.operaciones++;
    if (valor > valorMayor) {
      mayor = venta;
      valorMayor = valor;
    }
  }
  return mayor;
}

function totalPorCiudadInstrumentado(ventas, contador, ciudadBuscada = null) {
  const totales = {};
  const objetivo = ciudadBuscada === null ? null : normalizar(ciudadBuscada);
  for (const venta of ventas) {
    contador.operaciones++;
    const ciudad = normalizar(venta.ciudad);
    contador.operaciones++;
    if (objetivo !== null) {
      if (ciudad === objetivo) {
        contador.operaciones++;
        totales[ciudad] = (totales[ciudad] || 0) + valorVenta(venta);
      }
    } else {
      totales[ciudad] = (totales[ciudad] || 0) + valorVenta(venta);
    }
  }
  return objetivo === null ? totales : (totales[objetivo] || 0);
}

function primeraVenta(ventas, contador = null) {
  if (contador) contador.operaciones++;
  return ventas.length ? ventas[0] : null;
}

module.exports = {
  valorVenta, normalizar, totalVendido, unidadesVendidas, ventaMayor, ticketPromedio,
  ventasPorCiudad, ventasDelDia, totalVendidoM, unidadesVendidasM, ventasPorCiudadM,
  totalPorCiudad, unidadesPorProducto, topProductosPorValor,
  totalVendidoInstrumentado, ventaMayorInstrumentada, totalPorCiudadInstrumentado, primeraVenta
};
