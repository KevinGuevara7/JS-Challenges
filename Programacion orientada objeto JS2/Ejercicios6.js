class CuentaBancaria {

    #numeroCuenta;//no llamarlas antes con un #atributo
    #titular;
    #saldo;
    #tipoCuenta;
    #estado;

    constructor(numeroCuenta, tipoCuenta, estado, saldo, titular) {

        this.#numeroCuenta = numeroCuenta;
        this.#titular = titular;
        this.#saldo = saldo; //Colocarle valores numericos a un this y llamarlo luego como #saldo
        this.#tipoCuenta = tipoCuenta;
        this.#estado = estado;

    }
    setnumeroCuenta(numeroCuenta){
        this.#numeroCuenta=numeroCuenta;
    }
    getnumeroCuenta(){
        return this.#numeroCuenta;
    }
    settitular(titular){
        this.#titular=titular;
    }
    gettitular(){
        return this.#titular;
    }
    settipoCuenta(tipoCuenta){
        this.#tipoCuenta= tipoCuenta;
    }
    gettipoCuenta(){
        return this.#tipoCuenta;
    }
    setSaldo(saldo){
        this.#saldo= saldo;
    }
    getSaldo() { 
      return this.#saldo; 
    }
    setEstado() { 
      return this.#estado; 
    }

    getEstado(nuevoEstado) { 
      return this.#estado = nuevoEstado;
     }
     mostrarDetalles(){
        return`
El numero de la cuenta:${this.#numeroCuenta}
El titular de la cuenta: ${this.#titular}
El tipo de cuenta: ${this.#tipoCuenta}
El saldo de la cuenta: ${this.#saldo}
El estado de la cuenta: ${this.#estado} 
            `
     }
}



class Cliente { //no se pudo observar cuando terminan las clases porque se combinaba en la misma linea con otro codigo

    #nombre;
    #idCliente;
    #direccion;
    #telefono;  //coloca el constructor despues de los get/set
    #cuentas;
 constructor(nombre,idCliente,direccion,telefono,cuentas) {


        this.#nombre = nombre;
        this.#idCliente = idCliente;
        this.#direccion = direccion;    //poner un this despues del = / no colocar el # depues del this. / un arreglo en un this
        this.#telefono = telefono;
        this.#cuentas = cuentas;
 } 
     setnombre(nombre){
        this.#idCliente= nombre;
     }
     getnombre(){
        return this.#nombre;
     }
     setidCliente(idCliente){
        this.#idCliente= idCliente;
     }
     
     getidCliente(){
        return this.#idCliente;
     }
     setdireccion(direccion){
        this.#direccion= direccion;
     }
     getdireccion(){
        return this.#direccion;
     }
     settelefono(telefono){
        this.#telefono= telefono;
     }
     gettelefono(){
        this.#telefono;
     }
    setcuentas(cuentas){
        this.#cuentas = cuentas;
    } 
    getcuentas() {
        return this.#cuentas; 
                                       //los set vn primero y en minuscula
    }
      }
    

class transaccion {
    #idTransaccion;
    #tipo;
    #monto;
    #fecha;
    #cuentaDestino;

    
    constructor(idTransaccion, tipo, monto, cuentaDestino,fecha) {
        this.#idTransaccion = idTransaccion;
        this.#tipo = tipo;
        this.#monto = monto;
        this.#fecha = fecha;
        this.#cuentaDestino= cuentaDestino;
    }
     setTransaccion(idTransaccion){
        this.#idTransaccion=idTransaccion;
     }
     getTransaccion(){
        return this.#idTransaccion;
     }
     settipo(tipo){
        this.#tipo= tipo;
     }
     
     gettipo(){
        return this.#tipo;
     }
     setmonto(monto){
        this.#monto= monto;
     }
     getmonto(){
        return this.#monto;
     }
     setfecha(fecha){
        this.#fecha= fecha;
     }
     getfecha(){
        this.#fecha;
     }
    setcuentaDestino(cuentaDestino){
        this.#cuentaDestino = cuentaDestino;
    } 
    getcuentasDestino() {
        return this.#cuentaDestino; }

}

const cuentaBancarias= []
function preguntar (mensaje){
    return prompt (mensaje);
}
function mostrarMenu(){
    return `
1. Registrar cuenta bancaria
2. Mostrar cuenta bancaria
3. Editar cuenta bancaria
4. Eliminar cuenta bancaria`
}

async function menu(){
    let opcion;
    do {
        opcion = preguntar(mostrarMenu())

        switch (opcion){
              case '1':

                
     const  numeroCuenta = preguntar("Ingrese el numero de cuenta")
     const  titular = preguntar ("Ingrese titular")
     const  saldo = preguntar ("Ingrese el saldo")
     const  tipoCuenta = preguntar ("Ingrese el tipo de cuenta")
     const  estado = preguntar ("Ingrese el estado de la cuenta")

     cuentaBancarias.push(new CuentaBancaria(numeroCuenta,tipoCuenta,estado,saldo,titular));
     break;
     case '2':

     if (cuentaBancarias.length ===0) {
         
        console.log("No hay cuentas bancarias");
     }else{

        console.log("Cuentas Bancarias :");
        cuentaBancarias.forEach((c,i) => {
         console.log(${i + 1}. ${c.numeroCuenta},${c.titular},${c.saldo},${c.tipoCuenta},${c.estado});
        });

     }
     break;
     case '3':
        let ActualizarCuenta = prompt("Digite el numero de cuenta que quiere actualizar")
        let indice = cuentaBancarias = cuentaBancarias.findIndex(cuentaBancarias => cuentaBancarias.numeroCuenta === ActualizarCuenta)
        
        if(indice !==-1){
     const  NuevonumeroCuenta = preguntar("Ingrese el numero de cuenta")
     const  Nuevotitular = preguntar ("Ingrese titular")
     const  Nuevosaldo = preguntar ("Ingrese el saldo")
     const  NuevotipoCuenta = preguntar ("Ingrese el tipo de cuenta")
     const  Nuevoestado = preguntar ("Ingrese el estado de la cuenta")

       cuentaBancarias[indice].numeroCuenta = NuevonumeroCuenta;
       cuentaBancarias[indice].titular = Nuevotitular;
       cuentaBancarias[indice].saldo = Nuevosaldo;
       cuentaBancarias[indice].tipoCuenta = NuevotipoCuenta;
       cuentaBancarias[indice].estado = Nuevoestado;

    alert("ESTA CUENTA HA SIDO ACTUALIZADA")
    }
    else{
    console.log ("cuenta no encontrada")

    }
    break;
    case '4':
        let idEliminar = prompt("Ingresa la cuenta que quieres eliminar")
        let Indice = cuentaBancarias = cuentaBancarias.findIndex(cuentaBancarias => cuentaBancarias.numeroCuenta === idEliminar)
 if(Indice ===-1){

  cuentaBancarias.splice(Indice,1)
  alert("Cuenta bancaria eliminada")
 }else{
    console.log ("Cuenta no encontrada")
  }
  break;

 }       

    }while (true);

}

mostrarMenu()