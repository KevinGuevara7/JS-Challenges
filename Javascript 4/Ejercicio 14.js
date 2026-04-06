let numeros = [];

let num = prompt("Ingrese un número (0 para salir):");

while (num !== "0") {
    
numeros.push(Number(num)); 
    
    
    num = prompt("Ingrese otro número (0 para salir):");
}


console.log("Números ingresados:", numeros);



