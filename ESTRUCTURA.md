# Project map: "I want to change X, which file do I open?"

## Look & feel of the WEBSITE (CSS)
| I want to change...                          | File |
|----------------------------------------------|------|
| Colors, fonts, border thickness, sizes, card page background image | `src/styles/variables.css` (start here) |
| Buttons, inputs, dialog boxes, page          | `src/styles/base.css` |
| Main menu tiles and the PROXIMAMENTE sign    | `src/styles/hub.css` |
| Dedication letter window                     | `src/styles/dedicatoria.css` |
| Card maker page layout (columns, mobile)     | `src/styles/cartas.css` |

## Look of the CARD itself (drawn on canvas, NOT CSS)
| I want to change...                              | File |
|--------------------------------------------------|------|
| Gold border, bevel, panels, text positions/sizes | `src/apps/cartas/cardLayout.js` |
| Type colors (planta, fuego...) / add types       | `src/apps/cartas/themes.js` |
| Which things are drawn and in which order        | `src/apps/cartas/CardStage.jsx` |

## Structure (HTML-like JSX, no logic)
- `src/App.jsx` top bar (site title, LEEME button)
- `src/components/Hub.jsx` menu tiles + PROXIMAMENTE sign
- `src/components/Dedicatoria.jsx`, `src/components/ui.jsx`
- `src/apps/cartas/panels/` PanelFoto, PanelTexto, PanelFondoPagina (button labels, order)
- `src/apps/cartas/CartasApp.jsx` page composition (also where the disabled page-background panel can be re-enabled)

## Functions / logic (change only if you want different behavior)
| Function                                    | File |
|---------------------------------------------|------|
| Hash routing (#/cartas)                     | `src/hooks/useHashRoute.js` |
| Dedication opens once / reopen              | `src/hooks/useDedicatoria.js` |
| Photo upload, full art, zoom                | `src/apps/cartas/hooks/useFoto.js` |
| Card texts, type, text style, dragging      | `src/apps/cartas/hooks/useTextoCarta.js` |
| Page background color / image (disabled)    | `src/apps/cartas/hooks/useFondoPagina.js` |
| Message box (mensajes.json)                 | `src/apps/cartas/hooks/useMensajes.js` |
| Preview fit-to-screen                       | `src/apps/cartas/hooks/useEscalaPreview.js` |
| PNG export / file name                      | `src/apps/cartas/utils/exportarPng.js` |
| Math helpers (clamp, blur, rounded clip)    | `src/apps/cartas/utils/canvasHelpers.js` |
| Limits (zoom, file types, mobile breakpoint), default texts, crop/whole mode | `src/apps/cartas/config.js` |

## Content you write yourself
- `src/content/dedicatoria.json` the letter (a list = one paragraph per item)
- `src/content/mensajes.json` messages per situation (`tipo_<type>` = message when choosing that card type)
- `src/apps.js` register new creations in the hub (icon, title, description)

## Retro themes (MySpace / old web)
- `src/retro/themes.js` colors, wallpaper, borders, fonts
- `src/retro/blocks.jsx` Box, Columns, NavLinks, ContactBox
- `src/retro/retro.css` shared layout
- New page: copy `src/apps/testLayout/MySpaceTest.jsx`, change `theme="..."`, register it in `src/apps.js`
- One-off change: `<RetroPage theme="web90s" overrides={{ page: 'purple' }}>`
