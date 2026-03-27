const fs = require('node:fs')

console.log('Leyendo el primer archivo...')
//sincrono

const texto = fs.readFileSync('./archivo.txt','utf-8')
console.log('primer texto:',texto)


console.log('Leyendo el segundo archivo...')
//sincrono
const segundotexto = fs.readFileSync('./archivo2.txt','utf-8')
console.log('segundo texto:',segundotexto)
