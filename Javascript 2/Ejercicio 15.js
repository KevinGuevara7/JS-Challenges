let altura = 4;

for (let i = altura; i >= 1; i--) { // Invertimos el bucle externo
    let linea = '';
    for (let j = 1; j <= altura - i; j++) { // Espacios al inicio
        linea += ' ';
    }
    for (let k = 1; k <= 2 * i - 1; k++) { // Asteriscos decrecientes
        linea += '*';
    }
    console.log(linea);
}
