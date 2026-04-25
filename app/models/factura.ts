import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'

import Producto from '#models/producto'
import Cliente from '#models/cliente'

export default class Factura extends BaseModel {

  @column({ isPrimary: true })
  declare id: number

  // 👇 IMPORTANTE (evita error snake_case)
  @column({ columnName: 'id_producto' })
  declare idProducto: number

  @column({ columnName: 'codigo_cliente' })
  declare codigoCliente: number

  // RELACIONES
  @belongsTo(() => Producto, {
    foreignKey: 'idProducto'
  })
  declare producto: BelongsTo<typeof Producto>

  @belongsTo(() => Cliente, {
    foreignKey: 'codigoCliente'
  })
  declare cliente: BelongsTo<typeof Cliente>
}