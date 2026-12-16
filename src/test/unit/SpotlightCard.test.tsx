import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { SpotlightCard } from '../../components/ui/SpotlightCard'
import { SubtleSquaresGrid } from '../../components/ui/SubtleSquaresGrid'

describe('SpotlightCard', () => {
  it('renders children and responds to pointer hover without errors', () => {
    const { container } = render(
      <SpotlightCard className="p-5">
        <p>Scalable Systems</p>
      </SpotlightCard>,
    )

    expect(screen.getByText('Scalable Systems')).toBeInTheDocument()
    const card = container.firstChild as HTMLElement
    fireEvent.mouseEnter(card)
    fireEvent.mouseMove(card, { clientX: 40, clientY: 20 })
    fireEvent.mouseLeave(card)
    expect(card).toHaveClass('overflow-hidden')
  })
})

describe('SubtleSquaresGrid', () => {
  it('renders a non-interactive canvas backdrop safely in jsdom', () => {
    const { container } = render(<SubtleSquaresGrid theme="light" />)
    const canvas = container.querySelector('canvas')
    expect(canvas).toBeInTheDocument()
    expect(canvas).toHaveAttribute('aria-hidden', 'true')
    expect(canvas).toHaveClass('pointer-events-none')
  })
})
