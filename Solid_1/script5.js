class ServicioCorreo {
  enviar(mensaje) {
    console.log("Correo enviado: " + mensaje);
  }
}


class Notificador {
  constructor(servicio) {
    this.servicio = servicio;
  }

  notificar() {
    this.servicio.enviar("Hola mundo");
  }
}

const correo = new ServicioCorreo();
const notificador = new Notificador(correo);
notificador.notificar();
