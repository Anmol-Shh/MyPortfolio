import { useEffect, useRef, type ReactNode } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import type { Theme } from '../../types'

interface ClickSparkProps {
  children: ReactNode
  theme?: Theme
  sparkSize?: number
  sparkRadius?: number
  sparkCount?: number
  duration?: number
}

interface Spark {
  x: number
  y: number
  angle: number
  startTime: number
}

/**
 * React Bits-inspired ClickSpark adapted for Minimal Editorial UI.
 * Emits tiny, crisp hairline ticks on click in the cobalt accent color.
 */
export function ClickSpark({
  children,
  theme = 'light',
  sparkSize = 7,
  sparkRadius = 16,
  sparkCount = 8,
  duration = 360,
}: ClickSparkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sparksRef = useRef<Spark[]>([])
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return
    const canvas = canvasRef.current
    if (!canvas) return

    let ctx: CanvasRenderingContext2D | null = null
    try {
      ctx = canvas.getContext('2d')
    } catch {
      return
    }
    if (!ctx) return

    const color = theme === 'dark' ? '#60A5FA' : '#1D4ED8'
    let rafId = 0

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (now: number) => {
      if (!ctx) return
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      sparksRef.current = sparksRef.current.filter((spark) => {
        const elapsed = now - spark.startTime
        if (elapsed >= duration) return false

        const progress = elapsed / duration
        const eased = 1 - Math.pow(1 - progress, 3)
        const distance = eased * sparkRadius
        const lineLength = sparkSize * (1 - progress)

        const x1 = spark.x + distance * Math.cos(spark.angle)
        const y1 = spark.y + distance * Math.sin(spark.angle)
        const x2 = spark.x + (distance + lineLength) * Math.cos(spark.angle)
        const y2 = spark.y + (distance + lineLength) * Math.sin(spark.angle)

        ctx!.strokeStyle = color
        ctx!.globalAlpha = 1 - progress
        ctx!.lineWidth = 1.5
        ctx!.lineCap = 'round'
        ctx!.beginPath()
        ctx!.moveTo(x1, y1)
        ctx!.lineTo(x2, y2)
        ctx!.stroke()
        return true
      })

      ctx.globalAlpha = 1

      if (sparksRef.current.length > 0) {
        rafId = requestAnimationFrame(draw)
      } else {
        rafId = 0
      }
    }

    const handleClick = (e: MouseEvent) => {
      const now = performance.now()
      for (let i = 0; i < sparkCount; i++) {
        sparksRef.current.push({
          x: e.clientX,
          y: e.clientY,
          angle: (2 * Math.PI * i) / sparkCount,
          startTime: now,
        })
      }
      if (!rafId) {
        rafId = requestAnimationFrame(draw)
      }
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('click', handleClick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('click', handleClick)
    }
  }, [theme, sparkSize, sparkRadius, sparkCount, duration, prefersReducedMotion])

  return (
    <>
      {!prefersReducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 h-full w-full"
        />
      )}
      {children}
    </>
  )
}
