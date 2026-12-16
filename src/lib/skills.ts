import type { SkillCategory } from '../types'

export const MONO_SKILL_TOKENS = {
  dark: {
    border: 'border-[#262623]',
    bg: 'bg-[#141413]',
    text: 'text-[#E5E3DC]',
    hoverBorder: 'hover:border-[#42423C]',
    hoverBg: 'hover:bg-[#1B1B19]',
    glow: 'none',
  },
  light: {
    border: 'border-[#E6E4DD]',
    bg: 'bg-white',
    text: 'text-[#111110]',
    hoverBorder: 'hover:border-[#C5C2B8]',
    hoverBg: 'hover:bg-[#F3F2EE]',
    glow: 'none',
  },
}

export const CATEGORY_COLORS: Record<
  SkillCategory,
  {
    dark: typeof MONO_SKILL_TOKENS.dark
    light: typeof MONO_SKILL_TOKENS.light
  }
> = {
  languages: MONO_SKILL_TOKENS,
  backend: MONO_SKILL_TOKENS,
  tools: MONO_SKILL_TOKENS,
  'core-cs': MONO_SKILL_TOKENS,
}

/** Pure helper — exported for property-based testing. */
export function filterByCategory(
  skills: Array<{ name: string; icon?: string; category: SkillCategory }>,
  category: SkillCategory,
) {
  return skills.filter((s) => s.category === category)
}
