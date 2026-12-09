const modelo = require("../model/gastos.model")

class GastosController{

    static async obtenerGastos(request, response){
        const datos = await modelo.obtenerGastos()
        return response.json(datos)
    }

    static async crearGastos(request, response){
        const [monto, fecha, id_categoria] = request.body
        const nuevoGasto = await modelo.crearGastos({monto, fecha, id_categoria})
        return response.json(nuevoGasto)
    }
}
module.exports = GastosController