// ─── Skill ───────────────────────────────────────────────────────────────────

export type SkillCategory = 'languages' | 'backend' | 'tools' | 'core-cs'

export interface Skill {
  name: string
  icon?: string // Devicon class
  category: SkillCategory
}

// ─── Education ───────────────────────────────────────────────────────────────

export interface Education {
  institution: string
  degree: string
  period: string
  grade: string
  location?: string
}

// ─── Experience ──────────────────────────────────────────────────────────────

export interface ExperienceRole {
  company: string
  title: string
  period: string
  location: string
  achievements: string[]
}

// ─── Projects ────────────────────────────────────────────────────────────────

export interface TechTag {
  name: string
  category: 'language' | 'framework' | 'tool' | 'cloud'
}

export interface Project {
  id: string
  name: string
  subtitle?: string
  period?: string
  focus?: string
  description: string
  highlights?: string[]
  architecture?: string[]
  techStack: TechTag[]
  githubUrl: string
  liveUrl?: string
  featured: boolean
}

// ─── Contact ─────────────────────────────────────────────────────────────────

export interface ContactInfo {
  email: string
  phone: string
  linkedinUrl: string
  githubUrl: string
}

// ─── Portfolio Data ───────────────────────────────────────────────────────────

export interface HeroHighlight {
  metric: string
  label: string
}

export interface EngineeringHighlight {
  title: string
  description: string
}

export interface PortfolioData {
  name: string
  title: string
  tagline: string
  location: string
  availability: string
  resumeUrl: string
  heroHighlights: HeroHighlight[]
  about: {
    bio: string[]
    photoUrl: string
    education: Education[]
  }
  skills: Skill[]
  problemSolvingStats: string
  engineeringHighlights: EngineeringHighlight[]
  experience: ExperienceRole[]
  projects: Project[]
  contact: ContactInfo
}

// ─── Theme ───────────────────────────────────────────────────────────────────

export type Theme = 'dark' | 'light'

export interface ThemeState {
  theme: Theme
  toggle: () => void
}

// ─── Animation ───────────────────────────────────────────────────────────────

export interface SectionAnimationConfig {
  sectionId: string
  trigger: string
  start: string
  staggerDelay: number
}

// ─── Contact Form ─────────────────────────────────────────────────────────────

export interface ContactFormState {
  name: string
  email: string
  message: string
}

export interface ContactFormStatus {
  type: 'idle' | 'submitting' | 'success' | 'error'
  message?: string
}
