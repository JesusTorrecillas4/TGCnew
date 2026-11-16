
function Home() {

  // Array que guarda los productos de nuestra tienda
  const cartas = [
    {
      id: 1,
      nombre: "Monkey D. Luffy",
      anime: "One Piece",
      rareza: "Legendaria",
      precio: 49.99,
      imagen: "https://placehold.co/300x400?text=Luffy"
    },
    {
      id: 2,
      nombre: "Roronoa Zoro",
      anime: "One Piece",
      rareza: "Epica",
      precio: 29.99,
      imagen: "https://placehold.co/300x400?text=Zoro"
    },
    {
      id: 3,
      nombre: "Portgas D. Ace",
      anime: "One Piece",
      rareza: "Rara",
      precio: 19.99,
      imagen: "https://placehold.co/300x400?text=Ace"
    }
  ];

  // Return indica qué contenido HTML mostrará React
  return (
    <main className="container py-5">

      {/* Título de nuestra página principal */}
      <h1 className="text-center mb-3">
        Bienvenido a TCGnew
      </h1>

      <p className="text-center mb-5">
        Tu tienda de cartas coleccionables
      </p>

      <h2 className="mb-4">Cartas destacadas</h2>

      {/* Bootstrap utiliza row para crear una fila */}
      <div className="row g-4">

        {/* map recorre el array y crea una tarjeta por carta */}
        {cartas.map((carta) => (

          // Cada columna ocupa 4 de las 12 partes en pantallas medianas
          <div className="col-12 col-md-4" key={carta.id}>

            {/* Card crea una tarjeta con diseño de Bootstrap */}
            <div className="card h-100 shadow">

              {/* Mostramos la imagen de la carta */}
              <img
                src={carta.imagen}
                className="card-img-top"
                alt={carta.nombre}
              />

              {/* Contenido de la tarjeta */}
              <div className="card-body">

                {/* Mostramos el nombre de la carta */}
                <h5 className="card-title">
                  {carta.nombre}
                </h5>

                <p className="card-text">
                  Anime: {carta.anime}
                </p>

                <p className="card-text">
                  Rareza: {carta.rareza}
                </p>

                {/* toFixed(2) muestra el precio con dos decimales */}
                <h4 className="text-primary">
                  {carta.precio.toFixed(2)} €
                </h4>

                {/* Botón visual, todavía sin funcionalidad */}
                <button className="btn btn-primary">
                  Ver carta
                </button>

              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

// Permite importar Home desde otros archivos
export default Home;
