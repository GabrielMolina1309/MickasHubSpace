// CARD TYPES. a = top color, b = bottom color of the gradient, stripe = texture color.
// Add a new type by adding another block here: it appears in the selector automatically.
// For a message when it is selected, add "tipo_<key>" in src/content/mensajes.json.
export const TEMAS = {
  planta: {
    label: 'PLANTA',
    a: '#c4f59a',
    b: '#4fae48',
    stripe: 'rgba(255,255,255,0.14)',
  },
  fuego: {
    label: 'FUEGO',
    a: '#ffd59a',
    b: '#e8502a',
    stripe: 'rgba(255,255,255,0.14)',
  },
  agua: {
    label: 'AGUA',
    a: '#b4e2ff',
    b: '#3a82d6',
    stripe: 'rgba(255,255,255,0.16)',
  },
  electrico: {
    label: 'ELÉCTRICO',
    a: '#fffbb8',
    b: '#eeb81c',
    stripe: 'rgba(255,255,255,0.22)',
  },
  psiquico: {
    label: 'PSÍQUICO',
    a: '#e8c4ff',
    b: '#8e44ad',
    stripe: 'rgba(255,255,255,0.15)',
  },
  lucha: {
    label: 'LUCHA',
    a: '#f5c29a',
    b: '#b85a26',
    stripe: 'rgba(255,255,255,0.14)',
  },
  oscuro: {
    label: 'OSCURO',
    a: '#8c9ba5',
    b: '#263238',
    stripe: 'rgba(255,255,255,0.10)',
  },
  metal: {
    label: 'METÁLICO',
    a: '#e2e8f0',
    b: '#788896',
    stripe: 'rgba(255,255,255,0.20)',
  },
  dragon: {
    label: 'DRAGÓN',
    a: '#f3d88c',
    b: '#9c7c28',
    stripe: 'rgba(255,255,255,0.16)',
  },
  hada: {
    label: 'HADA',
    a: '#ffd1ea',
    b: '#d95b96',
    stripe: 'rgba(255,255,255,0.18)',
  },
  incoloro: {
    label: 'NORMAL',
    a: '#ffffff',
    b: '#c4cdd5',
    stripe: 'rgba(255,255,255,0.25)',
  },
}