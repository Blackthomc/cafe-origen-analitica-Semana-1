const { ventas } = require("./datos");

console.log("Registros:", ventas.length);
console.log("Primer registro:");
console.log(ventas[0]);
console.log("Último registro:");
console.log(ventas[ventas.length - 1]);
console.log("Producto en la posición 4:", ventas[4].producto);
console.table(ventas);
