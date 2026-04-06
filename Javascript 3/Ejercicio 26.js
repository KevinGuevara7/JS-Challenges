//codigo profesor Alexis


let num 

do {
    num = Number(prompt("Digite un numero para la piramide"))

    if (num < 1 || num > 100) {
        alert("Numero no permitido\nDigite un numero entre 1 y 100")
    }

} while (num < 1 || num > 100)

drawPyramid(num)


// --------------------
function drawPyramid(insertedNum) {
    let rowsAmount = calculateRows(insertedNum)
    

    for(let currentRow = 1; currentRow <= rowsAmount; currentRow++) {
        let leftSpaces = calculateSpaces(currentRow, rowsAmount)

        let minNum = Math.pow((currentRow - 1), 2) + 1 
        let maxNum = Math.pow(currentRow, 2)
        let numberRow = createNumberRow(minNum, maxNum, insertedNum)

        console.log(leftSpaces + numberRow)
    }
}


// --------------------
function calculateRows(num) {
    let currentNum = 1
    let isRowsAmountFound = false

    while (isRowsAmountFound === false) {
        let square = Math.pow(currentNum, 2)

        if (square === num) {
            isRowsAmountFound = true
            return currentNum

        } else if (square < num) {
            currentNum++

        } else if (square > num) {
            isRowsAmountFound = true
            return currentNum
        }
    }
}


// --------------------
function calculateSpaces(currentRow, rowsAmount) {
    let spaces = ""

    for(let i = 0; i < (rowsAmount - currentRow); i++) {
        spaces += "   "
    }

    return spaces
}


// --------------------
function createNumberRow(minNum, maxNum, insertedNum) {
    let finalNum = insertedNum < maxNum ? insertedNum : maxNum
    let numberRow = ""

    for(let i = minNum; i <= finalNum; i++) {
        if(i < 10) {
            numberRow += "0" + i + " "

        } else {
            numberRow += i + " "
        }
    }

    return numberRow
}