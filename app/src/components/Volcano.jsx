import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'

const Volcano = forwardRef(function Volcano({ items, onResult }, ref) {
  const canvasRef = useRef(null)
  const rafRef = useRef(0)
  const parts = useRef([])
  const smoke = useRef([])
  const st = useRef({ spawn: 0 })
  const [active, setActive] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const W = canvas.width, H = canvas.height
    const cx = W / 2, cy = H * 0.40       // cráter
    let t = 0

    function loop() {
      t++
      ctx.clearRect(0, 0, W, H)

      // humo (detrás)
      ctx.globalCompositeOperation = 'source-over'
      smoke.current = smoke.current.filter(s => s.life > 0)
      for (const s of smoke.current) {
        s.y += s.vy; s.x += s.vx; s.life -= 0.006; s.r += 0.4
        ctx.fillStyle = `rgba(120,120,130,${s.life * 0.25})`
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill()
      }

      // montaña
      const grd = ctx.createLinearGradient(0, cy, 0, H)
      grd.addColorStop(0, '#6b5240'); grd.addColorStop(0.5, '#4a382c'); grd.addColorStop(1, '#2a1d15')
      ctx.fillStyle = grd
      ctx.beginPath()
      ctx.moveTo(cx - 26, cy)
      ctx.lineTo(W * 0.08, H * 0.95)
      ctx.lineTo(W * 0.92, H * 0.95)
      ctx.lineTo(cx + 26, cy)
      ctx.closePath(); ctx.fill()
      // contorno cálido para que resalte sobre el fondo
      ctx.strokeStyle = 'rgba(255,150,80,.45)'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'
      ctx.beginPath(); ctx.moveTo(cx - 26, cy); ctx.lineTo(W * 0.08, H * 0.95); ctx.moveTo(cx + 26, cy); ctx.lineTo(W * 0.92, H * 0.95); ctx.stroke()
      // coladas de lava en la ladera
      ctx.strokeStyle = 'rgba(255,90,0,.5)'; ctx.lineWidth = 3
      ctx.beginPath(); ctx.moveTo(cx - 6, cy + 4); ctx.lineTo(cx - 40, H * 0.78); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(cx + 8, cy + 4); ctx.lineTo(cx + 34, H * 0.7); ctx.stroke()

      // resplandor del cráter
      const pulse = 0.55 + 0.45 * Math.sin(t * 0.12)
      const cg = ctx.createRadialGradient(cx, cy, 2, cx, cy, 46)
      cg.addColorStop(0, `rgba(255,${150 + pulse * 70 | 0},40,${0.55 + 0.35 * pulse})`)
      cg.addColorStop(1, 'rgba(255,70,0,0)')
      ctx.fillStyle = cg
      ctx.beginPath(); ctx.ellipse(cx, cy, 30, 12, 0, 0, Math.PI * 2); ctx.fill()

      // generar lava + humo mientras erupciona
      if (st.current.spawn > 0) {
        st.current.spawn--
        for (let k = 0; k < 7; k++) {
          const a = -Math.PI / 2 + (Math.random() - 0.5) * 0.95
          const sp = 7 + Math.random() * 9
          parts.current.push({ x: cx + (Math.random() - 0.5) * 18, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 2.5 + Math.random() * 4.5, life: 1 })
        }
        if (t % 4 === 0) smoke.current.push({ x: cx + (Math.random() - 0.5) * 20, y: cy - 10, vx: (Math.random() - 0.5) * 0.6, vy: -1.1, r: 10, life: 1 })
      }

      // lava (aditivo → incandescente)
      ctx.globalCompositeOperation = 'lighter'
      parts.current = parts.current.filter(p => p.life > 0 && p.y < H)
      for (const p of parts.current) {
        p.vy += 0.30; p.x += p.vx; p.y += p.vy; p.life -= 0.011
        const R = p.r * 2.6
        const rg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, R)
        rg.addColorStop(0, `rgba(255,245,200,${p.life})`)
        rg.addColorStop(0.35, `rgba(255,140,0,${p.life * 0.9})`)
        rg.addColorStop(1, 'rgba(255,40,0,0)')
        ctx.fillStyle = rg
        ctx.beginPath(); ctx.arc(p.x, p.y, R, 0, Math.PI * 2); ctx.fill()
      }
      ctx.globalCompositeOperation = 'source-over'

      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  function erupt() {
    if (active) return
    setActive(true)
    st.current.spawn = 55
    const idx = Math.floor(Math.random() * items.length)
    setTimeout(() => { setActive(false); onResult(items[idx]) }, 2600)
  }

  useImperativeHandle(ref, () => ({ spin: erupt, spinning: active }), [active, items.length])

  return (
    <div className="relative mx-auto" style={{ width: 'min(86vw, 520px)', height: 'min(86vw, 520px)' }}>
      <canvas ref={canvasRef} width={500} height={500} onClick={erupt}
        className="absolute inset-0 h-full w-full cursor-pointer"
        style={{ filter: 'drop-shadow(0 0 40px rgba(255,90,0,.35))' }} />
      <button onClick={erupt} disabled={active}
        className="absolute bottom-0 left-1/2 z-20 -translate-x-1/2 rounded-full font-display font-bold transition active:scale-95 disabled:opacity-80"
        style={{ padding: '12px 34px', fontSize: '1.05rem', letterSpacing: '.05em', color: '#1a0a00', background: 'linear-gradient(90deg,#ff5e00,#ffb800)', boxShadow: '0 10px 30px rgba(255,94,0,.5)', cursor: active ? 'not-allowed' : 'pointer' }}>
        {active ? '🌋 Erupting…' : '🌋 ERUPT'}
      </button>
    </div>
  )
})

export default Volcano
