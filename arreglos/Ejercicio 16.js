function arregloUltimoNumero() {
    let input = prompt("Ingresa una lista de números separados por espacios");
    
  
    let numeros = input.split(' ').map(Number);  
    if (numeros.length > 0) {
        return numeros[numeros.length - 1];  
    } else {
        alert("Ingresa al menos un valor");
    }
}

console.log(arregloUltimoNumero());
