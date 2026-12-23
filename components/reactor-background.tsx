"use client"

import { useEffect, useRef } from "react"

// Decorative canvas, with a bounded render budget and no network requests.
export function ReactorBackground({ paused }: { paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const ctx = el.getContext("2d")
    if (!ctx) return
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let width = 0, height = 0, raf = 0, last = 0, time = 0
    const cursor = { x: -1000, y: -1000 }
    let nodes: { x: number; y: number; dx: number; dy: number; radius: number }[] = []
    const resize = () => {
      width = window.innerWidth; height = window.innerHeight
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      el.width = Math.round(width * ratio); el.height = Math.round(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = Math.min(62, Math.max(21, Math.round(width * height / 22000)))
      nodes = Array.from({ length: count }, (_, i) => ({ x: ((i * 137.508) % 101) / 101 * width, y: ((i * 73.173) % 97) / 97 * height, dx: Math.cos(i * 2.4) * .27, dy: Math.sin(i * 2.4) * .24, radius: i % 6 === 0 ? 2 : 1.1 }))
      draw(0)
    }
    const draw = (dt: number) => {
      const dark = document.documentElement.classList.contains("dark")
      const green = dark ? "69,245,154" : "4,112,69"
      ctx.clearRect(0, 0, width, height)
      time += dt
      // Long flowing field lines form the animated reactor background.
      for (let j = 0; j < 7; j++) {
        ctx.beginPath()
        for (let x = -20; x <= width + 24; x += 20) {
          const y = height * (.16 + j * .105) + Math.sin(x * .004 + time * .00038 + j * .55) * (28 + j * 3) + Math.cos(x * .002 - time * .00021) * 22
          if (x === -20) ctx.moveTo(x, y); else ctx.lineTo(x, y)
        }
        ctx.lineWidth = .8; ctx.strokeStyle = `rgba(${green},${dark ? .10 : .09})`; ctx.stroke()
      }
      for (const n of nodes) {
        n.x = (n.x + n.dx * dt / 16 + width) % width
        n.y = (n.y + n.dy * dt / 16 + height) % height
      }
      for (let i=0; i<nodes.length; i++) {
        const n = nodes[i]
        for (let j=i+1; j<nodes.length; j++) {
          const m = nodes[j], d = Math.hypot(n.x-m.x,n.y-m.y)
          if (d > 112) continue
          ctx.beginPath(); ctx.moveTo(n.x,n.y); ctx.lineTo(m.x,m.y)
          ctx.strokeStyle = `rgba(${green},${(1-d/112)*(dark?.21:.16)})`; ctx.stroke()
        }
        const pointerDistance = Math.hypot(n.x-cursor.x,n.y-cursor.y)
        if (pointerDistance < 145 && !paused && !motion.matches) {
          ctx.beginPath(); ctx.moveTo(n.x,n.y); ctx.lineTo(cursor.x,cursor.y)
          ctx.strokeStyle = `rgba(${green},${(1-pointerDistance/145)*.40})`; ctx.stroke()
        }
        ctx.beginPath(); ctx.arc(n.x,n.y,n.radius,0,Math.PI*2)
        ctx.fillStyle = `rgba(${green},${dark?.51:.33})`; ctx.fill()
      }
    }
    const tick = (now: number) => {
      if (paused || motion.matches || document.hidden) return
      if (!last || now-last >= 32) { const dt = last ? Math.min(now-last, 40) : 16; last = now; draw(dt) }
      raf = requestAnimationFrame(tick)
    }
    const start = () => { cancelAnimationFrame(raf); last=0; if (!paused && !motion.matches && !document.hidden) raf=requestAnimationFrame(tick); else draw(0) }
    const pointer = (event: PointerEvent) => { if (event.pointerType === "mouse") { cursor.x=event.clientX; cursor.y=event.clientY } }
    const clearPointer = () => { cursor.x=-1000; cursor.y=-1000 }
    const observer = new MutationObserver(() => draw(0))
    observer.observe(document.documentElement,{ attributes:true,attributeFilter:["class"] })
    resize(); start()
    window.addEventListener("resize",resize); window.addEventListener("pointermove",pointer,{ passive:true }); window.addEventListener("blur",clearPointer)
    document.addEventListener("visibilitychange",start); motion.addEventListener("change",start)
    return () => { cancelAnimationFrame(raf); observer.disconnect(); window.removeEventListener("resize",resize); window.removeEventListener("pointermove",pointer); window.removeEventListener("blur",clearPointer); document.removeEventListener("visibilitychange",start); motion.removeEventListener("change",start) }
  }, [paused])
  return <div className="reactor-field" aria-hidden="true"><div className="reactor-aurora"/><div className="reactor-grid"/><canvas ref={canvas}/></div>
}
