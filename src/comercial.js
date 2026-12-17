function comboRegaloBruta(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === valor) return [catalogo[i], catalogo[j]];
    }
  }
  return null;
}

function comboRegalo(catalogo, valor, traza = null) {
  const vistos = new Map();
  for (const producto of catalogo) {
    const complemento = valor - producto.precio;
    if (traza) traza.push(`${producto.producto}: busco complemento de $${complemento.toLocaleString("es-CO")}.`);
    if (vistos.has(complemento)) return [vistos.get(complemento), producto];
    vistos.set(producto.precio, producto);
  }
  return null;
}

function productoEstrellaPorCiudad(ventas) {
  const conteos = new Map();
  for (const venta of ventas) {
    const ciudad = String(venta.ciudad).trim().toLocaleLowerCase("es-CO");
    if (!conteos.has(ciudad)) conteos.set(ciudad, new Map());
    const productos = conteos.get(ciudad);
    productos.set(venta.producto, (productos.get(venta.producto) || 0) + 1);
  }
  const resultado = {};
  for (const [ciudad, productos] of conteos) {
    let mejor = null;
    let maximo = -1;
    for (const [producto, cantidad] of productos) {
      if (cantidad > maximo) {
        mejor = { producto, apariciones: cantidad };
        maximo = cantidad;
      }
    }
    resultado[ciudad] = mejor;
  }
  return resultado;
}

function primerClienteUnico(ventas) {
  const frecuencias = new Map();
  for (const venta of ventas) frecuencias.set(venta.cliente, (frecuencias.get(venta.cliente) || 0) + 1);
  for (const venta of ventas) if (frecuencias.get(venta.cliente) === 1) return venta.cliente;
  return null;
}

module.exports = { comboRegaloBruta, comboRegalo, productoEstrellaPorCiudad, primerClienteUnico };
