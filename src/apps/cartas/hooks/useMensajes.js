// MESSAGE BOX logic. Texts come from src/content/mensajes.json.
// decir('foto_subida') shows the message for that situation (empty = box hidden).
// A message can be a string, or a list of strings (one is picked at random).
import { useCallback, useState } from 'react'
import M from '../../../content/mensajes.json'

const elegir = (v) => (Array.isArray(v) ? (v.length ? v[Math.floor(Math.random() * v.length)] : '') : v || '')

export function useMensajes() {
  const [mensaje, setMensaje] = useState(() => elegir(M.inicio))
  const decir = useCallback((clave) => setMensaje(elegir(M[clave])), [])
  return { mensaje, decir }
}
