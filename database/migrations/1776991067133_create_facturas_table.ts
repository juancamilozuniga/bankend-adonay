import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'facturas'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      // relaciones
      table.integer('id_producto').unsigned()
      table.integer('codigo_cliente').unsigned()

      table
        .foreign('id_producto')
        .references('id')
        .inTable('productos')
        .onDelete('CASCADE')

      table
        .foreign('codigo_cliente')
        .references('codigo')
        .inTable('clientes')
        .onDelete('CASCADE')

      table.timestamps()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}