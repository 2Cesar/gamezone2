import { useState, useMemo } from 'react'
import './Catalogo.css'

const JUEGOS_CATALOGO = [
  {
    id: 101,
    titulo: 'GTA VI',
    plataformas: ['PS5'],
    categoria: 'Playstation',
    genero: 'Acción',
    idioma: 'Español',
    marca: 'Rockstar',
    calificacion: 5,
    precio: 79.99,
    imagen: 'https://media-rockstargames-com.akamaized.net/mfe6/prod/__common/img/71d4d17edcd49703a5ea446cc0e588e6.jpg',
  },
  {
    id: 102,
    titulo: 'Borderland 4',
    plataformas: ['PS5'],
    categoria: 'Playstation',
    genero: 'Shooter',
    idioma: 'Inglés',
    marca: '2K',
    calificacion: 4,
    precio: 79.99,
    imagen: 'https://cdn.akamai.steamstatic.com/steam/apps/397540/header.jpg',
  },
  {
    id: 103,
    titulo: 'Dragon ball Wazabe',
    plataformas: ['PS5'],
    categoria: 'Playstation',
    genero: 'Pelea',
    idioma: 'Español',
    marca: 'Bandai',
    calificacion: 4,
    precio: 79.99,
    imagen: 'https://cdn.akamai.steamstatic.com/steam/apps/1790600/header.jpg',
  },
  {
    id: 104,
    titulo: 'Fornite',
    plataformas: ['PS5'],
    categoria: 'Playstation',
    genero: 'Battle Royale',
    idioma: 'Español',
    marca: 'Epic Games',
    calificacion: 4,
    precio: 79.99,
    imagen: 'https://cdn2.unrealengine.com/social-image-chapter4-s3-3840x2160-d35912cc25ad.jpg',
  },
  {
    id: 105,
    titulo: 'Rocket League',
    plataformas: ['PS5'],
    categoria: 'Playstation',
    genero: 'Deportes',
    idioma: 'Español',
    marca: 'Psyonix',
    calificacion: 4,
    precio: 79.99,
    imagen: 'https://cdn.akamai.steamstatic.com/steam/apps/252950/header.jpg',
  },
  {
    id: 106,
    titulo: 'Call of Gruty',
    plataformas: ['PS5'],
    categoria: 'Playstation',
    genero: 'Shooter',
    idioma: 'Inglés',
    marca: 'Activision',
    calificacion: 4,
    precio: 67.00,
    imagen: 'https://cdn.akamai.steamstatic.com/steam/apps/1938090/header.jpg',
  },
]

const CATEGORIAS_OPCIONES = ['PC', 'Playstation', 'Xbox', 'Nintendo Switch']

