const mongoose = require('mongoose');

// Definimos los datos que guardamos en el carrito
const carritoSchema = new mongoose.Schema(
  {
    // Usuario propietario del carrito
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Usuari',
      required: true
    },

    // Carta añadida al carrito
    carta: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Carta',
      required: true
    },

    // Cantidad de unidades añadidas
    cantidad: {
      type: Number,
      required: true,
      default: 1,
      min: 1,
      validate: Number.isInteger
    }
  },

  // Guardamos las fechas de creación y modificación
  { timestamps: true }
);

// Evitamos que un usuario tenga dos registros de la misma carta
carritoSchema.index(
  { usuario: 1, carta: 1 },
  { unique: true }
);

// Exportamos el modelo
module.exports = mongoose.model('Carrito', carritoSchema);