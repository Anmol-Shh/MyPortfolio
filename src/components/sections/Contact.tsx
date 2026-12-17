import { useRef, useEffect, useState } from 'react'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { createSectionRevealTimeline } from '../../lib/animations'
import { SectionLabel } from '../ui/SectionLabel'
import { WordReveal } from '../ui/WordReveal'
import { ContactForm } from '../ui/ContactForm'
import { portfolioData } from '../../data/portfolio'

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 })
  const prefersReducedMotion = useReducedMotion()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion) return
    if (isVisible && containerRef.current) {
      const tl = createSectionRevealTimeline(containerRef, 0.08)
      tl.play()
      return () => { tl.kill() }
    }
  }, [isVisible, prefersReducedMotion])

  const { contact } = portfolioData

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unavailable — link remains directly clickable
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-label="Contact Anmol Sharma"
      className="border-t border-[#E6E4DD] bg-[#FAFAF8] py-14 sm:py-24 lg:py-28 dark:border-[#262623] dark:bg-[#0C0C0B]"
    >
      <div ref={containerRef} className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="reveal-animate">
          <SectionLabel number="05" title="Contact" />
        </div>

        <div className="reveal-animate mb-4">
          <WordReveal
            text="Get in Touch"
            className="text-2xl font-semibold tracking-[-0.025em] text-[#111110] sm:text-4xl dark:text-[#F5F4F0]"
          />
        </div>

        <p className="reveal-animate mb-8 max-w-xl text-base leading-relaxed text-[#575651] sm:mb-12 dark:text-[#A3A19A]">
          Available for backend and full-stack software engineering roles. Share a brief note below or reach out directly by email or phone.
        </p>

        <div className="grid gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Direct contact details */}
          <div className="reveal-animate space-y-8 lg:col-span-5">
            <dl className="divide-y divide-[#E6E4DD] border-y border-[#E6E4DD] dark:divide-[#262623] dark:border-[#262623]">
              <div className="py-4">
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-[#87857E] dark:text-[#73716A]">
                  Email
                </dt>
                <dd className="mt-1 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#111110] underline decoration-[#D6D3CB] underline-offset-4 transition-colors hover:text-[#1D4ED8] hover:decoration-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:text-[#F5F4F0] dark:decoration-[#2C2B28] dark:hover:text-[#60A5FA] dark:hover:decoration-[#60A5FA] dark:focus-visible:ring-[#60A5FA]"
                  >
                    {contact.email}
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
                    className="inline-flex min-h-[44px] items-center rounded border border-[#E6E4DD] bg-white px-2.5 py-1 font-mono text-[11px] text-[#575651] transition-colors hover:border-[#87857E] hover:text-[#111110] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:border-[#262623] dark:bg-[#141413] dark:text-[#A3A19A] dark:hover:border-[#575651] dark:hover:text-[#F5F4F0] dark:focus-visible:ring-[#60A5FA]"
                  >
                    {copied ? 'Copied ✓' : 'Copy'}
                  </button>
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-[#87857E] dark:text-[#73716A]">
                  Phone
                </dt>
                <dd className="mt-1">
                  <a
                    href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}
                    className="inline-flex min-h-[44px] items-center font-mono text-sm tabular-nums text-[#111110] underline decoration-[#D6D3CB] underline-offset-4 transition-colors hover:text-[#1D4ED8] hover:decoration-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:text-[#F5F4F0] dark:decoration-[#2C2B28] dark:hover:text-[#60A5FA] dark:hover:decoration-[#60A5FA] dark:focus-visible:ring-[#60A5FA]"
                  >
                    {contact.phone}
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-[#87857E] dark:text-[#73716A]">
                  Profiles
                </dt>
                <dd className="mt-2 flex flex-wrap gap-3">
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Anmol Sharma on LinkedIn (opens in new tab)"
                    className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#E6E4DD] bg-white px-4 py-2 text-sm font-medium text-[#111110] transition-colors hover:border-[#87857E] hover:bg-[#F3F2EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:border-[#262623] dark:bg-[#141413] dark:text-[#F5F4F0] dark:hover:border-[#575651] dark:hover:bg-[#1B1B19] dark:focus-visible:ring-[#60A5FA]"
                  >
                    LinkedIn <span aria-hidden="true" className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                  </a>

                  <a
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Anmol Sharma on GitHub (opens in new tab)"
                    className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#E6E4DD] bg-white px-4 py-2 text-sm font-medium text-[#111110] transition-colors hover:border-[#87857E] hover:bg-[#F3F2EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:border-[#262623] dark:bg-[#141413] dark:text-[#F5F4F0] dark:hover:border-[#575651] dark:hover:bg-[#1B1B19] dark:focus-visible:ring-[#60A5FA]"
                  >
                    GitHub <span aria-hidden="true" className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Contact form card */}
          <div className="reveal-animate rounded-lg border border-[#E6E4DD] bg-white p-4 sm:p-8 lg:col-span-7 dark:border-[#262623] dark:bg-[#141413]">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
