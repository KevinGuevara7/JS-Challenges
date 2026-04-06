let primo = Number(prompt("Ingresa un número: "));

if (primo <= 1) {
    alert("No es un número primo");
} else {
    let esPrimo = true;

    for (let i = 2; i <= Math.sqrt(primo); i++) {
        if (primo % i === 0) {
            esPrimo = false;
            break;
        }
    }

    if (esPrimo) {
        alert("Es un número primo");
    } else {
        alert("No es un número primo");
    }
}

console.log(primo);
