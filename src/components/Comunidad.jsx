import { useState, useMemo } from 'react'
import './Comunidad.css'

const POSTS_INICIALES = [
  {
    id: 1,
    autor: 'SpeedFreak',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
    titulo: 'Borderlands 4: Primeras impresiones y teorías sobre el final',
    contenido:
      'Borderlands 4: Primeras impresiones y teorías sobre el final. Explorando las nuevas mecánicas de combate, el tono de la historia y las primeras pistas sobre el cierre de la campaña en esta nueva entrega.',
    likes: 20,
    liked: false,
    comentariosCount: 20,
    comentarios: [
      { id: 1, autor: 'QuantumGamer', texto: 'La fluidez del gunplay en este tramo inicial se siente increíble.' },
    ],
  },
  {
    id: 2,
    autor: 'PixelPirate',
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=120&auto=format&fit=crop&q=80',
    titulo: 'Guía de Trofeos: Quantum Rift 100% Platino',
    contenido:
      'Guía de Trofeos: Quantum Rift 100% Platino',
    viñetas: [
      'Trofeos la guía de juego',
      'Profeoss de roncoine: Quantum Rift',
      'Guia de Trofeos: Quantum Rift 100% Platino',
    ],
    likes: 13,
    liked: false,
    comentariosCount: 9,
    comentarios: [],
  },
]

const TENDENCIAS = [
  '#Quantum Rift Estrategias',
  '#Spider-Man 2 Actualización',
  '#Proxima Oferta de Juegos',
  '#Proximv Oferta de Juegos',
]

const USUARIOS_DESTACADOS = [
  {
    posicion: '1.',
    nombre: 'QuantumGamer',
    insignia: 'Colaborador Estrella',
    puntos: '357 puntos',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
  },
  {
    posicion: '2.',
    nombre: 'SpeedFreak',
    insignia: 'Colaborador Estrella',
    puntos: '337 puntos',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
  },
  {
    posicion: '3.',
    nombre: 'PixelPirate',
    insignia: 'Colaborador Estrella',
    puntos: '329 puntos',
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=120&auto=format&fit=crop&q=80',
  },
]

