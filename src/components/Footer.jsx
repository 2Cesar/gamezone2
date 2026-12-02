import { useState } from 'react'
import logoImg from '../assets/logo.png'
import './Footer.css'

export default function Footer({ onNavegar }) {
  const [modalActivo, setModalActivo] = useState(null) // 'soporte' | 'terminos' | 'privacidad' | null
  const [correoSoporte, setCorreoSoporte] = useState('')
  const [asuntoSoporte, setAsuntoSoporte] = useState('')
  const [mensajeSoporte, setMensajeSoporte] = useState('')
  const [estadoSoporte, setEstadoSoporte] = useState(null) // { tipo: 'error' | 'ok', texto: string }

  const irA = (destino) => {
    if (onNavegar) onNavegar(destino)
  }

  const abrirModal = (nombre) => {
    setEstadoSoporte(null)
    setModalActivo(nombre)
  }

  const cerrarModal = () => {
    setModalActivo(null)
    setEstadoSoporte(null)
  }

  const manejarEnviarSoporte = (e) => {
    e.preventDefault()

    if (!correoSoporte.trim() || !asuntoSoporte.trim() || !mensajeSoporte.trim()) {
      setEstadoSoporte({
        tipo: 'error',
        texto: 'Completa tu correo, el asunto y el mensaje para enviar la consulta.',
      })
      return
    }

    const destinatario = 'soporte@gamezone.local'
    const subject = encodeURIComponent(`[GameZone Soporte] ${asuntoSoporte.trim()}`)
    const body = encodeURIComponent(
      `De: ${correoSoporte.trim()}\n\n${mensajeSoporte.trim()}`
    )

    window.location.href = `mailto:${destinatario}?subject=${subject}&body=${body}`

    setEstadoSoporte({
      tipo: 'ok',
      texto: 'Se preparó tu correo para Soporte Técnico. Si no se abrió tu gestor de correo, puedes escribirnos a soporte@gamezone.local.',
    })
    setCorreoSoporte('')
    setAsuntoSoporte('')
    setMensajeSoporte('')
  }

  return (
    <>
      <footer className="gz-footer">
        <div className="gz-footer__grid">
          <div className="gz-footer__brand">
            <div className="gz-footer__logo">
              <img src={logoImg} alt="Logo GameZone" className="gz-footer__logo-img" />
              <span>GameZone</span>
            </div>
            <p className="gz-footer__desc">
              Tu destino definitivo para los mejores videojuegos. Explora, compra y
              domina el mundo gaming
            </p>
          </div>

          <div className="gz-footer__col">
            <h4>Secciones</h4>
            <ul>
              <li><button type="button" onClick={() => irA('inicio')}>Inicio</button></li>
              <li><button type="button" onClick={() => irA('categorias')}>Categorías</button></li>
              <li><button type="button" onClick={() => irA('comunidad')}>Comunidad</button></li>
            </ul>
          </div>

          <div className="gz-footer__col">
            <h4>Ayuda</h4>
            <ul>
              <li><button type="button" onClick={() => abrirModal('soporte')}>Soporte Técnico</button></li>
              <li><button type="button" onClick={() => abrirModal('terminos')}>Términos y Condiciones</button></li>
              <li><button type="button" onClick={() => abrirModal('privacidad')}>Políticas de Privacidad</button></li>
            </ul>
          </div>

          <div className="gz-footer__col">
            <h4>Síguenos</h4>
            <div className="gz-socials">
              <a href="#facebook" aria-label="Facebook" className="gz-social-btn">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.5v3.2h2.8V22h3.2Z" />
                </svg>
              </a>

              <a href="#youtube" aria-label="YouTube" className="gz-social-btn">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                  <path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2A29.4 29.4 0 0 0 2 12a29.4 29.4 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2A29.4 29.4 0 0 0 22 12a29.4 29.4 0 0 0-.4-4.8ZM10 15.2V8.8l5.5 3.2-5.5 3.2Z" />
                </svg>
              </a>

              <a href="#x" aria-label="X" className="gz-social-btn">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                  <path d="M18.2 3h3.1l-6.8 7.8L22.5 21h-6.3l-4.9-6.4L5.7 21H2.6l7.3-8.4L2.2 3h6.4l4.4 5.8L18.2 3Zm-1.1 16.1h1.7L7.7 4.8H5.9l11.2 14.3Z" />
                </svg>
              </a>

              <a href="#instagram" aria-label="Instagram" className="gz-social-btn">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {modalActivo && (
        <div
          className="gz-fmodal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gz-fmodal-title"
          onClick={cerrarModal}
        >
          <div className="gz-fmodal-card" onClick={(e) => e.stopPropagation()}>
            <div className="gz-fmodal-header">
              <div className="gz-fmodal-title-wrap">
                <img src={logoImg} alt="Logo GameZone" className="gz-fmodal-logo" />
                <h3 id="gz-fmodal-title">
                  {modalActivo === 'soporte' && 'Soporte Técnico'}
                  {modalActivo === 'terminos' && 'Términos y Condiciones'}
                  {modalActivo === 'privacidad' && 'Políticas de Privacidad'}
                </h3>
              </div>

              <button
                type="button"
                className="gz-fmodal-close"
                onClick={cerrarModal}
                aria-label="Cerrar ventana"
              >
                ×
              </button>
            </div>

            {modalActivo === 'soporte' && (
              <form className="gz-fmodal-body" onSubmit={manejarEnviarSoporte} noValidate>
                <p className="gz-fmodal-intro">
                  ¿Tienes algún problema con tu cuenta, carrito o navegación en GameZone? Envíanos un correo y te responderemos a la brevedad.
                </p>

                {estadoSoporte && (
                  <p
                    className={`gz-fmodal-alert ${
                      estadoSoporte.tipo === 'error'
                        ? 'gz-fmodal-alert--error'
                        : 'gz-fmodal-alert--ok'
                    }`}
                  >
                    {estadoSoporte.texto}
                  </p>
                )}

                <div className="gz-fmodal-field">
                  <label htmlFor="gz-soporte-email">Tu correo electrónico</label>
                  <input
                    id="gz-soporte-email"
                    type="email"
                    placeholder="Ejemplo: jugador@correo.com"
                    value={correoSoporte}
                    onChange={(e) => setCorreoSoporte(e.target.value)}
                  />
                </div>

                <div className="gz-fmodal-field">
                  <label htmlFor="gz-soporte-asunto">Asunto</label>
                  <input
                    id="gz-soporte-asunto"
                    type="text"
                    placeholder="Ejemplo: Problema con el carrito o mi cuenta"
                    value={asuntoSoporte}
                    onChange={(e) => setAsuntoSoporte(e.target.value)}
                  />
                </div>

                <div className="gz-fmodal-field">
                  <label htmlFor="gz-soporte-mensaje">Mensaje</label>
                  <textarea
                    id="gz-soporte-mensaje"
                    rows="4"
                    placeholder="Describe brevemente qué ocurrió..."
                    value={mensajeSoporte}
                    onChange={(e) => setMensajeSoporte(e.target.value)}
                  />
                </div>

                <div className="gz-fmodal-footer">
                  <button type="button" className="gz-fmodal-btn-secondary" onClick={cerrarModal}>
                    Cancelar
                  </button>
                  <button type="submit" className="gz-fmodal-btn-primary">
                    Enviar correo
                  </button>
                </div>
              </form>
            )}

            {modalActivo === 'terminos' && (
              <div className="gz-fmodal-body">
                <p className="gz-fmodal-intro">
                  Al navegar y utilizar GameZone aceptas las siguientes condiciones básicas de uso:
                </p>
                <ul className="gz-fmodal-list">
                  <li>El acceso y uso de la plataforma es de carácter personal e informativo.</li>
                  <li>Los precios, disponibilidad y características mostrados en el catálogo son referenciales dentro de la tienda.</li>
                  <li>El usuario se compromete a hacer un uso adecuado del sitio y a no realizar acciones que afecten su funcionamiento.</li>
                  <li>GameZone puede actualizar o modificar sus contenidos y condiciones cuando sea necesario.</li>
                </ul>
                <div className="gz-fmodal-footer">
                  <button type="button" className="gz-fmodal-btn-primary" onClick={cerrarModal}>
                    Cerrar
                  </button>
                </div>
              </div>
            )}

            {modalActivo === 'privacidad' && (
              <div className="gz-fmodal-body">
                <p className="gz-fmodal-intro">
                  En GameZone respetamos tu privacidad y aplicamos condiciones básicas para proteger la información que compartes:
                </p>
                <ul className="gz-fmodal-list">
                  <li>Los datos ingresados en el registro o en el formulario de soporte se usan únicamente para gestionar tu cuenta, preferencias o consultas.</li>
                  <li>No vendemos ni compartimos tu información personal con terceros no autorizados.</li>
                  <li>Aplicamos medidas razonables para resguardar los datos mientras interactúas con la plataforma.</li>
                  <li>Puedes solicitar la corrección o eliminación de tus datos de sesión cuando lo desees.</li>
                </ul>
                <div className="gz-fmodal-footer">
                  <button type="button" className="gz-fmodal-btn-primary" onClick={cerrarModal}>
                    Cerrar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}