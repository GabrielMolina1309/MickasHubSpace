// PAGE WRAPPER: <RetroPage theme="myspacePink" overrides={{ link: 'cyan' }}>
import { THEMES } from './themes'
import './retro.css'

const url = (v) => (v ? `url("${v}")` : undefined)

export default function RetroPage({ theme = 'myspacePink', overrides, children }) {
  const t = { ...THEMES[theme], ...overrides }
  const vars = {
    '--rt-wallpaper': url(t.wallpaper),
    '--rt-repeat': t.wallpaperRepeat,
    '--rt-position': t.wallpaperPosition,
    '--rt-wall-size': t.wallpaperSize,
    '--rt-page': t.page,
    '--rt-box': t.box,
    '--rt-text': t.text,
    '--rt-link': t.link,
    '--rt-hover': t.hover,
    '--rt-title': t.title,
    '--rt-border': t.border,
    '--rt-frame': t.frame,
    '--rt-font': t.font,
    '--rt-size': t.size,
  }
  return (
    <div className="rt" style={vars}>
      {children}
      {t.credit && <p><a className="rt-credit" href={t.credit.url}>{t.credit.text}</a></p>}
    </div>
  )
}
