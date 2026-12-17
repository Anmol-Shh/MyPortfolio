import { useRef, useEffect, useState } from 'react'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { createSectionRevealTimeline } from '../../lib/animations'
import { SectionLabel } from '../ui/SectionLabel'
import { WordReveal } from '../ui/WordReveal'
import { portfolioData } from '../../data/portfolio'

const PLACEHOLDER_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='500' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%23f3f2ee'/%3E%3Ccircle cx='200' cy='190' r='64' fill='%23d6d3cb'/%3E%3Cellipse cx='200' cy='380' rx='110' ry='75' fill='%23d6d3cb'/%3E%3C/svg%3E"

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 })
  const [imgSrc, setImgSrc] = useState(portfolioData.about.photoUrl)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return
    if (isVisible && containerRef.current) {
      const tl = createSectionRevealTimeline(containerRef, 0.08)
      tl.play()
      return () => { tl.kill() }
    }
  }, [isVisible, prefersReducedMotion])

  const { about, resumeUrl } = portfolioData

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About Anmol Sharma"
      className="border-t border-[#E6E4DD] bg-[#FAFAF8] py-14 sm:py-24 lg:py-28 dark:border-[#262623] dark:bg-[#0C0C0B]"
    >
      <div ref={containerRef} className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="reveal-animate">
          <SectionLabel number="01" title="About" />
        </div>

        <div className="reveal-animate mb-10 sm:mb-14">
          <WordReveal
            text="Background & Education"
            className="text-2xl font-semibold tracking-[-0.025em] text-[#111110] sm:text-4xl dark:text-[#F5F4F0]"
          />
        </div>

        <div className="grid items-start gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Clean editorial portrait */}
          <figure className="reveal-animate mx-auto w-full max-w-[240px] sm:max-w-[280px] lg:col-span-4 lg:mx-0 lg:max-w-none">
            <div className="group overflow-hidden rounded-lg border border-[#E6E4DD] bg-[#F3F2EE] dark:border-[#262623] dark:bg-[#141413]">
              <img
                src={imgSrc}
                alt="Anmol Sharma — portrait"
                onError={() => setImgSrc(PLACEHOLDER_SVG)}
                width={400}
                height={500}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between font-mono text-xs text-[#87857E] dark:text-[#73716A]">
              <span>Anmol Sharma</span>
              <span>B.Tech CSE · 2024</span>
            </figcaption>
          </figure>

          {/* Narrative & Education */}
          <div className="space-y-10 lg:col-span-8">
            <div className="reveal-animate space-y-4">
              {about.bio.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-[1.75] text-[#575651] dark:text-[#A3A19A]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Education table */}
            <div className="reveal-animate border-t border-[#E6E4DD] pt-8 dark:border-[#262623]">
              <h3 className="mb-5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#87857E] dark:text-[#73716A]">
                Education
              </h3>
              <ul className="divide-y divide-[#E6E4DD] dark:divide-[#262623]" role="list">
                {about.education.map((edu) => (
                  <li
                    key={edu.institution}
                    className="flex flex-col justify-between gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline"
                  >
                    <div>
                      <p className="text-base font-medium text-[#111110] dark:text-[#F5F4F0]">
                        {edu.institution}
                      </p>
                      <p className="text-sm text-[#575651] dark:text-[#A3A19A]">
                        {edu.degree}
                        {edu.location ? ` · ${edu.location}` : ''}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-baseline gap-3 font-mono text-xs tabular-nums text-[#87857E] sm:flex-col sm:items-end sm:gap-0.5 dark:text-[#73716A]">
                      <span>{edu.period}</span>
                      {edu.grade && (
                        <span className="font-medium text-[#111110] dark:text-[#F5F4F0]">
                          {edu.grade}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal-animate pt-2">
              <a
                href={resumeUrl}
                download="Anmol_Sharma_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#1D4ED8] underline decoration-[#1D4ED8]/40 underline-offset-4 transition-colors hover:decoration-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:text-[#60A5FA] dark:decoration-[#60A5FA]/40 dark:hover:decoration-[#60A5FA] dark:focus-visible:ring-[#60A5FA]"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download full resume (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
