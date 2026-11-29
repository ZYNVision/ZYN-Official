import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './reveal'
import { ConceptBadge, SectionHeading } from './section-heading'

const articles = [
  {
    category: 'Vision',
    title: 'The Vision Behind ZYN',
    excerpt: 'Why a luxury-minded, transparency-first approach could reshape how people perceive digital infrastructure.',
    read: '4 min read',
  },
  {
    category: 'Research',
    title: 'Exploring Blockchain Architecture',
    excerpt: 'An introductory look at consensus, data structures, and the trade-offs any network design must face.',
    read: '6 min read',
  },
  {
    category: 'Principles',
    title: 'Building a Transparent Digital Future',
    excerpt: 'How clear communication and honest disclosure can become a foundation rather than an afterthought.',
    read: '5 min read',
  },
]

export function Updates() {
  return (
    <section id="updates" aria-labelledby="updates-title" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            id="updates-title"
            index="07"
            eyebrow="Journal"
            title={
              <>
                The latest <span className="italic text-gold">from ZYN.</span>
              </>
            }
          />
          <Reveal delay={100}>
            <ConceptBadge>Sample editorial content</ConceptBadge>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {articles.map((article, i) => (
            <Reveal key={article.title} delay={i * 120} className="h-full">
              <article className="group relative flex h-full flex-col border border-gold/10 bg-onyx transition-colors duration-500 hover:border-gold/40">
                <div aria-hidden="true" className="relative aspect-[16/10] overflow-hidden border-b border-gold/10 bg-ink">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(235,203,139,0.22),transparent_60%)] transition-transform duration-1000 group-hover:scale-125" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-serif text-8xl font-light italic text-gold/25 transition-colors duration-700 group-hover:text-gold/50">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <span className="absolute left-5 top-5 font-display text-[10px] uppercase tracking-[0.3em] text-gold">
                    {article.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-4 p-8">
                  <p className="font-display text-[10px] uppercase tracking-[0.3em] text-ivory/40">
                    Sample · {article.read}
                  </p>
                  <h3 className="font-serif text-3xl font-light leading-tight text-ivory">{article.title}</h3>
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
                  <p className="flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.3em] text-gold-dark">
                    Full article coming later
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
