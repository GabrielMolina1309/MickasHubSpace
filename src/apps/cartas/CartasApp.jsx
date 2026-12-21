// CARD MAKER PAGE: only wires hooks (logic) to panels (looks). Nothing else lives here.
//   hooks/  -> what things DO        panels/ + CardStage.jsx -> what things LOOK like
//   styles/cartas.css -> page layout  cardLayout.js + themes.js -> the card's own colors
import { useRef } from 'react'
import CardStage from './CardStage'
import PanelFoto from './panels/PanelFoto'
import PanelTexto from './panels/PanelTexto'
// import PanelFondoPagina from './panels/PanelFondoPagina'   // <- page background panel (disabled)
import { useMensajes } from './hooks/useMensajes'
import { useFoto } from './hooks/useFoto'
import { useTextoCarta } from './hooks/useTextoCarta'
// import { useFondoPagina } from './hooks/useFondoPagina'    // <- page background logic (disabled)
import { useEscalaPreview } from './hooks/useEscalaPreview'
import { guardarPng } from './utils/exportarPng'

export default function CartasApp() {
  const stageRef = useRef(null)
  const { mensaje, decir } = useMensajes()
  const foto = useFoto(decir)
  const texto = useTextoCarta(decir)
  // const fondo = useFondoPagina(decir)                       // <- to re-enable: uncomment this line,
  const { wrapRef, escala } = useEscalaPreview()              //    the two imports above and <PanelFondoPagina> below

  const guardar = () => {
    guardarPng(stageRef.current, escala, texto.carta.nombre)
    decir('carta_guardada')
  }

  return (
    <div className="cartas">
      {/* Message box: only shown when the current message is not empty */}
      {mensaje && (
        <div className="dialog mensaje" role="status">
          <p>{mensaje} <span className="blink">▼</span></p>
        </div>
      )}

      <main className="layout">
        {/* LEFT: controls */}
        <div className="controls">
          <PanelFoto foto={foto} />
          {!foto.arteCompleto && <PanelTexto texto={texto} />}
          {/* <PanelFondoPagina fondo={fondo} /> */}
          <div className="save-bar">
            <button type="button" className="nes-btn is-error save" onClick={guardar}>GUARDAR CARTA (PNG)</button>
          </div>
        </div>

        {/* RIGHT: live preview */}
        <div className="preview" ref={wrapRef}>
          <div className="stage-frame">
            <CardStage stageRef={stageRef} escala={escala} foto={foto} texto={texto} />
          </div>
        </div>
      </main>
    </div>
  )
}
