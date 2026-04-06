let datos = "";
let sumaTotal = 0;

fetch("datos.txt")
    .then(response => {
        if (!response.ok) {
            throw new Error("No se pudo cargar el archivo");
        }
        return response.text();
    })
    .then(text => {
        datos = text;

        let userList = datos.split("\n").filter(line => line.trim() !== "");

        userList.forEach(function(user){
            createUserCard(user); 
        });

    })
    .catch(error => {
        console.log("Error: " + error.message);
    });

function createUserCard(user) {
    let userInfo = user.split(",");
    
    sumaTotal += Number(userInfo[1]); // Sumar el precio

    const container = document.getElementById("container");
    const div = document.createElement("div");
    div.classList.add("cardstyle");

    div.innerHTML = `
  <h3 style="color:#333;"><strong style="color:#C0392B;">Producto: </strong>${userInfo[0]}</h3>
  <h3 style="color:#333;"><strong style="color:#C0392B;">Precio: </strong>$${userInfo[1]}</h3>
  <h3 style="color:#333;"><strong style="color:#C0392B;">Nombre: </strong>${userInfo[2]}</h3>
  <h3 style="color:#333;"><strong style="color:#C0392B;">Identificación: </strong>${userInfo[3]}</h3>
`;


    container.appendChild(div);
}

function button(){
    const precioinput = document.getElementById("precioinput").value;
    const productoinput = document.getElementById("productoinput").value;
    const nombreinput = document.getElementById("nombreinput").value;
    const identificacioninput = document.getElementById("identificacioninput").value;

    if (!isBlank(precioinput) && !isBlank(productoinput) && !isBlank(nombreinput) && !isBlank(identificacioninput)) {
        if (!precioinput.includes(",") && !productoinput.includes(",") && !nombreinput.includes(",") && !identificacioninput.includes(",")) {
            saveUser(productoinput, precioinput, nombreinput, identificacioninput);
        } else {
            alert("Los campos no deben tener comas.");
        }
    } else {
        alert("Todos los campos son obligatorios.");
    }
}

async function saveUser(producto, precio, nombre, identificacion){
    try {
        const archivoHandle = await window.showSaveFilePicker({
            suggestedName: "datos.txt",
            types: [{
                description: "Archivo de texto",
                accept: { "text/plain": [".txt"] }
            }]
        });

        const writable = await archivoHandle.createWritable();

        const newContent = `${producto},${precio},${nombre},${identificacion}\n`;
        await writable.write(datos + newContent);

        await writable.close();
        alert("Cambios Guardados");
    } catch (error) {
        alert("Error al guardar el archivo");
    }
}

function isBlank(cadena){
    return cadena.trim().length === 0;
}

function mostrarVentas() {
    const totalElement = document.getElementById("container1");
    totalElement.innerHTML = `
  <h3 style="color:#333;"><strong style="color:#C0392B;">Total de ventas:</strong>${sumaTotal}</h3>
  
`;
container1.appendChild(totalElement)
   
}
