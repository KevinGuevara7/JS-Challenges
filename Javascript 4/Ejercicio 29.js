function encontrarMayor() {
    const numeros = [];
  
    for (let i = 0; i < 5; i++) {
      let entrada = prompt(`Ingresa el número ${i + 1}:`);
      let numero = parseFloat(entrada);
  
      if (isNaN(numero)) {
        alert("Entrada inválida. Ingresa un número.");
        i--; // Repetir la iteración actual
        continue;
      }
  
      numeros.push(numero);
    }
  
    let mayor = numeros[0]; // Asumimos que el primer número es el mayor
    for (let i = 1; i < numeros.length; i++) {
      if (numeros[i] > mayor) {
        mayor = numeros[i];
      }
    }
  
    alert(`El número mayor es: ${mayor}`);
  }
  
  encontrarMayor();