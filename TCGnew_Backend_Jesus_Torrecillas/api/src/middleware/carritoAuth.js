const jwt = require('jsonwebtoken');
const User = require('../models/usuari');

// Protegemos las rutas del carrito
async function carritoAuth(req, res, next) {

  // Obtenemos la cabecera Authorization
  const authorization = req.headers.authorization;

  // Comprobamos que se haya enviado un token
  if (!authorization || !authorization.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Debes iniciar sesión'
    });
  }

  // Extraemos el token
  const token = authorization.split(' ')[1];

  let payload;

  try {

    // Verificamos el token generado por el login actual
    payload = jwt.verify(token, process.env.JWT_SECRET);

  } catch (error) {

    return res.status(401).json({
      success: false,
      message: 'Token inválido o caducado'
    });

  }

  try {

    // Comprobamos que el usuario exista y esté activo
    const usuario = await User.findById(payload.id);

    if (!usuario || !usuario.active) {
      return res.status(401).json({
        success: false,
        message: 'Usuario no disponible'
      });
    }

    // Guardamos el identificador del usuario autenticado
    req.user = {
      id: usuario._id
    };

    // Permitimos continuar hacia la ruta
    next();

  } catch (error) {
    next(error);
  }
}

module.exports = carritoAuth;