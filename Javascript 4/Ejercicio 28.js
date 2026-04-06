function eliminarUltimoElemento(arreglo) {
    if (arreglo.length === 0) {
      return arreglo; // Si el arreglo está vacío, no hacemos nada
    }
  
    const nuevoArreglo = [];
    for (let i = 0; i < arreglo.length - 1; i++) {
      nuevoArreglo.push(arreglo[i]);
    }
    return nuevoArreglo;
  }

  const miArreglo = [1, 2, 3, 4, 5, 6, 7 ,8 ,9];
  const arregloSinUltimoElemento = eliminarUltimoElemento(miArreglo);
  console.log(arregloSinUltimoElemento); 
  
  const arregloVacio = [];
  const arregloVacioResultado = eliminarUltimoElemento(arregloVacio);
  console.log(arregloVacioResultado); 