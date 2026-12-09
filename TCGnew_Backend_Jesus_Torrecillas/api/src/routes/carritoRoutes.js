const express = require('express');
const router = express.Router();

const carritoController = require('../controllers/carritoController');
const carritoAuth = require('../middleware/carritoAuth');
const validateObjectId = require('../middleware/validateObjectId');

// Protegemos todas las rutas del carrito
router.use(carritoAuth);

// GET: consultar el carrito
router.get(
  '/',
  carritoController.obtenerCarrito
);

// POST: añadir una unidad
router.post(
  '/:id',
  validateObjectId(),
  carritoController.agregarCarta
);

// DELETE: eliminar una unidad
router.delete(
  '/:id',
  validateObjectId(),
  carritoController.eliminarCarta
);

module.exports = router;