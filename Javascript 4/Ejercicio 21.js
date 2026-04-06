let numeros = [];
let entrada = "";

while (entrada.toLowerCase() !== "fin") {
  entrada = prompt("Ingresa un número (o 'fin' para terminar):");
  if (!isNaN(entrada) && entrada !== "") {
    numeros.push(Number(entrada));
  }
}

console.log("Cantidad de números ingresados:", numeros.length);