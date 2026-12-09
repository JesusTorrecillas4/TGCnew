// Función genérica para realizar peticiones al backend
async function request(path, options = {}) {

  // Realizamos la petición utilizando el proxy de Vite
  const res = await fetch(`/api${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    }
  });

  let body = null;

  // Intentamos convertir la respuesta a JSON
  try {
    body = await res.json();
  } catch {
    body = null;
  }

  // Comprobamos si la petición ha fallado
  if (!res.ok) {

    const error = new Error(
      body?.message || 'No se pudo completar la petición'
    );

    error.status = res.status;

    throw error;
  }

  return body;
}


// Registramos un usuario
export function registrarUsuario({ name, email, password }) {

  return request('/users/registro', {
    method: 'POST',
    body: JSON.stringify({ name, email, password })
  });

}


// Iniciamos sesión
export function iniciarSesion({ email, password }) {

  return request('/users/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });

}


// Obtenemos todas las cartas
export function obtenerCartas() {
  return request('/cartas');
}


// ==========================================
// NUEVAS FUNCIONES DEL CARRITO
// ==========================================

// Obtenemos el token guardado al iniciar sesión
function cabeceraToken() {

  const token = localStorage.getItem('token');

  return {
    Authorization: `Bearer ${token}`
  };

}


// Consultamos el carrito del usuario
export function obtenerCarrito() {

  return request('/carrito', {
    method: 'GET',
    headers: cabeceraToken()
  });

}


// Añadimos una unidad al carrito
export function agregarAlCarrito(id) {

  return request(`/carrito/${id}`, {
    method: 'POST',
    headers: cabeceraToken()
  });

}


// Eliminamos una unidad del carrito
export function eliminarDelCarrito(id) {

  return request(`/carrito/${id}`, {
    method: 'DELETE',
    headers: cabeceraToken()
  });

}