// SHARED UI PIECES used by every panel.
// Cuadro = dialog box with a title. Campo = label + input.
export function Cuadro({ titulo, children }) {
  return (
    <section className="dialog">
      {titulo && <h2 className="dialog-title">{titulo}</h2>}
      {children}
    </section>
  )
}

export function Campo({ etiqueta, children }) {
  return (
    <label className="field">
      <span>{etiqueta}</span>
      {children}
    </label>
  )
}
