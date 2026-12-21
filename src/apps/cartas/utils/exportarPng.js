// EXPORT: renders the card at its full 750x1050 size and downloads it as a PNG.
import { CARD_W, CARD_H } from '../cardLayout'

// "Ñandú Éxito!" -> "nandu-exito"
const aSlug = (texto) =>
  texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'mi'

export function guardarPng(stage, escala, nombre) {
  // Temporarily resize the stage to the exact export size, then restore the preview size.
  stage.width(CARD_W); stage.height(CARD_H); stage.scale({ x: 1, y: 1 })
  const url = stage.toDataURL({ pixelRatio: 1, mimeType: 'image/png' })
  stage.width(CARD_W * escala); stage.height(CARD_H * escala); stage.scale({ x: escala, y: escala }); stage.batchDraw()

  const a = document.createElement('a')
  a.href = url
  a.download = `${aSlug(nombre)}-carta.png`
  document.body.appendChild(a); a.click(); a.remove()
}
