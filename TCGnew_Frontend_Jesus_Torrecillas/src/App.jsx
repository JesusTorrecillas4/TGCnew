
// Importamos Link para navegar y Outlet para mostrar las páginas
import { Link, Outlet } from 'react-router-dom';

// Importamos los estilos de App
import './App.css';

function App() {
  return (
    <div>

      {/* Menú de navegación diseñado con Bootstrap */}
      <nav className="navbar navbar-expand bg-dark" data-bs-theme="dark">

        {/* Container centra el contenido */}
        <div className="container">

          {/* Nombre de la tienda que lleva a Inicio */}
          <Link className="navbar-brand" to="/">
            TCGnew
          </Link>

          {/* Enlaces para cambiar entre páginas */}
          <div className="navbar-nav">

            <Link className="nav-link" to="/">
              Inicio
            </Link>

            <Link className="nav-link" to="/login">
              Login
            </Link>

            <Link className="nav-link" to="/register">
              Registro
            </Link>

          </div>
        </div>
      </nav>

      {/* Muestra Home, Login o Register según la URL */}
      <Outlet />

    </div>
  );
}

// Permite importar App desde main.jsx
export default App;