export default function Catalogo({ busqueda = '', onAgregarCarrito, onVerDetalle }) {
  const [categoriasSel, setCategoriasSel] = useState([])
  const [precioMin, setPrecioMin] = useState('')
  const [precioMax, setPrecioMax] = useState('')
  const [idioma, setIdioma] = useState('')
  const [calificacionMin, setCalificacionMin] = useState(0)
  const [genero, setGenero] = useState('')
  const [marca, setMarca] = useState('')

  const toggleCategoria = (cat) => {
    setCategoriasSel((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    )
  }

  const limpiarFiltros = () => {
    setCategoriasSel([])
    setPrecioMin('')
    setPrecioMax('')
    setIdioma('')
    setCalificacionMin(0)
    setGenero('')
    setMarca('')
  }

  const abrirDetalle = (e, juego) => {
    e.stopPropagation()
    if (typeof onVerDetalle === 'function') {
      onVerDetalle(juego)
    }
  }

  const agregarAlCarrito = (e, juego) => {
    e.stopPropagation()
    if (typeof onAgregarCarrito === 'function') {
      onAgregarCarrito(juego)
    }
  }

  const juegosFiltrados = useMemo(() => {
    return JUEGOS_CATALOGO.filter((juego) => {
      if (
        busqueda.trim() !== '' &&
        !juego.titulo.toLowerCase().includes(busqueda.toLowerCase())
      ) {
        return false
      }
      if (categoriasSel.length > 0 && !categoriasSel.includes(juego.categoria)) {
        return false
      }
      if (precioMin !== '' && juego.precio < Number(precioMin)) {
        return false
      }
      if (precioMax !== '' && juego.precio > Number(precioMax)) {
        return false
      }
      if (idioma !== '' && juego.idioma !== idioma) {
        return false
      }
      if (calificacionMin > 0 && juego.calificacion < calificacionMin) {
        return false
      }
      if (genero !== '' && juego.genero !== genero) {
        return false
      }
      if (marca !== '' && juego.marca !== marca) {
        return false
      }
      return true
    })
  }, [busqueda, categoriasSel, precioMin, precioMax, idioma, calificacionMin, genero, marca])

  return (
    <div className="gz-catalog">
      {/* Panel lateral de filtros */}
      <aside className="gz-sidebar">
        <h2 className="gz-sidebar__title">
          FILTRO DE <br />
          BUSQUEDA
        </h2>

        <div className="gz-filter-group">
          <h3>CATEGORIAS</h3>
          <div className="gz-checkbox-list">
            {CATEGORIAS_OPCIONES.map((cat) => (
              <label key={cat} className="gz-checkbox">
                <input
                  type="checkbox"
                  checked={categoriasSel.includes(cat)}
                  onChange={() => toggleCategoria(cat)}
                />
                <span>{cat}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="gz-filter-group">
          <h3>PRECIO</h3>
          <div className="gz-price-inputs">
            <input
              type="number"
              min="0"
              placeholder="Min $0"
              value={precioMin}
              onChange={(e) => setPrecioMin(e.target.value)}
            />
            <input
              type="number"
              min="0"
              placeholder="Max $100"
              value={precioMax}
              onChange={(e) => setPrecioMax(e.target.value)}
            />
          </div>
        </div>

        <div className="gz-filter-group">
          <h3>IDIOMA</h3>
          <select
            className="gz-filter-select"
            value={idioma}
            onChange={(e) => setIdioma(e.target.value)}
          >
            <option value="">Todos</option>
            <option value="Español">Español</option>
            <option value="Inglés">Inglés</option>
          </select>
        </div>

        <div className="gz-filter-group">
          <h3>CALIFICACION</h3>
          <div className="gz-star-filter" role="group" aria-label="Filtrar por calificación">
            {[1, 2, 3, 4, 5].map((estrella) => (
              <button
                key={estrella}
                type="button"
                className={`gz-star-btn ${estrella <= calificacionMin ? 'is-selected' : ''}`}
                onClick={() =>
                  setCalificacionMin((prev) => (prev === estrella ? 0 : estrella))
                }
                aria-label={`${estrella} estrellas o más`}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        <div className="gz-filter-group">
          <span className="gz-filter-sub">Genero</span>
          <select
            className="gz-filter-select"
            value={genero}
            onChange={(e) => setGenero(e.target.value)}
          >
            <option value="">Filtros de genero</option>
            <option value="Acción">Acción</option>
            <option value="Shooter">Shooter</option>
            <option value="Pelea">Pelea</option>
            <option value="Battle Royale">Battle Royale</option>
            <option value="Deportes">Deportes</option>
          </select>
        </div>

        <div className="gz-filter-group">
          <h3>MARCA</h3>
          <select
            className="gz-filter-select"
            value={marca}
            onChange={(e) => setMarca(e.target.value)}
          >
            <option value="">Todas las marcas</option>
            <option value="Rockstar">Rockstar</option>
            <option value="2K">2K</option>
            <option value="Bandai">Bandai</option>
            <option value="Epic Games">Epic Games</option>
            <option value="Psyonix">Psyonix</option>
            <option value="Activision">Activision</option>
          </select>
        </div>

        <button type="button" className="gz-clear-filters" onClick={limpiarFiltros}>
          Limpiar filtros
        </button>
      </aside>

      {/* Contenido principal del catálogo */}
      <section className="gz-catalog-main">
        <div className="gz-catalog-pixels" aria-hidden="true">
          <span className="c-px c-px-1"></span>
          <span className="c-px c-px-2"></span>
          <span className="c-px c-px-3"></span>
          <span className="c-px c-px-4"></span>
        </div>

        <h1 className="gz-catalog-main__title">CATALOGO DE VIDEOJUEGOS</h1>

        {juegosFiltrados.length === 0 ? (
          <div className="gz-catalog-empty">
            <p>No se encontraron videojuegos con esos filtros.</p>
            <button type="button" className="gz-clear-filters" onClick={limpiarFiltros}>
              Ver todos los juegos
            </button>
          </div>
        ) : (
          <div className="gz-catalog-grid">
            {juegosFiltrados.map((juego) => (
              <article key={juego.id} className="gz-cat-card">
                <div className="gz-cat-card__media">
                  <img src={juego.imagen} alt={juego.titulo} loading="lazy" />
                </div>

                <div className="gz-cat-card__body">
                  <div className="gz-cat-card__tags">
                    {juego.plataformas.map((plat) => (
                      <span key={plat} className="gz-cat-tag">
                        {plat}
                      </span>
                    ))}
                  </div>

                  <h3 className="gz-cat-card__title">{juego.titulo}</h3>

                  <div className="gz-cat-card__stars" aria-label={`Calificación ${juego.calificacion} de 5`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span
                        key={n}
                        className={n <= juego.calificacion ? 'star-on' : 'star-off'}
                      >
                        ★
                      </span>
                    ))}
                  </div>

                  <p className="gz-cat-card__price">${juego.precio.toFixed(2)}</p>

                  <div className="gz-cat-card__actions">
                    <button
                      type="button"
                      className="gz-cat-card__details-btn"
                      onClick={(e) => abrirDetalle(e, juego)}
                    >
                      VER DETALLES
                    </button>

                    <button
                      type="button"
                      className="gz-cat-card__cart-btn"
                      onClick={(e) => agregarAlCarrito(e, juego)}
                      aria-label={`Añadir ${juego.titulo} al carrito`}
                    >
                      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="9" cy="20" r="1.5" />
                        <circle cx="18" cy="20" r="1.5" />
                        <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.5L22 7H6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}