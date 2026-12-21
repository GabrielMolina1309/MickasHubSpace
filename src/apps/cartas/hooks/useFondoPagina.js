// PAGE BACKGROUND logic: color or uploaded image, applied to <body>. Resets when you leave the page.
// CURRENTLY NOT USED (the panel is disabled in CartasApp.jsx). Kept ready to re-enable.
import { useCallback, useEffect, useRef, useState } from 'react'
import { ACEPTADOS, FONDO_PAGINA_INICIAL } from '../config'

export function useFondoPagina(decir) {
  const [pagina, setPagina] = useState(FONDO_PAGINA_INICIAL)
  const urlRef = useRef(null)

  // Apply to <body> (and clean up on leave)
  useEffect(() => {
    const s = document.body.style
    s.backgroundColor = pagina.color
    s.backgroundImage = pagina.imagen ? `url(${pagina.imagen})` : ''
    s.backgroundSize = 'cover'
    s.backgroundPosition = 'center'
    s.backgroundAttachment = 'fixed'
    return () => {
      s.backgroundColor = ''; s.backgroundImage = ''; s.backgroundSize = ''
      s.backgroundPosition = ''; s.backgroundAttachment = ''
    }
  }, [pagina])

  useEffect(() => () => { if (urlRef.current) URL.revokeObjectURL(urlRef.current) }, [])

  const cambiarColor = (color) => { setPagina((p) => ({ ...p, color })); decir('pagina_fondo_color') }

  const subirImagen = useCallback((archivo) => {
    if (!archivo || !ACEPTADOS.includes(archivo.type)) return
    if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    urlRef.current = URL.createObjectURL(archivo)
    setPagina((p) => ({ ...p, imagen: urlRef.current }))
    decir('pagina_fondo_imagen')
  }, [decir])

  const quitar = () => {
    if (urlRef.current) { URL.revokeObjectURL(urlRef.current); urlRef.current = null }
    setPagina(FONDO_PAGINA_INICIAL)
    decir('pagina_fondo_quitado')
  }

  return { pagina, cambiarColor, subirImagen, quitar }
}
