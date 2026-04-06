//Lectura de los datos
let datosInfo = ""

fetch("datos.txt")
    .then(response => {
        if(!response.ok) {
            throw new Error("No se pudo cargar el archivo.")
        }
        return response.text()
    })
    .then(text => {
        datosInfo = text
        
        let userList = datosInfo.split("\n")
        userList.pop()

        userList.forEach(function(user){
            createUserCard(user)
        })
    })
    .catch(error => {
        console.log("Error: " + error.message)        
    })



//Funciones para guardar los usuarios
function checkUserInfo() {
    const nameInput = document.getElementById("nameInput").value
    const documentInput = document.getElementById("documentInput").value
    const phoneInput = document.getElementById("phoneInput").value
    const emailInput = document.getElementById("emailInput").value

    if (
        isBlank(nameInput) === false &&
        isBlank(documentInput) === false &&
        isBlank(phoneInput) === false &&
        isBlank(emailInput) === false
    ) { 
        if(
            nameInput.includes(",") === false &&
            documentInput.includes(".") === false &&
            phoneInput.includes(".") === false &&
            emailInput.includes(",") === false
        ) {
            saveUser(nameInput, documentInput, phoneInput, emailInput)

        } else {
            alert("Los campos no deben tener \",\" o \".\"")
        }
        
    } else {
        alert("Todos los campos son obligatorios")
    }
}

async function saveUser(name, document, phone, email) {
    try {
        const archivoHandle = await window.showSaveFilePicker({
            suggestedName: "datos.txt",
            types: [{
                description: "Archivo de texto",
                accept: { "text/plain": [".txt"] }
            }]
        })

        const writable = await archivoHandle.createWritable()
        
        const newContent = name + "," + document + "," + phone + "," + email + "\n"
        await writable.write(datosInfo + newContent)

        await writable.close()

        alert("Cambios Guardados")

    } catch (error) {
        alert("Error o cancelado: " + error.message)
    }
}

function isBlank(cadena) {
    return cadena.trim().length === 0
}