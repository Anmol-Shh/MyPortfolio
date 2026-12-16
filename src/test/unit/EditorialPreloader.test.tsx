import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { EditorialPreloader } from '../../components/ui/EditorialPreloader'

expect.extend(toHaveNoViolations)

describe('EditorialPreloader', () => {
  beforeEach(() => {
    document.body.style.overflow = ''
    vi.useFakeTimers()
  })

  afterEach(() => {
    document.body.style.overflow = ''
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('renders editorial curtain without locking body scroll', () => {
    render(<EditorialPreloader onComplete={vi.fn()} />)
    expect(screen.getByRole('status', { name: /opening portfolio/i })).toBeInTheDocument()
    expect(document.body.style.overflow).toBe('')
  })

  it('dismisses early when clicked', () => {
    const onComplete = vi.fn()
    render(<EditorialPreloader onComplete={onComplete} />)

    fireEvent.click(screen.getByRole('status', { name: /opening portfolio/i }))
    act(() => {
      vi.advanceTimersByTime(450)
    })

    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it('dismisses early when Escape key is pressed', () => {
    const onComplete = vi.fn()
    render(<EditorialPreloader onComplete={onComplete} />)

    fireEvent.keyDown(window, { key: 'Escape' })
    act(() => {
      vi.advanceTimersByTime(450)
    })

    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it('completes automatically within MAX_DISPLAY_MS', () => {
    const onComplete = vi.fn()
    render(<EditorialPreloader onComplete={onComplete} />)

    act(() => {
      vi.advanceTimersByTime(2300)
    })

    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it('bypasses immediately when prefers-reduced-motion is enabled', () => {
    const originalMatchMedia = window.matchMedia
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: () => ({
        matches: true,
        media: '(prefers-reduced-motion: reduce)',
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }),
    })

    const onComplete = vi.fn()
    const { container } = render(<EditorialPreloader onComplete={onComplete} />)

    expect(container.firstChild).toBeNull()
    expect(onComplete).toHaveBeenCalledTimes(1)

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: originalMatchMedia,
    })
  })

  it('has zero accessibility violations in light and dark themes', async () => {
    vi.useRealTimers()
    const { container, rerender } = render(<EditorialPreloader onComplete={vi.fn()} />)
    expect(await axe(container)).toHaveNoViolations()

    document.documentElement.classList.add('dark')
    rerender(<EditorialPreloader onComplete={vi.fn()} />)
    expect(await axe(container)).toHaveNoViolations()
    document.documentElement.classList.remove('dark')
  })
})
