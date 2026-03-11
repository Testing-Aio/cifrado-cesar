// Solicita parametros
const soliReq = () => {
console.log("Programa de cifrado de Cesar - ROT13 para incriptar información")
let text = prompt("Introduzca el mensaje a incriptar")
let space = prompt("Inserte el desplazamiento requerido")
console.log('Espere un momento hasta que incriptemos el mensaje')
// Conversión de type of text to number
space = +space
// Variable que contendra el texto incriptado
let inscryption = encrypt(text, space)
return inscryption
}

// Function que encripta el mensaje
const encrypt = (message, displ) => {
    let alphabet = "abcdefghijklmnopqrstuvwxyz"
    let ins = ""
    let allDispl = 0
    for(let i=0; i<message.length; i++){
        if(message[i] === ' ' ){
            ins += '0'
            continue
        }
        switch(message[i]){
            case(message[i].toUpperCase()):{
                alphabet = alphabet.toUpperCase()
                allDispl = alphabet.indexOf(message[i])+displ
                allDispl = lap(allDispl, alphabet)
                ins += alphabet[allDispl]
                break
            }
            case(message[i].toLowerCase()):{
                alphabet = alphabet.toLowerCase()
                allDispl = alphabet.indexOf(message[i])+displ
                allDispl = lap(allDispl, alphabet)
                ins += alphabet[allDispl]
                break
            }
            default: {
                ins += "0"
            }
        }
    }
    return ins
}

// Se renueva la busqueda de las posiciones que exceden el limite
const lap = (positions, sizeAlp) =>{
    let pos = positions
    if(pos >= sizeAlp.length){
        pos -= sizeAlp.length
        console.log(sizeAlp.length)
        console.log(pos)
    }
    return pos
}