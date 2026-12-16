interface WordRevealProps {
  text: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p'
  staggerDelay?: number
}

/**
 * Clean editorial heading wrapper — renders immediate legible typography
 * without hiding headings behind clip masks or sluggish word-by-word stagger.
 */
export function WordReveal({
  text,
  className = '',
  as: Tag = 'h2',
}: WordRevealProps) {
  return (
    <Tag className={className}>
      {text}
    </Tag>
  )
}
