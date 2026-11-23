import { useEffect, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';

import { obtenerCartas } from '../api.js';
import './Home.css';

// Cartas de ejemplo: se muestran si el backend no responde o aún no hay cartas.
// Tienen la misma forma que las reales (la franquicia va dentro de "category").
const EJEMPLOS = [
  { id: 1, nombre: 'Monkey D. Luffy', category: { name: 'One Piece' }, rareza: 'Legendaria', precio: 49.99 },
  { id: 2, nombre: 'Roronoa Zoro', category: { name: 'One Piece' }, rareza: 'Epica', precio: 29.99 },
  { id: 3, nombre: 'Pikachu', category: { name: 'Pokémon' }, rareza: 'Rara', precio: 19.99 },
];

// Las tres tarjetas de la franja de beneficios
const BENEFICIOS = [
  { icono: '🃏', titulo: 'Cartas coleccionables', texto: 'One Piece y Pokémon, clasificadas por rareza.' },
  { icono: '💙', titulo: 'Tu propia colección', texto: 'Guarda las cartas que tienes y ponlas a la venta.' },
  { icono: '🔒', titulo: 'Cuenta segura', texto: 'Tus contraseñas se guardan cifradas.' },
];

// Convierte la rareza en una clase CSS: "Épica" y "Epica" dan las dos "rareza-epica"
function claseRareza(rareza = '') {
  const limpia = rareza.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return `rareza rareza-${limpia || 'comun'}`;
}

function Home() {
  const { user } = useOutletContext(); // para ocultar "Crear cuenta" si ya hay sesión
  const [cartas, setCartas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [esEjemplo, setEsEjemplo] = useState(false);

  // Al abrir la página pedimos las cartas al backend (solo una vez: [] al final)
  useEffect(() => {
    let cancelado = false;

    obtenerCartas()
      .then((res) => {
        if (cancelado) return;
        if (res.data.length > 0) {
          setCartas(res.data);      // cartas reales de MongoDB
        } else {
          setCartas(EJEMPLOS);      // no hay cartas todavía: usamos las de ejemplo
          setEsEjemplo(true);
        }
      })
      .catch(() => {
        if (cancelado) return;
        setCartas(EJEMPLOS);        // el backend no responde: usamos las de ejemplo
        setEsEjemplo(true);
      })
      .finally(() => {
        if (!cancelado) setCargando(false);
      });

    // Si salimos de la página antes de que llegue la respuesta, la ignoramos
    return () => {
      cancelado = true;
    };
  }, []);

  return (
    <main>
      {/* HERO: cabecera grande con degradado */}
      <section className="hero text-center text-white">
        <div className="container">
          <span className="badge hero-badge mb-3">Trading Card Game</span>
          <h1 className="display-4 fw-bold">Bienvenido a TCGnew</h1>
          <p className="lead mb-4">
            Tu tienda de cartas coleccionables de One Piece y Pokémon. Colecciona, intercambia y vende.
          </p>

          <div className="d-flex gap-2 justify-content-center flex-wrap">
            {/* #cartas baja hasta la sección con id="cartas" */}
            <a href="#cartas" className="btn btn-info btn-lg">Ver cartas</a>
            {!user && (
              <Link to="/register" className="btn btn-outline-light btn-lg">Crear cuenta</Link>
            )}
          </div>
        </div>
      </section>

      {/* BENEFICIOS: tres tarjetas que recorremos con map */}
      <section className="container beneficios">
        <div className="row g-4">
          {BENEFICIOS.map((b) => (
            <div className="col-12 col-md-4" key={b.titulo}>
              <div className="card beneficio h-100 text-center p-3">
                <div className="beneficio-icono">{b.icono}</div>
                <h2 className="h5">{b.titulo}</h2>
                <p className="text-muted mb-0">{b.texto}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CARTAS */}
      <section className="container py-5" id="cartas">
        <h2 className="text-center fw-bold mb-1">Cartas destacadas</h2>
        <p className="text-center text-muted mb-4">
          {esEjemplo
            ? 'Cartas de ejemplo (aún no hay cartas en la tienda)'
            : 'Descubre las últimas cartas de la tienda'}
        </p>

        {cargando ? (
          // Rueda de carga mientras llegan los datos
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>
          </div>
        ) : (
          <div className="row g-4">
            {cartas.map((carta) => {
              // MongoDB usa _id; las cartas de ejemplo usan id
              const id = carta._id || carta.id;
              // Si la carta no tiene imagen, usamos una de relleno con su nombre
              const imagen =
                carta.imagen ||
                `https://placehold.co/300x400/1e40af/ffffff?text=${encodeURIComponent(carta.nombre)}`;

              return (
                // 1 columna en móvil, 2 en tablet, 3 en pantalla grande
                <div className="col-12 col-sm-6 col-lg-4" key={id}>
                  <div className="card carta-card h-100 shadow-sm">
                    <img src={imagen} className="card-img-top" alt={carta.nombre} />

                    <div className="card-body d-flex flex-column">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h3 className="h5 card-title mb-0">{carta.nombre}</h3>
                        <span className={claseRareza(carta.rareza)}>{carta.rareza}</span>
                      </div>

                      {/* La franquicia viene de la categoría (One Piece o Pokémon).
                          El "?." evita un error si la carta no tuviera categoría. */}
                      <p className="card-text text-muted mb-3">{carta.category?.name}</p>

                      <p className="precio mt-auto mb-3">
                        {typeof carta.precio === 'number'
                          ? `${carta.precio.toFixed(2)} €`
                          : 'Precio próximamente'}
                      </p>

                      <button className="btn btn-primary w-100">Ver carta</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* PIE DE PÁGINA */}
      <footer className="footer text-center text-white-50 py-4">
        © 2026 TCGnew · Tu tienda de cartas coleccionables
      </footer>
    </main>
  );
}

export default Home;