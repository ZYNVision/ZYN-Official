'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

type Particle = { x: number; y: number; r: number; vy: number; vx: number; a: number; phase: number }

export function GoldParticles({ className, density = 0.00006 }: { className?: string; density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let particles: Particle[] = []
    let width = 0
    let height = 0
    let frame = 0
    let running = true

    const seed = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(140, Math.max(24, Math.floor(width * height * density)))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.3,
        vy: -(Math.random() * 0.25 + 0.05),
        vx: (Math.random() - 0.5) * 0.12,
        a: Math.random() * 0.6 + 0.2,
        phase: Math.random() * Math.PI * 2,
      }))
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height)
      for (const p of particles) {
        if (!reduceMotion) {
          p.x += p.vx
          p.y += p.vy
          if (p.y < -4) {
            p.y = height + 4
            p.x = Math.random() * width
          }
        }
        const twinkle = reduceMotion ? 1 : 0.6 + 0.4 * Math.sin(t / 900 + p.phase)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(235, 203, 139, ${p.a * twinkle})`
        ctx.shadowColor = 'rgba(235, 203, 139, 0.8)'
        ctx.shadowBlur = p.r * 4
        ctx.fill()
      }
    }

    const loop = (t: number) => {
      if (!running) return
      draw(t)
      frame = requestAnimationFrame(loop)
    }

    seed()
    if (reduceMotion) draw(0)
    else frame = requestAnimationFrame(loop)

    const visibility = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting
      if (reduceMotion) return
      if (visible && !running) {
        running = true
        frame = requestAnimationFrame(loop)
      } else if (!visible) {
        running = false
        cancelAnimationFrame(frame)
      }
    })
    visibility.observe(canvas)

    const onResize = () => {
      seed()
      if (reduceMotion) draw(0)
    }
    window.addEventListener('resize', onResize)

    return () => {
      running = false
      cancelAnimationFrame(frame)
      visibility.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [density])

  return <canvas ref={canvasRef} aria-hidden="true" className={cn('pointer-events-none absolute inset-0 size-full', className)} />
}
