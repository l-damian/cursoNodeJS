const fs = require('node:fs')

const sts = fs.statSync('./archivo.txt')

console.log(
    sts.isFile(),
    sts.isDirectory(),
    sts.isSymbolicLink(),
    sts.Size
)