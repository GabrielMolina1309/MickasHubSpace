// DEDICATION LETTER logic: opens by itself the first time someone enters the hub,
// then can be reopened with the button. Text lives in src/content/dedicatoria.json.
import { useCallback, useEffect, useState } from 'react'
import datos from '../content/dedicatoria.json'
import { leerRuta } from './useHashRoute'

const CLAVE = 'dedicatoria-vista' // localStorage key: "already seen"
const tieneMensaje = Array.isArray(datos.mensaje) ? datos.mensaje.length > 0 : Boolean(datos.mensaje)
export const hayCarta = Boolean(datos.activa && tieneMensaje)

export function useDedicatoria() {
  const [abierta, setAbierta] = useState(false)

  // Auto-open on first visit (only if we landed on the hub).
  useEffect(() => {
    if (!hayCarta || leerRuta() !== '') return
    let vista = false
    try { vista = localStorage.getItem(CLAVE) === '1' } catch { /* storage unavailable */ }
    if (!vista) setAbierta(true)
  }, [])

  const abrir = useCallback(() => setAbierta(true), [])
  const cerrar = useCallback(() => {
    setAbierta(false)
    try { localStorage.setItem(CLAVE, '1') } catch { /* storage unavailable */ }
  }, [])

  return { datos, abierta, abrir, cerrar }
}
