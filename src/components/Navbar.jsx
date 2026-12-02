import { useEffect, useRef, useState } from 'react'
import logoImg from '../assets/logo.png'
import './Navbar.css'

export default function Navbar({
  seccionActiva = 'inicio',
  onCambiarSeccion,
  busqueda = '',
  onBuscarChange,
  cantidadCarrito = 0,
  usuarioActual = null,
}) {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [busquedaAbierta, setBusquedaAbierta] = useState(false)
  const inputBusquedaRef = useRef(null)

  useEffect(() => {
    if (busquedaAbierta && inputBusquedaRef.current) {
      inputBusquedaRef.current.focus()
    }
  }, [busquedaAbierta])

  const manejarSubmit = (e) => {
    e.preventDefault()
    setMenuAbierto(false)
    setBusquedaAbierta(false)
    if (onCambiarSeccion) onCambiarSeccion('catalogo')
  }

  const seleccionarSeccion = (seccion) => {
    setMenuAbierto(false)
    setBusquedaAbierta(false)
    if (onCambiarSeccion) onCambiarSeccion(seccion)
  }

  const alternarBusquedaMovil = () => {
    setMenuAbierto(false)
    setBusquedaAbierta((prev) => !prev)
  }

  const alternarMenuMovil = () => {
    setBusquedaAbierta(false)
    setMenuAbierto((prev) => !prev)
  }

  const inicialUsuario = usuarioActual?.nombreUsuario
    ? usuarioActual.nombreUsuario.trim().charAt(0).toUpperCase()
    : null

  return (
    <header className="gz-navbar">
      <div className="gz-navbar__top">
        <div className="gz-navbar__left">
          <button
            type="button"
            className={`gz-navbar__icon-btn gz-menu-toggle ${menuAbierto ? 'is-active' : ''}`}
            onClick={alternarMenuMovil}
            aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuAbierto}
          >
            <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          </button>

          <button
            type="button"
            className="gz-brand"
            onClick={() => seleccionarSeccion('inicio')}
            aria-label="GameZone Inicio"
          >
            <img src={logoImg} alt="Logo GameZone" className="gz-brand__logo" />
          </button>

          <nav
            className={`gz-nav-links ${menuAbierto ? 'is-open' : ''}`}
            aria-label="Navegación principal"
          >
            <button
              type="button"
              className={`gz-nav-link ${seccionActiva === 'inicio' ? 'is-active' : ''}`}
              onClick={() => seleccionarSeccion('inicio')}
            >
              Inicio
            </button>
            <button
              type="button"
              className={`gz-nav-link ${seccionActiva === 'categorias' ? 'is-active' : ''}`}
              onClick={() => seleccionarSeccion('categorias')}
            >
              Categorías
            </button>
            <button
              type="button"
              className={`gz-nav-link ${seccionActiva === 'comunidad' ? 'is-active' : ''}`}
              onClick={() => seleccionarSeccion('comunidad')}
            >
              Comunidad
            </button>
          </nav>
        </div>

        <div className="gz-navbar__right">
          <form
            className={`gz-search ${busquedaAbierta ? 'is-open' : ''}`}
            onSubmit={manejarSubmit}
          >
            <input
              ref={inputBusquedaRef}
              type="search"
              className="gz-search__input"
              placeholder="Buscar..."
              value={busqueda}
              onChange={(e) => onBuscarChange && onBuscarChange(e.target.value)}
              aria-label="Buscar juegos"
            />
            <button type="submit" className="gz-search__btn" aria-label="Buscar">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" strokeLinecap="round" />
              </svg>
            </button>
          </form>

          <button
            type="button"
            className={`gz-navbar__icon-btn gz-search-trigger ${busquedaAbierta ? 'is-active' : ''}`}
            onClick={alternarBusquedaMovil}
            aria-label={busquedaAbierta ? 'Ocultar buscador' : 'Mostrar buscador'}
            aria-expanded={busquedaAbierta}
          >
            <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
          </button>

          <button
            type="button"
            className="gz-navbar__icon-btn gz-navbar__cart-btn"
            onClick={() => seleccionarSeccion('carrito')}
            aria-label="Ver carrito de compras"
          >
            <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.5L22 7H6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {cantidadCarrito > 0 && (
              <span className="gz-cart-badge">{cantidadCarrito}</span>
            )}
          </button>

          <button
            type="button"
            className={`gz-navbar__icon-btn ${seccionActiva === 'usuario' ? 'is-active' : ''}`}
            onClick={() => seleccionarSeccion('usuario')}
            aria-label={
              usuarioActual
                ? `Perfil de ${usuarioActual.nombreUsuario}`
                : 'Perfil y registro de usuario'
            }
            title={usuarioActual ? usuarioActual.nombreUsuario : 'Iniciar sesión / Registrarse'}
          >
            {inicialUsuario ? (
              <span className="gz-user-avatar">{inicialUsuario}</span>
            ) : (
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="4" />
                <path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}