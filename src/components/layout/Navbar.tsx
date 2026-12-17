import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ThemeToggle } from '../ui/ThemeToggle'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import type { Theme } from '../../types'

export interface NavItem {
  label: string
  href: string
  sectionId: string
}

interface NavbarProps {
  items: NavItem[]
  activeSection: string
  onThemeToggle: () => void
  theme: Theme
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#hero', sectionId: 'hero' },
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Skills', href: '#skills', sectionId: 'skills' },
  { label: 'Experience', href: '#experience', sectionId: 'experience' },
  { label: 'Projects', href: '#projects', sectionId: 'projects' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
]

export { NAV_ITEMS }

/**
 * Minimal editorial top navigation bar.
 * Displays clean section links, active underline indicator, theme toggle, and mobile drawer.
 */
export function Navbar({ items, activeSection, onThemeToggle, theme }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMobileOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isMobileOpen])

  const handleNavClick = (sectionId: string) => {
    setIsMobileOpen(false)
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        isScrolled || isMobileOpen
          ? 'border-b border-[#E6E4DD] bg-[#FAFAF8]/95 backdrop-blur-md dark:border-[#262623] dark:bg-[#0C0C0B]/95'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4"
        aria-label="Main navigation"
      >
        {/* Brand wordmark */}
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); handleNavClick('hero') }}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold tracking-tight text-[#111110] transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:text-[#F5F4F0] dark:focus-visible:ring-[#60A5FA]"
          aria-label="Anmol Sharma — back to top"
        >
          <span>Anmol Sharma</span>
          <span className="hidden font-mono text-xs font-normal text-[#87857E] sm:inline dark:text-[#73716A]">
            / SWE
          </span>
        </a>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-1 md:flex" role="list">
          {items.map((item) => {
            const isActive = activeSection === item.sectionId
            return (
              <li key={item.sectionId}>
                <a
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(item.sectionId) }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative inline-flex min-h-[44px] items-center px-3 text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                    isActive
                      ? 'font-medium text-[#111110] dark:text-[#F5F4F0]'
                      : 'font-normal text-[#575651] hover:text-[#111110] dark:text-[#A3A19A] dark:hover:text-[#F5F4F0]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.2, ease: 'easeOut' }}
                      className="absolute bottom-2 left-3 right-3 h-[1.5px] bg-[#1D4ED8] dark:bg-[#60A5FA]"
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Controls: theme toggle + mobile menu trigger */}
        <div className="flex items-center gap-1">
          <ThemeToggle theme={theme} onThemeToggle={onThemeToggle} />

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-md text-[#575651] transition-colors hover:bg-[#F3F2EE] hover:text-[#111110] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:text-[#A3A19A] dark:hover:bg-[#1B1B19] dark:hover:text-[#F5F4F0] dark:focus-visible:ring-[#60A5FA] md:hidden"
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMobileOpen((prev) => !prev)}
          >
            <span className="sr-only">{isMobileOpen ? 'Close menu' : 'Open menu'}</span>
            <motion.div
              animate={isMobileOpen ? 'open' : 'closed'}
              className="flex h-5 w-5 flex-col items-center justify-center gap-1.5"
            >
              <motion.span
                variants={{ open: { rotate: 45, y: 8 }, closed: { rotate: 0, y: 0 } }}
                transition={{ duration: 0.2 }}
                className="block h-[1.5px] w-5 bg-current"
              />
              <motion.span
                variants={{ open: { opacity: 0, scaleX: 0 }, closed: { opacity: 1, scaleX: 1 } }}
                transition={{ duration: 0.2 }}
                className="block h-[1.5px] w-5 bg-current"
              />
              <motion.span
                variants={{ open: { rotate: -45, y: -8 }, closed: { rotate: 0, y: 0 } }}
                transition={{ duration: 0.2 }}
                className="block h-[1.5px] w-5 bg-current"
              />
            </motion.div>
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            id="mobile-menu"
            ref={mobileMenuRef}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute inset-x-0 top-full z-30 h-[calc(100dvh-100%)] overflow-y-auto border-t border-[#E6E4DD] bg-[#FAFAF8] px-4 py-6 dark:border-[#262623] dark:bg-[#0C0C0B] md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <ul className="flex flex-col divide-y divide-[#E6E4DD] dark:divide-[#262623]" role="list">
              {items.map((item, idx) => {
                const isActive = activeSection === item.sectionId
                return (
                  <li key={item.sectionId}>
                    <a
                      href={item.href}
                      onClick={(e) => { e.preventDefault(); handleNavClick(item.sectionId) }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex min-h-[56px] items-center justify-between text-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                        isActive
                          ? 'font-semibold text-[#111110] dark:text-[#F5F4F0]'
                          : 'font-normal text-[#575651] hover:text-[#111110] dark:text-[#A3A19A] dark:hover:text-[#F5F4F0]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-[#87857E] dark:text-[#73716A]">
                        0{idx + 1}
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
