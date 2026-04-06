class Habitacion {
    #numero; #tipo; #precio; #estado;
    constructor(numero, tipo, precio, estado){
        this.#numero = numero;
        this.#tipo = tipo;
        this.#precio = precio;
        this.#estado = estado; 
    }

    get numero() {return this.#numero}
    get tipo() {return this.#tipo}
    get precio() {return this.#precio}
    get estado() {return this.#estado}

    set numero(numero) {this.#numero = numero}
    set tipo(tipo) {this.#tipo = tipo}
    set precio(precio) {this.#precio = precio}
    set estado(estado) {this.#estado = estado}

    mostrarDescripcion(){
        console.log(`El método no ha sido implementado`);
    }
}

class HabitacionSimple extends Habitacion {
    constructor(numero, tipo, precio, estado){
        super(numero, tipo, precio, estado)
    }

    mostrarDescripcion(){
        return `Habitación:
            Número: ${this.numero}
            Tipo: ${this.tipo}
            Precio: ${this.precio}
            Estado: ${this.estado}`
    }
}

class HabitacionDoble extends Habitacion {
    constructor(numero, tipo, precio, estado){
        super(numero, tipo, precio, estado)
    }

    mostrarDescripcion(){
        return `Habitación:
            Número: ${this.numero}
            Tipo: ${this.tipo}
            Precio: ${this.precio}
            Estado: ${this.estado}`
    }
}

class Usuario {
    #nombre; #documento; #habitacionReservada;
    constructor(nombre, documento, habitacionReservada) {
        this.#nombre = nombre;
        this.#documento = documento;
        this.#habitacionReservada = habitacionReservada;
    }

    get nombre() {return this.#nombre}
    get documento() {return this.#documento}
    get habitacionReservada() {return this.#habitacionReservada}

    set nombre(nombre) {this.#nombre = nombre}
    set documento(documento) {this.#documento= documento}
    set habitacionReservada(habitacionReservada) {this.#habitacionReservada = habitacionReservada}

    usuarioConReserva(){
        return `Cliente:
            Nombre: ${this.nombre}
            Documento: ${this.documento}
            Habitación: ${this.habitacionReservada}`
    }
}

let habitacionSimple = new HabitacionSimple(5, "Simple", 5000, "Disponible")
let cliente1 = new Usuario("Daniel", 1070943876, 5)
console.log(habitacionSimple.mostrarDescripcion())
console.log(cliente1.usuarioConReserva())

let habitacionDoble = new HabitacionDoble(6, "Doble", 10000, "Disponible")
let cliente2 = new Usuario("Gustavo", 1070948764, 6)
console.log(habitacionDoble.mostrarDescripcion())
console.log(cliente2.usuarioConReserva())


