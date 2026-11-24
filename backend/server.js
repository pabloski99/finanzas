console.log("hola este es mi promer en app en node")
const cors = require("cors")
    const express = require("express")
    const router = require ("./routes/router")
    const app = express()
    let puerto = 3000

   app.use(cors())
    app.use("/api",router)
    
    
    app.listen(puerto,()=>{
        console.log(`corriendo en el ${puerto}`)
    })
