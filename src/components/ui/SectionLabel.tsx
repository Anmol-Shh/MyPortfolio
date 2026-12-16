interface SectionLabelProps {
  number: string
  title: string
}

/**
 * Editorial monospace index + section label with hairline separator.
 */
export function SectionLabel({ number, title }: SectionLabelProps) {
  return (
    <div
      aria-hidden="true"
      className="mb-3 flex items-center gap-3"
    >
      <span className="font-mono text-xs font-medium tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
        {number}
      </span>
      <span className="h-px w-6 bg-[#D6D3CB] dark:bg-[#2C2B28]" />
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#87857E] dark:text-[#73716A]">
        {title}
      </span>
    </div>
  )
}