export default function Comunidad({ busqueda = '' }) {
  const [posts, setPosts] = useState(POSTS_INICIALES)
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [nuevoTitulo, setNuevoTitulo] = useState('')
  const [nuevoContenido, setNuevoContenido] = useState('')
  const [votoEncuesta, setVotoEncuesta] = useState('opcion2')
  const [postAbiertoId, setPostAbiertoId] = useState(null)
  const [textoComentario, setTextoComentario] = useState({})
  const [copiadoId, setCopiadoId] = useState(null)

  const postsFiltrados = useMemo(() => {
    if (!busqueda.trim()) return posts
    const q = busqueda.toLowerCase()
    return posts.filter(
      (p) =>
        p.titulo.toLowerCase().includes(q) ||
        p.contenido.toLowerCase().includes(q) ||
        p.autor.toLowerCase().includes(q)
    )
  }, [posts, busqueda])

  const toggleLike = (id) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== id) return post
        const siguienteLiked = !post.liked
        return {
          ...post,
          liked: siguienteLiked,
          likes: siguienteLiked ? post.likes + 1 : post.likes - 1,
        }
      })
    )
  }

  const crearPublicacion = (e) => {
    e.preventDefault()
    if (!nuevoTitulo.trim() || !nuevoContenido.trim()) return

    const nuevaEntrada = {
      id: Date.now(),
      autor: 'JugadorGZ',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=120&auto=format&fit=crop&q=80',
      titulo: nuevoTitulo.trim(),
      contenido: nuevoContenido.trim(),
      likes: 1,
      liked: true,
      comentariosCount: 0,
      comentarios: [],
    }

    setPosts((prev) => [nuevaEntrada, ...prev])
    setNuevoTitulo('')
    setNuevoContenido('')
    setMostrarFormulario(false)
  }

  const agregarComentario = (e, postId) => {
    e.preventDefault()
    const borrador = (textoComentario[postId] || '').trim()
    if (!borrador) return

    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post
        return {
          ...post,
          comentariosCount: post.comentariosCount + 1,
          comentarios: [
            ...post.comentarios,
            { id: Date.now(), autor: 'JugadorGZ', texto: borrador },
          ],
        }
      })
    )

    setTextoComentario((prev) => ({ ...prev, [postId]: '' }))
  }

  const compartirPost = (id) => {
    setCopiadoId(id)
    setTimeout(() => setCopiadoId(null), 1600)
  }

  return (
    <div className="gz-community">
      {/* Cuadros píxel decorativos al fondo */}
      <div className="gz-community__pixels" aria-hidden="true">
        <span className="cm-px cm-px-1"></span>
        <span className="cm-px cm-px-2"></span>
        <span className="cm-px cm-px-3"></span>
        <span className="cm-px cm-px-4"></span>
      </div>

      <div className="gz-community__layout">
        {/* Columna principal izquierda */}
        <div className="gz-community__main">
          <div className="gz-community__top-bar">
            <h1 className="gz-community__title">COMUNIDAD GAMEZONE</h1>

            <button
              type="button"
              className="gz-community__create-btn"
              onClick={() => setMostrarFormulario((prev) => !prev)}
            >
              <span className="gz-plus">+</span>
              <span>{mostrarFormulario ? 'Cerrar' : 'Crear publicación'}</span>
            </button>
          </div>

          {mostrarFormulario && (
            <form className="gz-community__form" onSubmit={crearPublicacion}>
              <input
                type="text"
                placeholder="Título de tu publicación..."
                value={nuevoTitulo}
                onChange={(e) => setNuevoTitulo(e.target.value)}
                required
              />
              <textarea
                rows="3"
                placeholder="Escribe el contenido para la comunidad..."
                value={nuevoContenido}
                onChange={(e) => setNuevoContenido(e.target.value)}
                required
              />
              <div className="gz-community__form-foot">
                <button type="submit" className="gz-community__publish-btn">
                  Publicar
                </button>
              </div>
            </form>
          )}

          <div className="gz-community__posts">
            {postsFiltrados.map((post) => {
              const abierto = postAbiertoId === post.id

              return (
                <article key={post.id} className="gz-feed-card">
                  <div className="gz-feed-card__header">
                    <img
                      src={post.avatar}
                      alt={post.autor}
                      className="gz-feed-card__avatar"
                    />
                    <span className="gz-feed-card__author">{post.autor}</span>
                  </div>

                  <h2 className="gz-feed-card__title">{post.titulo}</h2>
                  <p className="gz-feed-card__text">{post.contenido}</p>

                  {post.viñetas && (
                    <ul className="gz-feed-card__bullets">
                      {post.viñetas.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  )}

                  <div className="gz-feed-card__actions">
                    <button
                      type="button"
                      className={`gz-feed-action ${post.liked ? 'is-active' : ''}`}
                      onClick={() => toggleLike(post.id)}
                    >
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path
                          d="M12 20.5s-7-4.4-9.2-9C1 7.8 3.2 4.5 6.8 4.5c2 0 3.8 1 5.2 2.6 1.4-1.6 3.2-2.6 5.2-2.6 3.6 0 5.8 3.3 4 7-2.2 4.6-9.2 9-9.2 9z"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{post.likes}</span>
                    </button>

                    <button
                      type="button"
                      className="gz-feed-action"
                      onClick={() =>
                        setPostAbiertoId((prev) => (prev === post.id ? null : post.id))
                      }
                    >
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path
                          d="M20 15a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9z"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{post.comentariosCount}</span>
                    </button>

                    <button
                      type="button"
                      className="gz-feed-action"
                      onClick={() => compartirPost(post.id)}
                      aria-label="Compartir publicación"
                    >
                      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <circle cx="18" cy="5" r="2.5" />
                        <circle cx="6" cy="12" r="2.5" />
                        <circle cx="18" cy="19" r="2.5" />
                        <path d="M8.3 13.3l7.4 4.4M15.7 6.3l-7.4 4.4" />
                      </svg>
                      {copiadoId === post.id && (
                        <span className="gz-copied-badge">Enlace copiado</span>
                      )}
                    </button>
                  </div>

                  {abierto && (
                    <div className="gz-feed-comments">
                      {post.comentarios.map((c) => (
                        <div key={c.id} className="gz-feed-comment">
                          <strong>{c.autor}:</strong> {c.texto}
                        </div>
                      ))}

                      <form
                        className="gz-feed-comment-form"
                        onSubmit={(e) => agregarComentario(e, post.id)}
                      >
                        <input
                          type="text"
                          placeholder="Escribe un comentario..."
                          value={textoComentario[post.id] || ''}
                          onChange={(e) =>
                            setTextoComentario((prev) => ({
                              ...prev,
                              [post.id]: e.target.value,
                            }))
                          }
                        />
                        <button type="submit">Enviar</button>
                      </form>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </div>

        {/* Columna lateral derecha */}
        <aside className="gz-community__aside">
          {/* Temas tendencia */}
          <section className="gz-aside-box">
            <h2 className="gz-aside-box__title">TEMAS TENDENCIA</h2>
            <ol className="gz-trend-list">
              {TENDENCIAS.map((tema, index) => (
                <li key={tema}>
                  <span>{index + 1}.</span>
                  <span>{tema}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Usuarios destacados */}
          <section className="gz-aside-box">
            <h2 className="gz-aside-box__title">USUARIOS DESTACADOS</h2>
            <ul className="gz-top-users">
              {USUARIOS_DESTACADOS.map((user) => (
                <li key={user.nombre} className="gz-top-user">
                  <span className="gz-top-user__rank">{user.posicion}</span>
                  <div className="gz-top-user__avatar-wrap">
                    <img src={user.avatar} alt={user.nombre} />
                    <span className="gz-top-user__star" aria-hidden="true">★</span>
                  </div>
                  <div className="gz-top-user__info">
                    <div className="gz-top-user__name">{user.nombre}</div>
                    <div className="gz-top-user__role">{user.insignia}</div>
                    <div className="gz-top-user__pts">{user.puntos}</div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Encuestas activas */}
          <section className="gz-aside-box">
            <h2 className="gz-aside-box__title">ENCUESTAS ACTIVAS</h2>
            <p className="gz-poll-question">
              ¿Qué opinas de las próximas novedades y modos de juego en Quantum Rift?
            </p>

            <div className="gz-poll-options">
              <label className="gz-poll-option">
                <input
                  type="checkbox"
                  checked={votoEncuesta === 'opcion1'}
                  onChange={() => setVotoEncuesta('opcion1')}
                />
                <span>Vota a 1</span>
              </label>

              <label className="gz-poll-option">
                <input
                  type="checkbox"
                  checked={votoEncuesta === 'opcion2'}
                  onChange={() => setVotoEncuesta('opcion2')}
                />
                <span>Vota a 2</span>
              </label>
            </div>
          </section>
        </aside>
      </div>
    </div>
  )
}