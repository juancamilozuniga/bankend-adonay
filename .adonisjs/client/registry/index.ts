/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

const placeholder: any = {}

const routes = {
  'productos.index': {
    methods: ["GET","HEAD"],
    pattern: '/productos',
    tokens: [{"old":"/productos","type":0,"val":"productos","end":""}],
    types: placeholder as Registry['productos.index']['types'],
  },
  'productos.store': {
    methods: ["POST"],
    pattern: '/productos',
    tokens: [{"old":"/productos","type":0,"val":"productos","end":""}],
    types: placeholder as Registry['productos.store']['types'],
  },
  'clientes.index': {
    methods: ["GET","HEAD"],
    pattern: '/clientes',
    tokens: [{"old":"/clientes","type":0,"val":"clientes","end":""}],
    types: placeholder as Registry['clientes.index']['types'],
  },
  'clientes.store': {
    methods: ["POST"],
    pattern: '/clientes',
    tokens: [{"old":"/clientes","type":0,"val":"clientes","end":""}],
    types: placeholder as Registry['clientes.store']['types'],
  },
  'facturas.index': {
    methods: ["GET","HEAD"],
    pattern: '/facturas',
    tokens: [{"old":"/facturas","type":0,"val":"facturas","end":""}],
    types: placeholder as Registry['facturas.index']['types'],
  },
  'facturas.store': {
    methods: ["POST"],
    pattern: '/facturas',
    tokens: [{"old":"/facturas","type":0,"val":"facturas","end":""}],
    types: placeholder as Registry['facturas.store']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
