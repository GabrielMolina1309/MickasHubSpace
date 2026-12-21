// BUILDING BLOCKS: mix and match them in any page.
export function Columns({ children }) {
  return <div className="rt-columns">{children}</div>
}

export function Column({ children }) {
  return <div>{children}</div>
}

export function Box({ title, children, className = '', style }) {
  return (
    <section className={`rt-box ${className}`} style={style}>
      {title && <h2>{title}</h2>}
      {children}
    </section>
  )
}

// links = [{ label, href }]
export function NavLinks({ links }) {
  return (
    <nav className="rt-nav">
      {links.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
    </nav>
  )
}

export function ContactBox({ name, links }) {
  return (
    <Box title={`Contacting ${name}`}>
      <div className="rt-contact">
        {links.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
      </div>
    </Box>
  )
}
