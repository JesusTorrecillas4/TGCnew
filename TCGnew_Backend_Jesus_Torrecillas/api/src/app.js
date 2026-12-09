const express = require('express');

// Importamos las rutas existentes
const cartaRoutes = require('./routes/cartaRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes');

// NUEVO: importamos las rutas del carrito
const carritoRoutes = require('./routes/carritoRoutes');

// Importamos los manejadores de errores
const {
  notFound,
  errorHandler
} = require('./middleware/errorHandler');

// Creamos la aplicación Express
const app = express();

// Permitimos recibir datos en formato JSON
app.use(express.json());

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('API TCGnew arrancado');
});

// Rutas de la API
app.use('/api/products', cartaRoutes);
app.use('/api/cartas', cartaRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);

// NUEVO: activamos los endpoints del carrito
app.use('/api/carrito', carritoRoutes);

// Gestionamos las rutas inexistentes
app.use(notFound);

// Gestionamos los errores de la aplicación
app.use(errorHandler);

module.exports = app;