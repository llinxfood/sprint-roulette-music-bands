import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'

const DEFAULT_COLORS = ["#6366f1", "#8b5cf6", "#22d3ee", "#3b82f6", "#a855f7", "#06b6d4", "#7c3aed", "#0ea5e9"]

// texto negro o blanco según el brillo del sector (para paletas claras tipo Pac-Man)
function textOn(hex) {
  const c = hex.replace('#', '')
  const r = parseInt(c.slice(0, 2), 16), g = parseInt(c.slice(2, 4), 16), b = parseInt(c.slice(4, 6), 16)
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62 ? '#0b1020' : '#fff'
}

const Wheel = forwardRef(function Wheel({ items, onResult, colors }, ref) {
  const COLORS = colors && colors.length ? colors : DEFAULT_COLORS
  const canvasRef = useRef(null)
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [winner, setWinner] = useState(-1)

  const n = items.length

  function draw(highlight = -1) {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const size = canvas.width
    const R = size / 2
    const arc = (2 * Math.PI) / n
    ctx.clearRect(0, 0, size, size)
    for (let i = 0; i < n; i++) {
      const start = i * arc - Math.PI / 2
      ctx.beginPath()
      ctx.moveTo(R, R)
      ctx.arc(R, R, R - 6, start, start + arc)
      ctx.closePath()
      ctx.fillStyle = i === highlight ? '#f0abfc' : COLORS[i % COLORS.length]
      ctx.fill()
      ctx.strokeStyle = i === highlight ? '#fff' : 'rgba(11,16,32,.35)'
      ctx.lineWidth = i === highlight ? 4 : 2
      ctx.stroke()

      // Solo ocultamos etiquetas cuando hay demasiados sectores (p.ej. 184 bandas).
      if (n <= 80) {
        ctx.save()
        ctx.translate(R, R)
        ctx.rotate(start + arc / 2)
        ctx.textAlign = 'right'
        ctx.fillStyle = i === highlight ? '#0b1020' : textOn(COLORS[i % COLORS.length])
        ctx.font = `600 ${Math.max(7, Math.min(15, 480 / n))}px "Inter", sans-serif`
        let label = items[i]
        if (label.length > 30) label = label.slice(0, 29) + '…'
        ctx.fillText(label, R - 16, 4)
        ctx.restore()
      }
    }
  }

  useEffect(() => { draw(winner) }, [items, n, winner])
  // al cambiar de baraja, resetea el ganador
  useEffect(() => { setWinner(-1) }, [items])

  function spin() {
    if (spinning) return
    setSpinning(true)
    setWinner(-1)
    const idx = Math.floor(Math.random() * n)
    const extraTurns = 5 + Math.floor(Math.random() * 4)
    const segDeg = 360 / n
    // Ángulo (mod 360) que deja el centro del sector idx bajo la flecha (arriba)
    const targetMod = ((360 - (idx * segDeg + segDeg / 2)) % 360 + 360) % 360
    setRotation(prev => {
      const cur = ((prev % 360) + 360) % 360       // posición actual normalizada
      let delta = (targetMod - cur) % 360
      if (delta < 0) delta += 360                  // siempre girar hacia delante
      return prev + extraTurns * 360 + delta
    })
    setTimeout(() => {
      setSpinning(false)
      setWinner(idx)
      onResult(items[idx])
    }, 6100)
  }

  useImperativeHandle(ref, () => ({ spin, spinning }), [spinning, n])

  return (
    <div className="relative mx-auto" style={{ width: 'min(86vw, 520px)', height: 'min(86vw, 520px)' }}>
      <div className="absolute left-1/2 -translate-x-1/2 -top-1 z-10"
        style={{ width: 0, height: 0, borderLeft: '20px solid transparent', borderRight: '20px solid transparent', borderTop: '38px solid #22d3ee', filter: 'drop-shadow(0 3px 6px rgba(0,0,0,.6))' }} />
      <canvas ref={canvasRef} width={700} height={700} className="w-full h-full rounded-full wheel-spin"
        style={{ transform: `rotate(${rotation}deg)`, boxShadow: '0 0 0 8px rgba(255,255,255,.05), 0 0 0 16px rgba(34,211,238,.10), 0 24px 70px rgba(99,102,241,.35)' }} />
      <div className="wheel-gloss absolute inset-0 rounded-full" aria-hidden="true" />
      <button onClick={spin} disabled={spinning}
        className="grad-btn absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 grid place-items-center rounded-full font-display font-bold transition active:scale-95 disabled:opacity-80"
        style={{ width: 100, height: 100, border: '5px solid #0b1020', fontSize: '1.05rem', letterSpacing: '.04em', boxShadow: '0 10px 30px rgba(34,211,238,.45)', cursor: spinning ? 'not-allowed' : 'pointer' }}>
        {spinning ? '…' : 'SPIN'}
      </button>
    </div>
  )
})

export default Wheel
