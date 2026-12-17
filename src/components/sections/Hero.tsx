import { useEffect, useRef } from 'react'
import { createHeroEntranceTimeline } from '../../lib/animations'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { SubtleSquaresGrid } from '../ui/SubtleSquaresGrid'
import { Magnet } from '../ui/Magnet'
import { portfolioData } from '../../data/portfolio'
import type { Theme } from '../../types'

interface HeroProps {
  theme?: Theme
}

/**
 * Editorial hero section: clean left-aligned typography, quiet architectural grid
 * with subtle ambient wash, crisp CTAs, and engineering proof metrics.
 */
export function Hero({ theme }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const { name, tagline, availability, location, resumeUrl, heroHighlights, contact } = portfolioData

  useEffect(() => {
    if (prefersReducedMotion) return
    const tl = createHeroEntranceTimeline(containerRef)
    tl.play()
    return () => { tl.kill() }
  }, [prefersReducedMotion])

  const handleScrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="hero"
      aria-label="Hero section"
      data-theme={theme}
      className="relative overflow-hidden bg-[#FAFAF8] pt-24 pb-14 text-[#111110] sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 dark:bg-[#0C0C0B] dark:text-[#F5F4F0]"
    >
      {/* Subtle interactive architectural squares grid & ambient wash */}
      <SubtleSquaresGrid theme={theme} />
      <div
        aria-hidden="true"
        className="animate-ambient-drift pointer-events-none absolute -top-20 right-[4%] h-[240px] w-[240px] rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.06)_0%,transparent_70%)] sm:-top-24 sm:right-[8%] sm:h-[420px] sm:w-[420px] dark:bg-[radial-gradient(circle,rgba(96,165,250,0.07)_0%,transparent_70%)]"
      />

      <div
        ref={containerRef}
        className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6"
      >
        {/* Editorial status bar */}
        <div className="hero-animate mb-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#575651] sm:mb-8 sm:gap-x-4 sm:text-xs dark:text-[#A3A19A]">
          <span className="inline-flex items-center gap-2">
            <span
              className="animate-quiet-pulse h-2 w-2 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400"
              aria-hidden="true"
            />
            {availability}
          </span>
          <span aria-hidden="true" className="text-[#D6D3CB] dark:text-[#2C2B28]">/</span>
          <span>{location}</span>
        </div>

        {/* Display headline */}
        <h1 className="hero-animate text-[2.5rem] font-semibold tracking-[-0.035em] leading-[1.06] text-[#111110] sm:text-7xl sm:leading-[1.03] lg:text-[5.25rem] dark:text-[#F5F4F0]">
          {name}
          <span className="mt-2 block font-serif text-[1.6rem] font-normal italic leading-[1.18] tracking-[-0.01em] text-[#575651] sm:text-5xl sm:leading-[1.1] dark:text-[#A3A19A]">
            Software Developer — Backend &amp; Scalable Systems
          </span>
        </h1>

        {/* Concise positioning copy */}
        <p className="hero-animate mt-6 max-w-2xl text-[15px] leading-relaxed text-[#575651] sm:mt-8 sm:text-lg dark:text-[#A3A19A]">
          {tagline}
        </p>

        {/* Actions & external profiles */}
        <div className="hero-animate mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <div className="grid grid-cols-1 gap-3 xs:grid-cols-2 sm:flex sm:items-center sm:gap-4">
            <Magnet strength={0.14} className="w-full sm:w-auto">
              <a
                href="#projects"
                onClick={handleScrollToProjects}
                className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#111110] px-5 py-2.5 text-sm font-medium text-[#FAFAF8] transition-colors duration-150 hover:bg-[#2A2A27] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF8] sm:w-auto sm:px-6 dark:bg-[#F5F4F0] dark:text-[#0C0C0B] dark:hover:bg-[#E2E0D8] dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#0C0C0B]"
              >
                View Selected Work
                <svg
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </Magnet>

            <Magnet strength={0.14} className="w-full sm:w-auto">
              <a
                href={resumeUrl}
                download="Anmol_Sharma_Resume.pdf"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[#D6D3CB] bg-white px-5 py-2.5 text-sm font-medium text-[#111110] transition-colors duration-150 hover:border-[#87857E] hover:bg-[#F3F2EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF8] sm:w-auto sm:px-6 dark:border-[#2C2B28] dark:bg-[#141413] dark:text-[#F5F4F0] dark:hover:border-[#575651] dark:hover:bg-[#1B1B19] dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#0C0C0B]"
              >
                Download Resume
              </a>
            </Magnet>
          </div>

          <div className="flex items-center gap-5 sm:ml-4">
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-[#575651] underline decoration-[#D6D3CB] underline-offset-4 transition-colors hover:text-[#111110] hover:decoration-[#111110] dark:text-[#A3A19A] dark:decoration-[#2C2B28] dark:hover:text-[#F5F4F0] dark:hover:decoration-[#F5F4F0]"
            >
              GitHub
              <span aria-hidden="true" className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </a>
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-[#575651] underline decoration-[#D6D3CB] underline-offset-4 transition-colors hover:text-[#111110] hover:decoration-[#111110] dark:text-[#A3A19A] dark:decoration-[#2C2B28] dark:hover:text-[#F5F4F0] dark:hover:decoration-[#F5F4F0]"
            >
              LinkedIn
              <span aria-hidden="true" className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </a>
          </div>
        </div>

        {/* Factual engineering proof strip */}
        <dl className="hero-animate mt-12 grid grid-cols-1 divide-y divide-[#E6E4DD] border-t border-[#E6E4DD] pt-2 sm:mt-16 sm:grid-cols-3 sm:divide-y-0 sm:divide-x sm:pt-8 dark:divide-[#262623] dark:border-[#262623]">
          {heroHighlights.map((item) => (
            <div
              key={item.metric}
              className="py-4 first:pt-4 last:pb-0 sm:px-6 sm:py-0 sm:first:pl-0 sm:last:pr-0"
            >
              <dt className="font-mono text-2xl font-medium tracking-tight tabular-nums text-[#111110] sm:text-3xl dark:text-[#F5F4F0]">
                {item.metric}
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[#575651] dark:text-[#A3A19A]">
                {item.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
