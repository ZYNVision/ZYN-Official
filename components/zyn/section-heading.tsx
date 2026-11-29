import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

type SectionHeadingProps = {
  index: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  id?: string
}

export function SectionHeading({ index, eyebrow, title, description, align = 'left', id }: SectionHeadingProps) {
  return (
    <Reveal className={cn('flex flex-col gap-6', align === 'center' && 'items-center text-center')}>
      <p className="flex items-center gap-4 font-display text-[11px] uppercase tracking-[0.4em] text-gold">
        <span className="text-gold-dark">{index}</span>
        <span className="h-px w-10 bg-gold/50" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="max-w-4xl text-balance font-serif text-5xl font-light leading-[0.95] tracking-tight text-ivory md:text-7xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p>
      ) : null}
    </Reveal>
  )
}

export function ConceptBadge({ children = 'Conceptual', className }: { children?: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-gold/30 px-3 py-1 font-display text-[10px] uppercase tracking-[0.25em] text-gold',
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
      {children}
    </span>
  )
}
