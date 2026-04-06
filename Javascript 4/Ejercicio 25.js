const edades = [15, 22, 17, 30, 12, 25];

const clasificacionEdades = edades.map(edad => {
  if (edad < 18) {
    return "Menor";
  } else {
    return "Adulto";
  }
});

console.log(clasificacionEdades); 