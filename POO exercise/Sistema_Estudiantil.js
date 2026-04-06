class Persona {
    #nombre
    #edad
    #dni
    constructor(nombre, edad, dni){
        this.#nombre = nombre
        this.#edad = edad
        this.#dni = dni
    }
    get nombre(){return this.#nombre}
    get edad (){return this.#edad}
    get dni (){return this.#dni}

    set nombre (nombre){ this.#nombre = nombre}
    set edad (edad){this.#edad = edad}
    set dni (dni){this.#dni = dni}

    realizarAccion(){
        throw new Error("Metodo no esta implementado");
        
    }
}

class Profesor extends Persona {

    realizarAccion(){
        console.log(` ${this.nombre} esta enseñando`)
    }
}

class Estudiante extends Persona {

    realizarAccion(){
        console.log(`${this.nombre} esta aprendiendo`)
    }
}

class Curso {
    #nombreCurso
    #estudiante
    #profesor

    constructor(nombreCurso, estudiante, profesor){

        this.#nombreCurso = nombreCurso
        this.#estudiante = estudiante
        this.#profesor = profesor

    }

    get nombreCurso(){return this.#nombreCurso}
    get estudiante(){return this.#estudiante}
    get profesor(){return this.#profesor}

    set nombreCurso(nombreCurso){this.#nombreCurso = nombreCurso}
    set estudiante (estudiante){this.#estudiante = estudiante}
    set profesor (profesor){this.#profesor = profesor}

    mostrarDetalles(){
        console.log( `${this.nombreCurso}
        
        Estudiantes del curso:${this.estudiante}
        Profesor del curso: ${this.profesor}`
        )
    }
}

let estudiante1 = new Estudiante ("Kevin", 17, 1023882)
console.log (estudiante1);
estudiante1.realizarAccion()
let profesor1 = new Profesor("Chilantro", 18, 129192)
console.log(profesor1);
profesor1.realizarAccion()
let curso1 = new Curso("1102", estudiante1, profesor1)
console.log(curso1)