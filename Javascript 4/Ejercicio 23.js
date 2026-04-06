let numeros = [];
let entrada = "";

function eliminarPrimerElemento(arreglo) {
    if (arreglo.length === 0) {
      return arreglo; 
    }
  
    const nuevoArreglo = [];
    for (let i = 1; i < arreglo.length; i++) {
      nuevoArreglo.push(arreglo[i]);
    }
    return nuevoArreglo;
  }
  

  const miArreglo = [];
  const arregloSinPrimerElemento = eliminarPrimerElemento(miArreglo);
  console.log(arregloSinPrimerElemento); 
  
  const arregloVacio = [];
  const arregloVacioResultado = eliminarPrimerElemento(arregloVacio);
  console.log(arregloVacioResultado); 