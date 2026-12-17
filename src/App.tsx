import { useEffect, useState } from 'react'
import { useTheme } from './hooks/useTheme'
import { useActiveSection } from './hooks/useActiveSection'
import { Navbar, NAV_ITEMS } from './components/layout/Navbar'
import { ScrollProgressIndicator } from './components/layout/ScrollProgressIndicator'
import { SectionRail } from './components/layout/SectionRail'
import { EditorialPreloader } from './components/ui/EditorialPreloader'
import { ClickSpark } from './components/ui/ClickSpark'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Skills } from './components/sections/Skills'
import { Experience } from './components/sections/Experience'
import { Projects } from './components/sections/Projects'
import { Contact } from './components/sections/Contact'
import { portfolioData } from './data/portfolio'

function formatIndiaTime(date: Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date)
}

/**
 * Root application component.
 * Minimal Editorial layout with subtle navigation rail and live local time metadata.
 */
function App() {
  const { theme, toggle } = useTheme()
  const activeSection = useActiveSection()
  const { contact, resumeUrl } = portfolioData
  const [istTime, setIstTime] = useState(() => formatIndiaTime(new Date()))
  const [introDone, setIntroDone] = useState(false)

  useEffect(() => {
    const id = setInterval(() => {
      setIstTime(formatIndiaTime(new Date()))
    }, 30_000)
    return () => clearInterval(id)
  }, [])

  return (
    <ClickSpark theme={theme}>
      <div className="min-h-screen bg-[#FAFAF8] text-[#111110] transition-colors duration-200 dark:bg-[#0C0C0B] dark:text-[#F5F4F0]">
      {!introDone && <EditorialPreloader onComplete={() => setIntroDone(true)} />}

      <ScrollProgressIndicator />

      <Navbar
        items={NAV_ITEMS}
        activeSection={activeSection}
        onThemeToggle={toggle}
        theme={theme}
      />

      <SectionRail items={NAV_ITEMS} activeSection={activeSection} />

      <main id="main-content">
        <Hero theme={theme} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <footer className="border-t border-[#E6E4DD] bg-[#FAFAF8] py-8 sm:py-10 dark:border-[#262623] dark:bg-[#0C0C0B]">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#87857E] dark:text-[#73716A]">
            <span>© {new Date().getFullYear()} Anmol Sharma</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Gurugram, IN · {istTime} IST</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[#575651] sm:gap-6 dark:text-[#A3A19A]">
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#111110] dark:hover:text-[#F5F4F0]"
            >
              GitHub ↗
            </a>
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#111110] dark:hover:text-[#F5F4F0]"
            >
              LinkedIn ↗
            </a>
            <a
              href={resumeUrl}
              download="Anmol_Sharma_Resume.pdf"
              className="transition-colors hover:text-[#111110] dark:hover:text-[#F5F4F0]"
            >
              Resume ↓
            </a>
            <a
              href="#hero"
              className="transition-colors hover:text-[#111110] dark:hover:text-[#F5F4F0]"
            >
              Top ↑
            </a>
          </div>
        </div>
      </footer>
      </div>
    </ClickSpark>
  )
}

export default App
