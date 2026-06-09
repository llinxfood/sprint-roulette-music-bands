import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'

const LIGHTS = [
  { c: '#ff2e88', top: '4%', left: '16%' },
  { c: '#22d3ee', top: '12%', left: '84%' },
  { c: '#ffd23f', top: '76%', left: '8%' },
  { c: '#a855f7', top: '84%', left: '82%' },
  { c: '#3ddc97', top: '46%', left: '0%' },
  { c: '#ff7a3d', top: '40%', left: '97%' },
]

// luz (desde arriba-izquierda-frente)
const L = (() => { const v = [-0.5, -0.62, 0.6]; const m = Math.hypot(...v); return v.map(x => x / m) })()

const DiscoBall = forwardRef(function DiscoBall({ items, onResult }, ref) {
  const canvasRef = useRef(null)
  const rafRef = useRef(0)
  const stateRef = useRef({ offset: 0, speed: 0.006 })
  const [spinning, setSpinning] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const W = canvas.width, cx = W / 2, cy = W / 2, R = W / 2 - 8
    const ROWS = 22, COLS = 40
    let t = 0

    function frame() {
      const st = stateRef.current
      st.offset += st.speed
      t += 1
      ctx.clearRect(0, 0, W, W)

      // sombra/base de la esfera
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.fillStyle = '#1b2742'; ctx.fill()

      for (let i = 0; i < ROWS; i++) {
        const phi0 = -Math.PI / 2 + (Math.PI * i) / ROWS
        const phi1 = -Math.PI / 2 + (Math.PI * (i + 1)) / ROWS
        for (let j = 0; j < COLS; j++) {
          const th0 = (2 * Math.PI * j) / COLS + st.offset
          const th1 = (2 * Math.PI * (j + 1)) / COLS + st.offset
          const mphi = (phi0 + phi1) / 2, mth = (th0 + th1) / 2
          // normal del centro de la faceta
          const nx = Math.cos(mphi) * Math.sin(mth)
          const ny = Math.sin(mphi)
          const nz = Math.cos(mphi) * Math.cos(mth)
          if (nz <= 0.04) continue // cara trasera

          // iluminación lambert + sparkle
          const diff = Math.max(0, nx * L[0] + ny * L[1] + nz * L[2])
          let b = 0.18 + 0.82 * diff
          const spark = Math.sin(i * 12.9898 + j * 78.233 + t * 0.12)
          if (spark > 0.975) b = Math.min(1, b + 0.6)        // destello brillante
          else if (spark < -0.975) b *= 0.55                  // espejo apagado
          b = Math.max(0.05, Math.min(1, b))

          // color azul-plata según brillo
          const r = Math.round(40 + b * 205)
          const g = Math.round(52 + b * 198)
          const bl = Math.round(70 + b * 185)
          ctx.fillStyle = `rgb(${r},${g},${bl})`

          // proyección de las 4 esquinas
          const p = (phi, th) => [cx + R * Math.cos(phi) * Math.sin(th), cy - R * Math.sin(phi)]
          const a = p(phi0, th0), c = p(phi0, th1), d = p(phi1, th1), e = p(phi1, th0)
          ctx.beginPath()
          ctx.moveTo(a[0], a[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.lineTo(e[0], e[1])
          ctx.closePath(); ctx.fill()
        }
      }

      // viñeta para dar volumen
      const grd = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.3, R * 0.1, cx, cy, R)
      grd.addColorStop(0, 'rgba(255,255,255,0)')
      grd.addColorStop(0.7, 'rgba(0,0,0,0)')
      grd.addColorStop(1, 'rgba(8,12,24,0.55)')
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fillStyle = grd; ctx.fill()

      // brillo especular fijo
      const hl = ctx.createRadialGradient(cx - R * 0.32, cy - R * 0.34, 1, cx - R * 0.32, cy - R * 0.34, R * 0.5)
      hl.addColorStop(0, 'rgba(255,255,255,0.85)')
      hl.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = hl
      ctx.beginPath(); ctx.arc(cx - R * 0.32, cy - R * 0.34, R * 0.5, 0, Math.PI * 2); ctx.fill()

      rafRef.current = requestAnimationFrame(frame)
    }
    rafRef.current = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  function spin() {
    if (spinning) return
    setSpinning(true)
    const st = stateRef.current
    st.speed = 0.32
    const idx = Math.floor(Math.random() * items.length)
    // desacelera
    const t0 = performance.now()
    const slow = () => {
      const k = (performance.now() - t0) / 3600
      st.speed = 0.32 * (1 - k) + 0.006 * k
      if (k < 1) requestAnimationFrame(slow)
      else { st.speed = 0.006; setSpinning(false); onResult(items[idx]) }
    }
    requestAnimationFrame(slow)
  }

  useImperativeHandle(ref, () => ({ spin, spinning }), [spinning, items.length])

  return (
    <div className="relative mx-auto" style={{ width: 'min(86vw, 520px)', height: 'min(86vw, 520px)' }}>
      <div className="absolute left-1/2 top-0 -translate-x-1/2" style={{ width: 2, height: '12%', background: 'linear-gradient(#94a3b8, rgba(148,163,184,0))' }} />
      <div className="absolute left-1/2 -translate-x-1/2" style={{ top: '11%', width: 12, height: 8, borderRadius: 3, background: '#cbd5e1' }} />

      {LIGHTS.map((l, i) => (
        <div key={i} className="disco-light" style={{ top: l.top, left: l.left, background: l.c, animationDelay: `${i * 0.25}s` }} />
      ))}

      <canvas
        ref={canvasRef}
        width={440}
        height={440}
        onClick={spin}
        className="absolute left-1/2 -translate-x-1/2 cursor-pointer rounded-full"
        style={{ top: '15%', width: '70%', height: '70%', filter: 'drop-shadow(0 16px 40px rgba(0,0,0,.55))' }}
      />

      <button
        onClick={spin} disabled={spinning}
        className="grad-btn absolute left-1/2 z-20 grid -translate-x-1/2 place-items-center rounded-full font-display font-bold transition active:scale-95 disabled:opacity-80"
        style={{ top: '50%', transform: 'translate(-50%, -50%)', width: 92, height: 92, border: '5px solid #0b1020', fontSize: '1rem', letterSpacing: '.04em', boxShadow: '0 10px 30px rgba(34,211,238,.5)', cursor: spinning ? 'not-allowed' : 'pointer' }}
      >
        {spinning ? '…' : 'SPIN'}
      </button>
    </div>
  )
})

export default DiscoBall
