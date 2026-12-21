// ENTRY POINT. Loads the CSS (order matters: variables first) and mounts <App />.
import React from 'react'
import { createRoot } from 'react-dom/client'
import 'nes.css/css/nes.min.css'
import './styles/variables.css' // colors, fonts, sizes  <-- start restyling here
import './styles/base.css'      // page, buttons, inputs, dialog boxes
import './styles/hub.css'       // main menu + "PROXIMAMENTE" sign
import './styles/dedicatoria.css'
import './styles/cartas.css'    // card maker page
import App from './App.jsx'

createRoot(document.getElementById('root')).render(<App />)
