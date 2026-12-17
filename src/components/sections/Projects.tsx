import { useRef, useEffect } from 'react'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { createSectionRevealTimeline } from '../../lib/animations'
import { SectionLabel } from '../ui/SectionLabel'
import { WordReveal } from '../ui/WordReveal'
import { ProjectCard } from '../ui/ProjectCard'
import { portfolioData } from '../../data/portfolio'

/**
 * Selected work section featuring editorial case-study cards.
 */
export function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 })
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return
    if (isVisible && containerRef.current) {
      const tl = createSectionRevealTimeline(containerRef, 0.1)
      tl.play()
      return () => { tl.kill() }
    }
  }, [isVisible, prefersReducedMotion])

  const { projects } = portfolioData
  const featuredProjects = projects.filter((p) => p.featured)
  const regularProjects = projects.filter((p) => !p.featured)

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-label="Featured projects"
      className="border-t border-[#E6E4DD] bg-[#FAFAF8] py-14 sm:py-24 lg:py-28 dark:border-[#262623] dark:bg-[#0C0C0B]"
    >
      <div ref={containerRef} className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="reveal-animate">
          <SectionLabel number="04" title="Selected Work" />
        </div>

        <div className="reveal-animate mb-8 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <WordReveal
            text="Projects"
            className="text-2xl font-semibold tracking-[-0.025em] text-[#111110] sm:text-4xl dark:text-[#F5F4F0]"
          />
          <p className="max-w-md text-sm leading-relaxed text-[#575651] dark:text-[#A3A19A]">
            Systems focused on role-based access control, signed cloud media pipelines, and content-based retrieval.
          </p>
        </div>

        <div className="space-y-6">
          {featuredProjects.length > 0 && (
            <div className="reveal-animate space-y-6">
              {featuredProjects.map((project, idx) => (
                <ProjectCard key={project.id} project={project} featured index={idx} />
              ))}
            </div>
          )}

          {regularProjects.length > 0 && (
            <div
              className={`reveal-animate grid gap-6 ${
                regularProjects.length === 1 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
              }`}
            >
              {regularProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={featuredProjects.length + idx}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
