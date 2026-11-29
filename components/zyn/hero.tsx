import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowDown } from 'lucide-react'
import heroGold from '@/public/images/hero-gold.png'
import { GoldParticles } from './gold-particles'

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden pt-20"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <div className="absolute left-1/2 top-1/3 size-[70vmax] -translate-x-1/2 -translate-y-1/2 animate-drift rounded-full bg-[radial-gradient(circle,rgba(235,203,139,0.14)_0%,rgba(169,135,79,0.05)_35%,transparent_65%)]" />
      </div>

      <div
        aria-hidden="true"
        className="enter absolute -right-[20%] top-1/2 -z-10 w-[120%] max-w-[1100px] -translate-y-1/2 opacity-70 sm:-right-[10%] sm:w-[85%] lg:right-[-6%] lg:w-[62%] lg:opacity-100"
        style={{ '--enter-delay': '200ms' } as React.CSSProperties}
      >
        <div className="animate-float">
          <Image
            src={heroGold}
            alt=""
            priority
            placeholder="blur"
            className="h-auto w-full [mask-image:radial-gradient(closest-side,black_55%,transparent)]"
            sizes="(min-width: 1024px) 62vw, 100vw"
          />
        </div>
      </div>

      <GoldParticles className="-z-10" />

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <p
            className="enter mb-8 flex items-center gap-4 font-display text-[11px] uppercase tracking-[0.45em] text-gold"
            style={{ '--enter-delay': '100ms' } as React.CSSProperties}
          >
            <span className="h-px w-12 bg-gold/60" aria-hidden="true" />
            A conceptual blockchain project
          </p>

          <h1
            id="hero-title"
            className="font-serif text-[clamp(4rem,13vw,10.5rem)] font-light leading-[0.85] tracking-[-0.02em] text-ivory"
          >
            <span className="enter block" style={{ '--enter-delay': '250ms' } as React.CSSProperties}>
              The Future
            </span>
            <span className="enter block" style={{ '--enter-delay': '450ms' } as React.CSSProperties}>
              <span className="italic">is </span>
              <span className="gold-text animate-shimmer">Gold.</span>
            </span>
          </h1>

          <p
            className="enter mt-10 max-w-lg text-pretty text-lg leading-relaxed text-ivory/70"
            style={{ '--enter-delay': '700ms' } as React.CSSProperties}
          >
            A new vision for digital technology. Built around transparency, innovation, and a community-driven future.
          </p>

          <div
            className="enter mt-12 flex flex-col gap-4 sm:flex-row"
            style={{ '--enter-delay': '900ms' } as React.CSSProperties}
          >
            <Link
              href="/#ecosystem"
              className="group inline-flex items-center justify-center gap-3 bg-gold px-8 py-4 font-display text-xs font-semibold uppercase tracking-[0.25em] text-ink transition-colors hover:bg-ivory"
            >
              Explore the Ecosystem
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              href="/whitepaper/"
              className="inline-flex items-center justify-center gap-3 border border-gold/40 px-8 py-4 font-display text-xs font-semibold uppercase tracking-[0.25em] text-gold transition-colors hover:border-gold hover:bg-gold/5"
            >
              Read the Whitepaper
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 mx-auto hidden max-w-7xl items-end justify-between px-10 pb-10 md:flex">
        <p className="font-display text-[10px] uppercase tracking-[0.35em] text-ivory/40">Est. as a concept</p>
        <Link
          href="/#about"
          className="flex flex-col items-center gap-3 font-display text-[10px] uppercase tracking-[0.35em] text-ivory/50 transition-colors hover:text-gold"
        >
          Scroll
          <ArrowDown className="size-4 animate-bounce" aria-hidden="true" />
        </Link>
        <p className="font-display text-[10px] uppercase tracking-[0.35em] text-ivory/40">Transparency first</p>
      </div>
    </section>
  )
}
