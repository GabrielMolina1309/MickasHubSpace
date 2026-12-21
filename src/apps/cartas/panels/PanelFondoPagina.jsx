// PAGE BACKGROUND PANEL (presentation). Logic comes from hooks/useFondoPagina.js via the `fondo` prop.
// CURRENTLY DISABLED: see CartasApp.jsx to re-enable it.
import { useRef } from 'react'
import { Cuadro, Campo } from '../../../components/ui'
import { ACEPTADOS } from '../config'

export default function PanelFondoPagina({ fondo }) {
  const inputRef = useRef(null)
  return (
    <Cuadro titulo="FONDO DE LA PÁGINA">
      <Campo etiqueta="COLOR">
        <input type="color" value={fondo.pagina.color} onChange={(e) => fondo.cambiarColor(e.target.value)} />
      </Campo>
      <div className="row">
        <button type="button" className="nes-btn" onClick={() => inputRef.current.click()}>SUBIR IMAGEN</button>
        <button type="button" className="nes-btn" onClick={fondo.quitar}>BLANCO</button>
        <input ref={inputRef} type="file" accept={ACEPTADOS.join(',')} hidden
          onChange={(e) => { fondo.subirImagen(e.target.files[0]); e.target.value = '' }} />
      </div>
    </Cuadro>
  )
}
