import { readFile } from 'node:fs/promises'

console.log('Leyendo el primer archivo...')

const texto = await readFile('./archivo.txt', 'utf-8')



console.log('Hacer cosas mientras lee el archivo')

console.log('Leyendo el segundo archivo...')

const segundotexto = await readFile('./archivo2.txt', 'utf-8')
