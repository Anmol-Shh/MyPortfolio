import { useRef, useEffect } from 'react'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { createSectionRevealTimeline } from '../../lib/animations'
import { SkillBadge } from '../ui/SkillBadge'
import { SpotlightCard } from '../ui/SpotlightCard'
import { filterByCategory } from '../../lib/skills'
import { SectionLabel } from '../ui/SectionLabel'
import { WordReveal } from '../ui/WordReveal'
import { portfolioData } from '../../data/portfolio'
import type { SkillCategory } from '../../types'

const CATEGORY_LABELS: Record<SkillCategory, string> = {
  languages: 'Languages',
  backend: 'Backend & Queues',
  tools: 'Tools & Infrastructure',
  'core-cs': 'Core CS',
}

/**
 * Editorial technical matrix grouped cleanly into hairline-separated rows,
 * followed by SpotlightCard achievements and problem-solving highlights.
 */
export function Skills() {
  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 })
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return
    if (isVisible && containerRef.current) {
      const tl = createSectionRevealTimeline(containerRef, 0.06)
      tl.play()
      return () => { tl.kill() }
    }
  }, [isVisible, prefersReducedMotion])

  const { skills, engineeringHighlights } = portfolioData
  const categories: SkillCategory[] = ['languages', 'backend', 'tools', 'core-cs']

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-label="Technical skills"
      className="border-t border-[#E6E4DD] bg-[#FAFAF8] py-14 sm:py-24 lg:py-28 dark:border-[#262623] dark:bg-[#0C0C0B]"
    >
      <div ref={containerRef} className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="reveal-animate">
          <SectionLabel number="02" title="Capabilities" />
        </div>

        <div className="reveal-animate mb-10 sm:mb-14">
          <WordReveal
            text="Technical Stack"
            className="text-2xl font-semibold tracking-[-0.025em] text-[#111110] sm:text-4xl dark:text-[#F5F4F0]"
          />
        </div>

        {/* Hairline specification grid */}
        <div className="reveal-animate divide-y divide-[#E6E4DD] border-y border-[#E6E4DD] dark:divide-[#262623] dark:border-[#262623]">
          {categories.map((category, idx) => {
            const categorySkills = filterByCategory(skills, category)
            if (categorySkills.length === 0) return null

            return (
              <div
                key={category}
                className="grid gap-3 py-5 sm:gap-4 sm:py-7 md:grid-cols-12 md:items-start md:gap-8"
              >
                <div className="flex items-baseline gap-3 md:col-span-4">
                  <span className="font-mono text-xs tabular-nums text-[#87857E] dark:text-[#73716A]">
                    0{idx + 1}
                  </span>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#111110] dark:text-[#F5F4F0]">
                    {CATEGORY_LABELS[category]}
                  </h3>
                </div>

                <ul
                  className="flex flex-wrap gap-2.5 md:col-span-8"
                  role="list"
                  aria-label={`${CATEGORY_LABELS[category]} skills`}
                >
                  {categorySkills.map((skill) => (
                    <li key={skill.name} className="list-none">
                      <SkillBadge
                        name={skill.name}
                        icon={skill.icon}
                        category={skill.category}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* Achievements & Problem Solving Spotlight grid */}
        <div className="reveal-animate mt-12">
          <h3 className="mb-5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#87857E] dark:text-[#73716A]">
            Achievements &amp; Problem Solving
          </h3>
          <div
            className="grid gap-4 sm:grid-cols-2"
            role="note"
            aria-label="Problem solving statistics"
          >
            {engineeringHighlights.map((item) => (
              <SpotlightCard key={item.title} className="p-4 sm:p-5">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#1D4ED8] dark:text-[#60A5FA]">
                  {item.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#575651] dark:text-[#A3A19A]">
                  {item.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
