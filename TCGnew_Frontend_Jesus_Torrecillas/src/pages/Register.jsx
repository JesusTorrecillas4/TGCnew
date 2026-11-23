import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { registrarUsuario } from '../api.js';
import './Auth.css';

// El backend exige mínimo 12 caracteres (está en userService.js)
const MIN_PASSWORD = 12;

function Register() {
  const navigate = useNavigate();

  // "confirmar" solo existe en el frontend, para comprobar que repite bien la contraseña
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmar: '',
  });
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  // Actualiza el campo que se está escribiendo
  const cambiar = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const enviar = async (e) => {
    e.preventDefault();
    setError('');

    // Validamos en el navegador antes de molestar al backend
    // (el backend en los errores 422 solo devuelve un mensaje genérico)
    if (form.password.length < MIN_PASSWORD) {
      setError(`La contraseña debe tener mínimo ${MIN_PASSWORD} caracteres`);
      return;
    }
    if (form.password !== form.confirmar) {
      setError('Las contraseñas no coinciden');
      return;
    }

    setCargando(true);
    try {
      // OJO: no enviamos "confirmar". Tu backend rechaza campos que no conoce (error 422)
      await registrarUsuario({
        name: form.name,
        email: form.email,
        password: form.password,
      });

      // Cuenta creada: vamos a Login. "state" lleva el aviso que Login mostrará en verde
      navigate('/login', { state: { registrado: true } });
    } catch (err) {
      // Ej: 409 "El email ya está registrado"
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="card auth-card p-4">
        <h1 className="h3 auth-title text-center mb-1">Registrarse</h1>
        <p className="text-center text-muted mb-4">Crea una cuenta en TCGnew</p>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={enviar}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Nombre</label>
            <input
              id="name"
              name="name"
              type="text"
              className="form-control"
              minLength={2}      // igual que en el modelo de Mongoose
              maxLength={100}
              value={form.name}
              onChange={cambiar}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-control"
              placeholder="tu@email.com"
              value={form.email}
              onChange={cambiar}
              required
            />
          </div>

          <div className="mb-3">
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
            <div className="form-text">Mínimo {MIN_PASSWORD} caracteres.</div>
          </div>

          <div className="mb-4">
            <label htmlFor="confirmar" className="form-label">Repite la contraseña</label>
            <input
              id="confirmar"
              name="confirmar"
              type="password"
              className="form-control"
              value={form.confirmar}
              onChange={cambiar}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100" disabled={cargando}>
            {cargando ? 'Creando cuenta...' : 'Crear cuenta'}
          </button>
        </form>

        <p className="text-center mt-4 mb-0">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;