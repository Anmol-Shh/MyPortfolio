import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { Hero } from '../../components/sections/Hero'
import { SectionRail } from '../../components/layout/SectionRail'
import { NAV_ITEMS } from '../../components/layout/Navbar'
import App from '../../App'
import { portfolioData } from '../../data/portfolio'

expect.extend(toHaveNoViolations)

vi.mock('../../lib/animations', () => ({
  createHeroEntranceTimeline: () => ({ play: vi.fn(), kill: vi.fn() }),
  createSectionRevealTimeline: () => ({ play: vi.fn(), kill: vi.fn() }),
  createTimelineDrawTimeline: () => ({ play: vi.fn(), kill: vi.fn() }),
}))

describe('Editorial Hero, SectionRail & App Integration', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders hero heading, tagline, and engineering proof metrics without blocking overlays', () => {
    render(<Hero theme="light" />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(portfolioData.name)
    expect(screen.getByText(portfolioData.tagline)).toBeInTheDocument()

    portfolioData.heroHighlights.forEach((item) => {
      expect(screen.getByText(item.metric)).toBeInTheDocument()
    })
  })

  it('renders resume download link and external profile links', () => {
    render(<Hero theme="dark" />)

    const resumeLink = screen.getByRole('link', { name: /download resume/i })
    expect(resumeLink).toHaveAttribute('href', portfolioData.resumeUrl)
    expect(resumeLink).toHaveAttribute('download')

    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', portfolioData.contact.githubUrl)
    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute('href', portfolioData.contact.linkedinUrl)
  })

  it('scrolls smoothly to projects when View Selected Work is clicked', () => {
    const projectsEl = document.createElement('section')
    projectsEl.id = 'projects'
    projectsEl.scrollIntoView = vi.fn()
    document.body.appendChild(projectsEl)

    render(<Hero theme="light" />)
    fireEvent.click(screen.getByRole('link', { name: /view selected work/i }))

    expect(projectsEl.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start',
    })

    document.body.removeChild(projectsEl)
  })

  it('renders SectionRail cleanly with zero accessibility violations', async () => {
    const { container } = render(<SectionRail items={NAV_ITEMS} activeSection="projects" />)
    expect(screen.getByRole('link', { name: /jump to projects section/i })).toHaveAttribute(
      'aria-current',
      'location',
    )
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('renders the full portfolio with non-blocking editorial preloader and IST clock', () => {
    render(<App />)

    expect(screen.getByRole('status', { name: /opening portfolio/i })).toBeInTheDocument()
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: /section index/i })).toBeInTheDocument()
    expect(screen.getByText(/Gurugram, IN · .* IST/i)).toBeInTheDocument()
  })
})
