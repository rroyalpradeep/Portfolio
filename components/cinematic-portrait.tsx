"use client"

import { useEffect, useRef } from "react"
import { Code2, Database, ArrowUpRight } from "lucide-react"

/** A progressively enhanced portrait. Pointer motion mutates CSS properties only. */
export function CinematicPortrait({ paused = false }: { paused?: boolean }) {
  const stage = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = stage.current
    if (!el) return
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const precise = window.matchMedia("(hover: hover) and (pointer: fine)")
    let raf = 0
    const reset = () => {
      cancelAnimationFrame(raf)
      el.style.setProperty("--tilt-x", "0deg")
      el.style.setProperty("--tilt-y", "0deg")
    }
    const move = (event: PointerEvent) => {
      if (paused || motion.matches || !precise.matches || event.pointerType !== "mouse") return
      const box = el.getBoundingClientRect()
      const x = Math.max(0, Math.min(1, (event.clientX - box.left) / box.width))
      const y = Math.max(0, Math.min(1, (event.clientY - box.top) / box.height))
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--tilt-x", `${(0.5-y)*10}deg`)
        el.style.setProperty("--tilt-y", `${(x-0.5)*12}deg`)
      })
    }
    reset()
    if (!paused) {
      el.addEventListener("pointermove", move, { passive: true })
      el.addEventListener("pointerleave", reset)
      window.addEventListener("blur", reset)
      motion.addEventListener("change", reset)
      precise.addEventListener("change", reset)
    }
    return () => {
      reset()
      el.removeEventListener("pointermove", move)
      el.removeEventListener("pointerleave", reset)
      window.removeEventListener("blur", reset)
      motion.removeEventListener("change", reset)
      precise.removeEventListener("change", reset)
    }
  }, [paused])
  return <div className="cinematic-stage" ref={stage}>
    <div className="cinematic-depth">
      <figure className="cinematic-photo">
        {/* One square coordinate system for the portrait, glow and every ring. */}
        <div className="cinematic-portrait-core">
          <div className="cinematic-coordinate-grid" aria-hidden="true"/>
          <div className="cinematic-backlight" aria-hidden="true"/>
          <div className="cinematic-rings" aria-hidden="true">
            <span className="cinematic-ring-outer"/>
            <span className="cinematic-ring-dashed"/>
            <span className="cinematic-ring-metal"/>
          </div>
          <div className="cinematic-energy-ring" aria-hidden="true"/>
          <div className="cinematic-photo-frame">
            {/* Keep the original full-resolution asset; only the CSS crop changes. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/reactor/portrait.webp?v=full-frame" alt="Pradeep Soni" width="733" height="1100" fetchPriority="high"/>
          </div>
        </div>
        {/* Caption lives outside the ring coordinate system and cannot offset it. */}
        <figcaption><span>TRADEINDIA</span><strong>Software Developer</strong><small>Aug 2025 — Present</small></figcaption>
      </figure>
      <div className="cinematic-chip cinematic-api"><Code2 size={21} aria-hidden="true"/><div><small>01 / SERVICES</small><strong>REST APIs</strong></div></div>
      <div className="cinematic-chip cinematic-data"><Database size={20} aria-hidden="true"/><div><small>02 / DATA</small><strong>PostgreSQL</strong></div></div>
      <div className="cinematic-chip cinematic-dev" aria-hidden="true"><span className="status-dot"/><small>FULL STACK</small><ArrowUpRight size={14}/></div>
    </div>
    <div className="cinematic-stage-label" aria-hidden="true"><span>SOFTWARE ENGINEERING</span><span>01 — 03</span></div>
  </div>
}

/** Richer spatial field complements the existing canvas without adding JS or a render loop. */
export function CinematicAtmosphere() {
  return <div className="cinematic-atmosphere" aria-hidden="true">
    <div className="cinematic-atmosphere-orb"/>
    <div className="cinematic-atmosphere-beam"/>
    <div className="cinematic-atmosphere-horizon"/>
  </div>
}
