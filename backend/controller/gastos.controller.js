const modelo = require("../model/gastos.model")

class GastosController{

    static async obtenerGastos(request, response){
        const datos = await modelo.obtenerGastos()
        return response.json(datos)
    }

      static async crearGastos(request, response){
        const monto = request.body.monto
        const fecha = request.body.fecha
        const id_categoria = request.body.id_categoria

        await modelo.crearGastos(monto, fecha, id_categoria)

        return response.json({ mensaje: "Gasto guardado" })
    }
}
module.exports = GastosController
