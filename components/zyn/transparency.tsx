import { PieChart, Route, BadgeX, FlaskConical } from 'lucide-react'
import { conceptualDisclosure } from '@/lib/site'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const points = [
  { icon: PieChart, title: 'Tokenomics are hypothetical', body: 'Allocation figures are illustrative examples and are subject to change at any time.' },
  { icon: Route, title: 'Roadmap phases are proposals', body: 'Phases describe intentions, not commitments, and carry no dates or guarantees.' },
  { icon: BadgeX, title: 'No financial returns promised', body: 'Nothing on this site is an offer, investment advice, or a promise of profit.' },
  {
    icon: FlaskConical,
    title: 'Independent validation required',
    body: 'Any future technical development would require independent research, audits, and validation.',
  },
]

export function Transparency() {
  return (
    <section
      id="transparency"
      aria-labelledby="transparency-title"
      className="relative border-y border-gold/10 bg-onyx py-28 md:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          id="transparency-title"
          index="06"
          eyebrow="Transparency & Risk"
          align="center"
          title={
            <>
              Built on <span className="italic text-gold">transparency.</span>
            </>
          }
        />

        <Reveal delay={100} className="mx-auto mt-16 max-w-4xl">
          <figure className="relative border-y border-gold/30 px-2 py-12 text-center md:px-12">
            <span aria-hidden="true" className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-gold" />
            <figcaption className="mb-6 font-display text-[10px] uppercase tracking-[0.4em] text-gold">Disclosure</figcaption>
            <blockquote className="text-balance font-serif text-2xl font-light leading-snug text-ivory md:text-4xl">
              {conceptualDisclosure}
            </blockquote>
            <span aria-hidden="true" className="absolute bottom-0 left-1/2 size-3 -translate-x-1/2 translate-y-1/2 rotate-45 bg-gold" />
          </figure>
        </Reveal>

        <div className="mt-20 grid gap-px bg-gold/10 sm:grid-cols-2 lg:grid-cols-4">
          {points.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 100} className="h-full">
              <div className="flex h-full flex-col gap-6 bg-onyx p-8">
                <Icon className="size-6 text-gold" strokeWidth={1.25} aria-hidden="true" />
                <h3 className="font-display text-sm uppercase tracking-[0.15em] text-ivory">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
