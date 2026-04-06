// EJERCICIO 1
function ola() {
    alert("Bienvenido a DOM");
}

// EJERCICIO 2
const btn = document.getElementById("btn");
btn.onclick = function () {
    const parrafo = document.querySelector("#parrafosinmodificar");
    parrafo.textContent = "Párrafo nuevo desde JS";
};

// EJERCICIO 3
function nombre() {
    const inputname = document.getElementById("inputname");
    const nombre2 = inputname.value;

    const mensajesaludar = document.getElementById("nombre1");
    mensajesaludar.textContent = nombre2;

    inputname.value = "";
}

// EJERCICIO 4
let contador = 0;
function contador2() {
    contador++;
    const numeros = document.getElementById("contador");
    numeros.textContent = contador;
}

// EJERCICIO 5
const btn2 = document.getElementById("btn2");
btn2.onclick = function () {
    const imagen = document.getElementById("imagen");
    imagen.src = "goku2.jpg";
};

// EJERCICIO 6
const botonDesactivar = document.getElementById("desactivar");
const inputname1 = document.getElementById("inputname1");

botonDesactivar.onclick = function () {
    inputname1.disabled = true;
};

// EJERCICIO 7
function Cambiando() {
    const Link = document.getElementById("Link1");
    Link.href = "https://www.youtube.com/";
    Link.textContent = "YouTube";
}
//Ejercicio 8
const parrafo= document.getElementById("parrafo")
function cambio() {
    parrafo.style.fontSize= "150px"
}

//Ejercicio 9

function Cambiofondo() {

    const fondo1 = document.getElementById("Fondo")
    fondo1.style = "background-color:rgb(157, 241, 192);"
    

    
}

//Ejercicio 10

function Cambioletra() {

    Cambioletra = document.getElementById("Cambioletra")
    Cambioletra.style = "font-size: 30px;"


    
}

//Ejercicio 11

function Ocultarparrafo() {
    const Parrafocultar = document.getElementById("Parraforuso")
    Parrafocultar.style="visibility: hidden;"

}

//Ejercicio 12
const colores = ["red", "blue", "green", "orange", "purple"];

    function cambiarColor() {
      const texto = document.getElementById("texto");
      const color = colores[Math.floor(Math.random() * colores.length)];
      texto.style.color = color;
    }


//Ejercicio 13
function Imagenvisible() {
    const Imagenocultar = document.getElementById("Imagen1")
    
    if(Imagenocultar.style.visibility === "hidden"){

        Imagenocultar.style.visibility = "visible" 
    }
    else {
        
        Imagenocultar.style.visibility = "hidden"   }  
}
//Ejercicio 14

function Suma() {
    const Numero1 = document.getElementById("Numero1").value;
    const Numero2 = document.getElementById("Numero2").value;
    const Resultado = document.getElementById ("Resultado1")

    const Calculador = Number(Numero1) + Number( Numero2);

    Resultado1.textContent= ("El resultado es " + Calculador);



    
}
//Ejercicio 15
function Alerta1() {

    
        const texto = document.getElementById("Alerta").value;
        alert(texto);
    }

    
//Ejercicio 16
function cambiartexto() {
    const boton = document.getElementById("Boton3");
    boton.textContent = "Texto cambiado";


}
//Ejercicio 17


    let ancho = 10;
    let alto = 10;
    function incremento2(){

    ancho += 100
    alto +=100
    const container = document.getElementById("container")
    container.style.height= ancho + "px";
    container.style.width= alto + "px";

}
function decremento(){
   

    if(ancho>100 && alto>100){
        
    ancho -= 100
    alto -=100
    const container = document.getElementById("container")
    container.style.height= ancho + "px";
    container.style.width= alto + "px";

    }
}
//Ejercicio 18


function mostrarDatos1() {
    const nombre = document.getElementById("nombre1").value;
    const edad = document.getElementById("edad1").value;
    const ciudad = document.getElementById("ciudad1").value;
    const pais = document.getElementById("pais1").value;
    const gmail = document.getElementById("gmail1").value;
    const contrasena = document.getElementById("contrasena1").value;
    const sexo = document.getElementById("sexo1").value;

    document.getElementById("datosMostrar1").innerHTML =
      "Nombre: " + nombre + "<br>" +
      "Edad: " + edad + " años<br>" +
      "Ciudad: " + ciudad + "<br>" +
      "País: " + pais + "<br>" +
      "Gmail: " + gmail + "<br>" +
      "Contraseña: " + contrasena + "<br>" +
      "Sexo: " + sexo;
  }



    
//Ejercicio 19

function mostrarTarjeta() {
    const nombre = document.getElementById("nombre").value;
    const edad = document.getElementById("edad").value;
    const ciudad = document.getElementById("ciudad").value;

    if (nombre && edad && ciudad) {
      document.getElementById("tarjetaMostrar").innerHTML = `
        <h3>¡Hola, soy ${nombre}!</h3>
        <p>Edad: ${edad} años</p>
        <p>Ciudad: ${ciudad}</p>
      `;
    } else {
      alert("Por favor, llena todos los campos.");
    }
  }


//Ejercicio 20
let listaElementos = [];

function agregarElement(){
    const inputText = document.getElementById("inputText");
    listaElementos.push(inputText.value) 
    const parrafoText = document.getElementById("parrafoText");
    parrafoText.textContent = listaElementos;
}
//Ejercicio 21



function Numeroaleatorio() {
    const Resultado = document.getElementById ("Resultado")
    let numero = Math.floor(Math.random() * 10) + 1;  // Genera un nuevo número cada vez que se llama a la función
    Resultado.textContent = ("El resultado es :" + numero);
}




