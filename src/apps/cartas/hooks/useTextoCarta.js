// CARD TEXT logic: texts, type, text color, and dragged vertical positions.
import { useState } from 'react'
import { CARTA_INICIAL, TEMA_INICIAL } from '../config'
import { YS_INICIAL } from '../cardLayout'

export function useTextoCarta(decir) {
  const [carta, setCarta] = useState(CARTA_INICIAL)
  const [tema, setTema] = useState(TEMA_INICIAL)
  const [claro, setClaro] = useState(false)  // false = dark ink (white panels), true = white text (dark panels)
  const [ys, setYs] = useState(YS_INICIAL)   // vertical position of each text

  const cambiarCampo = (clave) => (e) => setCarta((c) => ({ ...c, [clave]: e.target.value }))
  const cambiarPs = (e) => setCarta((c) => ({ ...c, ps: e.target.value.replace(/\D/g, '') })) // digits only
  // Shows the message "tipo_<type>" from mensajes.json (e.g. tipo_fuego)
  const cambiarTema = (v) => { setTema(v); decir(`tipo_${v}`) }
  const moverTexto = (clave, y) => { setYs((s) => ({ ...s, [clave]: y })); decir('texto_movido') }
  const restablecerPosiciones = () => setYs(YS_INICIAL)

  return { carta, tema, claro, ys, setClaro, cambiarCampo, cambiarPs, cambiarTema, moverTexto, restablecerPosiciones }
}
