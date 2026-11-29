import Link from 'next/link'
import { ArrowRight, FileText } from 'lucide-react'
import { ZynMark } from './logo'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const chapters = ['Introduction', 'Principles', 'Conceptual Architecture', 'Ecosystem Concepts', 'Hypothetical Tokenomics', 'Risks & Limitations']

export function WhitepaperPreview() {
  return (
    <section id="whitepaper" aria-labelledby="whitepaper-title" className="relative overflow-hidden py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2 lg:px-10">
        <div className="flex flex-col gap-10">
          <SectionHeading
            id="whitepaper-title"
            index="05"
            eyebrow="Whitepaper"
            title={
              <>
                The ZYN <span className="italic text-gold">Whitepaper.</span>
              </>
            }
            description="Explore the ideas, principles, architecture, and long-term vision behind the ZYN concept."
          />
          <Reveal delay={100}>
            <ol className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {chapters.map((chapter, i) => (
                <li key={chapter} className="flex items-baseline gap-4 border-b border-gold/10 pb-3 text-sm text-ivory/70">
                  <span className="font-display text-[10px] tracking-[0.3em] text-gold-dark">{String(i + 1).padStart(2, '0')}</span>
                  {chapter}
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={200}>
            <Link
              href="/whitepaper/"
              className="group inline-flex items-center gap-3 bg-gold px-8 py-4 font-display text-xs font-semibold uppercase tracking-[0.25em] text-ink transition-colors hover:bg-ivory"
            >
              <FileText className="size-4" aria-hidden="true" />
              Read Whitepaper
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={150} className="relative mx-auto w-full max-w-md [perspective:1600px]">
          <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(235,203,139,0.15),transparent_65%)] blur-2xl" />
          <Link
            href="/whitepaper/"
            aria-label="Open the ZYN whitepaper"
            className="group relative block transition-transform duration-1000 [transform:rotateY(-14deg)_rotateX(4deg)] hover:[transform:rotateY(0deg)_rotateX(0deg)]"
          >
            <span aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 border border-gold/20 bg-onyx" />
            <span aria-hidden="true" className="absolute inset-0 translate-x-6 translate-y-6 border border-gold/10 bg-onyx/60" />
            <div className="relative flex aspect-[3/4] flex-col justify-between overflow-hidden border border-gold/40 bg-gradient-to-br from-[#16130d] via-ink to-ink p-10 shadow-2xl shadow-black">
              <div aria-hidden="true" className="absolute -right-20 -top-20 size-72 rounded-full border border-gold/15" />
              <div aria-hidden="true" className="absolute -right-10 -top-10 size-52 rounded-full border border-gold/10" />
              <div className="relative flex items-center justify-between">
                <ZynMark className="size-10 text-gold" />
                <span className="font-display text-[9px] uppercase tracking-[0.35em] text-gold-dark">Concept Document</span>
              </div>
              <div className="relative flex flex-col gap-6">
                <span aria-hidden="true" className="h-px w-16 bg-gold" />
                <p className="font-serif text-5xl font-light leading-none text-ivory">
                  ZYN
                  <br />
                  <span className="italic text-gold">Whitepaper</span>
                </p>
                <p className="max-w-[16rem] text-sm leading-relaxed text-ivory/60">
                  Principles, conceptual architecture, and long-term vision.
                </p>
              </div>
              <div className="relative flex items-center justify-between border-t border-gold/20 pt-5 font-display text-[9px] uppercase tracking-[0.35em] text-ivory/50">
                <span>The Future Is Gold</span>
                <span>Draft</span>
              </div>
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
