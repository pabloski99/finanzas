const database = require("../db/conexion_db")

class GastosModel{

    static async obtenerGastos(){
        const [resultados] = await database.query(`
            SELECT movimiento.monto, categoria.nombre
            FROM movimiento
            JOIN categoria ON movimiento.id_categoria = categoria.id_categoria
        `)
        return resultados
    }

    static async crearGastos(monto, fecha, id_categoria){
        await database.query(
            "INSERT INTO movimiento (monto, fecha, id_categoria) VALUES (?, ?, ?)",
            [monto, fecha, id_categoria]
        )
    }
}
module.exports = GastosModel