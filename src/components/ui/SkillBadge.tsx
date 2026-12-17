import type { SkillCategory, Theme } from '../../types'

interface SkillBadgeProps {
  name: string
  icon?: string
  category: SkillCategory
  theme?: Theme
}

/**
 * Clean minimal editorial skill tag with optional muted Devicon glyph.
 * Uses Tailwind dark: classes directly so theme changes always sync immediately.
 */
export function SkillBadge({ name, icon, category }: SkillBadgeProps) {
  return (
    <div
      data-testid="skill-badge"
      className={[
        'skill-badge',
        `skill-badge--${category}`,
        'inline-flex cursor-default items-center gap-2 rounded-md border px-3 py-1.5 sm:gap-2.5 sm:px-3.5 sm:py-2',
        'border-[#E6E4DD] bg-white text-[#111110] transition-colors duration-150',
        'hover:border-[#C5C2B8] hover:bg-[#F3F2EE]',
        'dark:border-[#262623] dark:bg-[#141413] dark:text-[#E5E3DC]',
        'dark:hover:border-[#42423C] dark:hover:bg-[#1B1B19]',
      ].join(' ')}
    >
      {icon && (
        <i
          className={`${icon} text-base text-[#575651] dark:text-[#A3A19A]`}
          aria-hidden="true"
          title={name}
        />
      )}
      <span className="text-sm font-medium tracking-tight">{name}</span>
    </div>
  )
}
