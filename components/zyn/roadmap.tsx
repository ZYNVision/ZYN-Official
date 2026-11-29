import { Reveal } from './reveal'
import { ConceptBadge, SectionHeading } from './section-heading'

const phases = [
  { number: '01', title: 'Foundation', items: ['Brand identity', 'Concept development', 'Website creation', 'Documentation'] },
  { number: '02', title: 'Research', items: ['Blockchain education', 'Technical research', 'Architecture exploration'] },
  { number: '03', title: 'Development', items: ['Educational prototypes', 'Network simulations', 'Ecosystem design'] },
  { number: '04', title: 'Future Vision', items: ['Further research', 'Community feedback', 'Long-term exploration'] },
]

export function Roadmap() {
  return (
    <section id="roadmap" aria-labelledby="roadmap-title" className="relative border-t border-gold/10 bg-onyx py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1fr_1.4fr] lg:px-10">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="roadmap-title"
            index="04"
            eyebrow="Roadmap"
            title={
              <>
                The road <span className="italic text-gold">ahead.</span>
              </>
            }
            description="Proposed phases, not confirmed milestones. No dates are attached — each phase depends on research, feedback, and independent validation."
          />
        </div>

        <ol className="relative flex flex-col">
          <span aria-hidden="true" className="absolute bottom-6 left-[19px] top-6 w-px bg-gradient-to-b from-gold via-gold/30 to-transparent" />
          {phases.map((phase, i) => (
            <Reveal as="li" key={phase.number} delay={i * 100} className="group relative pb-14 pl-16 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute left-0 top-1 flex size-10 items-center justify-center rounded-full border border-gold/40 bg-onyx transition-colors duration-500 group-hover:border-gold group-hover:bg-gold"
              >
                <span className="size-2 rounded-full bg-gold transition-colors duration-500 group-hover:bg-ink" />
              </span>
              <div className="flex flex-col gap-5 border border-gold/10 bg-ink/60 p-8 transition-colors duration-500 group-hover:border-gold/40">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-display text-[11px] uppercase tracking-[0.35em] text-gold">Phase {phase.number}</p>
                  <ConceptBadge>Proposed</ConceptBadge>
                </div>
                <h3 className="font-serif text-4xl font-light uppercase tracking-wide text-ivory">{phase.title}</h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {phase.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-muted-foreground">
                      <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold-dark" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
