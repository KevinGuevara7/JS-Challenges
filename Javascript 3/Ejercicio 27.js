function SumarTablas(Limite) {
 let Multiplicacion=0;
 let Multiplicacion2=0;
    for (let i = 1; i < 10; i++) {
        console.log ("Tabla de multiplicar " + i)  
        
        
    for (let k = 1; k <= Limite; k++) { 
        Multiplicacion2 = i * k;
       Multiplicacion += i * k; 
       
            console.log (i + "x" + k + "=" +Multiplicacion2)
            
        }
       
     
    }

    return Multiplicacion
}

console.log (SumarTablas(10))