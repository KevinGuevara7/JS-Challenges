function mostrarNombresEnOrdenInverso() {
    const nombres = [];
    let entrada = "";
  
    while (true) {
      entrada = prompt("Ingresa un nombre o salir para terminar):");
      if (entrada.toLowerCase() === "salir") {
        break;
      }
      nombres.push(entrada);
    }
  
    if (nombres.length === 0) {
      alert("No se ingresaron nombres.");
      return;
    }
  
    const nombresInvertidos = nombres.reverse();
  
    alert("Nombres en orden inverso:\n" + nombresInvertidos.join("\n"));
  }
  
  mostrarNombresEnOrdenInverso();