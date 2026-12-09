import { useEffect, useState, useRef } from 'react';
import { Link, useOutletContext } from 'react-router-dom';

// Importamos las funciones que conectan con el backend
import {
  obtenerCartas,
  obtenerCarrito,
  agregarAlCarrito,
  eliminarDelCarrito
} from '../api.js';

import './Home.css';


// Beneficios de nuestra tienda
const BENEFICIOS = [
  {
    icono: '🃏',
    titulo: 'Colecciona',
    texto: 'Descubre cartas de tus franquicias favoritas.'
  },
  {
    icono: '🔄',
    titulo: 'Intercambia',
    texto: 'Construye y amplía tu propia colección.'
  },
  {
    icono: '🔒',
    titulo: 'Cuenta segura',
    texto: 'Protegemos los datos de tu cuenta.'
  }
];


// Convertimos la rareza en una clase CSS
function claseRareza(rareza = '') {

  const limpia = rareza
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  return `rareza rareza-${limpia || 'comun'}`;

}


// Identificamos el nombre de la franquicia
function franquicia(carta) {
  return carta.category?.name || carta.anime || '';
}


function Home() {

  // Obtenemos el usuario conectado
  const { user } = useOutletContext();

  // Estados del catálogo
  const [cartas, setCartas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);

  // Estados del carrito
  const [carrito, setCarrito] = useState([]);
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [errorCarrito, setErrorCarrito] = useState('');
  const [cargandoCarrito, setCargandoCarrito] = useState(true);
  const [procesando, setProcesando] = useState(false);

  // Identificamos la sesión actual
  const token = user ? localStorage.getItem('token') : null;

  // Evitamos aplicar respuestas de una sesión anterior
  const sesionActual = useRef(token);


  // ==========================================
  // CARGAMOS LAS CARTAS DEL BACKEND
  // ==========================================

  useEffect(() => {

    let cancelado = false;

    obtenerCartas()
      .then(res => {

        if (!cancelado) {
          setCartas(res.data);
        }

      })
      .catch(() => {

        if (!cancelado) {
          setError(true);
        }

      })
      .finally(() => {

        if (!cancelado) {
          setCargando(false);
        }

      });

    return () => {
      cancelado = true;
    };

  }, []);


  // ==========================================
  // CARGAMOS EL CARRITO DEL USUARIO
  // ==========================================

  useEffect(() => {

    let cancelado = false;

    sesionActual.current = token;

    // Limpiamos los datos de la sesión anterior
    setCarrito([]);
    setErrorCarrito('');
    setProcesando(false);

    // Si no hay sesión, no consultamos el carrito
    if (!token) {
      setCargandoCarrito(false);
      return;
    }

    setCargandoCarrito(true);

    // Consultamos el carrito guardado en MongoDB
    obtenerCarrito()
      .then(res => {

        if (!cancelado) {
          setCarrito(res.data);
        }

      })
      .catch(err => {

        if (!cancelado) {
          setErrorCarrito(err.message);
        }

      })
      .finally(() => {

        if (!cancelado) {
          setCargandoCarrito(false);
        }

      });

    return () => {
      cancelado = true;
    };

  }, [token]);


  // ==========================================
  // AÑADIR CARTAS AL CARRITO
  // ==========================================

  async function agregarCarrito(carta) {

    // Comprobamos que el usuario haya iniciado sesión
    if (!token) {
      setErrorCarrito('Debes iniciar sesión para añadir cartas');
      setCarritoAbierto(true);
      return;
    }

    // Evitamos realizar varias peticiones simultáneas
    if (procesando || cargandoCarrito) return;

    // Buscamos la cantidad que ya tenemos en el carrito
    const existente = carrito.find(c => c._id === carta._id);

    const cantidad = existente ? existente.cantidad : 0;

    // Comprobamos que no superamos el stock
    if (cantidad >= (carta.stock ?? 0)) {
      setErrorCarrito('No hay más unidades disponibles');
      return;
    }

    setProcesando(true);
    setErrorCarrito('');

    try {

      // Enviamos la petición POST al backend
      const res = await agregarAlCarrito(carta._id);

      // Actualizamos el carrito con la respuesta de MongoDB
      if (sesionActual.current === token) {
        setCarrito(res.data);
      }

    } catch (err) {

      if (sesionActual.current === token) {
        setErrorCarrito(err.message);
      }

    } finally {

      if (sesionActual.current === token) {
        setProcesando(false);
      }

    }

  }


  // ==========================================
  // ELIMINAR CARTAS DEL CARRITO
  // ==========================================

  async function eliminarCarrito(id) {

    if (!token || procesando || cargandoCarrito) return;

    setProcesando(true);
    setErrorCarrito('');

    try {

      // Enviamos la petición DELETE al backend
      const res = await eliminarDelCarrito(id);

      // Actualizamos el carrito
      if (sesionActual.current === token) {
        setCarrito(res.data);
      }

    } catch (err) {

      if (sesionActual.current === token) {
        setErrorCarrito(err.message);
      }

    } finally {

      if (sesionActual.current === token) {
        setProcesando(false);
      }

    }

  }


  // Calculamos la cantidad total de cartas
  const totalCartas = carrito.reduce(
    (total, carta) => total + carta.cantidad,
    0
  );


  // Calculamos el precio total del carrito
  const totalPrecio = carrito.reduce(
    (total, carta) =>
      total + (carta.precio ?? 0) * carta.cantidad,
    0
  );

  // Comprobamos si todas las cartas tienen precio
  const preciosDisponibles = carrito.every(
    carta => typeof carta.precio === 'number'
  );


  return (

    <main className="tcg-home">

      {/* CABECERA PRINCIPAL */}

      <section className="hero">

        <div className="container hero-content">

          <div className="hero-text">

            <span className="hero-badge">
              TU PRÓXIMA CARTA TE ESPERA
            </span>

            <h1>
              Colecciona
              <span> sin límites.</span>
            </h1>

            <p>
              Descubre cartas de tus franquicias favoritas,
              encuentra personajes únicos y construye
              tu propia colección con TCGnew.
            </p>

            <div className="hero-buttons">

              <a href="#cartas" className="home-btn-primary">
                Explorar cartas →
              </a>

              {!user && (

                <Link
                  to="/register"
                  className="home-btn-secondary"
                >
                  Crear cuenta
                </Link>

              )}

            </div>

            {/* Información del catálogo */}

            <div className="hero-stats">

              <div>
                <strong>
                  {cartas.filter(c => c.stock > 0).length}
                </strong>
                <small>Cartas disponibles</small>
              </div>

              <div>
                <strong>TCG</strong>
                <small>Trading Card Game</small>
              </div>

            </div>

          </div>


          {/* Decoración de la cabecera */}

          <div className="hero-visual" aria-hidden="true">

            <div className="hero-glow"></div>

            <div className="decorative-card decorative-card-left">
              <span>TCG</span>
              <div>✦</div>
              <small>COLLECTION</small>
            </div>

            <div className="decorative-card decorative-card-right">
              <span>TCG</span>
              <div>♠</div>
              <small>COLLECTION</small>
            </div>

            <div className="decorative-card decorative-card-main">
              <span>TCGnew</span>
              <div>✦</div>
              <strong>LEGENDARY</strong>
              <small>TRADING CARD GAME</small>
            </div>

          </div>

        </div>

      </section>


      {/* BENEFICIOS */}

      <section className="container beneficios">

        <div className="beneficios-grid">

          {BENEFICIOS.map(b => (

            <div className="beneficio" key={b.titulo}>

              <div className="beneficio-icono">
                {b.icono}
              </div>

              <div>
                <h2>{b.titulo}</h2>
                <p>{b.texto}</p>
              </div>

            </div>

          ))}

        </div>

      </section>


      {/* CATÁLOGO DE CARTAS */}

      <section className="container catalogo" id="cartas">

        <div className="catalogo-header">

          <div>

            <span className="section-label">
              NUESTRA COLECCIÓN
            </span>

            <h2>Explora el catálogo</h2>

            <p>Encuentra tus personajes favoritos.</p>

          </div>


          {/* Botón para abrir y cerrar el carrito */}

          <button
            className="carrito-toggle"
            onClick={() => setCarritoAbierto(anterior => !anterior)}
            aria-expanded={carritoAbierto}
          >

            🛒 Carrito

            <span className="carrito-contador">
              {totalCartas}
            </span>

            {carritoAbierto ? '▲' : '▼'}

          </button>

        </div>


        {/* Mostramos los errores del carrito */}

        {errorCarrito && (

          <div className="alert alert-warning">
            {errorCarrito}
          </div>

        )}


        {/* CARRITO DESPLEGABLE */}

        {carritoAbierto && (

          <div className="carrito-panel">

            <div className="carrito-header">

              <h3>Tu carrito de compra</h3>

              <span>{totalCartas} unidades</span>

            </div>


            {/* Si no hay usuario, pedimos iniciar sesión */}

            {!user ? (

              <div className="carrito-vacio">

                <div>🔒</div>

                <p>Inicia sesión para utilizar el carrito</p>

                <Link
                  to="/login"
                  className="home-btn-primary"
                >
                  Iniciar sesión
                </Link>

              </div>

            ) : cargandoCarrito ? (

              <p>Cargando carrito...</p>

            ) : carrito.length === 0 ? (

              <div className="carrito-vacio">

                <div>🛒</div>

                <p>Tu carrito está vacío</p>

                <small>
                  Añade cartas para comenzar tu colección.
                </small>

              </div>

            ) : (

              <>

                {/* Recorremos las cartas guardadas en MongoDB */}

                {carrito.map(carta => (

                  <div className="carrito-item" key={carta._id}>

                    <div className="carrito-producto">

                      <div className="carrito-producto-icono">
                        🃏
                      </div>

                      <div>

                        <strong>{carta.nombre}</strong>

                        <small>{franquicia(carta)}</small>

                      </div>

                      {/* Mostramos las unidades agrupadas */}

                      <span className="carrito-cantidad">
                        ×{carta.cantidad}
                      </span>

                    </div>

                    <div className="carrito-acciones">

                      {/* Precio multiplicado por cantidad */}

                      <span className="carrito-precio">

                        {typeof carta.precio === 'number'
                          ? `${(carta.precio * carta.cantidad).toFixed(2)} €`
                          : 'Precio próximamente'}

                      </span>

                      {/* Eliminamos una unidad */}

                      <button
                        className="btn-eliminar"
                        disabled={procesando}
                        onClick={() => eliminarCarrito(carta._id)}
                      >
                        − Eliminar
                      </button>

                    </div>

                  </div>

                ))}


                {/* Mostramos el precio total */}

                <div className="carrito-total">

                  <strong>Total del carrito</strong>

                  <strong>

                    {preciosDisponibles
                      ? `${totalPrecio.toFixed(2)} €`
                      : 'Pendiente de precio'}

                  </strong>

                </div>

              </>

            )}

          </div>

        )}


        {/* Errores de conexión */}

        {error && (

          <div className="alert alert-danger">
            No se ha podido conectar con el backend.
          </div>

        )}


        {/* Si no existen cartas */}

        {!cargando && !error && cartas.length === 0 && (

          <div className="catalogo-vacio">
            No hay cartas disponibles en la tienda.
          </div>

        )}


        {/* Indicador de carga */}

        {cargando ? (

          <div className="text-center py-5">

            <div
              className="spinner-border text-info"
              role="status"
            >

              <span className="visually-hidden">
                Cargando...
              </span>

            </div>

          </div>

        ) : (

          <div className="cartas-grid">

            {/* Recorremos las cartas reales de MongoDB */}

            {cartas.map(carta => {

              // Imagen alternativa si no existe una imagen real
              const imagen = carta.imagen ||
                `https://placehold.co/300x400/172554/ffffff?text=${encodeURIComponent(carta.nombre)}`;

              // Obtenemos el stock de MongoDB
              const stock = carta.stock ?? 0;

              // Buscamos las unidades que tenemos en el carrito
              const existente = carrito.find(
                c => c._id === carta._id
              );

              const cantidadCarrito = existente
                ? existente.cantidad
                : 0;

              // Comprobamos si podemos añadir más unidades
              const limiteAlcanzado = cantidadCarrito >= stock;

              return (

                <article className="carta-card" key={carta._id}>

                  <div className="carta-imagen">

                    <img
                      src={imagen}
                      alt={carta.nombre}
                      loading="lazy"
                    />

                    {/* Rareza de la carta */}

                    <span className={claseRareza(carta.rareza)}>
                      {carta.rareza}
                    </span>

                  </div>

                  <div className="carta-contenido">

                    <span className="carta-anime">
                      {franquicia(carta)}
                    </span>

                    <h3>{carta.nombre}</h3>

                    <p className="carta-tipo">
                      {carta.tipo}
                    </p>

                    <div className="carta-separador"></div>

                    {/* Precio de la carta */}

                    <p className="precio">

                      {typeof carta.precio === 'number'
                        ? `${carta.precio.toFixed(2)} €`
                        : 'Precio próximamente'}

                    </p>


                    {/* Mostramos el stock disponible */}

                    <p className={
                      stock > 0
                        ? 'stock-disponible'
                        : 'stock-agotado'
                    }>

                      {stock > 0
                        ? `● Stock: ${stock} unidades`
                        : '● Agotado'}

                    </p>


                    {/* Botón para añadir al carrito */}

                    <button
                      className="btn-agregar"
                      disabled={
                        stock <= 0 ||
                        limiteAlcanzado ||
                        procesando ||
                        cargandoCarrito
                      }
                      onClick={() => agregarCarrito(carta)}
                    >

                      {stock <= 0
                        ? 'Agotado'
                        : limiteAlcanzado
                          ? 'Límite alcanzado'
                          : '+ Añadir al carrito'}

                    </button>

                  </div>

                </article>

              );

            })}

          </div>

        )}

      </section>


      {/* PIE DE PÁGINA */}

      <footer className="footer">

        <div className="container footer-content">

          <div>

            <h2>TCG<span>new</span></h2>

            <p>Tu universo de cartas coleccionables.</p>

          </div>

          <div className="footer-links">

            <a href="#cartas">Catálogo</a>

            {!user && (

              <>

                <Link to="/login">Iniciar sesión</Link>

                <Link to="/register">Registro</Link>

              </>

            )}

          </div>

        </div>

        <div className="container footer-bottom">
          © 2026 TCGnew · Trading Card Store
        </div>

      </footer>

    </main>

  );

}

export default Home;