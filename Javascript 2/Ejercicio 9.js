let Precio = Number(prompt("Ingrese valor de producto"))
let Suma = (Precio - 0.90)

if (Precio >= 100) {
    let Preciodescuento = Precio * 0.90;

    alert("Se aplica un descuento " + Preciodescuento)
} else {

    alert(" No aplica descuento "+ Precio)
}