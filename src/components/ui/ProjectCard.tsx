import type { Project } from '../../types'
import { SpotlightCard } from './SpotlightCard'

interface ProjectCardProps {
  project: Project
  featured?: boolean
  index?: number
}

/**
 * Minimal editorial project case-study card wrapped in subtle SpotlightCard interaction.
 * Emphasizes clear architectural details, verified stack tags, and direct links.
 */
export function ProjectCard({ project, featured = false, index }: ProjectCardProps) {
  const hasArchitecture = Boolean(project.architecture && project.architecture.length > 0)
  const indexLabel = typeof index === 'number' ? `0${index + 1}` : null

  return (
    <SpotlightCard className={featured ? 'col-span-full' : ''}>
      <article
        className="group"
        data-project-id={project.id}
        data-project-name={project.name}
      >
      <div
        className={`p-5 sm:p-8 ${
          featured && hasArchitecture ? 'grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-start lg:gap-10' : ''
        }`}
      >
        {/* Main project case study */}
        <div className={featured && hasArchitecture ? 'lg:col-span-7' : ''}>
          {/* Top metadata */}
          <div className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs">
            {indexLabel && (
              <span className="tabular-nums text-[#87857E] dark:text-[#73716A]">
                {indexLabel}
              </span>
            )}
            {featured && (
              <span className="font-medium uppercase tracking-[0.14em] text-[#1D4ED8] dark:text-[#60A5FA]">
                Featured Project
              </span>
            )}
            {project.period && (
              <>
                <span aria-hidden="true" className="text-[#D6D3CB] dark:text-[#2C2B28]">·</span>
                <span className="tabular-nums text-[#87857E] dark:text-[#73716A]">
                  {project.period}
                </span>
              </>
            )}
          </div>

          {/* Title + responsive action buttons */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
            <div>
              <h3
                className={`font-semibold tracking-tight text-[#111110] dark:text-[#F5F4F0] ${
                  featured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                }`}
              >
                {project.name}
              </h3>
              {project.subtitle && (
                <p className="mt-1 font-serif text-base italic text-[#575651] sm:text-lg dark:text-[#A3A19A]">
                  {project.subtitle}
                </p>
              )}
              {project.focus && (
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#1D4ED8] sm:tracking-[0.12em] dark:text-[#60A5FA]">
                  {project.focus}
                </p>
              )}
            </div>

            {/* External links */}
            <div className="flex shrink-0 items-center gap-2.5">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.name} on GitHub (opens in new tab)`}
                className="group/link inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#E6E4DD] bg-[#FAFAF8] px-3.5 py-1.5 text-xs font-medium text-[#111110] transition-colors hover:border-[#87857E] hover:bg-[#F3F2EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:border-[#262623] dark:bg-[#0C0C0B] dark:text-[#F5F4F0] dark:hover:border-[#575651] dark:hover:bg-[#1B1B19] dark:focus-visible:ring-[#60A5FA]"
              >
                GitHub
                <span aria-hidden="true" className="inline-block transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">↗</span>
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.name} live demo (opens in new tab)`}
                  className="group/link inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[#111110] px-3.5 py-1.5 text-xs font-medium text-[#FAFAF8] transition-colors hover:bg-[#2A2A27] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:bg-[#F5F4F0] dark:text-[#0C0C0B] dark:hover:bg-[#E2E0D8] dark:focus-visible:ring-[#60A5FA]"
                >
                  Live Demo
                  <span aria-hidden="true" className="inline-block transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">↗</span>
                </a>
              )}
            </div>
          </div>

          {/* Overview */}
          <p className="mt-4 text-[15px] leading-relaxed text-[#575651] dark:text-[#A3A19A]">
            {project.description}
          </p>

          {/* Engineering highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <ul className="mt-5 space-y-2 border-t border-[#E6E4DD] pt-4 dark:border-[#262623]" role="list">
              {project.highlights.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#575651] dark:text-[#A3A19A]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#1D4ED8] dark:bg-[#60A5FA]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Stack list */}
          <ul
            className="mt-6 flex flex-wrap gap-2"
            role="list"
            aria-label={`Technologies used in ${project.name}`}
          >
            {project.techStack.map((tag, tagIdx) => (
              <li
                key={`${tag.name}-${tagIdx}`}
                className="rounded border border-[#E6E4DD] bg-[#FAFAF8] px-2.5 py-1 font-mono text-xs text-[#575651] dark:border-[#262623] dark:bg-[#0C0C0B] dark:text-[#A3A19A]"
              >
                {tag.name}
              </li>
            ))}
          </ul>
        </div>

        {/* Architectural pipeline panel for featured projects */}
        {featured && hasArchitecture && (
          <div
            aria-label={`${project.name} architecture overview`}
            className="rounded-md border border-[#E6E4DD] bg-[#FAFAF8] p-4 sm:p-5 lg:col-span-5 dark:border-[#262623] dark:bg-[#0C0C0B]"
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#87857E] dark:text-[#73716A]">
                System Layers
              </p>
              <span className="animate-quiet-pulse h-1.5 w-1.5 rounded-full bg-[#1D4ED8] dark:bg-[#60A5FA]" aria-hidden="true" />
            </div>
            <div className="relative pl-4">
              {/* Quiet vertical connector with traveling signal dot */}
              <div
                aria-hidden="true"
                className="absolute bottom-3 left-1 top-3 w-px bg-[#E6E4DD] dark:bg-[#262623]"
              >
                <span className="animate-layer-flow absolute -left-[2.5px] h-1.5 w-1.5 rounded-full bg-[#1D4ED8] dark:bg-[#60A5FA]" />
              </div>

              <ol className="space-y-3">
                {project.architecture!.map((layer, layerIdx) => (
                  <li
                    key={layer}
                    className="flex items-center justify-between rounded border border-[#E6E4DD] bg-white px-3.5 py-2.5 text-xs transition-colors duration-150 hover:border-[#C5C2B8] dark:border-[#262623] dark:bg-[#141413] dark:hover:border-[#3F3F39]"
                  >
                    <span className="font-medium text-[#111110] dark:text-[#F5F4F0]">
                      {layer}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-[#87857E] dark:text-[#73716A]">
                      0{layerIdx + 1}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </div>
      </article>
    </SpotlightCard>
  )
}
