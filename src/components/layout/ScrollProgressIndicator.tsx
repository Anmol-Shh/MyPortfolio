import { useScrollProgress } from '../../hooks/useScrollProgress'

/**
 * Thin editorial scroll progress indicator along the top edge.
 */
export function ScrollProgressIndicator() {
  const progress = useScrollProgress()

  return (
    <div
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuenow={Math.round(progress * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
      className="fixed top-0 left-0 z-50 h-[2px] bg-[#1D4ED8] transition-[width] duration-100 ease-out dark:bg-[#60A5FA]"
      style={{ width: `${progress * 100}%` }}
    />
  )
}
