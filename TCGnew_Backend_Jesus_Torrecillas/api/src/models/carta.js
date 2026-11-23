// Importamos mongoose, la librería que conecta Node con MongoDB
const mongoose = require('mongoose');

// El "schema" es el molde: dice qué campos tiene una carta y qué reglas cumplen.
// Si intentas guardar una carta que no cumple las reglas, MongoDB no la guarda
// y devuelve el mensaje de error que ponemos aquí.
const cartaSchema = new mongoose.Schema(
  {
    // NOMBRE de la carta, ej: "Monkey D. Luffy"
    nombre: {
      type: String,                                   // tipo texto
      required: [true, 'El nombre es obligatorio'],   // obligatorio; si falta, sale este mensaje
      trim: true,                                     // quita espacios al principio y al final
    },

    // FRANQUICIA de la carta: One Piece o Pokémon.
    // No se guarda el nombre, sino el _id de una categoría ya creada (relación entre colecciones).
    category: {
      type: mongoose.Schema.Types.ObjectId,           // tipo "id de MongoDB"
      ref: 'Category',                                // indica a qué modelo apunta el id
      required: [true, 'La franquicia (categoría) es obligatoria'],
    },

    // RAREZA, ej: "Leader", "Rara", "Holo Rare".
    // Es texto libre porque One Piece y Pokémon usan nombres distintos.
    rareza: {
      type: String,
      required: [true, 'La rareza es obligatoria'],
      trim: true,
    },

    // TIPO de carta, ej: "Leader" o "Evento" en One Piece, "Fuego" o "Agua" en Pokémon
    tipo: {
      type: String,
      required: [true, 'El tipo es obligatorio'],
      trim: true,
    },

    // EXPANSIÓN o colección a la que pertenece, ej: "OP-05" o "Base Set".
    // No es obligatoria: si no se envía, simplemente queda vacía.
    expansion: {
      type: String,
      trim: true,
    },

    // PRECIO en euros
    precio: {
      type: Number,                                   // tipo número
      required: [true, 'El precio es obligatorio'],
      min: [0, 'El precio no puede ser negativo'],    // valor mínimo permitido: 0
    },

    // STOCK: unidades disponibles en la tienda
    stock: {
      type: Number,
      default: 0,                                     // si no se indica, vale 0
      min: [0, 'El stock no puede ser negativo'],
    },

    // IMAGEN: dirección web (URL) de la foto de la carta.
    // No es obligatoria: si falta, el frontend muestra una imagen de relleno.
    imagen: {
      type: String,
      trim: true,
    },
  },
  // timestamps: true crea solos dos campos en cada carta:
  // createdAt (cuándo se creó) y updatedAt (cuándo se modificó por última vez)
  { timestamps: true }
);

// Creamos el modelo "Carta" a partir del molde y lo exportamos.
// Con este modelo es con el que el resto del backend (cartaService.js) guarda y busca cartas.
// MongoDB guardará las cartas en una colección llamada "cartas" (Mongoose pone el plural solo).
module.exports = mongoose.model('Carta', cartaSchema);