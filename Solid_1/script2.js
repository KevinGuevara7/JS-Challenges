// Violación del Principio Abierto/Cerrado (OCP)
class Cliente {
    constructor(precio) {
        this.precio = precio
    }

    calcular(){
        throw new Error("El método no ha sido implementado");
    }
}

class Calculadora {
    constructor(cliente) {
        this.cliente = cliente
    }

    calcularCliente(){
        return this.cliente.calcular()
    }
}
class Vip extends Cliente{
    
    
     calcular (){

         console.log("Cliente VIP")
         return this.precio * 0.9 

    }
}
class Regular extends Cliente{
     
     calcular (){
        console.log("Cliente Regular")
        return this.precio * 0.8
       

    }
}

const cliente1 = new Vip(1800);
const cliente2 = new Regular(1800);

const calculadora1 = new Calculadora(cliente1);
console.log(calculadora1.calcularCliente());

const calculadora2 = new Calculadora(cliente2);
console.log(calculadora2.calcularCliente());
