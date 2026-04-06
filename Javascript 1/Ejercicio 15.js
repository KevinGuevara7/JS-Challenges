let Precio = Number(prompt("Ingresa precio del producto"))
let Formula = (Precio * 19) / 100
let Iva = (Precio + Formula)

console.log(Iva)
alert("Precio con Iva incluido " + Iva)