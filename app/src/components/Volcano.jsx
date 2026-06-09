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

      // base/sombra del suelo
      const base = ctx.createRadialGradient(cx, H * 0.93, 10, cx, H * 0.93, W * 0.5)
      base.addColorStop(0, 'rgba(0,0,0,.45)'); base.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = base
      ctx.beginPath(); ctx.ellipse(cx, H * 0.93, W * 0.46, 26, 0, 0, Math.PI * 2); ctx.fill()

      // montaña: perfil cóncavo de estratovolcán
      ctx.lineJoin = 'round'
      const g2 = ctx.createLinearGradient(W * 0.18, cy, W * 0.86, H)
      g2.addColorStop(0, '#7a5f49'); g2.addColorStop(0.45, '#4f3c2e'); g2.addColorStop(1, '#231811')
      ctx.fillStyle = g2
      ctx.beginPath()
      ctx.moveTo(cx - 40, cy)                                       // borde cráter izq
      ctx.bezierCurveTo(cx - 78, cy + 100, 100, H * 0.80, 24, H * 0.95)   // ladera izq cóncava
      ctx.quadraticCurveTo(cx, H * 1.0, W - 24, H * 0.95)           // base curva
      ctx.bezierCurveTo(W - 100, H * 0.80, cx + 78, cy + 100, cx + 40, cy) // ladera dcha cóncava
      ctx.quadraticCurveTo(cx, cy + 18, cx - 40, cy)               // cráter hundido
      ctx.closePath(); ctx.fill()

      // crestas/textura
      ctx.strokeStyle = 'rgba(0,0,0,.20)'; ctx.lineWidth = 2
      ctx.beginPath(); ctx.moveTo(cx - 12, cy + 22); ctx.bezierCurveTo(cx - 34, cy + 150, 120, H * 0.8, 90, H * 0.92); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(cx + 16, cy + 22); ctx.bezierCurveTo(cx + 46, cy + 160, W - 120, H * 0.8, W - 95, H * 0.92); ctx.stroke()
      // luz en la ladera izquierda
      ctx.strokeStyle = 'rgba(255,225,190,.12)'; ctx.lineWidth = 6
      ctx.beginPath(); ctx.moveTo(cx - 30, cy + 10); ctx.bezierCurveTo(cx - 64, cy + 110, 110, H * 0.8, 40, H * 0.93); ctx.stroke()

      // borde del cráter (cálido)
      ctx.strokeStyle = 'rgba(255,150,80,.5)'; ctx.lineWidth = 2.5
      ctx.beginPath(); ctx.moveTo(cx - 40, cy); ctx.quadraticCurveTo(cx, cy + 18, cx + 40, cy); ctx.stroke()

      // coladas de lava por las laderas
      ctx.strokeStyle = 'rgba(255,90,0,.5)'; ctx.lineWidth = 3
      ctx.beginPath(); ctx.moveTo(cx - 4, cy + 12); ctx.bezierCurveTo(cx - 22, cy + 130, 80, H * 0.78, 70, H * 0.92); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(cx + 10, cy + 12); ctx.bezierCurveTo(cx + 30, cy + 150, W - 110, H * 0.8, W - 120, H * 0.92); ctx.stroke()

      // resplandor del cráter (en el hueco)
      const pulse = 0.55 + 0.45 * Math.sin(t * 0.12)
      const cg = ctx.createRadialGradient(cx, cy + 8, 2, cx, cy + 8, 48)
      cg.addColorStop(0, `rgba(255,${150 + pulse * 70 | 0},40,${0.6 + 0.35 * pulse})`)
      cg.addColorStop(1, 'rgba(255,70,0,0)')
      ctx.fillStyle = cg
      ctx.beginPath(); ctx.ellipse(cx, cy + 8, 32, 13, 0, 0, Math.PI * 2); ctx.fill()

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
