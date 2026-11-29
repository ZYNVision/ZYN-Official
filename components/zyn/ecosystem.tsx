import { Network, ScanSearch, Vault, MessagesSquare } from 'lucide-react'
import { Reveal } from './reveal'
import { ConceptBadge, SectionHeading } from './section-heading'

const pillars = [
  {
    name: 'ZYN Network',
    status: 'Concept',
    body: 'A proposed network layer explored as a research subject — how a transparent, efficient digital infrastructure could be designed.',
    icon: Network,
  },
  {
    name: 'ZYN Explorer',
    status: 'Planned idea',
    body: 'An envisioned interface for reading and understanding on-chain information in a clear, human way. Not built or live.',
    icon: ScanSearch,
  },
  {
    name: 'ZYN Vault',
    status: 'Concept',
    body: 'A design study for how secure, self-custodied digital storage could look and feel. No custody service exists.',
    icon: Vault,
  },
  {
    name: 'ZYN Community',
    status: 'Planned idea',
    body: 'A future space for discussion, education, and feedback around the ZYN concept. Not yet established.',
    icon: MessagesSquare,
  },
]

export function Ecosystem() {
  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-title"
      className="relative overflow-hidden border-y border-gold/10 bg-onyx py-28 md:py-40"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(235,203,139,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(235,203,139,0.06)_1px,transparent_1px)] [background-size:80px_80px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          id="ecosystem-title"
          index="02"
          eyebrow="Ecosystem"
          title={
            <>
              The ZYN <span className="italic text-gold">Ecosystem.</span>
            </>
          }
          description="Four conceptual pillars that frame how ZYN thinks about digital infrastructure. None of these services are operational — they are ideas being explored."
        />

        <div className="mt-20 grid gap-6 sm:grid-cols-2">
          {pillars.map(({ name, status, body, icon: Icon }, i) => (
            <Reveal key={name} delay={(i % 2) * 120}>
              <article className="group relative flex h-full flex-col justify-between gap-12 overflow-hidden border border-gold/15 bg-ink/80 p-8 transition-all duration-700 hover:-translate-y-1 hover:border-gold/50 md:p-10">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(235,203,139,0.12),transparent_55%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="relative flex size-20 items-center justify-center">
                    <span className="absolute inset-0 rotate-45 border border-gold/30 transition-transform duration-1000 group-hover:rotate-[135deg]" aria-hidden="true" />
                    <span className="absolute inset-3 rotate-45 border border-gold/15" aria-hidden="true" />
                    <Icon className="relative size-7 text-gold" strokeWidth={1.1} aria-hidden="true" />
                  </div>
                  <ConceptBadge>{status}</ConceptBadge>
                </div>
                <div className="relative flex flex-col gap-4">
                  <p className="font-display text-[10px] uppercase tracking-[0.35em] text-gold-dark">
                    Pillar {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="font-serif text-4xl font-light text-ivory md:text-5xl">{name}</h3>
                  <p className="max-w-md leading-relaxed text-muted-foreground">{body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
