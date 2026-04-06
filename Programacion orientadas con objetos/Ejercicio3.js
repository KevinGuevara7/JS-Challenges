class Vehiculo {
  constructor() {
    this.placa = prompt("Ingrese la placa del vehículo:");
    this.tipo = prompt("Ingrese el tipo de vehículo:");
    this.propietario = prompt("Ingrese el nombre del propietario:");
  }

  mostrarDetalles() {
    console.log(`Placa: ${this.placa}, Tipo: ${this.tipo}, Propietario: ${this.propietario}`);
  }
}

class Mecanico {
  constructor() {
    this.nombre = prompt("Ingrese el nombre del mecánico:");
    this.especialidad = prompt("Ingrese la especialidad del mecánico:");
  }

  reparar(vehiculo, tipoReparacion) {
    let reparacion = new Reparacion(vehiculo, this, tipoReparacion);
    reparacion.registrar();
  }
}

class Reparacion {
  constructor(vehiculo, mecanico, tipoReparacion) {
    this.vehiculo = vehiculo;
    this.mecanico = mecanico;
    this.tipoReparacion = tipoReparacion;
  }

  registrar() {
    console.log(`Mecánico: ${this.mecanico.nombre}, Especialidad: ${this.mecanico.especialidad}`);
    this.vehiculo.mostrarDetalles();
    console.log(`Tipo de reparación: ${this.tipoReparacion}`);
  }
}

let vehiculoUsuario = new Vehiculo();
let mecanicoUsuario = new Mecanico();
let tipoReparacion = prompt("Ingrese el tipo de reparación:");
mecanicoUsuario.reparar(vehiculoUsuario, tipoReparacion);
