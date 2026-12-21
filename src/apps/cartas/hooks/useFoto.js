// PHOTO logic: upload, full-art toggle, zoom and position.
// The fit mode (crop/whole) is fixed in config.js (MODO_FOTO).
import { useCallback, useEffect, useRef, useState } from 'react'
import { ACEPTADOS, ZOOM, MODO_FOTO, FONDO_RELLENO_MODO, FONDO_RELLENO_COLOR } from '../config'
import { clamp } from '../utils/canvasHelpers'

export function useFoto(decir) {
  const [img, setImg] = useState(null)                    // the loaded <img>, or null
  const [arteCompleto, setArteCompleto] = useState(false) // true = photo fills the whole card
  const [zoom, setZoom] = useState(1)
  const [desp, setDesp] = useState({ x: 0, y: 0 })        // photo offset (crop mode)
  const urlRef = useRef(null)

  // Free the memory of the photo when leaving the page
  useEffect(() => () => { if (urlRef.current) URL.revokeObjectURL(urlRef.current) }, [])

  const cargarFoto = useCallback((archivo) => {
    if (!archivo) return
    if (!ACEPTADOS.includes(archivo.type)) { decir('foto_formato_invalido'); return }
    const url = URL.createObjectURL(archivo)
    const im = new Image()
    im.onload = () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current)
      urlRef.current = url
      setImg(im); setDesp({ x: 0, y: 0 }); setZoom(1)
      decir('foto_subida')
    }
    im.onerror = () => { URL.revokeObjectURL(url); decir('foto_error') }
    im.src = url
  }, [decir])

  // delta can be + or -; result is kept inside ZOOM.min..ZOOM.max
  const cambiarZoom = useCallback((delta) => setZoom((z) => +clamp(z + delta, ZOOM.min, ZOOM.max).toFixed(2)), [])

  const alternarArte = (v) => {
    setArteCompleto(v); setDesp({ x: 0, y: 0 }); setZoom(1)
    decir(v ? 'arte_completo_activado' : 'arte_completo_desactivado')
  }

  return {
    img, arteCompleto, zoom, desp,
    modo: MODO_FOTO, fondoModo: FONDO_RELLENO_MODO, fondoColor: FONDO_RELLENO_COLOR, // fixed in config.js
    setZoom, setDesp, cargarFoto, cambiarZoom, alternarArte,
  }
}
