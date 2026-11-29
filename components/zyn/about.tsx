import { Sparkles, Eye, Users } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const features = [
  {
    number: '01',
    title: 'Innovation',
    body: 'Exploring new possibilities in decentralized technology.',
    icon: Sparkles,
  },
  {
    number: '02',
    title: 'Transparency',
    body: 'A commitment to clear communication and responsible development.',
    icon: Eye,
  },
  {
    number: '03',
    title: 'Community',
    body: 'A vision shaped by collaboration and shared ideas.',
    icon: Users,
  },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <SectionHeading
            id="about-title"
            index="01"
            eyebrow="About ZYN"
            title={
              <>
                Beyond digital.
                <br />
                <span className="italic text-gold">Beyond expectations.</span>
              </>
            }
          />
          <Reveal delay={150}>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              ZYN is an independent conceptual project exploring the intersection of blockchain technology, digital
              infrastructure, and community-driven innovation.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-px bg-gold/10 md:grid-cols-3">
          {features.map(({ number, title, body, icon: Icon }, i) => (
            <Reveal key={number} delay={i * 120} className="h-full">
              <article className="group relative flex h-full flex-col gap-16 overflow-hidden bg-ink p-10 transition-colors duration-700 hover:bg-onyx">
                <div
                  aria-hidden="true"
                  className="absolute -right-24 -top-24 size-56 rounded-full bg-gold/0 blur-3xl transition-colors duration-700 group-hover:bg-gold/10"
                />
                <div className="flex items-start justify-between">
                  <span className="font-display text-xs tracking-[0.3em] text-gold-dark">{number}</span>
                  <span className="flex size-14 items-center justify-center rounded-full border border-gold/25 text-gold transition-all duration-700 group-hover:rotate-45 group-hover:border-gold">
                    <Icon className="size-5 transition-transform duration-700 group-hover:-rotate-45" strokeWidth={1.25} aria-hidden="true" />
                  </span>
                </div>
                <div className="flex flex-col gap-4">
                  <h3 className="font-serif text-4xl font-light uppercase tracking-wide text-ivory">{title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{body}</p>
                </div>
                <span className="absolute bottom-0 left-0 h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
