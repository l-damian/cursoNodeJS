const path = require('node:path')

//bara separadora de carpetas según S.O.
console.log(path.sep)

//unir rutas con path.join
const filepath = path.join('carpeta','subcarpeta','password.txt')
console.log('ruta completa:',filepath)

const filename = path.basename(filepath) 
console.log('nombre archivo:',filename)

const filenamesinext=path.basename(filename,'.txt')
console.log('nombre archivo sin extension:',filenamesinext)

const extension=path.extname(filename)
console.log(extension)