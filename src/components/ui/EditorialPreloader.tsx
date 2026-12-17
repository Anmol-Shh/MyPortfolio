import { useEffect, useRef, useState, useCallback } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface EditorialPreloaderProps {
  onComplete: () => void
}

const PROGRESS_DURATION_MS = 1150
const EXIT_DELAY_MS = 90
const EXIT_TRANSITION_MS = 420
const MAX_DISPLAY_MS = 2300

/**
 * Refined Minimal Editorial curtain preloader.
 * - Theme-aware surface (#FAFAF8 light / #0C0C0B dark)
 * - Non-blocking: does not lock page scroll and can be dismissed on click or Escape
 * - Respects prefers-reduced-motion by completing immediately
 */
export function EditorialPreloader({ onComplete }: EditorialPreloaderProps) {
  const prefersReducedMotion = useReducedMotion()
  const [progress, setProgress] = useState(0)
  const [isExiting, setIsExiting] = useState(false)
  const completedRef = useRef(false)

  const finish = useCallback(() => {
    if (completedRef.current) return
    completedRef.current = true
    onComplete()
  }, [onComplete])

  const triggerExit = useCallback(() => {
    if (completedRef.current) return
    setIsExiting(true)
    window.setTimeout(finish, EXIT_TRANSITION_MS)
  }, [finish])

  useEffect(() => {
    if (prefersReducedMotion) {
      finish()
      return
    }

    let rafId = 0
    let exitTimer = 0
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const t = Math.min(1, elapsed / PROGRESS_DURATION_MS)
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))

      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        exitTimer = window.setTimeout(triggerExit, EXIT_DELAY_MS)
      }
    }

    rafId = requestAnimationFrame(tick)

    const maxTimer = window.setTimeout(finish, MAX_DISPLAY_MS)

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        triggerExit()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      cancelAnimationFrame(rafId)
      window.clearTimeout(exitTimer)
      window.clearTimeout(maxTimer)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [prefersReducedMotion, finish, triggerExit])

  if (prefersReducedMotion) {
    return null
  }

  return (
    <div
      role="status"
      aria-label="Opening portfolio"
      aria-live="polite"
      onClick={triggerExit}
      className="fixed inset-0 z-[100] flex min-h-[100dvh] cursor-pointer flex-col items-center justify-between bg-[#FAFAF8] px-4 py-8 text-[#111110] transition-transform duration-[420ms] ease-[cubic-bezier(0.76,0,0.24,1)] sm:px-6 sm:py-10 dark:bg-[#0C0C0B] dark:text-[#F5F4F0]"
      style={{
        transform: isExiting ? 'translateY(-100%)' : 'translateY(0)',
      }}
    >
      {/* Top index metadata */}
      <div className="flex w-full max-w-5xl items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#87857E] dark:text-[#73716A]">
        <span>Anmol Sharma</span>
        <span>Portfolio · 2026</span>
      </div>

      {/* Center editorial lockup + hairline progress bar */}
      <div className="flex w-full max-w-sm flex-col items-center text-center">
        <p className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          Anmol{' '}
          <span className="font-serif font-normal italic text-[#575651] dark:text-[#A3A19A]">
            Sharma
          </span>
        </p>

        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#87857E] dark:text-[#73716A]">
          Software Developer
        </p>

        {/* Razor-thin hairline progress rule */}
        <div className="mt-8 w-56 sm:w-64">
          <div className="h-px w-full overflow-hidden bg-[#E6E4DD] dark:bg-[#262623]">
            <div
              className="h-full origin-left bg-[#1D4ED8] transition-transform duration-75 ease-out dark:bg-[#60A5FA]"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>

          <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] tabular-nums text-[#87857E] dark:text-[#73716A]">
            <span>Loading</span>
            <span>{String(progress).padStart(2, '0')}%</span>
          </div>
        </div>
      </div>

      {/* Subtle skip hint */}
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#87857E] dark:text-[#73716A]">
        Click or press Esc to skip
      </p>
    </div>
  )
}
