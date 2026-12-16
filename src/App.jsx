import { Suspense, useCallback, useEffect, useState } from 'react'
import { APPS } from './apps'
import Dedicatoria from './components/Dedicatoria'
import dedicatoria from './content/dedicatoria.json'

const leerRuta = () => window.location.hash.replace(/^#\/?/, '')
const hayCarta = dedicatoria.activa && dedicatoria.mensaje

export default function App() {
  const [ruta, setRuta] = useState(leerRuta())
  const [carta, setCarta] = useState(false)

  useEffect(() => {
    const f = () => setRuta(leerRuta())
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])

  // La carta se abre sola la primera vez que se entra al hub.
  useEffect(() => {
    if (!hayCarta || leerRuta() !== '') return
    let vista = false
    try { vista = localStorage.getItem('dedicatoria-vista') === '1' } catch { /* sin almacenamiento */ }
    if (!vista) setCarta(true)
  }, [])

  const cerrarCarta = useCallback(() => {
    setCarta(false)
    try { localStorage.setItem('dedicatoria-vista', '1') } catch { /* sin almacenamiento */ }
  }, [])

  const app = APPS.find((a) => a.id === ruta)

  return (
    <div className="shell">
      <header className="barra">
        {app ? <a className="nes-btn" href="#/">← MENÚ</a> : <h1 className="titulo">TALLER DE REGALOS</h1>}
        {hayCarta && <button type="button" className="nes-btn is-warning" onClick={() => setCarta(true)}>💌 DEDICATORIA</button>}
      </header>

      {app ? (
        <Suspense fallback={<p className="cargando">Cargando…</p>}>
          <app.componente />
        </Suspense>
      ) : (
        <main>
          <p className="subtitulo">Elige qué quieres crear</p>
          <div className="hub-grid">
            {APPS.map((a) => (
              <a key={a.id} className="dialog tile" href={`#/${a.id}`}>
                <span className="tile-emoji">{a.emoji}</span>
                <h2 className="tile-titulo">{a.titulo}</h2>
                <p>{a.descripcion}</p>
              </a>
            ))}
            <div className="dialog tile tile-vacia">
              <span className="tile-emoji">✨</span>
              <h2 className="tile-titulo">Más creaciones</h2>
              <p>Muy pronto…</p>
            </div>
          </div>
        </main>
      )}

      {carta && <Dedicatoria datos={dedicatoria} onCerrar={cerrarCarta} />}
    </div>
  )
}
