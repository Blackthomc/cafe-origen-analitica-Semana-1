const test = require("node:test");
const assert = require("node:assert/strict");
const { ventas } = require("../src/datos");
const a = require("../src/analitica");
const { generarVentas } = require("../src/generador");
const c = require("../src/clientes");
const { totalCiudadCadena, totalCiudadUnaPasada } = require("../src/ciudades");
const { catalogo } = require("../src/catalogo");
const comercial = require("../src/comercial");
const ventanas = require("../src/ventanas");

test("muestra original y total esperado", () => {
  assert.equal(ventas.length, 12);
  assert.equal(a.totalVendido(ventas), 985000);
  assert.equal(a.ventasPorCiudad(ventas, "Medellín"), 356000);
});

test("casos vacíos y de un registro", () => {
  assert.equal(a.totalVendido([]), 0);
  assert.equal(a.ventaMayor([]), null);
  assert.equal(a.ticketPromedio([]), 0);
  assert.equal(a.ventaMayor([ventas[0]]).id, 1);
});

test("versiones por ciclo y métodos coinciden", () => {
  assert.equal(a.totalVendido(ventas), a.totalVendidoM(ventas));
  assert.equal(a.unidadesVendidas(ventas), a.unidadesVendidasM(ventas));
  assert.equal(a.ventasPorCiudad(ventas, "Medellín"), a.ventasPorCiudadM(ventas, "Medellín"));
});

test("generador entrega n ventas válidas", () => {
  const datos = generarVentas(250);
  assert.equal(datos.length, 250);
  assert.ok(datos.every(v => v.cliente && v.producto && v.ciudad && v.cantidad >= 1 && v.cantidad <= 5 && v.precio > 0));
});

test("las funciones de recurrentes coinciden", () => {
  const ordenar = fn => fn(ventas).sort();
  assert.deepEqual(ordenar(c.clientesRecurrentes), ordenar(c.clientesRecurrentesSet));
  assert.deepEqual(ordenar(c.clientesRecurrentes), ordenar(c.clientesRecurrentesMap));
  const grandes = generarVentas(5000);
  assert.deepEqual(c.clientesRecurrentesSet(grandes).sort(), c.clientesRecurrentesMap(grandes).sort());
});

test("versiones de total por ciudad coinciden", () => {
  const datos = generarVentas(10000);
  assert.equal(totalCiudadCadena(datos, "Medellín"), totalCiudadUnaPasada(datos, "Medellín"));
});

test("combos, estrellas y primer cliente único", () => {
  const traza = [];
  const combo = comercial.comboRegalo(catalogo, 87000, traza);
  assert.deepEqual(combo.map(p => p.producto), ["Origen Huila 500 g", "Origen Sierra 500 g"]);
  assert.equal(comercial.comboRegalo(catalogo, 61000).length, 2);
  assert.equal(comercial.comboRegalo(catalogo, 12345), null);
  assert.equal(comercial.primerClienteUnico(ventas), "C04");
  assert.ok(Object.keys(comercial.productoEstrellaPorCiudad(ventas)).length === 4);
});

test("ventana deslizante y dos punteros", () => {
  const dias = [320,410,280,390,510,620,700,300,290,450,480,530,610,680,350,330,420,470,560,640,710,380,360,440,500,590,650,720,400,370];
  assert.deepEqual(ventanas.mejorSemana(dias, 7), ventanas.mejorSemanaBruta(dias, 7));
  assert.equal(ventanas.mejorSemana(dias, 31), null);
  assert.equal(ventanas.parMasCercano(catalogo, 40000), null);
  assert.equal(ventanas.parMasCercano(catalogo, 100000).reduce((s, p) => s + p.precio, 0), 97000);
  assert.equal(ventanas.parMasCercano(catalogo, 140000).reduce((s, p) => s + p.precio, 0), 140000);
  assert.ok(ventanas.parMasCercano(catalogo, 100000).reduce((s, p) => s + p.precio, 0) <= 100000);
});
