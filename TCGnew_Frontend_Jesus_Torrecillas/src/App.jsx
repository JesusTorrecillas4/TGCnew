
import { useState } from 'react';
import {
  Link,
  Outlet,
  useNavigate,
  Routes,
  Route
} from 'react-router-dom';

// Importamos las páginas
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';

import './App.css';

// Comprobamos si existe un usuario guardado
function leerUsuarioGuardado() {
  try {
    const guardado = localStorage.getItem('user');
    return guardado ? JSON.parse(guardado) : null;
  } catch {
    return null;
  }
}

// Estructura común de las páginas
function Layout() {

  // Guardamos el usuario que ha iniciado sesión
  const [user, setUser] = useState(leerUsuarioGuardado);

  const navigate = useNavigate();

  // Cerramos la sesión del usuario
  const cerrarSesion = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  return (
    <div>

      {/* Menú de navegación personalizado */}
      <nav className="tcg-navbar">
        <div className="container tcg-navbar-content">

          {/* Logotipo que permite volver al inicio */}
          <Link className="tcg-logo" to="/">

            <div className="tcg-logo-icon">
              🃏
            </div>

            <div className="tcg-logo-text">
              <div className="tcg-brand">
                TCG<span>new</span>
              </div>

              <small>TRADING CARD STORE</small>
            </div>

          </Link>

          {/* Opciones de usuario */}
          <div className="tcg-nav-actions">

            {user ? (

              <>
                {/* Mostramos el usuario conectado */}
                <div className="tcg-user">

                  <div className="tcg-avatar">
                    {user.name?.charAt(0).toUpperCase() || 'U'}
                  </div>

                  <div className="tcg-user-info">
                    <small>Mi cuenta</small>
                    <strong>{user.name}</strong>
                  </div>

                </div>

                {/* Botón para cerrar sesión */}
                <button
                  className="tcg-btn-logout"
                  onClick={cerrarSesion}
                >
                  Cerrar sesión
                </button>
              </>

            ) : (

              <>
                {/* Enlace al inicio de sesión */}
                <Link
                  className="tcg-btn-login"
                  to="/login"
                >
                  Iniciar sesión
                </Link>

                {/* Enlace al registro */}
                <Link
                  className="tcg-btn-register"
                  to="/register"
                >
                  Crear cuenta
                </Link>
              </>

            )}

          </div>
        </div>
      </nav>

      {/* Mostramos la página correspondiente */}
      <Outlet context={{ user, setUser }} />

    </div>
  );
}

// Configuramos las rutas de la aplicación
function App() {
  return (
    <Routes>

      <Route path="/" element={<Layout />}>

        <Route index element={<Home />} />

        <Route path="login" element={<Login />} />

        <Route path="register" element={<Register />} />

      </Route>

    </Routes>
  );
}

export default App;
