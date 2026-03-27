const fs = require('node:fs/promises')

console.log('Leyendo el primer archivo...')

const texto = fs.readFile('./archivo.txt', 'utf-8')
.then(texto => {
    console.log('Primer texto', texto)
}

)

console.log('Hacer cosas mientras lee el archivo')

console.log('Leyendo el segundo archivo...')

const segundotexto = fs.readFile('./archivo2.txt', 'utf-8')
.then(segundotexto =>{
     console.log('segundo texto:',segundotexto)
})