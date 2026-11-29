'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Crown, Lightbulb, Gem, Users } from 'lucide-react'
import communityGold from '@/public/images/community-gold.png'
import { GoldModal } from './gold-modal'
import { GoldParticles } from './gold-particles'
import { ZynMark } from './logo'
import { Reveal } from './reveal'
import { ConceptBadge } from './section-heading'

const pillars = [
  { number: '01', title: 'Exclusivity', body: 'A distinctive community built around the ZYN vision.', icon: Gem },
  { number: '02', title: 'Innovation', body: 'Exploring ideas that challenge conventional thinking.', icon: Lightbulb },
  {
    number: '03',
    title: 'Collective Vision',
    body: 'Bringing together people interested in technology, creativity, and innovation.',
    icon: Users,
  },
]

function CrownOrnament({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 48" aria-hidden="true" className={className} fill="none" stroke="currentColor">
      <path d="M8 40 L18 12 L38 30 L60 4 L82 30 L102 12 L112 40 Z" strokeWidth="1.25" />
      <path d="M8 46 H112" strokeWidth="1.25" />
      <circle cx="18" cy="10" r="2.5" fill="currentColor" />
      <circle cx="60" cy="3" r="3" fill="currentColor" />
      <circle cx="102" cy="10" r="2.5" fill="currentColor" />
    </svg>
  )
}

export function ZynxersEmpire() {
  const [open, setOpen] = useState(false)

  return (
    <section
      id="zynxers-empire"
      aria-labelledby="empire-title"
      className="grain relative isolate overflow-hidden border-t border-gold/10 bg-ink py-28 md:py-40"
    >
      <GoldParticles className="-z-10" density={0.00005} />
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <div className="absolute left-1/2 top-[30%] size-[80vmax] -translate-x-1/2 -translate-y-1/2 animate-drift rounded-full bg-[radial-gradient(circle,rgba(235,203,139,0.12)_0%,rgba(169,135,79,0.04)_35%,transparent_60%)]" />
        <Image
          src={communityGold}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="flex flex-col items-center text-center">
          <p className="flex items-center gap-4 font-display text-[11px] uppercase tracking-[0.4em] text-gold">
            <span className="text-gold-dark">09</span>
            <span className="h-px w-10 bg-gold/50" aria-hidden="true" />
            The official ZYN community
          </p>

          <div className="relative mt-14 flex flex-col items-center">
            <CrownOrnament className="w-28 text-gold md:w-36" />
            <div className="relative mt-4 flex size-40 items-center justify-center md:size-52">
              <span aria-hidden="true" className="absolute inset-0 rotate-45 border border-gold/30" />
              <span aria-hidden="true" className="absolute inset-4 rotate-45 border border-gold/15" />
              <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(235,203,139,0.25),transparent_65%)] blur-xl" />
              <ZynMark className="relative size-20 animate-float text-gold md:size-28" />
            </div>
          </div>

          <h2
            id="empire-title"
            className="mt-14 text-balance font-serif text-[clamp(3.25rem,10vw,8.5rem)] font-light uppercase leading-[0.85] tracking-tight text-ivory"
          >
            Zynxers <span className="gold-text animate-shimmer italic">Empire</span>
          </h2>

          <div className="mt-8 flex items-center gap-5" aria-hidden="true">
            <span className="h-px w-12 bg-gold/50 md:w-24" />
            <Crown className="size-4 text-gold" strokeWidth={1.25} />
            <span className="h-px w-12 bg-gold/50 md:w-24" />
          </div>

          <p className="mt-8 font-display text-sm uppercase tracking-[0.5em] text-gold md:text-base">One Vision. One Empire.</p>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            A community built around innovation, ambition, creativity, and the future of ZYN.
          </p>
        </Reveal>

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {pillars.map(({ number, title, body, icon: Icon }, i) => (
            <Reveal key={number} delay={i * 120} className="h-full">
              <article className="group relative flex h-full flex-col gap-10 overflow-hidden border border-gold/15 bg-onyx/80 p-8 backdrop-blur-sm transition-all duration-700 hover:-translate-y-1 hover:border-gold/50 md:p-10">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(235,203,139,0.14),transparent_60%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                />
                <CrownOrnament className="absolute -right-6 -top-2 w-28 text-gold/10 transition-colors duration-700 group-hover:text-gold/25" />
                <div className="relative flex items-center justify-between">
                  <span className="font-display text-xs tracking-[0.3em] text-gold-dark">{number}</span>
                  <span className="flex size-14 items-center justify-center rounded-full border border-gold/25 text-gold transition-colors duration-700 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                    <Icon className="size-5" strokeWidth={1.25} aria-hidden="true" />
                  </span>
                </div>
                <div className="relative flex flex-col gap-4">
                  <h3 className="font-serif text-3xl font-light uppercase tracking-wide text-ivory md:text-4xl">{title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{body}</p>
                </div>
                <span className="absolute bottom-0 left-0 h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" />
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-16 flex flex-col items-center gap-6">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group relative inline-flex items-center gap-4 overflow-hidden bg-gold px-12 py-6 font-display text-sm font-semibold uppercase tracking-[0.35em] text-ink shadow-[0_0_80px_-20px_rgba(235,203,139,0.7)] transition-colors hover:bg-ivory"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/40 transition-transform duration-1000 group-hover:translate-x-[500%]"
            />
            <Crown className="relative size-4" aria-hidden="true" />
            <span className="relative">Enter the Empire</span>
          </button>
          <ConceptBadge>Community — Coming Soon</ConceptBadge>
        </Reveal>
      </div>

      <GoldModal open={open} onClose={() => setOpen(false)} eyebrow="Zynxers Empire" title="The Empire is coming">
        <p>
          The ZYNXERS EMPIRE community is currently being prepared. Official access information will be announced when
          available.
        </p>
      </GoldModal>
    </section>
  )
}
