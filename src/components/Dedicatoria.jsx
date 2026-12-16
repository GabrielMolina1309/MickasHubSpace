import { useEffect } from 'react'

export default function Dedicatoria({ datos, onCerrar }) {
  useEffect(() => {
    const f = (e) => e.key === 'Escape' && onCerrar()
    window.addEventListener('keydown', f)
    return () => window.removeEventListener('keydown', f)
  }, [onCerrar])

  return (
    <div className="modal-fondo" onClick={onCerrar}>
      <div className="dialog modal" role="dialog" aria-modal="true" aria-label="Dedicatoria" onClick={(e) => e.stopPropagation()}>
        <h2 className="dialog-title">💌 Para {datos.para}</h2>
        {(Array.isArray(datos.mensaje) ? datos.mensaje : [datos.mensaje]).map((parrafo, index) => (
          <p className="carta-texto" key={index}>{parrafo}</p>
        ))}
        <p className="carta-firma">— {datos.de}</p>
        <button type="button" className="nes-btn is-primary" onClick={onCerrar}>CERRAR</button>
      </div>
    </div>
  )
}
