// PHOTO PANEL (presentation). Logic comes from hooks/useFoto.js via the `foto` prop.
import { useRef, useState } from 'react'
import { Cuadro, Campo } from '../../../components/ui'
import { ACEPTADOS, ZOOM } from '../config'

export default function PanelFoto({ foto }) {
  const inputRef = useRef(null)
  const [encima, setEncima] = useState(false) // drag-over highlight

  return (
    <Cuadro titulo="FOTO">
      {/* Upload: button + drag and drop */}
      <div
        className={`drop ${encima ? 'over' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setEncima(true) }}
        onDragLeave={() => setEncima(false)}
        onDrop={(e) => { e.preventDefault(); setEncima(false); foto.cargarFoto(e.dataTransfer.files[0]) }}
      >
        <button type="button" className="nes-btn is-primary" onClick={() => inputRef.current.click()}>SUBE LA FOTO AQUI</button>
        <input ref={inputRef} type="file" accept={ACEPTADOS.join(',')} hidden
          onChange={(e) => { foto.cargarFoto(e.target.files[0]); e.target.value = '' }} />
      </div>

      {/* Pokémon frame vs. image only (full art) */}
      <div className="row">
        <button type="button" className={`nes-btn ${!foto.arteCompleto ? 'is-success' : ''}`} onClick={() => foto.alternarArte(false)}>MARCO POKEMON</button>
        <button type="button" className={`nes-btn ${foto.arteCompleto ? 'is-success' : ''}`} onClick={() => foto.alternarArte(true)}>SOLO IMAGEN</button>
      </div>

      <Campo etiqueta={`ZOOM ×${foto.zoom.toFixed(2)}`}>
        <input type="range" min={ZOOM.min} max={ZOOM.max} step={ZOOM.paso} value={foto.zoom} onChange={(e) => foto.setZoom(+e.target.value)} />
      </Campo>
    </Cuadro>
  )
}
