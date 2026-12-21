// CARD DESIGN (everything drawn on the canvas). All numbers are in card pixels;
// the card is 750 x 1050 (5:7, same ratio as a real Pokémon card at 300 DPI).
// Type colors (planta, fuego...) are in themes.js.

export const CARD_W = 750
export const CARD_H = 1050

// Where the photo goes
export const VENTANA = { x: 60, y: 120, w: 630, h: 472 }   // photo window (framed mode)
export const COMPLETA = { x: 0, y: 0, w: CARD_W, h: CARD_H } // photo window (full art mode)

// Frame geometry
export const RADIO_CARTA = 36
export const INTERIOR = { x: 28, y: 28, w: 694, h: 994, r: 20 }      // textured inner background
export const BISEL = { x: 52, y: 112, w: 646, h: 488 }               // metallic border around the photo
export const CABECERA = { x: 52, y: 40, w: 646, h: 66, r: 10 }       // bar behind name + HP
export const CAJA_TEXTO = { x: 52, y: 622, w: 646, h: 366, r: 10 }   // bottom text box

// Colors
export const COLORES = {
  borde: '#F8D030',            // outer gold border
  bordeLinea: '#B8901A',
  biselDegradado: [0, '#f4f4f4', 0.5, '#8d8d8d', 1, '#e6e6e6'], // metallic gradient
  biselLinea: '#555',
  ventanaLinea: '#3a3a3a',
  ventanaBrillo: 'rgba(255,255,255,0.55)',
  tintaOscura: '#181818',
  tintaClara: '#FFFFFF',
  panelParaTintaOscura: 'rgba(255,255,255,0.88)', // box behind dark text
  panelParaTintaClara: 'rgba(0,0,0,0.45)',         // box behind light text
  textoVacio: '#181818',                           // "SUBE UNA FOTO" placeholder
  desenfoqueOscuro: 0.45,                          // darkness of blurred background (0-1)
}

// Texture stripes drawn over the type background
export const RAYAS = { grosor: 10, separacion: 40 }

// Text styles. y = default vertical position (the user can drag it).
export const FUENTE = 'VT323, monospace'
export const SOMBRA_TEXTO = { x: 3, y: 3 } // drop shadow when using light text
export const TEXTOS = {
  nombre: { x: 68, y: 46, width: 380, size: 58 },
  ps: { x: 440, y: 46, width: 242, size: 58 },
  ataque: { x: 76, y: 636, width: 598, size: 64 },
  desc: { x: 76, y: 716, width: 598, size: 42, lineHeight: 1.05 },
  pie: { x: 76, y: 936, width: 598, size: 36 },
}
export const YS_INICIAL = Object.fromEntries(Object.entries(TEXTOS).map(([k, t]) => [k, t.y]))
