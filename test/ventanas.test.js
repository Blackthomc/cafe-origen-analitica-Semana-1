const test = require("node:test");
const assert = require("node:assert/strict");
const { mejorSemana, mejorSemanaBruta } = require("../src/ventanas");

test("ventana deslizante coincide con fuerza bruta en 100000 días", () => {
  const dias = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 1000));
  assert.deepEqual(mejorSemana(dias, 7), mejorSemanaBruta(dias, 7));
});
