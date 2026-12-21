// CARD TEXT PANEL (presentation). Logic comes from hooks/useTextoCarta.js via the `texto` prop.
import { Cuadro, Campo } from '../../../components/ui'
import { TEMAS } from '../themes'

export default function PanelTexto({ texto }) {
  const { carta } = texto
  return (
    <Cuadro titulo="MARCO">
      <Campo etiqueta="TIPO">
        <select className="sel" value={texto.tema} onChange={(e) => texto.cambiarTema(e.target.value)}>
          {Object.entries(TEMAS).map(([k, t]) => <option key={k} value={k}>{t.label}</option>)}
        </select>
      </Campo>

      <div className="row">
        <Campo etiqueta="NOMBRE"><input className="nes-input" maxLength={20} value={carta.nombre} onChange={texto.cambiarCampo('nombre')} /></Campo>
        <Campo etiqueta="PS"><input className="nes-input" inputMode="numeric" maxLength={3} value={carta.ps} onChange={texto.cambiarPs} /></Campo>
      </div>
      <Campo etiqueta="ATAQUE"><input className="nes-input" maxLength={30} value={carta.ataque} onChange={texto.cambiarCampo('ataque')} /></Campo>
      <Campo etiqueta="DESCRIPCIÓN"><textarea className="nes-textarea" rows={3} maxLength={140} value={carta.desc} onChange={texto.cambiarCampo('desc')} /></Campo>
      <Campo etiqueta="DETALLE"><input className="nes-input" maxLength={40} value={carta.pie} onChange={texto.cambiarCampo('pie')} /></Campo>

      {/* Text style: white panels with dark ink / dark panels with white text */}
      <div className="row">
        <button type="button" className={`nes-btn ${!texto.claro ? 'is-primary' : ''}`} onClick={() => texto.setClaro(false)}>FONDO BLANCO</button>
        <button type="button" className={`nes-btn ${texto.claro ? 'is-primary' : ''}`} onClick={() => texto.setClaro(true)}>FONDO NEGRO</button>
      </div>
      <strong><h4 className="hint">Puedes mover los textos lol</h4></strong>
      <button type="button" className="linkbtn" onClick={texto.restablecerPosiciones}>Reinciar posición de textos</button>
    </Cuadro>
  )
}
