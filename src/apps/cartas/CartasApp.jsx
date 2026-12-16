import { useCallback, useEffect, useRef, useState } from 'react'
import CardStage, { CARD_W, CARD_H } from './CardStage'
import { TEMAS } from './themes'
import M from '../../content/mensajes.json'

const ACEPTADOS = ['image/png', 'image/jpeg', 'image/webp']
const YS_INICIAL = { nombre: 46, ps: 46, ataque: 636, desc: 716, pie: 936 }
// Un mensaje puede ser texto o lista de textos (se elige uno al azar).
const elegir = (v) => (Array.isArray(v) ? (v.length ? v[Math.floor(Math.random() * v.length)] : '') : v || '')

function Cuadro({ titulo, children }) {
  return (
    <section className="dialog">
      {titulo && <h2 className="dialog-title">{titulo}</h2>}
      {children}
    </section>
  )
}

function Campo({ etiqueta, children }) {
  return (
    <label className="field">
      <span>{etiqueta}</span>
      {children}
    </label>
  )
}

export default function CartasApp() {
  const stageRef = useRef(null)
  const wrapRef = useRef(null)
  const archivoRef = useRef(null)
  const fondoArchivoRef = useRef(null)
  const urlFoto = useRef(null)
  const urlFondo = useRef(null)

  const [img, setImg] = useState(null)
  const [mensaje, setMensaje] = useState(elegir(M.inicio))
  const [modo, setModo] = useState('cover')
  const [arteCompleto, setArteCompleto] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [desp, setDesp] = useState({ x: 0, y: 0 })
  const [fondoModo, setFondoModo] = useState('blur')
  const [fondoColor, setFondoColor] = useState('#222222')
  const [tema, setTema] = useState('planta')
  const [claro, setClaro] = useState(false)
  const [arrastrando, setArrastrando] = useState(false)
  const [escala, setEscala] = useState(0.5)
  const [ys, setYs] = useState(YS_INICIAL)
  const [pagina, setPagina] = useState({ color: '#ffffff', imagen: null })
  const [carta, setCarta] = useState({
    nombre: 'Tu nombre', ps: '120', ataque: 'Abrazo Trueno',
    desc: 'Un ataque cálido y amistoso que nunca falla. Recupera 30 PS de buenas vibras.',
    pie: 'Hecho con ♥',
  })

  const decir = useCallback((clave) => setMensaje(elegir(M[clave])), [])
  const up = (k) => (e) => setCarta((c) => ({ ...c, [k]: e.target.value }))

  // Fondo de la página (color o imagen); se restablece al salir.
  useEffect(() => {
    const s = document.body.style
    s.backgroundColor = pagina.color
    s.backgroundImage = pagina.imagen ? `url(${pagina.imagen})` : ''
    s.backgroundSize = 'cover'
    s.backgroundPosition = 'center'
    s.backgroundAttachment = 'fixed'
    return () => { s.backgroundColor = ''; s.backgroundImage = ''; s.backgroundSize = ''; s.backgroundPosition = ''; s.backgroundAttachment = '' }
  }, [pagina])

  // Ajusta la vista previa al espacio disponible; la exportación siempre es 750×1050.
  useEffect(() => {
    const ajustar = () => {
      const movil = window.innerWidth < 900
      const w = wrapRef.current.clientWidth - (movil ? 40 : 24)
      const h = window.innerHeight - (movil ? 170 : 120)
      setEscala(Math.max(0.25, Math.min(w / CARD_W, h / CARD_H, 1)))
    }
    ajustar()
    const ro = new ResizeObserver(ajustar)
    ro.observe(wrapRef.current)
    window.addEventListener('resize', ajustar)
    return () => { ro.disconnect(); window.removeEventListener('resize', ajustar) }
  }, [])

  const cargarFoto = useCallback((archivo) => {
    if (!archivo) return
    if (!ACEPTADOS.includes(archivo.type)) { decir('foto_formato_invalido'); return }
    const url = URL.createObjectURL(archivo)
    const im = new Image()
    im.onload = () => {
      if (urlFoto.current) URL.revokeObjectURL(urlFoto.current)
      urlFoto.current = url
      setImg(im); setDesp({ x: 0, y: 0 }); setZoom(1)
      decir('foto_subida')
    }
    im.onerror = () => { URL.revokeObjectURL(url); decir('foto_error') }
    im.src = url
  }, [decir])

  const cargarFondoPagina = (archivo) => {
    if (!archivo || !ACEPTADOS.includes(archivo.type)) return
    if (urlFondo.current) URL.revokeObjectURL(urlFondo.current)
    urlFondo.current = URL.createObjectURL(archivo)
    setPagina((p) => ({ ...p, imagen: urlFondo.current }))
    decir('pagina_fondo_imagen')
  }

  const quitarFondoPagina = () => {
    if (urlFondo.current) { URL.revokeObjectURL(urlFondo.current); urlFondo.current = null }
    setPagina({ color: '#ffffff', imagen: null })
    decir('pagina_fondo_quitado')
  }

  const cambiarZoom = useCallback((d) => setZoom((z) => Math.min(3, Math.max(1, +(z + d).toFixed(2)))), [])

  const elegirModo = (m, clave) => { setModo(m); decir(clave) }
  const alternarArte = (v) => {
    setArteCompleto(v); setDesp({ x: 0, y: 0 }); setZoom(1)
    decir(v ? 'arte_completo_activado' : 'arte_completo_desactivado')
  }

  const guardar = () => {
    const st = stageRef.current
    // Se renderiza a tamaño lógico exacto y luego se restaura la vista previa.
    st.width(CARD_W); st.height(CARD_H); st.scale({ x: 1, y: 1 })
    const url = st.toDataURL({ pixelRatio: 1, mimeType: 'image/png' })
    st.width(CARD_W * escala); st.height(CARD_H * escala); st.scale({ x: escala, y: escala }); st.batchDraw()
    const slug = carta.nombre.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'mi'
    const a = document.createElement('a')
    a.href = url; a.download = `${slug}-carta.png`
    document.body.appendChild(a); a.click(); a.remove()
    decir('carta_guardada')
  }

  return (
    <div className="cartas">
      {mensaje && (
        <div className="dialog mensaje" role="status">
          <p>{mensaje} <span className="blink">▼</span></p>
        </div>
      )}

      <main className="layout">
        <div className="controls">
          <Cuadro titulo="FOTO">
            <div
              className={`drop ${arrastrando ? 'over' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setArrastrando(true) }}
              onDragLeave={() => setArrastrando(false)}
              onDrop={(e) => { e.preventDefault(); setArrastrando(false); cargarFoto(e.dataTransfer.files[0]) }}
            >
              <button type="button" className="nes-btn is-primary" onClick={() => archivoRef.current.click()}>ELEGIR FOTO</button>
              <p>o suelta aquí un PNG / JPG / WEBP</p>
              <input ref={archivoRef} type="file" accept={ACEPTADOS.join(',')} hidden
                onChange={(e) => { cargarFoto(e.target.files[0]); e.target.value = '' }} />
            </div>
            <div className="row">
              <button type="button" className={`nes-btn ${!arteCompleto ? 'is-success' : ''}`} onClick={() => alternarArte(false)}>CON MARCO</button>
              <button type="button" className={`nes-btn ${arteCompleto ? 'is-success' : ''}`} onClick={() => alternarArte(true)}>ARTE COMPLETO</button>
            </div>
            <div className="row">
              <button type="button" className={`nes-btn ${modo === 'cover' ? 'is-primary' : ''}`} onClick={() => elegirModo('cover', 'modo_recortar')}>RECORTAR</button>
              <button type="button" className={`nes-btn ${modo === 'contain' ? 'is-primary' : ''}`} onClick={() => elegirModo('contain', 'modo_foto_completa')}>FOTO COMPLETA</button>
            </div>
            {modo === 'cover' ? (
              <Campo etiqueta={`ZOOM ×${zoom.toFixed(2)} (arrastra o pellizca la carta)`}>
                <input type="range" min="1" max="3" step="0.05" value={zoom} onChange={(e) => setZoom(+e.target.value)} />
              </Campo>
            ) : (
              <>
                <div className="row">
                  <button type="button" className={`nes-btn ${fondoModo === 'blur' ? 'is-warning' : ''}`} onClick={() => { setFondoModo('blur'); decir('fondo_borroso') }}>FONDO BORROSO</button>
                  <button type="button" className={`nes-btn ${fondoModo === 'solid' ? 'is-warning' : ''}`} onClick={() => { setFondoModo('solid'); decir('fondo_solido') }}>COLOR SÓLIDO</button>
                </div>
                {fondoModo === 'solid' && (
                  <Campo etiqueta="COLOR DE RELLENO">
                    <input type="color" value={fondoColor} onChange={(e) => setFondoColor(e.target.value)} />
                  </Campo>
                )}
              </>
            )}
          </Cuadro>

          {!arteCompleto && (
            <Cuadro titulo="CARTA">
              <Campo etiqueta="TIPO DE CARTA">
                <select className="sel" value={tema} onChange={(e) => { setTema(e.target.value); decir('tipo_cambiado') }}>
                  {Object.entries(TEMAS).map(([k, t]) => <option key={k} value={k}>{t.label}</option>)}
                </select>
              </Campo>
              <div className="row">
                <Campo etiqueta="NOMBRE"><input className="nes-input" maxLength={20} value={carta.nombre} onChange={up('nombre')} /></Campo>
                <Campo etiqueta="PS">
                  <input className="nes-input" inputMode="numeric" maxLength={3} value={carta.ps}
                    onChange={(e) => setCarta((c) => ({ ...c, ps: e.target.value.replace(/\D/g, '') }))} />
                </Campo>
              </div>
              <Campo etiqueta="ATAQUE / TÍTULO"><input className="nes-input" maxLength={30} value={carta.ataque} onChange={up('ataque')} /></Campo>
              <Campo etiqueta="DESCRIPCIÓN"><textarea className="nes-textarea" rows={3} maxLength={140} value={carta.desc} onChange={up('desc')} /></Campo>
              <Campo etiqueta="PIE DE CARTA"><input className="nes-input" maxLength={40} value={carta.pie} onChange={up('pie')} /></Campo>
              <div className="row">
                <button type="button" className={`nes-btn ${!claro ? 'is-primary' : ''}`} onClick={() => setClaro(false)}>TINTA OSCURA</button>
                <button type="button" className={`nes-btn ${claro ? 'is-primary' : ''}`} onClick={() => setClaro(true)}>TEXTO CLARO</button>
              </div>
              <p className="hint">Consejo: arrastra cualquier texto de la carta hacia arriba o abajo.</p>
              <button type="button" className="linkbtn" onClick={() => setYs(YS_INICIAL)}>restablecer posición de textos</button>
            </Cuadro>
          )}

          <Cuadro titulo="FONDO DE LA PÁGINA">
            <Campo etiqueta="COLOR">
              <input type="color" value={pagina.color}
                onChange={(e) => { setPagina((p) => ({ ...p, color: e.target.value })); decir('pagina_fondo_color') }} />
            </Campo>
            <div className="row">
              <button type="button" className="nes-btn" onClick={() => fondoArchivoRef.current.click()}>SUBIR IMAGEN</button>
              <button type="button" className="nes-btn" onClick={quitarFondoPagina}>BLANCO</button>
              <input ref={fondoArchivoRef} type="file" accept={ACEPTADOS.join(',')} hidden
                onChange={(e) => { cargarFondoPagina(e.target.files[0]); e.target.value = '' }} />
            </div>
          </Cuadro>

          <div className="save-bar">
            <button type="button" className="nes-btn is-error save" onClick={guardar}>GUARDAR CARTA (PNG)</button>
          </div>
        </div>

        <div className="preview" ref={wrapRef}>
          <div className="stage-frame">
            <CardStage
              stageRef={stageRef} escala={escala} img={img} modo={modo} zoom={zoom} desp={desp}
              onDesp={setDesp} onZoom={cambiarZoom} fondoModo={fondoModo} fondoColor={fondoColor}
              tema={tema} carta={carta} claro={claro} ys={ys} arteCompleto={arteCompleto}
              onY={(k, y) => { setYs((s) => ({ ...s, [k]: y })); decir('texto_movido') }}
            />
          </div>
        </div>
      </main>
    </div>
  )
}
