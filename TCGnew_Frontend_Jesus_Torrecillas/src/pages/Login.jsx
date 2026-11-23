import { useState } from 'react';
import { Link, useLocation, useNavigate, useOutletContext } from 'react-router-dom';

import { iniciarSesion } from '../api.js';
import './Auth.css';

function Login() {
  const navigate = useNavigate();   // para cambiar de página por código
  const location = useLocation();   // para leer el aviso que envía Register
  const { setUser } = useOutletContext(); // viene del <Outlet context=... /> de App.jsx

  // Lo que el usuario escribe en el formulario
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');       // mensaje de error a mostrar
  const [cargando, setCargando] = useState(false); // true mientras esperamos al backend

  // Se ejecuta en cada tecla: actualiza solo el campo que se está escribiendo
  const cambiar = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Se ejecuta al enviar el formulario
  const enviar = async (e) => {
    e.preventDefault(); // evita que el formulario recargue la página
    setError('');
    setCargando(true);

    try {
      // Llamamos al backend: POST /api/users/login
      const respuesta = await iniciarSesion(form);
      const { user, token } = respuesta.data;

      // Guardamos la sesión para que siga al recargar la web
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      setUser(user); // actualiza el navbar al instante

      navigate('/'); // vamos a la página principal
    } catch (err) {
      // Mostramos el mensaje del backend (ej: "Credenciales incorrectas")
      setError(err.message);
    } finally {
      setCargando(false); // pase lo que pase, reactivamos el botón
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="card auth-card p-4">
        <h1 className="h3 auth-title text-center mb-1">Iniciar sesión</h1>
        <p className="text-center text-muted mb-4">Introduce tus datos para acceder</p>

        {/* Aviso verde que llega desde Register tras crear la cuenta */}
        {location.state?.registrado && (
          <div className="alert alert-success">
            Cuenta creada correctamente. Ya puedes iniciar sesión.
          </div>
        )}

        {/* Aviso rojo si el login falla */}
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={enviar}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              id="email"
              name="email"          // debe coincidir con la clave del estado (form.email)
              type="email"
              className="form-control"
              placeholder="tu@email.com"
              value={form.email}
              onChange={cambiar}
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="form-label">Contraseña</label>
            <input
              id="password"
              name="password"
              type="password"
              className="form-control"
              value={form.password}
              onChange={cambiar}
              required
            />
          </div>

          {/* Mientras carga, el botón se desactiva para evitar dobles envíos */}
          <button type="submit" className="btn btn-primary w-100" disabled={cargando}>
            {cargando ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <p className="text-center mt-4 mb-0">
          ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;