class mascota {
    constructor(nombre, especie, dueño) {
        this.nombre = nombre
        this.especie = especie
        this.dueño = dueño
    }
    mostrarinfo() {
        console.log(`nombre mascota :${this.nombre},especie mascota :${this.especie},nombre dueño :${this.dueño}`)

    }

}
let nombre = (prompt("nombre de mascota"))
let especie = (prompt("especie de la mascota"))
let dueño = (prompt("nombre de dueño"))

let mascota1 = new mascota(nombre, especie, dueño)
mascota1.mostrarinfo()

class veterinario {
    constructor(nombreveterinario, especialidad) {
        this.nombreveterinario = nombreveterinario
        this.especialidad = especialidad
    }
    atenderconsulta() {
        console.log(`nombre veterinario :${this.nombreveterinario},especialidad veterinario :${this.especialidad}`)

    }
}
let nombreveterinario = (prompt("nombre de veterinario"))
let especialidad = (prompt("especialidad de veterinario"))
let veterinarioinfo = new veterinario(nombreveterinario, especialidad)
 veterinarioinfo.atenderconsulta()

class consulta {
    constructor(mascota, veterinario, diagnostico) {
        this.mascota = mascota
        this.veterinario = veterinario
        this.diagnostico = diagnostico


    }
    atenderconsulta() {

        console.log(` diagnostico :${this.diagnostico}`)
    }
}
let diagnostico = (prompt("diagnostico"))
let factura = new consulta(mascota1, veterinarioinfo, diagnostico)
factura.atenderconsulta()