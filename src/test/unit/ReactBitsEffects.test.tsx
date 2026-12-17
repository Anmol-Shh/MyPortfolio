import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ClickSpark } from '../../components/ui/ClickSpark'
import { Magnet } from '../../components/ui/Magnet'
import { DecryptedText } from '../../components/ui/DecryptedText'
import { WordReveal } from '../../components/ui/WordReveal'

describe('React Bits-inspired editorial animations', () => {
  it('ClickSpark renders children and click canvas safely', () => {
    const { container } = render(
      <ClickSpark theme="light">
        <button type="button">Click target</button>
      </ClickSpark>,
    )

    expect(screen.getByRole('button', { name: /click target/i })).toBeInTheDocument()
    const canvas = container.querySelector('canvas')
    expect(canvas).toBeInTheDocument()
    expect(canvas).toHaveAttribute('aria-hidden', 'true')
  })

  it('Magnet wraps interactive controls and handles pointer movement', () => {
    const { container } = render(
      <Magnet>
        <a href="#projects">Explore</a>
      </Magnet>,
    )

    const wrapper = container.firstChild as HTMLElement
    fireEvent.mouseEnter(wrapper)
    fireEvent.mouseMove(wrapper, { clientX: 25, clientY: 10 })
    fireEvent.mouseLeave(wrapper)
    expect(screen.getByRole('link', { name: /explore/i })).toBeInTheDocument()
  })

  it('DecryptedText renders exact label at rest and responds to hover', () => {
    render(<DecryptedText text="Selected Work" />)
    const el = screen.getByLabelText('Selected Work')
    expect(el).toHaveTextContent('Selected Work')
    fireEvent.mouseEnter(el)
    expect(el).toBeInTheDocument()
  })

  it('WordReveal renders heading text cleanly', () => {
    render(<WordReveal text="Technical Stack" />)
    expect(screen.getByRole('heading', { name: /technical stack/i })).toBeInTheDocument()
  })
})
