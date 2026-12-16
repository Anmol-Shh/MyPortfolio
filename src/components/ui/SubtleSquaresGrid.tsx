import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import type { Theme } from '../../types'

interface SubtleSquaresGridProps {
  theme?: Theme
  squareSize?: number
}

interface TwinkleCell {
  col: number
  row: number
  phase: number
  speed: number
}

/**
 * React Bits-inspired interactive subtle square grid for the Hero backdrop.
 * Gently highlights the hovered cell and subtly breathes a handful of ambient cells.
 */
export function SubtleSquaresGrid({ theme = 'light', squareSize = 48 }: SubtleSquaresGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const hoveredRef = useRef<{ col: number; row: number } | null>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let ctx: CanvasRenderingContext2D | null = null
    try {
      ctx = canvas.getContext('2d')
    } catch {
      return
    }
    if (!ctx) return

    const isDark = theme === 'dark'
    const lineColor = isDark ? 'rgba(245, 244, 240, 0.045)' : 'rgba(17, 17, 16, 0.045)'
    const hoverFill = isDark ? 'rgba(96, 165, 250, 0.08)' : 'rgba(29, 78, 216, 0.05)'
    const twinkleColor = isDark ? 'rgba(96, 165, 250, ' : 'rgba(29, 78, 216, '

    let width = 0
    let height = 0
    let cols = 0
    let rows = 0
    let twinkles: TwinkleCell[] = []
    let rafId = 0

    const setup = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)

      cols = Math.ceil(width / squareSize) + 1
      rows = Math.ceil(height / squareSize) + 1

      // Keep only a sparse handful of ambient cells
      const cellCount = Math.min(10, Math.max(4, Math.floor((cols * rows) / 28)))
      twinkles = Array.from({ length: cellCount }, () => ({
        col: Math.floor(Math.random() * cols),
        row: Math.floor(Math.random() * rows),
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.01,
      }))
    }

    const draw = () => {
      if (!ctx) return
      ctx.clearRect(0, 0, width, height)

      // Ambient twinkling squares
      if (!prefersReducedMotion) {
        for (const cell of twinkles) {
          cell.phase += cell.speed
          const alpha = ((Math.sin(cell.phase) + 1) / 2) * (isDark ? 0.045 : 0.032)
          ctx.fillStyle = `${twinkleColor}${alpha.toFixed(4)})`
          ctx.fillRect(cell.col * squareSize, cell.row * squareSize, squareSize, squareSize)
        }
      }

      // Hovered cell highlight
      if (hoveredRef.current && !prefersReducedMotion) {
        const { col, row } = hoveredRef.current
        ctx.fillStyle = hoverFill
        ctx.fillRect(col * squareSize, row * squareSize, squareSize, squareSize)
      }

      // Crisp 1px grid lines
      ctx.strokeStyle = lineColor
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let x = 0; x <= width; x += squareSize) {
        ctx.moveTo(x + 0.5, 0)
        ctx.lineTo(x + 0.5, height)
      }
      for (let y = 0; y <= height; y += squareSize) {
        ctx.moveTo(0, y + 0.5)
        ctx.lineTo(width, y + 0.5)
      }
      ctx.stroke()

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw)
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        hoveredRef.current = {
          col: Math.floor(x / squareSize),
          row: Math.floor(y / squareSize),
        }
      } else {
        hoveredRef.current = null
      }
    }

    const handleMouseLeave = () => {
      hoveredRef.current = null
    }

    setup()
    draw()

    window.addEventListener('resize', setup)
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', setup)
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [theme, squareSize, prefersReducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{
        maskImage: 'radial-gradient(ellipse 80% 70% at 50% 38%, #000 35%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 38%, #000 35%, transparent 100%)',
      }}
    />
  )
}
