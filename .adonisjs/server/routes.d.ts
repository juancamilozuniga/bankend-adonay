import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'productos.index': { paramsTuple?: []; params?: {} }
    'productos.store': { paramsTuple?: []; params?: {} }
    'clientes.index': { paramsTuple?: []; params?: {} }
    'clientes.store': { paramsTuple?: []; params?: {} }
    'facturas.index': { paramsTuple?: []; params?: {} }
    'facturas.store': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'productos.index': { paramsTuple?: []; params?: {} }
    'clientes.index': { paramsTuple?: []; params?: {} }
    'facturas.index': { paramsTuple?: []; params?: {} }
  }
  HEAD: {
    'productos.index': { paramsTuple?: []; params?: {} }
    'clientes.index': { paramsTuple?: []; params?: {} }
    'facturas.index': { paramsTuple?: []; params?: {} }
  }
  POST: {
    'productos.store': { paramsTuple?: []; params?: {} }
    'clientes.store': { paramsTuple?: []; params?: {} }
    'facturas.store': { paramsTuple?: []; params?: {} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}