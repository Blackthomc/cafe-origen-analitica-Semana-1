function mejorSemanaBruta(dias, k) {
  if (!Number.isInteger(k) || k <= 0 || k > dias.length) return null;
  let mejorTotal = -Infinity;
  let inicio = 0;
  for (let i = 0; i <= dias.length - k; i++) {
    let total = 0;
    for (let j = i; j < i + k; j++) total += dias[j];
    if (total > mejorTotal) {
      mejorTotal = total;
      inicio = i;
    }
  }
  return { total: mejorTotal, inicio };
}

function mejorSemana(dias, k) {
  if (!Number.isInteger(k) || k <= 0 || k > dias.length) return null;
  let total = 0;
  for (let i = 0; i < k; i++) total += dias[i];
  let mejorTotal = total;
  let inicio = 0;
  for (let i = k; i < dias.length; i++) {
    total += dias[i] - dias[i - k];
    if (total > mejorTotal) {
      mejorTotal = total;
      inicio = i - k + 1;
    }
  }
  return { total: mejorTotal, inicio };
}

function parMasCercano(productos, presupuesto) {
  const ordenados = [...productos].sort((a, b) => a.precio - b.precio);
  let izquierda = 0;
  let derecha = ordenados.length - 1;
  let mejor = null;
  let mejorTotal = -Infinity;
  while (izquierda < derecha) {
    const suma = ordenados[izquierda].precio + ordenados[derecha].precio;
    if (suma <= presupuesto) {
      if (suma > mejorTotal) {
        mejorTotal = suma;
        mejor = [ordenados[izquierda], ordenados[derecha]];
      }
      izquierda++;
    } else {
      derecha--;
    }
  }
  return mejor;
}

module.exports = { mejorSemanaBruta, mejorSemana, parMasCercano };
