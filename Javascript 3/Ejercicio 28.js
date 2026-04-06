function contarDigitos(numero) {
    if (numero === 0) return 1; 
    let contador = 0;

    while (numero !== 0) {
        numero = (numero / 10) | 0; 
        contador++;
    }

    return contador;
}

console.log (contarDigitos(12345));
