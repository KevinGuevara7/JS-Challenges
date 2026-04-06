class Libro {
    #titulo
    #autor
    #codigo
    #año
    #disponible 

    constructor(titulo,autor,codigo,año,disponible){
        this.#titulo = titulo
        this.#autor = autor 
        this.#codigo = codigo
        this.#año = año 
        this.#disponible = true
    }
    get titulo(){return this.#titulo}
    get autor(){return this.#autor}
    get codigo(){return this.#codigo}
    get año(){return this.#año}
    get disponible(){return this.#disponible}

    set titulo(nuevoTitulo){this.#titulo = nuevoTitulo}
    set autor(nuevoAutor){this.#autor = nuevoAutor}
    set codigo(nuevoCodigo){this.#codigo = nuevoCodigo}
    set año(nuevoAño){this.#año = nuevoAño}
    set disponible(nuevoDisponible){this.#disponible = nuevoDisponible}
    
    mostrarInformacion(){
        return  `Informacion del libro: ${this.titulo}
        Autor: ${this.autor}
        Codigo: ${this.codigo}
        Año de publicacion: ${this.año}`
    }
    mostrarFormato(){
        return `Fisico`
    }
}
class LibroDigital extends Libro{
    #tipoFormato
    constructor(titulo,autor,codigo,año,disponible,tipoFormato){
        super(titulo,autor,codigo,año,disponible)
        this.#tipoFormato = tipoFormato
    }
    get tipoFormato(){return this.#tipoFormato}
    set tipoFormato(nuevoFormato){this.#tipoFormato = nuevoFormato}

    mostrarFormato(){
        return `El libro esta en formato ${this.tipoFormato}`
    }
}

class Usuario {
    #nombre
    #idUsuario
    #tipoUsuario
    #librosPrestados

    constructor(nombre, idUsuario, tipoUsuario) {
        this.#nombre = nombre
        this.#idUsuario = idUsuario 
        this.#tipoUsuario = tipoUsuario
        this.#librosPrestados = [] // Inicializa vacío
    }

    // GETTERS
    get nombre() { return this.#nombre }
    get idUsuario() { return this.#idUsuario }
    get tipoUsuario() { return this.#tipoUsuario }
    get librosPrestados() { return this.#librosPrestados }

    // SETTERS (opcional)
    set nombre(nuevoNombre) { this.#nombre = nuevoNombre }
    set tipoUsuario(nuevoTipo) { this.#tipoUsuario = nuevoTipo }

    // MÉTODO prestarLibro
    prestarLibro(libro) {
        if (libro.disponible) {
            this.#librosPrestados.push(libro)
            libro.disponible = false
            console.log(`📖 El libro "${libro.titulo}" fue prestado a ${this.#nombre}.`)
        } else {
            console.log(`❌ El libro "${libro.titulo}" no está disponible.`)
        }
    }

    // MÉTODO mostrar libros prestados
    mostrarLibrosPrestados() {
        if (this.#librosPrestados.length === 0) {
            console.log(`🔍 El usuario ${this.#nombre} no tiene libros prestados.`)
        } else {
            console.log(`📚 Libros prestados del usuario ${this.#nombre}:`)
            this.#librosPrestados.forEach((libro, index) => {
                console.log(`  ${index + 1}. ${libro.titulo} - Formato: ${libro.mostrarFormato()}`)
            })
        }
    }
}

const libro1 = new LibroDigital("Cien años de soledad", "García Márquez", 1001, 1967, "PDF")
const libro2 = new LibroDigital("1984", "George Orwell", 1002, 1949, "ePub")

const usuario = new Usuario("Kevin", 123, "VIP")

usuario.prestarLibro(libro1)
usuario.prestarLibro(libro2)

usuario.mostrarLibrosPrestados()
