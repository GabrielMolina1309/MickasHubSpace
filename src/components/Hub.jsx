// HUB (main menu) as a MySpace profile. Texts: src/content/perfil.json. Apps: src/apps.js. Style: src/styles/hub.css
import { APPS } from '../apps'
import perfil from '../content/perfil.json'
import { Columns, Column, Box } from '../retro'

function getSpotifyTrackEmbedUrl(value) {
  const iframeSource = value.match(/<iframe\b[^>]*\bsrc=["']([^"']+)["']/i)?.[1]

  try {
    const url = new URL(iframeSource ?? value.trim())
    if (url.protocol !== 'https:' || url.hostname !== 'open.spotify.com') return null

    const trackId = url.pathname.match(/(?:^|\/)(?:embed\/)?track\/([A-Za-z0-9]+)(?:\/|$)/)?.[1]
    return trackId ? `https://open.spotify.com/embed/track/${trackId}` : null
  } catch {
    return null
  }
}

export default function Hub({ onCarta }) {
  const spotifyEmbedUrl = perfil.audio ? getSpotifyTrackEmbedUrl(perfil.audio) : null

  return (
    <main className="perfil">
      <header className="perfil-barra">
        <h1>Micka's Hub Space</h1>
      </header>

      <Columns>
        <Column>
          <Box title={perfil.nombre}>
            <div className="perfil-barra">              
                {perfil.foto ? <img src={perfil.foto} alt={perfil.nombre} /> : ''}
            </div>
            <div className="perfil-barra">              
              {perfil.audio && (
                spotifyEmbedUrl ? (
                  <iframe
                    className="perfil-spotify"
                    src={spotifyEmbedUrl}
                    title={`Reproductor de Spotify de ${perfil.nombre}`}
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                  />
                ) : (
                  <p role="alert">Pega un enlace o un iframe de canción de Spotify válido en perfil.json.</p>
                )
              )}              
            </div>
            <p></p>
            <p>“{perfil.frase}”</p>
            <p>Ánimo: {perfil.animo}</p>
          </Box>
          {onCarta && (
            <Box title={`Contactando a ${perfil.nombre}`}>
              <button type="button" className="perfil-carta" onClick={onCarta}>💌 LEEME &lt;3</button>
            </Box>
          )}
        </Column>

        <Column>
          <Box title="Sobre mí">
            <p>{perfil.sobreMi}</p>
          </Box>
          <Box title={`Top apps de ${perfil.nombre}`}>
            <div className="perfil-top">
              {APPS.map((a) => (
                <a key={a.id} href={`#/${a.id}`}>
                  <span className="perfil-icono">
                    <img src={a.icono} alt="" onLoad={(e) => e.target.parentNode.classList.add('ok')} onError={(e) => e.target.remove()} />
                  </span>
                  <strong>{a.titulo}</strong>
                  <small>{a.descripcion}</small>
                </a>
              ))}
              <div className="perfil-proximamente">
                <span className="perfil-icono">
                    <img src="https://imgs.search.brave.com/LoVOAYnB229tsfrHdqnjnYsUXkumSsokFixPuC2DjUo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS50ZW5vci5jb20v/V0hjYkxKT0VyMkFB/QUFBbS90cmlhbmds/ZS53ZWJw"></img>
                </span>
                
                <strong>PROXIMAMENTE</strong>
              </div>
            </div>
          </Box>
        </Column>
      </Columns>
    </main>
  )
}
