function guardarPalabrasLargas() {
    const palabrasLargas = [];
    let entrada = "";
  
    while (true) {
      entrada = prompt("Ingresa una palabra (o 'salir' para terminar):");
      if (entrada.toLowerCase() === "salir") {
        break;
      }
  
      if (entrada.length > 5) {
        palabrasLargas.push(entrada);
      }
    }
  
    if (palabrasLargas.length === 0) {
      alert("No se ingresaron palabras de más de 5 letras.");
      return;
    }
  
    alert("Palabras de más de 5 letras:\n" + palabrasLargas.join("\n"));
  }
  
  guardarPalabrasLargas();