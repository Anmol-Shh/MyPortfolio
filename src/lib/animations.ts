import type { RefObject } from 'react'
import gsap from 'gsap'

// ============================================================================
// Animation Configuration Constants
// ============================================================================

export const ANIMATION_DURATION = {
  instant: 0,
  fast: 150,
  normal: 300,
  medium: 600,
  slow: 800,
  verySlow: 1200,
} as const

export const ANIMATION_EASING = {
  easeOut: 'cubic-bezier(0.33, 1, 0.68, 1)',
  easeIn: 'cubic-bezier(0.32, 0, 0.67, 0)',
  easeInOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
  spring: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  power2Out: 'power2.out',
  power3Out: 'power3.out',
  power2InOut: 'power2.inOut',
} as const

export const STAGGER_DELAY = {
  fast: 60,
  normal: 100,
  medium: 150,
  slow: 200,
} as const

export const PERFORMANCE_BUDGET = {
  maxFrameTime: 16.67,
  targetFPS: 60,
  maxAnimations: 10,
  maxParticles: 100,
} as const

// ============================================================================
// Shadow Depth Hierarchy
// ============================================================================

export const SHADOW_DEPTH = {
  none: 'none',
  sm: '0 1px 2px rgba(0, 0, 0, 0.04)',
  md: '0 4px 12px rgba(0, 0, 0, 0.05)',
  lg: '0 10px 20px rgba(0, 0, 0, 0.06)',
  xl: '0 20px 25px rgba(0, 0, 0, 0.08)',
  '2xl': '0 25px 50px rgba(0, 0, 0, 0.12)',
} as const

// Kept for backward compatibility with animation constant unit tests
export const GLOW_SHADOW = {
  violet: {
    sm: '0 0 10px rgba(29, 78, 216, 0.12)',
    md: '0 0 20px rgba(29, 78, 216, 0.18)',
    lg: '0 0 30px rgba(29, 78, 216, 0.24)',
  },
  purple: {
    sm: '0 0 10px rgba(17, 17, 16, 0.12)',
    md: '0 0 20px rgba(17, 17, 16, 0.18)',
    lg: '0 0 30px rgba(17, 17, 16, 0.24)',
  },
  pink: {
    sm: '0 0 10px rgba(87, 86, 81, 0.12)',
    md: '0 0 20px rgba(87, 86, 81, 0.18)',
    lg: '0 0 30px rgba(87, 86, 81, 0.24)',
  },
} as const

// ============================================================================
// Restrained Editorial Micro-Interactions
// ============================================================================

export const microInteractions = {
  button: {
    rest: { scale: 1, y: 0 },
    hover: { scale: 1.01, y: -1 },
    tap: { scale: 0.99, y: 0 },
  },
  link: {
    rest: { x: 0 },
    hover: { x: 0 },
    tap: { scale: 0.99 },
  },
  card: {
    rest: { y: 0, scale: 1 },
    hover: { y: -2, scale: 1 },
    tap: { scale: 0.99 },
  },
  badge: {
    rest: { y: 0, scale: 1, rotate: 0 },
    hover: { y: -1, scale: 1, rotate: 0 },
    tap: { scale: 0.98 },
  },
  icon: {
    rest: { scale: 1, rotate: 0 },
    hover: { scale: 1.05, rotate: 0 },
    tap: { scale: 0.95 },
  },
} as const

export const microTransitions = {
  fast: {
    duration: ANIMATION_DURATION.fast / 1000,
    ease: 'easeOut',
  },
  normal: {
    duration: ANIMATION_DURATION.normal / 1000,
    ease: 'easeOut',
  },
  spring: {
    type: 'spring' as const,
    stiffness: 320,
    damping: 26,
  },
} as const

// ============================================================================
// Utility Functions
// ============================================================================

export function calculateStaggerDelay(index: number, baseDelay: number): number {
  return index * baseDelay
}

export function getAnimationConfig(options: { prefersReducedMotion: boolean }): {
  duration: number
  shouldAnimate: boolean
} {
  if (options.prefersReducedMotion) {
    return { duration: 0, shouldAnimate: false }
  }
  return { duration: ANIMATION_DURATION.normal, shouldAnimate: true }
}

function applyFallback(container: Element): void {
  const elements = container.querySelectorAll<HTMLElement>('*')
  if (container instanceof HTMLElement) {
    Object.assign(container.style, { opacity: '1', transform: 'none' })
  }
  elements.forEach((el) => {
    Object.assign(el.style, { opacity: '1', transform: 'none' })
  })
}

export function createPreloaderTimeline(
  containerRef: RefObject<Element | null>,
): gsap.core.Timeline {
  const tl = gsap.timeline({ paused: true })
  if (!containerRef.current) return tl
  return tl
}

export function createHeroEntranceTimeline(
  containerRef: RefObject<Element | null>,
): gsap.core.Timeline {
  const tl = gsap.timeline({ paused: true })

  try {
    const container = containerRef.current
    if (!container) return tl

    const elements = container.querySelectorAll('.hero-animate')
    if (elements.length === 0) return tl

    gsap.set(elements, { opacity: 0, y: 18 })
    tl.to(elements, {
      opacity: 1,
      y: 0,
      duration: 0.55,
      stagger: 0.08,
      ease: 'power2.out',
    })
  } catch {
    if (containerRef.current) applyFallback(containerRef.current)
  }

  return tl
}

export function createSectionRevealTimeline(
  containerRef: RefObject<Element | null>,
  staggerDelay = 0.08,
): gsap.core.Timeline {
  const tl = gsap.timeline({ paused: true })

  try {
    const container = containerRef.current
    if (!container) return tl

    const elements = container.querySelectorAll('.reveal-animate')
    if (elements.length === 0) return tl

    gsap.set(elements, { opacity: 0, y: 16 })
    tl.to(elements, {
      opacity: 1,
      y: 0,
      duration: 0.45,
      stagger: staggerDelay,
      ease: 'power2.out',
    })
  } catch {
    if (containerRef.current) applyFallback(containerRef.current)
  }

  return tl
}

export function createTimelineDrawTimeline(
  containerRef: RefObject<Element | null>,
): gsap.core.Timeline {
  const tl = gsap.timeline({ paused: true })

  try {
    const container = containerRef.current
    if (!container) return tl

    const cards = container.querySelectorAll('.timeline-card')
    if (cards.length > 0) {
      gsap.set(cards, { opacity: 0, y: 16 })
      tl.to(cards, {
        opacity: 1,
        y: 0,
        duration: 0.45,
        stagger: 0.1,
        ease: ANIMATION_EASING.power2Out,
      })
    }
  } catch {
    if (containerRef.current) applyFallback(containerRef.current)
  }

  return tl
}
