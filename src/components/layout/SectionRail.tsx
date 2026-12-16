import type { NavItem } from './Navbar'

interface SectionRailProps {
  items: NavItem[]
  activeSection: string
}

/**
 * Minimal desktop-only editorial section index fixed on the right margin.
 * Highlights the active section with an expanding hairline tick and reveals labels on hover.
 */
export function SectionRail({ items, activeSection }: SectionRailProps) {
  const handleJump = (sectionId: string) => {
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <nav
      aria-label="Section index"
      className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 xl:block"
    >
      <ul className="flex flex-col items-end gap-2.5" role="list">
        {items.map((item, idx) => {
          const isActive = activeSection === item.sectionId
          return (
            <li key={item.sectionId}>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleJump(item.sectionId)
                }}
                aria-label={`Jump to ${item.label} section`}
                aria-current={isActive ? 'location' : undefined}
                className="group flex items-center gap-2.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
              >
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.14em] transition-all duration-200 ${
                    isActive
                      ? 'translate-x-0 text-[#111110] opacity-100 dark:text-[#F5F4F0]'
                      : 'translate-x-1 text-[#87857E] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 dark:text-[#73716A]'
                  }`}
                >
                  0{idx} · {item.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`block h-px transition-all duration-200 ${
                    isActive
                      ? 'w-7 bg-[#1D4ED8] dark:bg-[#60A5FA]'
                      : 'w-3.5 bg-[#D6D3CB] group-hover:w-5 group-hover:bg-[#575651] dark:bg-[#2C2B28] dark:group-hover:bg-[#A3A19A]'
                  }`}
                />
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
