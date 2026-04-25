/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  productos: {
    index: typeof routes['productos.index']
    store: typeof routes['productos.store']
  }
  clientes: {
    index: typeof routes['clientes.index']
    store: typeof routes['clientes.store']
  }
  facturas: {
    index: typeof routes['facturas.index']
    store: typeof routes['facturas.store']
  }
}
