function calcularPromedio() {
  const calificaciones = [];
  let entrada = "";

  while (true) {
    entrada = prompt("Ingresa una calificación o escriba fin para terminar:");
    if (entrada.toLowerCase() === "fin") {
      break;
    }

    const calificacion = parseFloat(entrada);
    if (!isNaN(calificacion)) {
      calificaciones.push(calificacion);
    } else {
      alert("Entrada inválida. Ingresa un número o 'fin'.");
    }
  }

  if (calificaciones.length === 0) {
    alert("No se ingresaron calificaciones.");
    return;
  }

  const suma = calificaciones.reduce((total, calificacion) => total + calificacion, 0);
  const promedio = suma / calificaciones.length;

  alert(`El promedio de las calificaciones es: ${promedio.toFixed(2)}`);
}

calcularPromedio();