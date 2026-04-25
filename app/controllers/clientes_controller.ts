import type { HttpContext } from '@adonisjs/core/http'
import Cliente from '#models/cliente'

export default class ClienteController {

  async index({ response }: HttpContext) {
    const clientes = await Cliente.all()
    return response.json(clientes)
  }

  async store({ request, response }: HttpContext) {
    const data = request.only(['nombre', 'correo', 'password'])
    const cliente = await Cliente.create(data)

    return response.json(cliente)
  }

}