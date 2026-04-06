let Num1 = Number(prompt("Ingrese numero"))
let Signo = (prompt("Ingrese signo"))
let Num3 = Number(prompt("Ingrese numero"))
let resultado;

if (Signo === "+") {
    resultado = (Num1 + Num3);
}

if (Signo === "-") {
    resultado = (Num1 - Num3);
}

if (Signo === "*") {
    resultado = (Num1 * Num3);
}

if (Signo === "/") {
    resultado = (Num1 / Num3);
}

alert("Resultado " + resultado);


