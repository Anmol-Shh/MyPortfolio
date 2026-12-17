import { useRef, useEffect } from 'react'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { createTimelineDrawTimeline } from '../../lib/animations'
import { SectionLabel } from '../ui/SectionLabel'
import { WordReveal } from '../ui/WordReveal'
import { portfolioData } from '../../data/portfolio'
import type { ExperienceRole } from '../../types'

interface ExperienceRowProps {
  role: ExperienceRole
}

function CurrentBadge() {
  return (
    <span
      className="mt-2 inline-flex items-center gap-1.5 rounded border border-emerald-700/25 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-emerald-300"
      aria-label="Current role"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
      Current
    </span>
  )
}

function ExperienceRow({ role }: ExperienceRowProps) {
  const isCurrent = role.period.includes('Current') || role.period.includes('Present')

  return (
    <article
      className="timeline-card grid gap-5 py-7 sm:gap-6 sm:py-10 md:grid-cols-12 md:gap-10"
      aria-label={`${role.title} at ${role.company}`}
      data-company={role.company}
      data-title={role.title}
      data-period={role.period}
      data-location={role.location}
    >
      {/* Left metadata column */}
      <div className="md:col-span-4">
        <div className="flex flex-wrap items-center justify-between gap-2 md:block">
          <p className="font-mono text-xs tabular-nums text-[#87857E] dark:text-[#73716A]">
            {role.period}
          </p>
          <div className="md:hidden">{isCurrent && <CurrentBadge />}</div>
        </div>
        <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-[#111110] sm:mt-2 dark:text-[#F5F4F0]">
          {role.company}
        </h3>
        <p className="mt-0.5 text-sm text-[#575651] dark:text-[#A3A19A]">
          {role.location}
        </p>
        <div className="hidden md:block">{isCurrent && <CurrentBadge />}</div>
      </div>

      {/* Right role & achievements column */}
      <div className="md:col-span-8">
        <h4 className="text-xl font-semibold tracking-tight text-[#111110] dark:text-[#F5F4F0]">
          {role.title}
        </h4>
        <ul className="mt-4 space-y-2.5" role="list" aria-label="Key achievements">
          {role.achievements.map((achievement, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-[15px] leading-relaxed text-[#575651] dark:text-[#A3A19A]"
            >
              <span
                aria-hidden="true"
                className="mt-2.5 h-px w-3 shrink-0 bg-[#87857E] dark:bg-[#73716A]"
              />
              <span>{achievement}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

/**
 * Chronological editorial experience list in reverse-chronological order.
 */
export function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 })
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return
    if (isVisible && containerRef.current) {
      const tl = createTimelineDrawTimeline(containerRef)
      tl.play()
      return () => { tl.kill() }
    }
  }, [isVisible, prefersReducedMotion])

  const { experience } = portfolioData

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-label="Work experience"
      className="border-t border-[#E6E4DD] bg-[#FAFAF8] py-14 sm:py-24 lg:py-28 dark:border-[#262623] dark:bg-[#0C0C0B]"
    >
      <div ref={containerRef} className="mx-auto max-w-5xl px-4 sm:px-6">
        <div>
          <SectionLabel number="03" title="Experience" />
        </div>

        <div className="mb-8 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <WordReveal
            text="Work History"
            className="text-2xl font-semibold tracking-[-0.025em] text-[#111110] sm:text-4xl dark:text-[#F5F4F0]"
          />
          <p className="max-w-md text-sm leading-relaxed text-[#575651] dark:text-[#A3A19A]">
            Backend architecture, distributed queue throughput, and SQL performance in production.
          </p>
        </div>

        <div className="divide-y divide-[#E6E4DD] border-y border-[#E6E4DD] dark:divide-[#262623] dark:border-[#262623]">
          {experience.map((role) => (
            <ExperienceRow key={role.company} role={role} />
          ))}
        </div>
      </div>
    </section>
  )
}
