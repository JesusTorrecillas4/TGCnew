// Aquí están todas las llamadas al backend.
// Usamos rutas relativas (/api/...) gracias al proxy de Vite.

// Función genérica que hace la petición y gestiona los errores
async function request(path, options = {}) {
  const res = await fetch(`/api${path}`, {
    headers: { 'Content-Type': 'application/json' }, // enviamos JSON
    ...options,
  });

  // Intentamos leer el JSON de la respuesta (si no hay, body queda en null)
  let body = null;
  try {
    body = await res.json();
  } catch {
    body = null;
  }

  // Si el servidor responde con error (400, 401, 409, 422...), lanzamos un Error
  // con el mensaje que manda el backend, para mostrarlo en el formulario
  if (!res.ok) {
    const error = new Error(body?.message || 'No se pudo completar la petición');
    error.status = res.status;
    throw error;
  }

  return body;
}

// POST /api/users/registro  ->  { success, data: user }
export function registrarUsuario({ name, email, password }) {
  return request('/users/registro', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });
}

// POST /api/users/login  ->  { success, data: { user, token } }
export function iniciarSesion({ email, password }) {
  return request('/users/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

// GET /api/cartas  ->  { success, data: [cartas] }
export function obtenerCartas() {
  return request('/cartas');
}