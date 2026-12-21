// APP SHELL: top bar + either the hub (menu) or the selected creation.
// Logic lives in hooks/, looks live in styles/.
import { Suspense } from 'react'
import { APPS } from './apps'
import Hub from './components/Hub'
import Dedicatoria from './components/Dedicatoria'
import { useHashRoute } from './hooks/useHashRoute'
import { useDedicatoria, hayCarta } from './hooks/useDedicatoria'
import { RetroPage } from './retro'

export default function App() {
  const ruta = useHashRoute()
  const carta = useDedicatoria()
  const app = APPS.find((a) => a.id === ruta)

  return (
    <RetroPage theme="mainMenu">
      <div className={`shell${app ? '' : ' menu-page'}`}>
        {app && (
          <header className="barra">
            <a className="nes-btn" href="#/">← MENÚ</a>
            {hayCarta && <button type="button" className="nes-btn" onClick={carta.abrir}>💌 LEEME &lt;3</button>}
          </header>
        )}

        {app ? (
          <Suspense fallback={<p className="cargando">Cargando…</p>}>
            <app.componente />
          </Suspense>
        ) : (
          <Hub onCarta={hayCarta ? carta.abrir : null} />
        )}

        {carta.abierta && <Dedicatoria datos={carta.datos} onCerrar={carta.cerrar} />}
      </div>
    </RetroPage>
  )
}
