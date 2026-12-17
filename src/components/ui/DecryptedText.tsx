import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

interface DecryptedTextProps {
  text: string
  className?: string
}

/**
 * React Bits-inspired hover-only DecryptedText micro-interaction.
 * Renders the clean final text at rest and runs a brief sequential reveal on hover.
 */
export function DecryptedText({ text, className = '' }: DecryptedTextProps) {
  const [hoverText, setHoverText] = useState<string | null>(null)
  const prefersReducedMotion = useReducedMotion()
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current)
    }
  }, [])

  const triggerDecrypt = () => {
    if (prefersReducedMotion) return
    if (timerRef.current !== null) window.clearInterval(timerRef.current)

    let iteration = 0
    timerRef.current = window.setInterval(() => {
      iteration += 0.5
      setHoverText(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ' || char === '·' || char === '/') return char
            if (idx < iteration) return text[idx]
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          })
          .join(''),
      )

      if (iteration >= text.length) {
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current)
          timerRef.current = null
        }
        setHoverText(null)
      }
    }, 28)
  }

  return (
    <span
      onMouseEnter={triggerDecrypt}
      className={className}
      aria-label={text}
    >
      {hoverText ?? text}
    </span>
  )
}
