import { useRef, useState, type ReactNode } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface MagnetProps {
  children: ReactNode
  strength?: number
  className?: string
}

/**
 * React Bits-inspired subtle magnetic wrapper for desktop mouse interactions.
 * Ignores touch pointers so mobile taps stay crisp without offset jitter.
 */
export function Magnet({ children, strength = 0.16, className = '' }: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [isActive, setIsActive] = useState(false)

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    setOffset({
      x: (e.clientX - centerX) * strength,
      y: (e.clientY - centerY) * strength,
    })
  }

  return (
    <div
      ref={ref}
      onPointerEnter={(e) => {
        if (!prefersReducedMotion && e.pointerType === 'mouse') setIsActive(true)
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        setIsActive(false)
        setOffset({ x: 0, y: 0 })
      }}
      className={className}
      style={{
        transform: prefersReducedMotion ? undefined : `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: isActive
          ? 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)'
          : 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {children}
    </div>
  )
}
