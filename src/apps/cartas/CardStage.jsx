import { useEffect, useMemo, useRef, useState } from 'react'
import { Stage, Layer, Group, Rect, Image as KImage, Text, Shape } from 'react-konva'
import { TEMAS } from './themes'

export const CARD_W = 750
export const CARD_H = 1050
const VENTANA = { x: 60, y: 120, w: 630, h: 472 } // ventana de arte ~4:3
const COMPLETA = { x: 0, y: 0, w: CARD_W, h: CARD_H } // arte completo
const FONT = 'VT323, monospace'
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

function trazoRedondeado(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

// Copia diminuta de la foto; al ampliarla se obtiene un desenfoque barato y compatible con todos los navegadores.
function crearDesenfoque(img, W) {
  const w = Math.round(W.w / 12)
  const h = Math.round(W.h / 12)
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const s = Math.max(w / img.width, h / img.height)
  c.getContext('2d').drawImage(img, (w - img.width * s) / 2, (h - img.height * s) / 2, img.width * s, img.height * s)
  return c
}

export default function CardStage({
  stageRef, escala, img, modo, zoom, desp, onDesp, onZoom, fondoModo, fondoColor,
  tema, carta, claro, ys, onY, arteCompleto,
}) {
  const T = TEMAS[tema]
  const W = arteCompleto ? COMPLETA : VENTANA
  const [tick, setTick] = useState(0)
  const pinza = useRef(null)

  useEffect(() => {
    if (!document.fonts) return
    Promise.all([document.fonts.load('40px VT323'), document.fonts.ready]).then(() => setTick((n) => n + 1))
  }, [])

  const desenfoque = useMemo(
    () => (img && modo === 'contain' && fondoModo === 'blur' ? crearDesenfoque(img, W) : null),
    [img, modo, fondoModo, W],
  )

  const cx = W.x + W.w / 2
  const cy = W.y + W.h / 2
  let foto

  if (img && modo === 'cover') {
    const s = Math.max(W.w / img.width, W.h / img.height) * zoom
    const mx = Math.max(0, (img.width * s - W.w) / 2)
    const my = Math.max(0, (img.height * s - W.h) / 2)
    const ox = clamp(desp.x, -mx, mx)
    const oy = clamp(desp.y, -my, my)
    foto = (
      <KImage
        image={img} x={cx + ox} y={cy + oy} offsetX={img.width / 2} offsetY={img.height / 2}
        scaleX={s} scaleY={s} draggable
        onDragMove={(e) => {
          e.target.x(cx + clamp(e.target.x() - cx, -mx, mx))
          e.target.y(cy + clamp(e.target.y() - cy, -my, my))
        }}
        onDragEnd={(e) => onDesp({ x: e.target.x() - cx, y: e.target.y() - cy })}
      />
    )
  } else if (img) {
    const s = Math.min(W.w / img.width, W.h / img.height)
    const w = img.width * s
    const h = img.height * s
    foto = (
      <>
        {fondoModo === 'blur' && desenfoque ? (
          <>
            <KImage image={desenfoque} x={W.x} y={W.y} width={W.w} height={W.h} listening={false} />
            <Rect x={W.x} y={W.y} width={W.w} height={W.h} fill="#000" opacity={0.45} listening={false} />
          </>
        ) : (
          <Rect x={W.x} y={W.y} width={W.w} height={W.h} fill={fondoColor} listening={false} />
        )}
        <KImage image={img} x={cx - w / 2} y={cy - h / 2} width={w} height={h} listening={false} />
      </>
    )
  } else {
    foto = (
      <>
        <Rect x={W.x} y={W.y} width={W.w} height={W.h} fill={T.a} listening={false} />
        <Text x={W.x} y={cy - 28} width={W.w} align="center" text="SUBE UNA FOTO" fontFamily={FONT}
          fontSize={56} fill="#181818" opacity={0.55} listening={false} />
      </>
    )
  }

  const tinta = claro ? '#FFFFFF' : '#181818'
  const panel = claro ? 'rgba(0,0,0,0.45)' : 'rgba(255,255,255,0.88)'
  const propsTexto = {
    fontFamily: FONT, fill: tinta, draggable: true,
    shadowColor: '#000', shadowOffsetX: 3, shadowOffsetY: 3, shadowBlur: 0, shadowOpacity: claro ? 1 : 0,
    dragBoundFunc(pos) { return { x: this.absolutePosition().x, y: pos.y } }, // solo arrastre vertical
  }

  return (
    <Stage
      ref={stageRef} width={CARD_W * escala} height={CARD_H * escala} scaleX={escala} scaleY={escala}
      onWheel={(e) => { e.evt.preventDefault(); onZoom(e.evt.deltaY < 0 ? 0.1 : -0.1) }}
      onTouchMove={(e) => {
        const t = e.evt.touches
        if (t.length !== 2) return
        e.evt.preventDefault()
        const d = Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY)
        if (pinza.current) onZoom((d - pinza.current) * 0.004) // pellizco para zoom
        pinza.current = d
      }}
      onTouchEnd={() => { pinza.current = null }}
    >
      {/* Capa 1: marco de la carta */}
      {!arteCompleto && (
        <Layer listening={false}>
          <Rect width={CARD_W} height={CARD_H} cornerRadius={36} fill="#F8D030" stroke="#B8901A" strokeWidth={4} />
          <Group clipFunc={(ctx) => trazoRedondeado(ctx, 28, 28, 694, 994, 20)}>
            <Rect x={28} y={28} width={694} height={994} fillLinearGradientStartPoint={{ x: 0, y: 28 }}
              fillLinearGradientEndPoint={{ x: 0, y: 1022 }} fillLinearGradientColorStops={[0, T.a, 1, T.b]} />
            <Shape stroke={T.stripe} strokeWidth={10} sceneFunc={(ctx, shape) => {
              ctx.beginPath()
              for (let i = -1100; i < 800; i += 40) { ctx.moveTo(i, 1050); ctx.lineTo(i + 1050, 0) }
              ctx.fillStrokeShape(shape)
            }} />
          </Group>
          <Rect x={52} y={112} width={646} height={488} cornerRadius={4} stroke="#555" strokeWidth={2}
            fillLinearGradientStartPoint={{ x: 52, y: 112 }} fillLinearGradientEndPoint={{ x: 698, y: 600 }}
            fillLinearGradientColorStops={[0, '#f4f4f4', 0.5, '#8d8d8d', 1, '#e6e6e6']} />
        </Layer>
      )}

      {/* Capa 2: foto recortada a la ventana (o a toda la carta en arte completo) */}
      <Layer>
        <Group clipFunc={(ctx) => (arteCompleto ? trazoRedondeado(ctx, 0, 0, CARD_W, CARD_H, 36) : ctx.rect(W.x, W.y, W.w, W.h))}>
          {foto}
        </Group>
      </Layer>

      {!arteCompleto && (
        <>
          {/* Capa 3: bisel, cabecera y cuadro de texto */}
          <Layer listening={false}>
            <Rect {...VENTANA} stroke="#3a3a3a" strokeWidth={4} />
            <Rect x={VENTANA.x + 2} y={VENTANA.y + 2} width={VENTANA.w - 4} height={VENTANA.h - 4} stroke="rgba(255,255,255,0.55)" strokeWidth={2} />
            <Rect x={52} y={40} width={646} height={66} cornerRadius={10} fill={panel} />
            <Rect x={52} y={622} width={646} height={366} cornerRadius={10} fill={panel} stroke="#B8901A" strokeWidth={3} />
          </Layer>

          {/* Capa 4: texto (se recrea al cargar la fuente para que el canvas la use) */}
          <Layer key={tick}>
            <Text {...propsTexto} x={68} y={ys.nombre} width={380} wrap="none" ellipsis text={carta.nombre} fontSize={58}
              onDragEnd={(e) => onY('nombre', e.target.y())} />
            <Text {...propsTexto} x={440} y={ys.ps} width={242} align="right" wrap="none" text={`PS ${carta.ps}`} fontSize={58}
              onDragEnd={(e) => onY('ps', e.target.y())} />
            <Text {...propsTexto} x={76} y={ys.ataque} width={598} wrap="none" ellipsis text={carta.ataque} fontSize={64}
              onDragEnd={(e) => onY('ataque', e.target.y())} />
            <Text {...propsTexto} x={76} y={ys.desc} width={598} lineHeight={1.05} text={carta.desc} fontSize={42}
              onDragEnd={(e) => onY('desc', e.target.y())} />
            <Text {...propsTexto} x={76} y={ys.pie} width={598} align="center" wrap="none" ellipsis text={carta.pie} fontSize={36}
              onDragEnd={(e) => onY('pie', e.target.y())} />
          </Layer>
        </>
      )}
    </Stage>
  )
}
