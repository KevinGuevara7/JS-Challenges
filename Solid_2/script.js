const CrearTarea = []
let datosInfo = ""

class Tarea {
    #id
    #detalles
    #fecha

    constructor(id, detalles, fecha) {
        this.#id = id
        this.#detalles = detalles
        this.#fecha = fecha
    }

    MostrarDetalles() {
        return `
tarea 1: ${this.#id}
los detalles son: ${this.#detalles}
la fecha es: ${this.#fecha}
`
    }
}

class AgregarTarea {
    agregar() {
        let id = prompt("escribe la id de la tarea")
        let detalles = prompt("escribe los detalles de la tarea")
        let fecha = prompt("escribe la fecha de la tarea")

        const infoTarea = new Tarea(id, detalles, fecha)
        CrearTarea.push(infoTarea)

        saveUser(id, detalles, fecha)
    }
}

async function saveUser(id, detalles, fecha) {
    try {
        const archivoHandle = await window.showSaveFilePicker({
            suggestedName: "tareas.txt",
            types: [{
                description: "Archivo de texto",
                accept: { "text/plain": [".txt"] }
            }]
        })

        const writable = await archivoHandle.createWritable()

        const newContent = id + "," + detalles + "," + fecha + "\n"
        await writable.write(datosInfo + newContent)

        await writable.close()

        alert("Cambios Guardados")
    } catch (error) {
        alert("Error o cancelado: " + error.message)
    }
}

const gestor = new AgregarTarea()

function mostrarTareas() {
    fetch("tareas.txt")
        .then(response => {
            if (!response.ok) {
                throw new Error("No se pudo cargar el archivo.")
            }
            return response.text()
        })
        .then(text => {
            datosInfo = text

            let userList = datosInfo.split("\n")
            userList.pop()

            userList.forEach(user => {
                const [id, detalles, fecha] = user.split(",")
                const objeto = new Tarea(id, detalles, fecha)
                console.log(objeto.MostrarDetalles())
            })
        })
        .catch(error => {
            console.log("Error: " + error.message)
        })
}
