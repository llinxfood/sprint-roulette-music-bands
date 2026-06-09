import { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { decks, deckById, externalLink, fetchMedia } from './data.js'
import Wheel from './components/Wheel.jsx'
import DiscoBall from './components/DiscoBall.jsx'
import slackLogo from './icons/slack.svg'
import spotifyLogo from './icons/spotify.svg'
import mapsLogo from './icons/googlemaps.svg'

const SITE_URL = 'https://llinxfood.github.io/sprint-roulette/'

export default function App() {
  const [deckId, setDeckId] = useState('bands')
  const [result, setResult] = useState(null)
  const [media, setMedia] = useState({ loading: false, image: null, preview: null, track: null })
  const [history, setHistory] = useState([])
  const [copied, setCopied] = useState('')
  const [flash, setFlash] = useState(false)
  const wheelRef = useRef(null)
  const resultRef = useRef(null)

  const deck = deckById(deckId)

  // deep link ?#deck=cars
  useEffect(() => {
    const m = window.location.hash.match(/deck=([\w-]+)/)
    if (m && decks.some(d => d.id === m[1])) setDeckId(m[1])
  }, [])
  useEffect(() => {
    window.history.replaceState(null, '', `#deck=${deckId}`)
    setResult(null)   // al cambiar de baraja, oculta el resultado anterior
  }, [deckId])

  // Media del resultado (imagen + preview)
  useEffect(() => {
    if (!result) { setMedia({ loading: false, image: null, preview: null, track: null }); return }
    const ctrl = new AbortController()
    setMedia({ loading: true, image: null, preview: null, track: null })
    fetchMedia(result.name, result.deck, ctrl.signal).then(m => {
      setMedia({ loading: false, image: m?.image || null, preview: m?.preview || null, track: m?.track || null })
    })
    return () => ctrl.abort()
  }, [result])

  function celebrate(id) {
    if (id === 'volcanoes') {
      const colors = ['#ff2200', '#ff5500', '#ff8800', '#ffbb00', '#ffd23f', '#5a0f00']
      // chorro grande de erupción desde abajo
      confetti({ particleCount: 150, spread: 100, angle: 90, startVelocity: 72, origin: { x: 0.5, y: 1 }, colors, scalar: 1.25, ticks: 280, shapes: ['circle'] })
      // lava cayendo de forma sostenida ~1,5 s
      const end = Date.now() + 1500
      ;(function rain() {
        confetti({ particleCount: 10, spread: 70, angle: 270, startVelocity: 18, gravity: 1.4, origin: { x: Math.random(), y: -0.05 }, colors, scalar: 1.3, ticks: 180, shapes: ['circle'] })
        if (Date.now() < end) requestAnimationFrame(rain)
      })()
    } else if (id === 'stars') {
      confetti({ shapes: ['star'], particleCount: 70, spread: 110, startVelocity: 30, scalar: 1.3, origin: { y: 0.4 }, colors: ['#ffffff', '#ffd23f', '#22d3ee', '#a78bfa'] })
      confetti({ shapes: ['star'], particleCount: 40, spread: 140, startVelocity: 18, gravity: 0.6, scalar: 1, origin: { y: 0 }, colors: ['#ffffff', '#ffd23f'] })
    } else if (id === 'myth') {
      setFlash(true); setTimeout(() => setFlash(false), 700)
      confetti({ particleCount: 110, spread: 90, origin: { y: 0.35 }, colors: ['#ffd23f', '#fff4c2', '#e9c46a', '#ffffff'] })
    } else if (id === 'cars') {
      confetti({ particleCount: 120, spread: 95, origin: { y: 0.4 }, colors: ['#ffffff', '#111111'], scalar: 1.1 })
    } else if (id === 'toys90') {
      confetti({ particleCount: 140, spread: 100, origin: { y: 0.4 }, colors: ['#ff3b3b', '#ffd23f', '#3b82f6', '#22c55e', '#e879f9', '#ff7a3d'] })
    } else {
      confetti({ particleCount: 130, spread: 80, origin: { y: 0.35 }, colors: ['#818cf8', '#22d3ee', '#a78bfa', '#e879f9'] })
    }
  }

  function onResult(name) {
    setResult({ name, deck })
    setHistory(h => [{ name, icon: deck.icon }, ...h].slice(0, 8))
    celebrate(deck.id)
    resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  function copy(text, tag) {
    navigator.clipboard?.writeText(text).then(() => { setCopied(tag); setTimeout(() => setCopied(''), 1600) })
  }

  const shareText = result ? `🎡 Sprint Roulette picked "${result.name}" (${result.deck.label}) for my next sprint!` : 'Sprint Roulette'
  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(SITE_URL)}`
  const ext = result ? externalLink(result.deck.id, result.name) : null

  const pill = "rounded-full px-3.5 py-2 text-sm font-semibold transition"

  return (
    <div className="flex min-h-screen flex-col items-center px-4 pb-16">
      {flash && (
        <>
          <div className="flash-soft" />
          <svg className="bolt" viewBox="0 0 64 200" fill="currentColor" aria-hidden="true">
            <path d="M38 0 L8 104 H30 L22 200 L60 76 H36 L50 0 Z" />
          </svg>
        </>
      )}
      {/* HERO */}
      <header className="w-full max-w-3xl pt-14 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-cyan">For agile teams & curious minds</p>
        <h1 className="font-display text-5xl font-bold leading-[1.04] sm:text-6xl">
          Sprint <span className="grad-text">Roulette</span>
        </h1>
        <p className="mx-auto mt-4 max-w-[42ch] text-base text-muted sm:text-lg">
          Spin the wheel to name your next sprint — or pick literally anything at random. Choose a deck and let chance decide. 🎡
        </p>
      </header>

      {/* DECK SELECTOR */}
      <div className="mt-9 flex w-full max-w-4xl flex-wrap justify-center gap-2.5">
        {decks.map(d => (
          <button key={d.id} onClick={() => setDeckId(d.id)}
            className={`${pill} ${d.id === deckId ? 'grad-btn shadow-lg shadow-cyan/20' : 'border border-line bg-panel/60 text-mist hover:border-indigo/60'}`}>
            {d.icon} {d.label}
          </button>
        ))}
      </div>

      {/* WHEEL */}
      <section className="mt-10 w-full">
        {deck.id === 'bands' ? (
          <DiscoBall ref={wheelRef} items={deck.items} onResult={onResult} />
        ) : (
          <div className="relative mx-auto" style={{ width: 'min(86vw, 520px)', height: 'min(86vw, 520px)' }}>
            <Wheel ref={wheelRef} items={deck.items} onResult={onResult} colors={deck.colors} />
            {deck.id === 'games' && (
              <div className="pointer-events-none absolute inset-0">
                <div className="pac-ring" />
                <div className="pac-orbit"><div className="pac" /></div>
              </div>
            )}
            {deck.id === 'cars' && (
              <div className="pointer-events-none absolute inset-0">
                <div className="track-ring" />
                <div className="car-orbit"><div className="car">🏎️</div></div>
              </div>
            )}
          </div>
        )}

        <div ref={resultRef} className="mt-8">
          {result ? (
            <div className="animate-fade-up mx-auto w-full max-w-xl rounded-3xl border border-line bg-panel/70 p-7 text-center backdrop-blur">
              {(media.loading || media.image) && (
                <div className="mx-auto mb-4 h-44 w-full max-w-sm overflow-hidden rounded-2xl border border-line bg-ink-2">
                  {media.image
                    ? <img src={media.image} alt={result.name} className="h-full w-full object-cover" />
                    : <div className="flex h-full w-full items-center justify-center text-sm text-muted">Loading…</div>}
                </div>
              )}
              {media.preview && (
                <div className="mx-auto mb-4 w-full max-w-sm">
                  {media.track && <p className="mb-1 text-xs text-muted">▶ 30s preview · {media.track}</p>}
                  <audio controls src={media.preview} className="w-full" />
                </div>
              )}
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">{result.deck.icon} {result.deck.label}</p>
              <h2 className="mt-2 font-display text-4xl font-bold sm:text-5xl"><span className="grad-text">{result.name}</span></h2>
              <p className="mt-3 text-sm text-muted">Your next sprint name. 🚀</p>
              <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                <button onClick={() => wheelRef.current?.spin()} className="grad-btn rounded-full px-5 py-2.5 text-sm font-bold">🎡 Spin again</button>
                <button onClick={() => copy(result.name, 'name')} className="rounded-full border border-line bg-panel px-5 py-2.5 text-sm font-bold text-mist transition hover:border-indigo/60">
                  {copied === 'name' ? '✓ Copied!' : '📋 Copy name'}
                </button>
                {ext && ext.kind === 'spotify' && (
                  <a href={ext.href} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-110" style={{ background: '#1DB954' }}>
                    <img src={spotifyLogo} alt="" className="h-[18px] w-[18px]" /> Spotify
                  </a>
                )}
                {ext && ext.kind === 'imdb' && (
                  <a href={ext.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-extrabold text-black transition hover:brightness-110" style={{ background: '#f5c518' }}>
                    <span className="rounded-sm bg-black px-1 text-[11px] font-extrabold text-[#f5c518]">IMDb</span> View
                  </a>
                )}
                {ext && ext.kind === 'goodreads' && (
                  <a href={ext.href} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-110" style={{ background: '#553b08' }}>
                    📖 Goodreads
                  </a>
                )}
                {ext && ext.kind === 'maps' && (
                  <a href={ext.href} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-5 py-2.5 text-sm font-bold text-mist transition hover:border-indigo/60">
                    <img src={mapsLogo} alt="" className="h-[18px] w-[18px]" /> Google Maps
                  </a>
                )}
                {ext && ext.kind === 'wikipedia' && (
                  <a href={ext.href} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-5 py-2.5 text-sm font-bold text-mist transition hover:border-indigo/60">
                    <span className="grid h-[18px] w-[18px] place-items-center rounded-full border border-mist/50 font-serif text-[12px] font-bold">W</span> Wikipedia
                  </a>
                )}
                <a href={linkedInUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-5 py-2.5 text-sm font-bold text-mist transition hover:border-indigo/60">
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#0A66C2"/><path fill="#fff" d="M7.1 9.3H4.6V19h2.5V9.3zM5.85 8.2a1.45 1.45 0 100-2.9 1.45 1.45 0 000 2.9zM19.4 19h-2.5v-4.9c0-1.2-.43-2-1.5-2-.82 0-1.3.55-1.52 1.08-.08.19-.1.45-.1.72V19H11.3s.03-8.9 0-9.7h2.5v1.37c.33-.51.92-1.24 2.25-1.24 1.64 0 2.87 1.07 2.87 3.38V19z"/></svg>
                  Share
                </a>
                <a href="slack://open" onClick={() => copy(shareText + ' ' + SITE_URL, 'slack')}
                   className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-5 py-2.5 text-sm font-bold text-mist transition hover:border-indigo/60"
                   title="Opens Slack and copies the message to paste">
                  <img src={slackLogo} alt="" className="h-[18px] w-[18px]" /> {copied === 'slack' ? '✓ Copied! Paste in Slack' : 'Open in Slack'}
                </a>
              </div>
            </div>
          ) : (
            <p className="mx-auto max-w-md text-center text-muted">Pick a deck above, hit <b className="text-cyan">SPIN</b>, and let the wheel decide. 🎯</p>
          )}
        </div>
      </section>

      {/* HISTORY */}
      {history.length > 0 && (
        <section className="mt-10 w-full max-w-3xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Recent picks</p>
          <div className="flex flex-wrap justify-center gap-2">
            {history.map((h, i) => (
              <span key={i} className="rounded-full border border-line bg-panel/50 px-3 py-1 text-sm text-mist">{h.icon} {h.name}</span>
            ))}
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="mt-16 text-center text-sm text-muted">
        <button onClick={() => copy(SITE_URL, 'link')} className="rounded-full border border-line bg-panel px-4 py-2 font-semibold text-mist transition hover:border-indigo/60">
          {copied === 'link' ? '✓ Link copied!' : '🔗 Copy link'}
        </button>
        <p className="mt-5 opacity-80">⚡ {decks.length} decks · {decks.reduce((s, d) => s + d.items.length, 0)} options to name your sprint</p>
      </footer>
    </div>
  )
}
