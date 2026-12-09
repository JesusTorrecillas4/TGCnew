const carritoService = require('../services/carritoService');

// Consultamos el carrito del usuario
const obtenerCarrito = async (req, res, next) => {

  try {

    const carrito = await carritoService.obtenerCarrito(
      req.user.id
    );

    res.status(200).json({
      success: true,
      data: carrito
    });

  } catch (error) {
    next(error);
  }
};


// Añadimos una carta
const agregarCarta = async (req, res, next) => {

  try {

    const carrito = await carritoService.agregarCarta(
      req.user.id,
      req.params.id
    );

    res.status(200).json({
      success: true,
      data: carrito
    });

  } catch (error) {
    next(error);
  }
};


// Eliminamos una unidad
const eliminarCarta = async (req, res, next) => {

  try {

    const carrito = await carritoService.eliminarCarta(
      req.user.id,
      req.params.id
    );

    res.status(200).json({
      success: true,
      data: carrito
    });

  } catch (error) {
    next(error);
  }
};


// Exportamos los controladores
module.exports = {
  obtenerCarrito,
  agregarCarta,
  eliminarCarta
};