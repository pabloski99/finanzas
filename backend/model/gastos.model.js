const database = require("../db/conexion_db")

class GastosModel{

    static async obtenerGastos(){
        const [resultados] = await database.query(`SELECT movimiento.monto, categoria.nombre
     FROM movimiento
    JOIN categoria ON movimiento.id_categoria = categoria.id_categoria
        `)
        return resultados
    }
}

const prueba =GastosModel
prueba.obtenerGastos()
module.exports = GastosModel