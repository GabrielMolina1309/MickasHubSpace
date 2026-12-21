// ROUTING: tiny hash router. "#/cartas" -> "cartas", "" -> hub.
import { useEffect, useState } from 'react'

export const leerRuta = () => window.location.hash.replace(/^#\/?/, '')

export function useHashRoute() {
  const [ruta, setRuta] = useState(leerRuta())
  useEffect(() => {
    const f = () => setRuta(leerRuta())
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])
  return ruta
}
