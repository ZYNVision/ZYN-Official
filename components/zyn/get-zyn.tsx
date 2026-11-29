'use client'

import { useState } from 'react'
import { Lock } from 'lucide-react'
import { GoldModal } from './gold-modal'
import { ZynMark } from './logo'
import { Reveal } from './reveal'
import { ConceptBadge, SectionHeading } from './section-heading'

export function GetZyn() {
  const [open, setOpen] = useState(false)

  return (
    <section id="get-zyn" aria-labelledby="get-zyn-title" className="relative border-t border-gold/10 py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1fr_1.1fr] lg:px-10">
        <SectionHeading
          id="get-zyn-title"
          index="08"
          eyebrow="Get ZYN"
          title={
            <>
              Get <span className="italic text-gold">ZYN.</span>
            </>
          }
          description="ZYN is a conceptual project. There is no token to buy today — this space is reserved for whatever comes next, if anything ever does."
        />

        <Reveal delay={150} className="relative">
          <div aria-hidden="true" className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(235,203,139,0.14),transparent_65%)] blur-2xl" />
          <div className="group relative overflow-hidden border border-gold/30 bg-gradient-to-br from-[#16130d] via-onyx to-ink p-8 transition-colors duration-700 hover:border-gold/60 md:p-12">
            <div aria-hidden="true" className="absolute -right-24 -top-24 size-72 rounded-full border border-gold/15 transition-transform duration-1000 group-hover:scale-110" />
            <div aria-hidden="true" className="absolute -right-12 -top-12 size-48 rounded-full border border-gold/10" />

            <div className="relative flex items-start justify-between gap-4">
              <ZynMark className="size-14 text-gold" />
              <ConceptBadge className="border-ivory/20 text-ivory/70">
                <Lock className="-ml-1 size-3" aria-hidden="true" />
                Not launched
              </ConceptBadge>
            </div>

            <div className="relative mt-14 flex flex-col gap-4">
              <p className="font-display text-[11px] uppercase tracking-[0.4em] text-gold-dark">Get ZYN</p>
              <p className="gold-text animate-shimmer font-serif text-6xl font-light uppercase leading-none md:text-7xl">
                Coming Soon
              </p>
              <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
                The next chapter of ZYN is being explored. Stay tuned for future developments.
              </p>
            </div>

            <div className="relative mt-10 flex flex-col gap-4 border-t border-gold/15 pt-8">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="group/btn relative w-full overflow-hidden bg-gold px-8 py-6 font-display text-sm font-semibold uppercase tracking-[0.4em] text-ink shadow-[0_0_60px_-15px_rgba(235,203,139,0.6)] transition-colors hover:bg-ivory"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/40 transition-transform duration-1000 group-hover/btn:translate-x-[400%]"
                />
                <span className="relative">Buy ZYN</span>
              </button>
              <p className="text-center text-xs text-ivory/40">No token is available. No purchase can be made.</p>
            </div>
          </div>
        </Reveal>
      </div>

      <GoldModal open={open} onClose={() => setOpen(false)} eyebrow="Get ZYN — Not launched" title="ZYN is not available yet">
        <p>No official ZYN token is currently available for purchase.</p>
      </GoldModal>
    </section>
  )
}
