import { useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';

import './App.css';

// Al abrir la web, miramos si ya había una sesión guardada en el navegador
function leerUsuarioGuardado() {
  try {
    const guardado = localStorage.getItem('user');
    return guardado ? JSON.parse(guardado) : null;
  } catch {
    return null;
  }
}

function App() {
  // user = usuario con sesión iniciada (null si no hay sesión)
  const [user, setUser] = useState(leerUsuarioGuardado);
  const navigate = useNavigate();

  // Cerrar sesión: borramos lo guardado, vaciamos el usuario y volvemos al inicio
  const cerrarSesion = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  return (
    <div>
      {/* Menú de navegación con Bootstrap */}
      <nav className="navbar navbar-expand bg-dark" data-bs-theme="dark">
        <div className="container">

          <Link className="navbar-brand fw-bold" to="/">
            TCG<span className="text-info">new</span>
          </Link>

          <div className="navbar-nav ms-auto align-items-center">
            <Link className="nav-link" to="/">Inicio</Link>

            {/* Si hay sesión mostramos el nombre y "Salir"; si no, Login y Registro */}
            {user ? (
              <>
                <span className="navbar-text mx-2">Hola, {user.name}</span>
                <button className="btn btn-outline-light btn-sm" onClick={cerrarSesion}>
                  Salir
                </button>
              </>
            ) : (
              <>
                <Link className="nav-link" to="/login">Login</Link>
                <Link className="btn btn-info btn-sm ms-2" to="/register">Registro</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Outlet muestra la página de la URL actual.
          context pasa user y setUser a esas páginas (Login lo necesita para guardar la sesión) */}
      <Outlet context={{ user, setUser }} />
    </div>
  );
}

export default App;