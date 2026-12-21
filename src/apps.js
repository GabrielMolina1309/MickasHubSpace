// HUB REGISTRY: every creation listed in the main menu.
// To add another one: create its component in src/apps/<name>/ and add an entry here.
import { lazy } from 'react'
import testIcon from './public/backgrounds/SpiralBG.jpeg'

export const APPS = [
  {
    id: 'cartas',                       // used in the URL: #/cartas
    icono: 'https://media.tenor.com/p_PkrSAWGA0AAAAi/transparent-png.gif', // tile image
    titulo: 'De fotos a cartas :3',
    descripcion: 'Puedes hacer tus fotos en cartas que caben en un binder',
    componente: lazy(() => import('./apps/cartas/CartasApp.jsx')),
  },

  {
    id: `test`,
    icono: testIcon,
    titulo: 'Test',
    descripcion: 'Test app',
    componente: lazy(() => import('./apps/testLayout/MySpaceTest.jsx')),
  }
]
