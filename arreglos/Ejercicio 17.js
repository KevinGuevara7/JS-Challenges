let palabras = [];

for (let i = 0; i < 5; i++) { 
    let palabra = prompt("Ingrese una palabra:");
    palabras.push(palabra); 
}

function convertirMayuscula(letra) {
    let minusculas = "abcdefghijklmnopqrstuvwxyz";
    let mayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    for (let i = 0; i < minusculas.length; i++) {
        if (letra === minusculas[i]) {
            return mayusculas[i];
        }
    }
    return letra; 
}

function convertirPalabraAMayusculas(palabra) {
    let resultado = "";
    for (let i = 0; i < palabra.length; i++) {
        resultado += convertirMayuscula(palabra[i]);
    }
    return resultado;
}

let palabrasMayusculas = palabras.map(convertirPalabraAMayusculas);

console.log("Palabras en mayúsculas:", palabrasMayusculas);
