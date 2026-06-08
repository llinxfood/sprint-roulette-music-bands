import { forwardRef, useImperativeHandle, useState } from 'react'

const LIGHTS = [
  { c: '#ff2e88', top: '6%', left: '18%' },
  { c: '#22d3ee', top: '14%', left: '82%' },
  { c: '#ffd23f', top: '74%', left: '10%' },
  { c: '#a855f7', top: '82%', left: '80%' },
  { c: '#3ddc97', top: '46%', left: '2%' },
  { c: '#ff7a3d', top: '40%', left: '95%' },
]

const DiscoBall = forwardRef(function DiscoBall({ items, onResult }, ref) {
  const [spinning, setSpinning] = useState(false)

  function spin() {
    if (spinning) return
    setSpinning(true)
    const idx = Math.floor(Math.random() * items.length)
    setTimeout(() => { setSpinning(false); onResult(items[idx]) }, 3600)
  }

  useImperativeHandle(ref, () => ({ spin, spinning }), [spinning, items.length])

  return (
    <div className="relative mx-auto" style={{ width: 'min(86vw, 520px)', height: 'min(86vw, 520px)' }}>
      {/* hilo */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2" style={{ width: 2, height: '12%', background: 'linear-gradient(#94a3b8, rgba(148,163,184,0))' }} />
      {/* enganche */}
      <div className="absolute left-1/2 -translate-x-1/2" style={{ top: '11%', width: 12, height: 8, borderRadius: 3, background: '#cbd5e1' }} />

      {/* luces de discoteca */}
      {LIGHTS.map((l, i) => (
        <div key={i} className="disco-light" style={{ top: l.top, left: l.left, background: l.c, animationDelay: `${i * 0.25}s` }} />
      ))}

      {/* bola */}
      <div
        onClick={spin}
        className={`disco-ball absolute left-1/2 -translate-x-1/2 ${spinning ? 'spinning' : ''}`}
        style={{ top: '15%', width: '70%', height: '70%' }}
        aria-label="Disco ball"
      />

      {/* botón */}
      <button
        onClick={spin}
        disabled={spinning}
        className="grad-btn absolute left-1/2 z-20 grid -translate-x-1/2 place-items-center rounded-full font-display font-bold transition active:scale-95 disabled:opacity-80"
        style={{ top: '50%', transform: 'translate(-50%, -50%)', width: 92, height: 92, border: '5px solid #0b1020', fontSize: '1rem', letterSpacing: '.04em', boxShadow: '0 10px 30px rgba(34,211,238,.5)', cursor: spinning ? 'not-allowed' : 'pointer' }}
      >
        {spinning ? '…' : 'SPIN'}
      </button>
    </div>
  )
})

export default DiscoBall
