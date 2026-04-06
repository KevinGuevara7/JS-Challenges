class Cliente {
    constructor(nombre, cedula,correo) {
        this.nombre = nombre;
        this.cedula= cedula;
        this.correo= correo;
    }
}

class Mesa {
    constructor(numero) {
        this.numero = numero;
        this.disponible = true;
    }

    ocupar() {
        this.disponible = false;
    }

    liberar() {
        this.disponible = true;
    }
}

class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }
}

class Empleado {
    constructor(nombre, rol) {
        this.nombre = nombre
        this.rol = rol
  
    }
    cargos() {
  
    }
  }
  // datos empleados
let datosempleados = new Empleado("alexis", "mesero")
  

class Pedido {
    constructor(cliente, mesa, productos = []) {
        this.cliente = cliente;
        this.mesa = mesa;
        this.productos = productos;
    }

    agregarProducto(producto) {
        this.productos.push(producto);
    }

    quitarProducto(nombreProducto) {
        this.productos = this.productos.filter(p => p.nombre !== nombreProducto);
    }

    mostrarPedido() {
        console.log(`Pedido de ${this.cliente.nombre}, Mesa: ${this.mesa.numero}`);
        this.productos.forEach((p, i) =>
            console.log(`${i + 1}. ${p.nombre} - $${p.precio.toFixed(2)}`)
        );
    }
}

// Datos
let clientes = [];
let mesas = [];
let productos = [];
let empleados = [];
let pedidos = [];

function preguntar(pregunta) {
    return prompt(pregunta);
}

function mostrarMenu() {
    return `
Seleccione una opción:
1. Registrar cliente
2. Registrar mesa
3. Agregar producto al menú
4. Crear pedido
5. Ver pedidos
6. Editar pedido
7. Eliminar pedido
8. Ver productos disponibles
9. Ver mesas y disponibilidad
10. Registrar empleado
11. Ver empleados
12. Salir`;
}

async function iniciarSistema() {
    let opcion;
    do {
        opcion = preguntar(mostrarMenu());

        switch (opcion) {
            case '1': {
                const nombre = preguntar("Nombre del cliente: ");
                const cedula = preguntar("Cedula del cliente: ");
                const correo = preguntar("Correo del cliente");
                clientes.push(new Cliente(nombre, cedula, correo));
                console.log(clientes[0]);
                
                break;
            }

            case '2': {
                const numero = preguntar("Número de mesa: ");
                mesas.push(new Mesa(numero));
                
                console.log(mesas[0]);
                
                break;
            }

            case '3': {
                const nombre = preguntar("Nombre del producto: ");
                const precio = parseFloat(preguntar("Precio del producto: "));
                if (!isNaN(precio)) {
                    productos.push(new Producto(nombre, precio));
                } else {
                   console.log("Precio inválido. Debe ser un número.");
                }
                console.log(productos[0]);
                
                break;
            }

            case '4': {
                const cedulaCliente = preguntar("Cedula del cliente: ");
                const cliente = clientes.find(c => c.cedula === cedulaCliente);
                const numMesa = preguntar("Número de mesa: ");
                const mesa = mesas.find(m => m.numero === numMesa);

                if (cliente && mesa && mesa.disponible) {
                    mesa.ocupar();
                    const pedido = new Pedido(cliente, mesa);
                    let continuar = true;

                    while (continuar) {
                        const nombreProducto = preguntar("Nombre del producto: ");
                        const producto = productos.find(p => p.nombre === nombreProducto);
                        if (producto) {
                            pedido.agregarProducto(producto);
                        } else {
                           console.log("Producto no encontrado.");
                        }
                        const resp = preguntar("¿Agregar otro producto? (s/n): ");
                        continuar = resp.toLowerCase() === 's';
                    }

                    pedidos.push(pedido);
                    console.log(pedidos[0]);
                
                } else {
                   console.log("Cliente o mesa inválida, o la mesa no está disponible.");
                }
        
                break;
            }

            case '5': {
                pedidos.forEach((p, i) => {
                    console.log(`\nPedido #${i + 1}:`);
                    p.mostrarPedido();
                });
                break;
            }

            case '6': {
                const idx = parseInt(preguntar("Número de pedido (desde 1): ")) - 1;
                if (idx >= 0 && idx < pedidos.length) {
                    const pedido = pedidos[idx];
                    const accion = preguntar("¿(1) Agregar producto, (2) Quitar producto?: ");
                    if (accion === '1') {
                        const nombre = preguntar("Nombre del producto: ");
                        const prod = productos.find(p => p.nombre === nombre);
                        if (prod) {
                            pedido.agregarProducto(prod);
                        } else {
                            console.log("Producto no encontrado.");
                        }
                    } else if (accion === '2') {
                        const nombre = preguntar("Nombre del producto a quitar: ");
                        pedido.quitarProducto(nombre);
                    } else {
                       console.log("Acción inválida.");
                    }
                } else {
                   console.log("Índice inválido.");
                }
                break;
            }

            case '7': {
                const idx = parseInt(preguntar("Número de pedido a eliminar (desde 1): ")) - 1;
                if (idx >= 0 && idx < pedidos.length) {
                    pedidos[idx].mesa.liberar();
                    pedidos.splice(idx, 1);
                } else {
                    console.log("Índice inválido.");
                }
                break;
            }

            case '8': {
                let productosDisponibles = "Productos disponibles:\n";
                productos.forEach(p => productosDisponibles += `${p.nombre} - $${p.precio.toFixed(2)}\n`);
                console.log(productosDisponibles);
                console.log(Producto)
                break;
            }

            case '9': {
                let mesasDisponibles = "";
                mesas.forEach(m => {
                    mesasDisponibles += `Mesa ${m.numero}: ${m.disponible ? "Disponible" : "Ocupada"}\n`;
                });
                console.log(mesasDisponibles);
                break;
            }

            case '10': {
                const nombre = preguntar("Nombre del empleado: ");
                const rol = preguntar("Rol del empleado: ");
                empleados.push(new Empleado(nombre, rol));
                break;
            }

            case '11': {
                let empleadosLista = "Empleados:\n";
                empleados.forEach(e => empleadosLista += `${e.nombre} - Rol: ${e.rol}\n`);
                console.log (empleadosLista);
                break;
            }

            case '12':
                console.log("Saliendo del sistema...");
                return;

            default:
                console.log("Opción inválida.");
        }
    } while (true);
}

iniciarSistema();