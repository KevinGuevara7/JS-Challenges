//definicion de arreglo//


let arregloNumber = [] //Arreglo vacio
let arregloNumberDatos=[10,80, 90, 102] //Arreglo con datos

//Acceso a elementos
console.log(arregloNumberDatos) 
console.log(arregloNumberDatos[3]) 
//Agregar elementos
arregloNumberDatos[2]=1190
console.log(arregloNumberDatos) 


//Metodo push
arregloNumberDatos.push(10000000000000000)
console.log(arregloNumberDatos)            
//Metodo pop
arregloNumber.pop()
console.log (arregloNumberDatos)
//Metodo forEach - Recorre igual
for (let i = 0; i < arregloNumberDatos.length; i++) {
    console.log(arregloNumberDatos[i])
}

arregloNumberDatos.forEach(function(num)
{
    console.log(num)

})


let ArregloNombres = ["Pepito", "Juanita", "Alexis"]
ArregloNombres.forEach(function(nombre){
console.log("Hola"+nombre)
})
//Metodo map - Transformar arreglar
let arregloNumeros1 = [1, 2, 3, 4, 5]
let arregloNumeros2 = arregloNumeros1.map(function(num){
    return num * num
    })
    console.log(arregloNumeros2) 
    console.log(arregloNumeros1)
    function arreglo() {
let arreglopalabras1 = [prompt("Ingrese un numero de palabras")]
let arreglopalabras2 = [prompt("Ingrese un numero de palabras")]
let arreglopalabras3 = [prompt("Ingrese un numero de palabras")]
let arreglopalabras4 = [prompt("Ingrese un numero de palabras")]
let arreglopalabras5 = [prompt("Ingrese un numero de palabras")]

 


console.log(arreglopalabras5,arreglopalabras4,arreglopalabras3,arreglopalabras2,arreglopalabras1)
}
arreglo()

