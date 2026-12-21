// SMALL PURE HELPERS (no React). Safe to reuse anywhere.

export const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

// Draws a rounded-rectangle path (used for clipping).
export function trazoRedondeado(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

// Tiny copy of the photo; scaling it up gives a cheap blur that works in every browser.
export function crearDesenfoque(img, ventana) {
  const w = Math.round(ventana.w / 12)
  const h = Math.round(ventana.h / 12)
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const s = Math.max(w / img.width, h / img.height)
  c.getContext('2d').drawImage(img, (w - img.width * s) / 2, (h - img.height * s) / 2, img.width * s, img.height * s)
  return c
}
