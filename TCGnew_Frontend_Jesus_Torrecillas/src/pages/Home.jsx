
import { useEffect, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';

import { obtenerCartas } from '../api.js';
import './Home.css';

// Tarjetas informativas de la página principal
const BENEFICIOS = [
  {
    icono: '🃏',
    titulo: 'Cartas coleccionables',
    texto: 'Cartas de diferentes animes, clasificadas por rareza.'
  },
  {
    icono: '💙',
    titulo: 'Tu propia colección',
    texto: 'Guarda las cartas que tienes y ponlas a la venta.'
  },
  {
    icono: '🔒',
    titulo: 'Cuenta segura',
    texto: 'Tus contraseñas se guardan mediante hash.'
  },
];

// Convertimos la rareza en una clase CSS
function claseRareza(rareza = '') {
  const limpia = rareza
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  return `rareza rareza-${limpia || 'comun'}`;
}

function Home() {

  // Obtenemos el usuario que ha iniciado sesión
  const { user } = useOutletContext();

  // Guardamos las cartas recibidas del backend
  const [cartas, setCartas] = useState([]);

  // Controlamos si las cartas están cargando
  const [cargando, setCargando] = useState(true);

  // Controlamos si ocurre un error de conexión
  const [error, setError] = useState(false);


  // ==========================================
  // SESIÓN 11: FUNCIONES Y ESTADOS DEL CARRITO
  // ==========================================

  // Guardamos las cartas añadidas al carrito
  const [carrito, setCarrito] = useState([]);

  // Controlamos si el carrito está abierto o cerrado
  const [carritoAbierto, setCarritoAbierto] = useState(false);

  // Añadimos una carta conservando las anteriores
  function agregarCarrito(carta) {
    setCarrito(anterior => [...anterior, carta]);
  }

  // Eliminamos una carta mediante su posición en el array
  function eliminarCarrito(index) {
    setCarrito(anterior =>
      anterior.filter((carta, i) => i !== index)
    );
  }


  // ==========================================
  // OBTENEMOS LAS CARTAS DEL BACKEND
  // ==========================================

  useEffect(() => {
    let cancelado = false;

    obtenerCartas()
      .then((res) => {

        // Guardamos las cartas reales de MongoDB
        if (!cancelado) {
          setCartas(res.data);
        }

      })
      .catch(() => {

        // Indicamos si ocurre un error de conexión
        if (!cancelado) {
          setError(true);
        }

      })
      .finally(() => {

        // Finalizamos la carga
        if (!cancelado) {
          setCargando(false);
        }

      });

    // Ignoramos la respuesta si salimos de la página
    return () => {
      cancelado = true;
    };
  }, []);

  return (
    <main>

      {/* CABECERA PRINCIPAL */}
      <section className="hero text-center text-white">
        <div className="container">

          <span className="badge hero-badge mb-3">
            Trading Card Game
          </span>

          <h1 className="display-4 fw-bold">
            Bienvenido a TCGnew
          </h1>

          <p className="lead mb-4">
            Tu tienda de cartas coleccionables de anime.
            Colecciona, intercambia y vende.
          </p>

          <div className="d-flex gap-2 justify-content-center flex-wrap">

            {/* Enlace a la sección de cartas */}
            <a href="#cartas" className="btn btn-info btn-lg">
              Ver cartas
            </a>

            {/* Mostramos el registro si no hay sesión */}
            {!user && (
              <Link
                to="/register"
                className="btn btn-outline-light btn-lg"
              >
                Crear cuenta
              </Link>
            )}

          </div>
        </div>
      </section>


      {/* TARJETAS DE BENEFICIOS */}
      <section className="container beneficios">
        <div className="row g-4">

          {BENEFICIOS.map((b) => (
            <div className="col-12 col-md-4" key={b.titulo}>

              <div className="card beneficio h-100 text-center p-3">

                <div className="beneficio-icono">
                  {b.icono}
                </div>

                <h2 className="h5">{b.titulo}</h2>

                <p className="text-muted mb-0">
                  {b.texto}
                </p>

              </div>
            </div>
          ))}

        </div>
      </section>


      {/* CATÁLOGO DE CARTAS */}
      <section className="container py-5" id="cartas">

        <h2 className="text-center fw-bold mb-1">
          Cartas destacadas
        </h2>

        <p className="text-center text-muted mb-4">
          Descubre las últimas cartas de la tienda
        </p>


        {/* SESIÓN 11: BOTÓN PARA ABRIR Y CERRAR EL CARRITO */}
        <div className="text-end mb-4">

          <button
            className="btn btn-primary"
            onClick={() => setCarritoAbierto(anterior => !anterior)}
            aria-expanded={carritoAbierto}
          >
            {/* Mostramos la cantidad de cartas añadidas */}
            🛒 Carrito ({carrito.length})

            {/* Cambiamos la flecha según el estado del carrito */}
            {carritoAbierto ? ' ▲' : ' ▼'}
          </button>

        </div>


        {/* SESIÓN 11: CARRITO DESPLEGABLE */}
        {carritoAbierto && (
          <div className="card shadow-sm p-3 mb-4">

            <h3 className="h5 mb-3">
              Carrito de compra
            </h3>

            {/* Comprobamos si el carrito está vacío */}
            {carrito.length === 0 ? (

              <p className="text-muted mb-0">
                El carrito está vacío
              </p>

            ) : (

              // Recorremos las cartas añadidas al carrito
              carrito.map((carta, index) => (
                <div
                  className="d-flex justify-content-between align-items-center border-bottom py-2"
                  key={index}
                >

                  {/* Mostramos el nombre de la carta */}
                  <span>{carta.nombre}</span>

                  <div className="d-flex align-items-center gap-3">

                    {/* Mostramos el precio si existe */}
                    <strong>
                      {typeof carta.precio === 'number'
                        ? `${carta.precio.toFixed(2)} €`
                        : 'Precio próximamente'}
                    </strong>

                    {/* SESIÓN 11: BOTÓN PARA ELIMINAR CARTAS */}
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => eliminarCarrito(index)}
                    >
                      Eliminar
                    </button>

                  </div>

                </div>
              ))

            )}

          </div>
        )}


        {/* Mostramos un mensaje si falla la conexión */}
        {error && (
          <div className="alert alert-danger text-center">
            No se ha podido conectar con el backend.
          </div>
        )}

        {/* Mostramos un mensaje si no existen cartas */}
        {!cargando && !error && cartas.length === 0 && (
          <p className="text-center text-muted">
            No hay cartas disponibles en la tienda.
          </p>
        )}


        {/* Mostramos una rueda mientras cargan las cartas */}
        {cargando ? (

          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">

              <span className="visually-hidden">
                Cargando...
              </span>

            </div>
          </div>

        ) : (

          <div className="row g-4">

            {/* Recorremos las cartas recibidas del backend */}
            {cartas.map((carta) => {

              // Identificador de MongoDB
              const id = carta._id;

              // Imagen provisional si la carta no tiene imagen
              const imagen =
                carta.imagen ||
                `https://placehold.co/300x400/1e40af/ffffff?text=${encodeURIComponent(carta.nombre)}`;

              return (
                <div className="col-12 col-sm-6 col-lg-4" key={id}>

                  <div className="card carta-card h-100 shadow-sm">

                    {/* Imagen de la carta */}
                    <img
                      src={imagen}
                      className="card-img-top"
                      alt={carta.nombre}
                    />

                    <div className="card-body d-flex flex-column">

                      <div className="d-flex justify-content-between align-items-start mb-2">

                        {/* Nombre guardado en MongoDB */}
                        <h3 className="h5 card-title mb-0">
                          {carta.nombre}
                        </h3>

                        {/* Rareza guardada en MongoDB */}
                        <span className={claseRareza(carta.rareza)}>
                          {carta.rareza}
                        </span>

                      </div>

                      {/* Anime guardado en MongoDB */}
                      <p className="card-text text-muted mb-3">
                        {carta.anime}
                      </p>

                      {/* Mostramos el precio con dos decimales */}
                      <p className="precio mt-auto mb-3">
                        {typeof carta.precio === 'number'
                          ? `${carta.precio.toFixed(2)} €`
                          : 'Precio próximamente'}
                      </p>

                      {/* Conservamos el botón original */}
                      <button className="btn btn-primary w-100 mb-2">
                        Ver carta
                      </button>

                      {/* SESIÓN 11: BOTÓN PARA AÑADIR CARTAS */}
                      <button
                        className="btn btn-outline-primary w-100"
                        onClick={() => agregarCarrito(carta)}
                      >
                        Añadir al carrito
                      </button>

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
