import type { HttpContext } from '@adonisjs/core/http'
import Producto from '#models/producto'

export default class ProductoController {

  async index({ response }: HttpContext) {
    const productos = await Producto.all()
    return response.json(productos)
  }

  async store({ request, response }: HttpContext) {
    const data = request.only(['producto', 'cantidad'])
    const producto = await Producto.create(data)
    return response.json(producto)
  }
}