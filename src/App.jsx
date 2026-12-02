import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Catalogo from './components/Catalogo'
import Comunidad from './components/Comunidad'
import Carrito from './components/Carrito'
import DetalleJuego from './components/DetalleJuego'
import Footer from './components/Footer'
import Usuario from './components/Usuario'
import './App.css'

export default function App() {
  const [seccionActiva, setSeccionActiva] = useState('inicio')
  const [busqueda, setBusqueda] = useState('')
  const [carrito, setCarrito] = useState([])
  const [juegoSeleccionado, setJuegoSeleccionado] = useState(null)
  const [usuarioActual, setUsuarioActual] = useState(null)

  const manejarAgregarCarrito = (juego) => {
    setCarrito((prev) => {
      const existe = prev.find((item) => item.id === juego.id)
      if (existe) {
        return prev.map((item) =>
          item.id === juego.id
            ? { ...item, cantidad: (item.cantidad || 1) + 1 }
            : item
        )
      }
      return [...prev, { ...juego, cantidad: 1 }]
    })
  }

  const manejarComprarDirecto = (juego) => {
    manejarAgregarCarrito(juego)
    setSeccionActiva('categorias')
  }

  const manejarActualizarCantidad = (id, nuevaCantidad) => {
    if (nuevaCantidad <= 0) {
      setCarrito((prev) => prev.filter((item) => item.id !== id))
      return
    }
    setCarrito((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, cantidad: nuevaCantidad } : item
      )
    )
  }

  const manejarRemoverJuego = (id) => {
    setCarrito((prev) => prev.filter((item) => item.id !== id))
  }

  const manejarVerDetalle = (juego) => {
    setJuegoSeleccionado(juego)
    setSeccionActiva('detalle')
  }

  const totalUnidades = carrito.reduce(
    (acc, item) => acc + (item.cantidad || 1),
    0
  )

  return (
    <div className="gz-layout">
      <Navbar
        seccionActiva={seccionActiva}
        onCambiarSeccion={setSeccionActiva}
        busqueda={busqueda}
        onBuscarChange={setBusqueda}
        cantidadCarrito={totalUnidades}
        usuarioActual={usuarioActual}
      />

      <main className="gz-main">
        {seccionActiva === 'usuario' && (
          <Usuario
            usuarioActual={usuarioActual}
            onRegistrarUsuario={(datos) => setUsuarioActual(datos)}
            onCerrarSesion={() => setUsuarioActual(null)}
            onIrCatalogo={() => setSeccionActiva('categorias')}
          />
        )}

        {seccionActiva === 'inicio' && (
          <Home
            onExplorar={() => setSeccionActiva('categorias')}
            onAgregarCarrito={manejarAgregarCarrito}
          />
        )}

        {(seccionActiva === 'categorias' || seccionActiva === 'catalogo') && (
          <Catalogo
            busqueda={busqueda}
            onAgregarCarrito={manejarAgregarCarrito}
            onVerDetalle={manejarVerDetalle}
          />
        )}

        {seccionActiva === 'comunidad' && <Comunidad busqueda={busqueda} />}

        {seccionActiva === 'carrito' && (
          <Carrito
            items={carrito}
            onActualizarCantidad={manejarActualizarCantidad}
            onRemoverJuego={manejarRemoverJuego}
            onSeguirComprando={() => setSeccionActiva('categorias')}
            onVaciarCarrito={() => setCarrito([])}
          />
        )}

        {seccionActiva === 'detalle' && (
          <DetalleJuego
            juego={juegoSeleccionado}
            onComprar={manejarComprarDirecto}
            onVolverCatalogo={() => setSeccionActiva('categorias')}
          />
        )}
      </main>

      {seccionActiva !== 'usuario' && (
        <Footer onNavegar={setSeccionActiva} />
      )}
    </div>
  )
}