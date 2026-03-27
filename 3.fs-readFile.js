const fs = require('node:fs')

console.log('Leyendo el primer archivo...')
//sincrono
/*
const texto = fs.readFileSync('./archivo.txt','utf-8')
console.log(texto)
*/
const texto = fs.readFile('./archivo.txt', 'utf-8',(err, texto) => {
    console.log('primer texto:',texto)
}
)

console.log('Hacer cosas mientras lee el archivo')

console.log('Leyendo el segundo archivo...')
/*
//sincrono
const segundotexto = fs.readFileSync('./archivo2.txt','utf-8')
console.log(segundotexto)
*/
const segundotexto = fs.readFile('./archivo2.txt', 'utf-8',(err, segundotexto) => {
    console.log('segundo texto:',segundotexto)
}
)