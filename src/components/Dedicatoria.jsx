// DEDICATION WINDOW (presentation only). Style: src/styles/dedicatoria.css
// "mensaje" in dedicatoria.json can be a single text or a list: each item becomes a paragraph.
import { useEffect } from 'react'

export default function Dedicatoria({ datos, onCerrar }) {
  // Esc closes the window
  useEffect(() => {
    const f = (e) => e.key === 'Escape' && onCerrar()
    window.addEventListener('keydown', f)
    return () => window.removeEventListener('keydown', f)
  }, [onCerrar])

  const parrafos = Array.isArray(datos.mensaje) ? datos.mensaje : [datos.mensaje]

  return (
    <div className="modal-fondo" onClick={onCerrar}>
      <div className="dialog modal" role="dialog" aria-modal="true" aria-label="Dedicatoria" onClick={(e) => e.stopPropagation()}>
        <h2 className="dialog-title">💌 Para {datos.para}</h2>
        {parrafos.map((parrafo, i) => <p className="carta-texto" key={i}>{parrafo}</p>)}
        <p className="carta-firma">— {datos.de}</p>
        <button type="button" className="nes-btn is-primary" onClick={onCerrar}>CERRAR</button>
      </div>
    </div>
  )
}
