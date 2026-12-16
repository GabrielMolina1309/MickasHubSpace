import { lazy } from 'react'

// Para añadir otra creación: crea su componente en src/apps/<nombre>/ y agrégala aquí.
export const APPS = [
  {
    id: 'cartas',
    icono: 'https://minecraft.wiki/images/Item_Frame_%28item%29_JE1_BE1.png?10f5c&20230319213514',
    titulo: 'De fotos a cartas :3',
    descripcion: 'Puedes hacer tus fotos en cartas que caben en un binder',
    componente: lazy(() => import('./apps/cartas/CartasApp.jsx')),
  },
]