const Carrito = require('../models/carrito');
const Carta = require('../models/carta');
const AppError = require('../utils/AppError');

// Obtenemos las cartas del carrito de un usuario
const obtenerCarrito = async (usuarioId) => {

  // Buscamos únicamente las cartas de este usuario
  const carrito = await Carrito.find({
    usuario: usuarioId
  }).populate({
    path: 'carta',
    populate: {
      path: 'category',
      select: 'name slug'
    }
  });

  // Devolvemos los datos de las cartas junto a su cantidad
  return carrito
    .filter(item => item.carta !== null)
    .map(item => ({
      ...item.carta.toObject(),
      cantidad: item.cantidad
    }));
};


// Añadimos una unidad al carrito
const agregarCarta = async (usuarioId, cartaId) => {

  // Buscamos la carta en MongoDB
  const carta = await Carta.findById(cartaId);

  // Comprobamos que exista
  if (!carta) {
    throw new AppError(
      404,
      'NOT_FOUND',
      'Carta no encontrada'
    );
  }

  // Comprobamos que tenga unidades disponibles
  if (!Number.isInteger(carta.stock) || carta.stock <= 0) {
    throw new AppError(
      409,
      'SIN_STOCK',
      'Esta carta está agotada'
    );
  }

  // Buscamos si el usuario ya tiene esta carta
  const existente = await Carrito.findOne({
    usuario: usuarioId,
    carta: cartaId
  });

  if (existente) {

    // Aumentamos la cantidad solo si no supera el stock
    const actualizado = await Carrito.findOneAndUpdate(
      {
        _id: existente._id,
        cantidad: { $lt: carta.stock }
      },
      {
        $inc: { cantidad: 1 }
      },
      {
        new: true
      }
    );

    // Si no se ha actualizado, hemos alcanzado el límite
    if (!actualizado) {
      throw new AppError(
        409,
        'STOCK_INSUFICIENTE',
        'No hay más unidades disponibles'
      );
    }

  } else {

    try {

      // Creamos una nueva línea del carrito
      await Carrito.create({
        usuario: usuarioId,
        carta: cartaId,
        cantidad: 1
      });

    } catch (error) {

      // Evitamos duplicados si llegan dos peticiones a la vez
      if (error.code === 11000) {
        return agregarCarta(usuarioId, cartaId);
      }

      throw error;
    }
  }

  // Devolvemos el carrito actualizado
  return obtenerCarrito(usuarioId);
};


// Eliminamos una unidad del carrito
const eliminarCarta = async (usuarioId, cartaId) => {

  // Buscamos la carta del usuario
  const filtro = {
    usuario: usuarioId,
    carta: cartaId
  };

  // Si tiene más de una unidad, restamos una
  const actualizado = await Carrito.findOneAndUpdate(
    {
      ...filtro,
      cantidad: { $gt: 1 }
    },
    {
      $inc: { cantidad: -1 }
    }
  );

  // Si solo tiene una unidad, eliminamos el registro
  if (!actualizado) {
    await Carrito.findOneAndDelete({
      ...filtro,
      cantidad: 1
    });
  }

  // Devolvemos el carrito actualizado
  return obtenerCarrito(usuarioId);
};


// Exportamos las funciones
module.exports = {
  obtenerCarrito,
  agregarCarta,
  eliminarCarta
};