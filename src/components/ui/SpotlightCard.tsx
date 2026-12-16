import { useRef, useState, type ReactNode } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
}

/**
 * React Bits-inspired SpotlightCard adapted for Minimal Editorial surfaces.
 * Renders a restrained cursor-tracking radial highlight without neon glow.
 */
export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        if (!prefersReducedMotion) setOpacity(1)
      }}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden rounded-lg border border-[#E6E4DD] bg-white transition-colors duration-200 hover:border-[#C5C2B8] dark:border-[#262623] dark:bg-[#141413] dark:hover:border-[#3F3F39] ${className}`}
    >
      {/* Subtle light-mode spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 dark:hidden"
        style={{
          opacity,
          background: `radial-gradient(360px circle at ${position.x}px ${position.y}px, rgba(29, 78, 216, 0.06), transparent 65%)`,
        }}
      />
      {/* Subtle dark-mode spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px hidden transition-opacity duration-300 dark:block"
        style={{
          opacity,
          background: `radial-gradient(360px circle at ${position.x}px ${position.y}px, rgba(96, 165, 250, 0.09), transparent 65%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
