import type { HttpContext } from '@adonisjs/core/http'
import Factura from '#models/factura'

export default class FacturasController {

  async index({ response }: HttpContext) {
    const facturas = await Factura.query()
      .preload('producto')
      .preload('cliente')

    return response.json(facturas)
  }

  async store({ request, response }: HttpContext) {
    const data = request.only(['idProducto', 'codigoCliente'])
    const factura = await Factura.create(data)
    return response.json(factura)
  }
}