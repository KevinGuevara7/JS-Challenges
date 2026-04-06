function adivinarNumero() {
    let adivinarNumero = Math.floor(Math.random() * 10) + 1; // Número aleatorio entre 1 y 10
    let reintentar;

    while (true) {
        intento = Number(prompt("Adivina el número (entre 1 y 10):"));


        if (reintentar < adivinarNumero) {
            alert("Frio ");
        } else if (reintentar > adivinarNumero) {
            ailert(" Caliente");
        } else {
            alert("Has acertado.");
            break;
        }
    }
}

// Ejecutar el juego
adivinarNumero();
