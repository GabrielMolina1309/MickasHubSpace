// THE CARD CANVAS (drawing only). Sizes/colors: cardLayout.js and themes.js. No app logic here.
// Layers, bottom to top:
//   1 frame      2 photo      3 overlay (bevel, header bar, text box)      4 texts
import { useEffect, useMemo, useRef, useState } from 'react'
import { Stage, Layer, Group, Rect, Image as KImage, Text, Shape } from 'react-konva'
import { TEMAS } from './themes'
import { ZOOM } from './config'
import { clamp, trazoRedondeado, crearDesenfoque } from './utils/canvasHelpers'
import {
  CARD_W, CARD_H, VENTANA, COMPLETA, RADIO_CARTA, INTERIOR, BISEL, CABECERA, CAJA_TEXTO,
  COLORES, RAYAS, FUENTE, SOMBRA_TEXTO, TEXTOS,
} from './cardLayout'

export default function CardStage({ stageRef, escala, foto, texto }) {
  const { img, modo, zoom, desp, fondoModo, fondoColor, arteCompleto } = foto
  const { carta, tema, claro, ys } = texto
  const T = TEMAS[tema]
  const W = arteCompleto ? COMPLETA : VENTANA // area where the photo is drawn
  const cx = W.x + W.w / 2
  const cy = W.y + W.h / 2

  const [tick, setTick] = useState(0)   // bumps when the web font finishes loading
  const pinza = useRef(null)             // last distance between two fingers

  useEffect(() => {
    if (!document.fonts) return
    Promise.all([document.fonts.load('40px VT323'), document.fonts.ready]).then(() => setTick((n) => n + 1))
  }, [])

  const desenfoque = useMemo(
    () => (img && modo === 'contain' && fondoModo === 'blur' ? crearDesenfoque(img, W) : null),
    [img, modo, fondoModo, W],
  )

  // ---------- PHOTO (what goes inside the window) ----------
  let contenidoFoto
  if (img && modo === 'cover') {
    // Crop mode: fill the window, draggable, never leaves empty gaps
    const s = Math.max(W.w / img.width, W.h / img.height) * zoom
    const mx = Math.max(0, (img.width * s - W.w) / 2)
    const my = Math.max(0, (img.height * s - W.h) / 2)
    contenidoFoto = (
      <KImage
        image={img} offsetX={img.width / 2} offsetY={img.height / 2} scaleX={s} scaleY={s} draggable
        x={cx + clamp(desp.x, -mx, mx)} y={cy + clamp(desp.y, -my, my)}
        onDragMove={(e) => {
          e.target.x(cx + clamp(e.target.x() - cx, -mx, mx))
          e.target.y(cy + clamp(e.target.y() - cy, -my, my))
        }}
        onDragEnd={(e) => foto.setDesp({ x: e.target.x() - cx, y: e.target.y() - cy })}
      />
    )
  } else if (img) {
    // Whole-photo mode: fit inside the window, fill the leftover space
    const s = Math.min(W.w / img.width, W.h / img.height)
    const w = img.width * s
    const h = img.height * s
    contenidoFoto = (
      <>
        {fondoModo === 'blur' && desenfoque ? (
          <>
            <KImage image={desenfoque} {...W} listening={false} />
            <Rect {...W} fill="#000" opacity={COLORES.desenfoqueOscuro} listening={false} />
          </>
        ) : (
          <Rect {...W} fill={fondoColor} listening={false} />
        )}
        <KImage image={img} x={cx - w / 2} y={cy - h / 2} width={w} height={h} listening={false} />
      </>
    )
  } else {
    // No photo yet: placeholder
    contenidoFoto = (
      <>
        <Rect {...W} fill={T.a} listening={false} />
        <Text x={W.x} y={cy - 28} width={W.w} align="center" text="SUBE UNA FOTO" fontFamily={FUENTE}
          fontSize={56} fill={COLORES.textoVacio} opacity={0.55} listening={false} />
      </>
    )
  }

  // ---------- TEXT (shared style for the 5 draggable texts) ----------
  const propsTexto = {
    fontFamily: FUENTE, draggable: true,
    fill: claro ? COLORES.tintaClara : COLORES.tintaOscura,
    shadowColor: '#000', shadowOffsetX: SOMBRA_TEXTO.x, shadowOffsetY: SOMBRA_TEXTO.y, shadowBlur: 0, shadowOpacity: claro ? 1 : 0,
    dragBoundFunc(pos) { return { x: this.absolutePosition().x, y: pos.y } }, // vertical drag only
  }
  const textoNodo = (clave, contenido, extra = {}) => {
    const t = TEXTOS[clave]
    return (
      <Text {...propsTexto} {...extra} x={t.x} y={ys[clave]} width={t.width} fontSize={t.size} lineHeight={t.lineHeight}
        text={contenido} onDragEnd={(e) => texto.moverTexto(clave, e.target.y())} />
    )
  }
  const panel = claro ? COLORES.panelParaTintaClara : COLORES.panelParaTintaOscura

  return (
    <Stage
      ref={stageRef} width={CARD_W * escala} height={CARD_H * escala} scaleX={escala} scaleY={escala}
      onWheel={(e) => { e.evt.preventDefault(); foto.cambiarZoom(e.evt.deltaY < 0 ? ZOOM.rueda : -ZOOM.rueda) }}
      onTouchMove={(e) => { // two-finger pinch = zoom
        const t = e.evt.touches
        if (t.length !== 2) return
        e.evt.preventDefault()
        const d = Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY)
        if (pinza.current) foto.cambiarZoom((d - pinza.current) * ZOOM.pellizco)
        pinza.current = d
      }}
      onTouchEnd={() => { pinza.current = null }}
    >
      {/* LAYER 1: frame (hidden in full art) */}
      {!arteCompleto && (
        <Layer listening={false}>
          <Rect width={CARD_W} height={CARD_H} cornerRadius={RADIO_CARTA} fill={COLORES.borde} stroke={COLORES.bordeLinea} strokeWidth={4} />
          <Group clipFunc={(ctx) => trazoRedondeado(ctx, INTERIOR.x, INTERIOR.y, INTERIOR.w, INTERIOR.h, INTERIOR.r)}>
            <Rect x={INTERIOR.x} y={INTERIOR.y} width={INTERIOR.w} height={INTERIOR.h}
              fillLinearGradientStartPoint={{ x: 0, y: INTERIOR.y }} fillLinearGradientEndPoint={{ x: 0, y: INTERIOR.y + INTERIOR.h }}
              fillLinearGradientColorStops={[0, T.a, 1, T.b]} />
            <Shape stroke={T.stripe} strokeWidth={RAYAS.grosor} sceneFunc={(ctx, shape) => {
              ctx.beginPath()
              for (let i = -1100; i < 800; i += RAYAS.separacion) { ctx.moveTo(i, 1050); ctx.lineTo(i + 1050, 0) }
              ctx.fillStrokeShape(shape)
            }} />
          </Group>
          <Rect x={BISEL.x} y={BISEL.y} width={BISEL.w} height={BISEL.h} cornerRadius={4} stroke={COLORES.biselLinea} strokeWidth={2}
            fillLinearGradientStartPoint={{ x: BISEL.x, y: BISEL.y }} fillLinearGradientEndPoint={{ x: BISEL.x + BISEL.w, y: BISEL.y + BISEL.h }}
            fillLinearGradientColorStops={COLORES.biselDegradado} />
        </Layer>
      )}

      {/* LAYER 2: photo, clipped to its window (rounded card shape in full art) */}
      <Layer>
        <Group clipFunc={(ctx) => (arteCompleto ? trazoRedondeado(ctx, 0, 0, CARD_W, CARD_H, RADIO_CARTA) : ctx.rect(W.x, W.y, W.w, W.h))}>
          {contenidoFoto}
        </Group>
      </Layer>

      {!arteCompleto && (
        <>
          {/* LAYER 3: window edge, header bar, text box */}
          <Layer listening={false}>
            <Rect {...VENTANA} stroke={COLORES.ventanaLinea} strokeWidth={4} />
            <Rect x={VENTANA.x + 2} y={VENTANA.y + 2} width={VENTANA.w - 4} height={VENTANA.h - 4} stroke={COLORES.ventanaBrillo} strokeWidth={2} />
            <Rect x={CABECERA.x} y={CABECERA.y} width={CABECERA.w} height={CABECERA.h} cornerRadius={CABECERA.r} fill={panel} />
            <Rect x={CAJA_TEXTO.x} y={CAJA_TEXTO.y} width={CAJA_TEXTO.w} height={CAJA_TEXTO.h} cornerRadius={CAJA_TEXTO.r}
              fill={panel} stroke={COLORES.bordeLinea} strokeWidth={3} />
          </Layer>

          {/* LAYER 4: texts (key=tick re-creates them once the font has loaded) */}
          <Layer key={tick}>
            {textoNodo('nombre', carta.nombre, { wrap: 'none', ellipsis: true })}
            {textoNodo('ps', `PS ${carta.ps}`, { wrap: 'none', align: 'right' })}
            {textoNodo('ataque', carta.ataque, { wrap: 'none', ellipsis: true })}
            {textoNodo('desc', carta.desc)}
            {textoNodo('pie', carta.pie, { wrap: 'none', ellipsis: true, align: 'center' })}
          </Layer>
        </>
      )}
    </Stage>
  )
}
