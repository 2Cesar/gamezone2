import { useState } from 'react'
import './Carrito.css'

export default function Carrito({
  items = [],
  onActualizarCantidad,
  onRemoverJuego,
  onSeguirComprando,
  onVaciarCarrito,
}) {
  const [compraFinalizada, setCompraFinalizada] = useState(false)

  const subtotal = items.reduce(
    (acc, item) => acc + item.precio * (item.cantidad || 1),
    0
  )
  const descuento = subtotal >= 50 ? 10.0 : 0
  const total = Math.max(0, subtotal - descuento)

  const manejarFinalizar = () => {
    if (items.length === 0) return
    setCompraFinalizada(true)
    if (onVaciarCarrito) onVaciarCarrito()
  }

  return (
    <div className="gz-cart">
      {/* Cuadros píxel decorativos */}
      <div className="gz-cart__pixels" aria-hidden="true">
        <span className="ct-px ct-px-1"></span>
        <span className="ct-px ct-px-2"></span>
        <span className="ct-px ct-px-3"></span>
        <span className="ct-px ct-px-4"></span>
      </div>

      <div className="gz-cart__layout">
        {/* Columna izquierda: listado de juegos */}
        <section className="gz-cart__items-col">
          <h1 className="gz-cart__heading">TUS JUEGOS SELECCIONADOS</h1>

          {compraFinalizada ? (
            <div className="gz-cart__empty-card">
              <h2>¡Compra realizada con éxito!</h2>
              <p>Tus juegos ya están disponibles en tu biblioteca de GameZone.</p>
              <button
                type="button"
                className="gz-summary__btn-primary"
                onClick={() => {
                  setCompraFinalizada(false)
                  onSeguirComprando && onSeguirComprando()
                }}
              >
                Explorar más juegos
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="gz-cart__empty-card">
              <h2>Tu carrito está vacío</h2>
              <p>Añade videojuegos desde Inicio o Categorías para verlos aquí.</p>
              <button
                type="button"
                className="gz-summary__btn-primary"
                onClick={() => onSeguirComprando && onSeguirComprando()}
              >
                Ir al Catálogo
              </button>
            </div>
          ) : (
            <div className="gz-cart__list">
              {items.map((item) => {
                const etiqueta =
                  item.genero ||
                  (item.plataformas && item.plataformas[0]) ||
                  'PC'
                const estrellas = item.calificacion || 4
                const cantidad = item.cantidad || 1

                return (
                  <article key={item.id} className="gz-cart-item">
                    <div className="gz-cart-item__media">
                      <img src={item.imagen} alt={item.titulo} />
                    </div>

                    <div className="gz-cart-item__content">
                      <div className="gz-cart-item__top">
                        <div>
                          <h2 className="gz-cart-item__title">{item.titulo}</h2>
                          <span className="gz-cart-item__badge">{etiqueta}</span>
                        </div>

                        <button
                          type="button"
                          className="gz-cart-item__remove"
                          onClick={() => onRemoverJuego && onRemoverJuego(item.id)}
                          aria-label={`Remover ${item.titulo}`}
                        >
                          <span>Remover</span>
                          <svg
                            viewBox="0 0 24 24"
                            width="18"
                            height="18"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                          >
                            <path d="M4 7h16" strokeLinecap="round" />
                            <path d="M9 7V4h6v3" strokeLinejoin="round" />
                            <path d="M6 7l1 13h10l1-13" strokeLinejoin="round" />
                            <path d="M10 11v5M14 11v5" strokeLinecap="round" />
                          </svg>
                        </button>
                      </div>

                      <div
                        className="gz-cart-item__stars"
                        aria-label={`Calificación ${estrellas} de 5`}
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <span
                            key={n}
                            className={n <= estrellas ? 'c-star-on' : 'c-star-off'}
                          >
                            ★
                          </span>
                        ))}
                      </div>

                      <div className="gz-cart-item__bottom">
                        <div className="gz-qty-pill">
                          <button
                            type="button"
                            onClick={() =>
                              onActualizarCantidad &&
                              onActualizarCantidad(item.id, cantidad - 1)
                            }
                            aria-label="Disminuir cantidad"
                          >
                            −
                          </button>
                          <span>{cantidad}</span>
                          <button
                            type="button"
                            onClick={() =>
                              onActualizarCantidad &&
                              onActualizarCantidad(item.id, cantidad + 1)
                            }
                            aria-label="Aumentar cantidad"
                          >
                            +
                          </button>
                        </div>

                        <div className="gz-cart-item__price">
                          $ {(item.precio * cantidad).toFixed(2)} dolares
                        </div>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </section>

        {/* Columna derecha: resumen de compra */}
        <aside className="gz-cart__summary-col">
          <div className="gz-summary-card">
            <h2 className="gz-summary-card__title">RESUMEN</h2>

            <div className="gz-summary-card__rows">
              <div className="gz-summary-row">
                <span>Subtotal</span>
                <span>$ {subtotal.toFixed(2)}</span>
              </div>

              <div className="gz-summary-row">
                <span>Descuento</span>
                <span>-${descuento.toFixed(2)}</span>
              </div>
            </div>

            <hr className="gz-summary-card__divider" />

            <div className="gz-summary-total">
              <span>Total a Pagar</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <div className="gz-summary-card__actions">
              <button
                type="button"
                className="gz-summary__btn-primary"
                onClick={manejarFinalizar}
                disabled={items.length === 0}
              >
                Finalizar Compra
              </button>

              <button
                type="button"
                className="gz-summary__btn-secondary"
                onClick={() => onSeguirComprando && onSeguirComprando()}
              >
                Seguir Comprando
              </button>
            </div>

            {/* Emblemas de tarjetas */}
            <div className="gz-payment-badges" aria-label="Métodos de pago aceptados">
              <div className="gz-pay-badge gz-pay-badge--visa">VISA</div>

              <div className="gz-pay-badge gz-pay-badge--mc">
                <span className="mc-circles" aria-hidden="true">
                  <i className="mc-red"></i>
                  <i className="mc-yellow"></i>
                </span>
                <span className="mc-text">MasterCard</span>
              </div>

              <div className="gz-pay-badge gz-pay-badge--amex">
                <span>AMERICAN</span>
                <span>EXPRESS</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}