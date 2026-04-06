let altura = 8;

for (let i = 1; i <= altura; i++) {
    let linea = '#-#-#-#';
    for (let j = 1; j <= altura - i; j++) {
        linea += ' ';
    }
    for (let K = 1; K <= 2 * i - 1; K++) {
        linea += '';
    }
    console.log(linea);
}
