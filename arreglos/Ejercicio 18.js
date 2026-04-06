let numeros = [];
let suma = 0;

for (let i = 0; i < 5; i++) { 
    let numero = Number(prompt("Ingrese un número:")); 
    numeros.push(numero);
    suma += numero;
}

console.log("Números ingresados:", numeros);
console.log("Suma total:", suma);
