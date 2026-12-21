// PREVIEW SIZE: computes how much to shrink the 750x1050 card so it fits the screen.
// The exported PNG is always full size; this only affects what you see.
import { useEffect, useRef, useState } from 'react'
import { CARD_W, CARD_H } from '../cardLayout'
import { BREAKPOINT_MOVIL } from '../config'

export function useEscalaPreview() {
  const wrapRef = useRef(null) // attach to the element that contains the preview
  const [escala, setEscala] = useState(0.5)

  useEffect(() => {
    const ajustar = () => {
      const movil = window.innerWidth < BREAKPOINT_MOVIL
      const ancho = wrapRef.current.clientWidth - (movil ? 40 : 24)   // margins
      const alto = window.innerHeight - (movil ? 170 : 120)            // room for bars
      setEscala(Math.max(0.25, Math.min(ancho / CARD_W, alto / CARD_H, 1)))
    }
    ajustar()
    const ro = new ResizeObserver(ajustar)
    ro.observe(wrapRef.current)
    window.addEventListener('resize', ajustar)
    return () => { ro.disconnect(); window.removeEventListener('resize', ajustar) }
  }, [])

  return { wrapRef, escala }
}
