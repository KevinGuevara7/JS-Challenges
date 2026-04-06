class Reporte {
constructor(data) {
this.data = data
}


guardarEnBD() {
console.log("Guardando datos en la base de datos...")
}
}

class ImpresionReporte{
imprimirPDF() {
console.log("Imprimiendo reporte en PDF...")
}

}
class Enviar{
    enviarPorCorreo() {
     console.log("Enviando reporte por correo...")
}
}


