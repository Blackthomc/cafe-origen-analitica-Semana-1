const PRODUCTOS = [
  { producto: "Origen Nariño 250 g", precio: 26000 },
  { producto: "Origen Huila 500 g", precio: 42000 },
  { producto: "Origen Sierra 500 g", precio: 45000 },
  { producto: "Filtros de papel x100", precio: 18000 },
  { producto: "Taza de cerámica", precio: 35000 },
  { producto: "Origen Huila 1 kg", precio: 79000 },
  { producto: "Prensa francesa", precio: 95000 },
  { producto: "Molino manual", precio: 120000 }
];
const CIUDADES = ["Medellín", "Bogotá", "Cali", "Pereira"];
const FECHAS = Array.from({ length: 30 }, (_, i) => `2026-09-${String(i + 1).padStart(2, "0")}`);

function aleatorioHasta(maximo) {
  return Math.floor(Math.random() * maximo);
}

function generarVentas(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error("La cantidad de ventas debe ser un entero mayor o igual a cero.");
  const cantidadClientes = Math.max(1, Math.floor(n / 3));
  const ventas = [];
  for (let i = 0; i < n; i++) {
    const producto = PRODUCTOS[aleatorioHasta(PRODUCTOS.length)];
    const cliente = `C${String(aleatorioHasta(cantidadClientes) + 1).padStart(4, "0")}`;
    ventas.push({
      id: i + 1,
      fecha: FECHAS[aleatorioHasta(FECHAS.length)],
      cliente,
      producto: producto.producto,
      ciudad: CIUDADES[aleatorioHasta(CIUDADES.length)],
      cantidad: aleatorioHasta(5) + 1,
      precio: producto.precio
    });
  }
  return ventas;
}

module.exports = { generarVentas, PRODUCTOS, CIUDADES };
