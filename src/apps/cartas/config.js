// BEHAVIOR SETTINGS for the card maker (not visual design: see cardLayout.js for that).

export const ACEPTADOS = ['image/png', 'image/jpeg', 'image/webp'] // allowed upload types
export const ZOOM = { min: 1, max: 3, paso: 0.05, rueda: 0.1, pellizco: 0.004 }
export const BREAKPOINT_MOVIL = 900 // px: below this the layout is "mobile"

// Photo fit. 'cover' = crop to fill (draggable). 'contain' = show the whole photo and fill the
// leftover space with FONDO_RELLENO_*. There is no button for this now; change it here.
export const MODO_FOTO = 'cover'
export const FONDO_RELLENO_MODO = 'blur'     // 'blur' | 'solid' (only used with 'contain')
export const FONDO_RELLENO_COLOR = '#222222' // color for 'solid'

// Default card texts
export const CARTA_INICIAL = {
  nombre: 'Nombre',
  ps: '120',
  ataque: 'Titulo ataque',
  desc: 'Pues lo que hace el ataque :v',
  pie: 'Algún detalle de la foto',
}

// Default card type (a key of TEMAS in themes.js)
export const TEMA_INICIAL = 'planta'

// Default page background (only used if the PanelFondoPagina panel is enabled)
export const FONDO_PAGINA_INICIAL = { color: '#ffffff', imagen: null }
