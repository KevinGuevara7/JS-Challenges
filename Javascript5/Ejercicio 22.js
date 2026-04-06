let oscuro = false;

function Modooscuro() {

    const Fondo = document.getElementById("Fondo")
    const Texto = document.getElementById("Texto")
    const H1 = document.getElementById("h1")
if (!oscuro){
    Fondo.style.background = "white"
    Texto.style.color = "black"
    H1.style.color = "black"
    H1.style.background="brown"

    oscuro=true;
}
else{
    Fondo.style.background = "black"
    Texto.style.color = "white"
    H1.style.color = "white"
    H1.style.background="rgb(99, 11, 11)"
    oscuro = false;
}
}
