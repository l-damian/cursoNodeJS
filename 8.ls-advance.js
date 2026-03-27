const fs = require('node:fs/promises')
const path= require('node:path')

const folder=process.argv[2]??'.'


async function ls (folder){
    let files
    try{
    files = await fs.readdir(folder)
    }
    catch{
        console.log('Error al leer el diectorio: ${folder}')
        process.exit(1)
    }
    
    const filesPromises = files.map(async file =>{
        const filePath = path.join(folder,file) 
        let stats
        try{
            stats=fs.stat(filePath)//Estatus informacion del archivo
        }
        catch{
            console.log('No se pudo leer el archivo: ${filePath}')
            process.exit(1)
        }

        const esDirectorio = (await stats).isDirectory
        const fileType = esDirectorio?'d':'f'
        const fileSize = (await stats).size.toString()
        const fileModified = (await stats).mtime.toLocaleString()

        return `${fileType} ${file.padEnd(30)} ${fileSize} ${fileModified}`
    })

    const filesInfo = await Promise.all(filesPromises)

    filesInfo.forEach(filesInfo => console.log(filesInfo))
}

ls(folder)