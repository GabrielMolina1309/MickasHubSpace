import { lazy } from 'react'

// Para añadir otra creación: crea su componente en src/apps/<nombre>/ y agrégala aquí.
export const APPS = [
  {
    id: 'cartas',
    emoji: '🃏',
    titulo: 'Cartas Pokémon',
    descripcion: 'Convierte tus fotos en cartas listas para imprimir.',
    componente: lazy(() => import('./apps/cartas/CartasApp.jsx')),
  },
]
