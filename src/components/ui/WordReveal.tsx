import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface WordRevealProps {
  text: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p'
  staggerDelay?: number
}

/**
 * React Bits BlurText-inspired editorial heading reveal.
 * Smoothly brings each word from soft blur and 8px offset into crisp focus once on view.
 */
export function WordReveal({
  text,
  className = '',
  as: Tag = 'h2',
  staggerDelay = 0.045,
}: WordRevealProps) {
  const ref = useRef<HTMLElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const hasIO = typeof IntersectionObserver !== 'undefined'
  const isVisible = useIntersectionObserver(ref, { threshold: 0.25 })
  const shouldShow = prefersReducedMotion || !hasIO || isVisible
  const words = text.split(' ')

  if (prefersReducedMotion || !hasIO) {
    return (
      <Tag ref={ref as React.RefObject<HTMLHeadingElement>} className={className}>
        {text}
      </Tag>
    )
  }

  return (
    <Tag
      ref={ref as React.RefObject<HTMLHeadingElement>}
      className={className}
      aria-label={text}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block">
          <motion.span
            aria-hidden="true"
            className="inline-block will-change-[transform,filter,opacity]"
            initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
            animate={
              shouldShow
                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                : { opacity: 0, y: 8, filter: 'blur(6px)' }
            }
            transition={{
              duration: 0.38,
              delay: idx * staggerDelay,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
          {idx < words.length - 1 && <span aria-hidden="true">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  )
}
