import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class Producto extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare producto: string

  @column()
  declare cantidad: number
}