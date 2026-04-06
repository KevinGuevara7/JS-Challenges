
class Mascota {
    #nombre
    #edad
    #peso
    #especie
    #duenio

    constructor(nombre, edad, peso, especie, duenio){
        this.#nombre = nombre
        this.#edad = edad
        this.#peso = peso
        this.#especie = especie
        this.#duenio = duenio
    }

    getNombre(){
        return this.#nombre
    }

    getEdad(){
        return this.#edad
    }

    getPeso(){
        return this.#peso
    }

    getEspecie(){
        return this.#especie
    }

    getDuenio(){
        return this.#duenio
    }

    setNombre(newNombre){
        this.#nombre = newNombre
    }

    setEdad(newEdad){
        this.#edad = newEdad
    }

    setPeso(newPeso){
        this.#peso = newPeso
    }

    setDuenio(newDuenio){
        this.#duenio = newDuenio
    }
}

class Perro extends Mascota {
    #suenio
    constructor(nombre, edad, peso, especie, duenio, suenio){
        super(nombre, edad, peso, especie, duenio)
        this.#suenio = suenio
    }
    
    getSuenio(){
        return  this.#suenio
    }

    setSuenio(newSuenio){
        this.#suenio = newSuenio
    }
    
    emitirSonido(){
        console.log("Soy un perro hago guau")
    }
}


class Gato extends Mascota {
    #tipo
    constructor(nombre, edad, peso, especie, duenio, tipo){
        super(nombre, edad, peso, especie, duenio)
        this.#tipo = tipo
    }

    getTipo(){
        return this.#tipo
    }

    setTipo(newTipo){
        this.#tipo = newTipo
    }

    emitirSonido(){
        console.log(`Hola soy ${this.nombre} y hago miau`)
    }
}

class Duenio {
    #nombre
    #telefono
    #direccion

    constructor(nombre, telefono, direccion){
        this.#nombre = nombre
        this.#telefono = telefono
        this.#direccion = direccion
    }

    getNombre(){
        return this.#nombre
    }

    getTelefono(){
        return this.#telefono
    }

    getDireccion(){
        return this.#direccion
    }

    setNombre(newNombre){
        this.#nombre = newNombre
    }

    setTelefono(newTelefono){
        this.#telefono = newTelefono
    }

    setDireccion(newDireccion){
        this.#direccion = newDireccion
    }
}

let dueño1 = new Duenio("Pedro", 31322400, "Calle3#4e25");
let dueño2 = new Duenio("Jose", 3142424242, "Calle235#e52");


let datoPerro = new Perro("Pepito", 2, "34kg", "Golden", dueño1, "Duerme 8 horas");
console.log(datoPerro);

let datosGato = new Gato("Pepita", 2, "34kg", "lala", dueño2, "calvo");
console.log(datosGato);