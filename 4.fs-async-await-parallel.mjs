import { promises } from 'node:dns'
import { readFile } from 'node:fs/promises'

Promise.all(
    [readFile('./archivo.txt', 'utf-8'),
    readFile('./archivo2.txt', 'utf-8') 
    ]).then(([texto,segundotexto])=>{
        console.log('Primer texto:',texto)
        console.log('Segundo texto:',segundotexto)
    }
)

