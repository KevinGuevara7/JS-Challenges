class Persona {
    #nombre
    #edad
    #dni
    constructor(nombre, edad, dni) {
        this.#nombre = nombre
        this.#edad = edad
        this.#dni = dni
    }

    get nombre() { return this.#nombre }
    get edad() { return this.#edad }
    get dni() { return this.#dni }

    set nombre(nuevoNombre) { this.#nombre = nuevoNombre }
    set edad(nuevaEdad) { this.#edad = nuevaEdad }
    set dni(nuevoDni) { this.#dni = nuevoDni }

    realizarAccion() {
        throw new Error("Metodo no implementadp");


    }
}
class Estudiante extends Persona {

    realizarAccion() {

        console.log("Esta leyendo un libro 👨‍🎓");

    }
}

class Bibliotecario extends Persona {

    realizarAccion() {

        console.log("Esta registrando un libro 🧑‍💻")
    }
}

class Libro {

    #titulo
    #autor
    #codigo
    #disponible

    constructor(titulo, autor, codigo, disponible) {
        this.#titulo = titulo
        this.#autor = autor
        this.#codigo = codigo
        this.#disponible = true
    }
    get titulo() { return this.#titulo }
    get autor() { return this.#autor }
    get codigo() { return this.#codigo }
    get disponible() { return this.#disponible }

    set titulo(nuevoTitulo) { this.#titulo = nuevoTitulo }
    set autor(nuevoAutor) { this.#autor = nuevoAutor }
    set codigo(nuevoCodigo) { this.#codigo = nuevoCodigo }
    set disponible(nuevaDisponibilidad) { this.#disponible = nuevaDisponibilidad }
}

class Prestamo {
    #estudiante
    #libro
    #fecha

    constructor(estudiante, libro, fecha,disponible) {
        
        if(!libro.disponible){
            throw new Error( (`El libro ${libro.titulo} ya fue prestado`));
        }
        this.#estudiante = estudiante
        this.#libro = libro
        this.#fecha = fecha
        this.#libro.disponible = false
        
    }

    get estudiante() { return this.#estudiante }
    get libro() { return this.#libro }
    get fecha() { return this.#fecha }

    set estudiante(nuevoEstudiante) { this.#estudiante = nuevoEstudiante }
    set libro(nuevoLibro) { this.#libro = nuevoLibro }
    set fecha(nuevaFecha) { this.#fecha = nuevaFecha }

    mostrarDetalles() {
        return `Ìnformacion del prestamo
        Datos del prestador:
            Nombre: ${this.estudiante.nombre}
            Dni: ${this.estudiante.dni}
            Edad: ${this.estudiante.edad}
        Datos del libro:
            Titulo:${this.libro.titulo}
            Autor: ${this.libro.autor}
            Codigo: ${this.libro.codigo}
        Fecha del prestamo ${this.#fecha}`
    }
}

let estudiante1 = new Estudiante("Kevin", 12, 1023887782)
console.log(estudiante1);
let estudiante2 = new Estudiante("Juan", 17, 129012201)
console.log(estudiante2);



let libro1 = new Libro("Deja de ser tu", "Joe Dispenza", 1)
console.log(libro1)
let libro2 = new Libro("Caballo de troya", "JJ Benitez", 2)
console.log(libro2);


console.log(libro2.disponible)
let prestamo1 = new Prestamo(estudiante1, libro2, "17/06/2025")
console.log(prestamo1.mostrarDetalles())

let prestamo2 = new Prestamo(estudiante2, libro1, "18/09/2025")
console.log(prestamo2.mostrarDetalles())

let prestamo3 = new Prestamo(estudiante2, libro2, "18/09/2025")
console.log(prestamo2.mostrarDetalles())

