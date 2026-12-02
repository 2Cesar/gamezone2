import { useRef } from 'react'
import './Home.css'

const JUEGOS_DESTACADOS = [
  {
    id: 1,
    titulo: 'Counter-Strike 2',
    plataformas: ['PC'],
    precio: 14.99,
    imagen: 'https://cdn.akamai.steamstatic.com/steam/apps/730/header.jpg',
  },
  {
    id: 2,
    titulo: 'Spider-Man 2',
    plataformas: ['PS5'],
    precio: 79.99,
    imagen: 'https://image.api.playstation.com/vulcan/ap/rnd/202306/1219/1c7b75d8ed9271516546560d219ad0b22ee0a263b4537bd8.png',
  },
  {
    id: 3,
    titulo: 'Fortnite',
    plataformas: ['PS5', 'PC'],
    precio: 11.99,
    imagen: 'https://cdn2.unrealengine.com/social-image-chapter4-s3-3840x2160-d35912cc25ad.jpg',
  },
  {
    id: 4,
    titulo: 'Rocket League',
    plataformas: ['PS5', 'PC'],
    precio: 19.99,
    imagen: 'https://cdn.akamai.steamstatic.com/steam/apps/252950/header.jpg',
  },
]

export default function Home({ onExplorar, onNuevosLanzamientos, onAgregarCarrito }) {
  const destacadosRef = useRef(null)

  const irADestacados = () => {
    if (onNuevosLanzamientos) {
      onNuevosLanzamientos()
    }
    destacadosRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="gz-home">
      {/* Banner Hero */}
      <section className="gz-hero">
        
        <div className="gz-hero__content">
          <h1 className="gz-hero__title">
            BIENVENIDOS A <br />
            GAMEZONE
          </h1>
          <p className="gz-hero__subtitle">
            EXPLORA MILES DE JUEGOS Y OFERTAS EXCLUSIVAS
          </p>

          <div className="gz-hero__actions">
            <button
              type="button"
              className="gz-btn-pill gz-btn-pill--primary"
              onClick={() => onExplorar && onExplorar()}
            >
              EXPLORAR AHORA
            </button>
            <button
              type="button"
              className="gz-btn-pill gz-btn-pill--outline"
              onClick={irADestacados}
            >
              NUEVOS LANZAMIENTOS
            </button>
          </div>
        </div>
      </section>

      {/* Sección Juegos Destacados */}
      <section id="juegos-destacados" ref={destacadosRef} className="gz-featured">
        <div className="gz-container">
          <h2 className="gz-featured__heading">JUEGOS DESTACADOS</h2>

          <div className="gz-games-grid">
            {JUEGOS_DESTACADOS.map((juego) => (
              <article key={juego.id} className="gz-game-card">
                <div className="gz-game-card__media">
                  <img src={juego.imagen} alt={juego.titulo} loading="lazy" />
                </div>

                <div className="gz-game-card__body">
                  <div className="gz-game-card__tags">
                    {juego.plataformas.map((plat) => (
                      <span
                        key={plat}
                        className={`gz-tag ${plat === 'PS5' ? 'gz-tag--ps5' : 'gz-tag--pc'}`}
                      >
                        {plat}
                      </span>
                    ))}
                  </div>

                  <h3 className="gz-game-card__title">{juego.titulo}</h3>
                  <p className="gz-game-card__price">${juego.precio.toFixed(2)}</p>

                  <button
                    type="button"
                    className="gz-game-card__btn"
                    onClick={() => onAgregarCarrito && onAgregarCarrito(juego)}
                  >
                    <span>Añadir</span>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <circle cx="9" cy="20" r="1.5" />
                      <circle cx="18" cy="20" r="1.5" />
                      <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.5L22 7H6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}