import { useEffect, useRef } from 'react'

type Dot = { x: number; y: number; vx: number; vy: number; hot: boolean }

const LINK = 150 // distância máxima para dois pontos se ligarem
const REACH = 190 // alcance do mouse

// rede de pontos ao fundo do hero (arquitetura, sistemas distribuídos, IA): os nós vão à deriva, se ligam quando ficam perto
// e também ao mouse. Usa a cor do texto e a relê quando o tema muda (o canvas não resolve currentColor sozinho). Pausa fora da tela e com a aba escondida;
// com "reduzir movimento" desenha uma vez só.
export function HeroNet() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    const host = canvas?.parentElement
    if (!canvas || !ctx || !host) return

    const still = window.matchMedia('(prefers-reduced-motion:reduce)').matches
    const mouse = { x: -9999, y: -9999 }
    const dots: Dot[] = []
    let w = 0, h = 0, raf = 0, onScreen = true, color = '', accent = ''
    const readColor = () => { const cs = getComputedStyle(canvas); color = cs.color; accent = cs.getPropertyValue('--accent').trim() || color }

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(72, Math.max(24, (w * h) / 13000)))
      while (dots.length < n) dots.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3, hot: Math.random() < .12 })
      dots.length = n
    }

    const frame = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.strokeStyle = ctx.fillStyle = color
      ctx.lineWidth = 1
      for (const d of dots) {
        if (!still) {
          d.x += d.vx; d.y += d.vy
          if (d.x < 0 || d.x > w) d.vx *= -1
          if (d.y < 0 || d.y > h) d.vy *= -1
        }
      }
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i]
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j], dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist > LINK) continue
          ctx.globalAlpha = (1 - dist / LINK) * .2
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
        }
        const m = Math.hypot(a.x - mouse.x, a.y - mouse.y)
        const near = m < REACH
        if (near) {
          ctx.strokeStyle = accent
          ctx.globalAlpha = (1 - m / REACH) * .7
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke()
          ctx.strokeStyle = color
        }
        ctx.fillStyle = near || a.hot ? accent : color
        ctx.globalAlpha = near ? .55 + (1 - m / REACH) * .45 : a.hot ? .75 : .45
        ctx.beginPath(); ctx.arc(a.x, a.y, near ? 2.1 : a.hot ? 2 : 1.6, 0, Math.PI * 2); ctx.fill()
      }
      raf = !still && onScreen && !document.hidden ? requestAnimationFrame(frame) : 0
    }
    const start = () => { if (!raf) raf = requestAnimationFrame(frame) }

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top
    }
    const leave = () => { mouse.x = mouse.y = -9999 }
    const io = new IntersectionObserver(entries => { onScreen = entries[entries.length - 1].isIntersecting; if (onScreen) start() })
    const ro = new ResizeObserver(() => { size(); if (still) frame() })
    const vis = () => { if (!document.hidden) start() }
    const theme = new MutationObserver(() => { readColor(); if (still) frame() })

    readColor(); size(); frame()
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    io.observe(canvas); ro.observe(canvas)
    host.addEventListener('pointermove', move); host.addEventListener('pointerleave', leave)
    document.addEventListener('visibilitychange', vis)
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); theme.disconnect()
      host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave)
      document.removeEventListener('visibilitychange', vis)
    }
  }, [])

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 -z-1 size-full text-fg [mask-image:radial-gradient(ellipse_52%_46%_at_50%_48%,rgba(0,0,0,.18),#000_95%)]" aria-hidden="true" />
}
