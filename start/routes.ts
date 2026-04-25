import router from '@adonisjs/core/services/router'

// IMPORTS RELATIVOS (SIN ALIAS)
const ProductosController = () => import('../app/controllers/productos_controller.ts')
const ClientesController = () => import('../app/controllers/clientes_controller.ts')
const FacturasController = () => import('../app/controllers/facturas_controller.ts')

// RUTA DE PRUEBA
router.get('/', async () => {
  return {
    mensaje: 'API funcionando correctamente'
  }
})

router.get('/productos', [ProductosController, 'index'])
router.post('/productos', [ProductosController, 'store'])

router.get('/clientes', [ClientesController, 'index'])
router.post('/clientes', [ClientesController, 'store'])

router.get('/facturas', [FacturasController, 'index'])
router.post('/facturas', [FacturasController, 'store'])