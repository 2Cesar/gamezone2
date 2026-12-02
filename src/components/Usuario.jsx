import { useState } from 'react'
import logoImg from '../assets/logo.png'
import './Usuario.css'

export default function Usuario({
  usuarioActual,
  onRegistrarUsuario,
  onCerrarSesion,
  onIrCatalogo,
}) {
  const [nombreUsuario, setNombreUsuario] = useState('')
  const [correo, setCorreo] = useState('')
  const [password, setPassword] = useState('')
  const [confirmarPassword, setConfirmarPassword] = useState('')
  const [aceptaTerminos, setAceptaTerminos] = useState(false)
  const [mostrarTerminos, setMostrarTerminos] = useState(false)
  const [error, setError] = useState('')

  const manejarEnvio = (e) => {
    e.preventDefault()
    setError('')

    if (!nombreUsuario.trim() || !correo.trim() || !password || !confirmarPassword) {
      setError('Completa todos los campos para continuar.')
      return
    }

    if (password.length < 6) {
      setError('La contraseña debe tener más de 6 caracteres.')
      return
    }

    if (password !== confirmarPassword) {
      setError('Las contraseñas no coinciden.')
      return
    }

    if (!aceptaTerminos) {
      setError('Debes aceptar los Términos y Condiciones.')
      return
    }

    if (typeof onRegistrarUsuario === 'function') {
      onRegistrarUsuario({
        nombreUsuario: nombreUsuario.trim(),
        correo: correo.trim(),
      })
    }
  }

  const manejarEntendidoTerminos = () => {
    setAceptaTerminos(true)
    setMostrarTerminos(false)
    setError('')
  }

  if (usuarioActual) {
    return (
      <section className="gz-auth-wrapper">
        <div className="gz-auth-card gz-auth-card--perfil">
          <div className="gz-auth-header">
            <img
              src={logoImg}
              alt="Logo GameZone"
              className="gz-auth-logo"
            />
            <h1 className="gz-auth-title">GameZone</h1>
            <p className="gz-auth-subtitle">Perfil de jugador activo</p>
          </div>

          <div className="gz-profile-box">
            <p><span>Usuario:</span> {usuarioActual.nombreUsuario}</p>
            <p><span>Correo:</span> {usuarioActual.correo}</p>
            <p><span>Estado:</span> Notificaciones activadas</p>
          </div>

          <div className="gz-profile-actions">
            {onIrCatalogo && (
              <button
                type="button"
                className="gz-auth-submit"
                onClick={onIrCatalogo}
              >
                Ir al catálogo
              </button>
            )}
            {onCerrarSesion && (
              <button
                type="button"
                className="gz-auth-secondary"
                onClick={onCerrarSesion}
              >
                Cerrar sesión
              </button>
            )}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="gz-auth-wrapper">
      <form className="gz-auth-card" onSubmit={manejarEnvio} noValidate>
        <div className="gz-auth-header">
          <img
            src={logoImg}
            alt="Logo GameZone"
            className="gz-auth-logo"
          />
          <h1 className="gz-auth-title">GameZone</h1>
          <p className="gz-auth-subtitle">
            Regístrate para recibir noticias y notificaciones de videojuegos
          </p>
        </div>

        {error && <p className="gz-auth-error" role="alert">{error}</p>}

        <div className="gz-auth-field">
          <label htmlFor="gz-username">Nombre de Usuario</label>
          <input
            id="gz-username"
            type="text"
            placeholder="Ejemplo: GamerMaster99"
            value={nombreUsuario}
            onChange={(e) => setNombreUsuario(e.target.value)}
          />
        </div>

        <div className="gz-auth-field">
          <label htmlFor="gz-email">Correo Electrónico</label>
          <input
            id="gz-email"
            type="email"
            placeholder="Ejemplo: gamer21@gmail.com"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
        </div>

        <div className="gz-auth-field">
          <label htmlFor="gz-password">Contraseña</label>
          <input
            id="gz-password"
            type="password"
            placeholder="Mas de 6 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="gz-auth-field">
          <label htmlFor="gz-confirm">Confirmar Contraseña</label>
          <input
            id="gz-confirm"
            type="password"
            placeholder="Mas de 6 caracteres"
            value={confirmarPassword}
            onChange={(e) => setConfirmarPassword(e.target.value)}
          />
        </div>

        <div className="gz-auth-terms">
          <input
            id="gz-terms-check"
            type="checkbox"
            checked={aceptaTerminos}
            onChange={(e) => setAceptaTerminos(e.target.checked)}
          />
          <label htmlFor="gz-terms-check">Acepto los </label>
          <button
            type="button"
            className="gz-terms-link-btn"
            onClick={() => setMostrarTerminos(true)}
          >
            Términos y Condiciones
          </button>
        </div>

        <button type="submit" className="gz-auth-submit">
          Regístrarse
        </button>
      </form>

      {mostrarTerminos && (
        <div
          className="gz-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gz-modal-terms-title"
          onClick={() => setMostrarTerminos(false)}
        >
          <div
            className="gz-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="gz-modal-header">
              <div className="gz-modal-title-group">
                <img
                  src={logoImg}
                  alt="Logo GameZone"
                  className="gz-modal-logo"
                />
                <h2 id="gz-modal-terms-title">Términos y Condiciones</h2>
              </div>

              <button
                type="button"
                className="gz-modal-close"
                onClick={() => setMostrarTerminos(false)}
                aria-label="Cerrar términos y condiciones"
              >
                ×
              </button>
            </div>

            <div className="gz-modal-body">
              <p className="gz-modal-welcome">Bienvenido a GameZone</p>
              <p>
                Al registrarte en GameZone aceptas recibir noticias,
                actualizaciones y notificaciones relacionadas con videojuegos.
              </p>

              <ul className="gz-modal-list">
                <li>Tu cuenta es personal e intransferible.</li>
                <li>
                  GameZone puede enviar correos informativos sobre novedades
                  y lanzamientos.
                </li>
                <li>
                  Tus datos serán tratados de manera segura y no serán
                  compartidos con terceros sin autorización.
                </li>
                <li>
                  El incumplimiento de estas normas puede resultar en la
                  suspensión de la cuenta.
                </li>
              </ul>
            </div>

            <div className="gz-modal-footer">
              <button
                type="button"
                className="gz-modal-accept-btn"
                onClick={manejarEntendidoTerminos}
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}