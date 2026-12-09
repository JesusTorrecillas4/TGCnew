import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// Importamos los estilos de Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';

// Importamos nuestros estilos personalizados
import './index.css';

// Importamos el componente principal
import App from './App.jsx';

// Arrancamos nuestra aplicación React
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);