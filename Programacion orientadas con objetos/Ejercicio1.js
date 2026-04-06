class Libro {
  constructor(titulo, autor) {
    this.titulo = titulo;
    this.autor = autor;
    this.disponible = true;
  }

  marcarPrestado() {
    this.disponible = false;
  }
}

class Usuario {
  constructor(nombre, id) {
    this.nombre = nombre;
    this.id = id;
  }

  prestarLibro(libro) {
    if (libro.disponible) {
      let prestamo = new Prestamo(this, libro);
      prestamo.registrarPrestamo();
      libro.marcarPrestado();
      console.log("El libro ha sido prestado correctamente.");
    } else {
      console.log(`El libro "${libro.titulo}" no está disponible.`);
    }
  }
}

class Prestamo {
  constructor(usuario, libro) {
    this.usuario = usuario;
    this.libro = libro;
  }

  registrarPrestamo() {
    console.log(`Usuario: ${this.usuario.nombre} (ID: ${this.usuario.id})`);
    console.log(`Libro: "${this.libro.titulo}" de ${this.libro.autor}`);
  }
}

let tituloLibro = prompt("Ingrese el título del libro:");
let autorLibro = prompt("Ingrese el autor del libro:");
let libro1 = new Libro(tituloLibro, autorLibro);

let nombreUsuario = prompt("Ingrese el nombre del usuario:");
let idUsuario = prompt("Ingrese el ID del usuario:");
let usuario1 = new Usuario(nombreUsuario, idUsuario);

usuario1.prestarLibro(libro1);
usuario1.prestarLibro(libro1);
