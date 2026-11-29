import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SiteHeader } from '@/components/zyn/site-header'
import { SiteFooter } from '@/components/zyn/site-footer'
import { ZynMark } from '@/components/zyn/logo'
import { ConceptBadge } from '@/components/zyn/section-heading'
import { conceptualDisclosure } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Whitepaper',
  description: 'The ZYN concept whitepaper: principles, conceptual architecture, hypothetical tokenomics, and long-term vision.',
}

const sections = [
  {
    id: 'introduction',
    title: 'Introduction',
    body: [
      'ZYN is an independent conceptual project exploring the intersection of blockchain technology, digital infrastructure, and community-driven innovation. It is presented as a vision and a body of ideas — not as a product, a network, or a financial instrument.',
      'This document describes the motivations, principles, and design questions behind the concept. It does not describe working software, and it should not be read as evidence that any system has been built or deployed.',
    ],
  },
  {
    id: 'principles',
    title: 'Principles',
    body: [
      'Transparency first. Every public statement about ZYN should clearly separate what exists from what is imagined. Ideas are labeled as ideas; proposals are labeled as proposals.',
      'Craft over noise. ZYN aims to treat digital infrastructure with the same care as a premium physical product: considered, durable, and quietly confident rather than loud or speculative.',
      'Community as a source of insight. The concept is intended to be shaped by open discussion, education, and feedback rather than by hype.',
    ],
  },
  {
    id: 'architecture',
    title: 'Conceptual Architecture',
    body: [
      'At a conceptual level, ZYN considers a layered view of digital infrastructure: a settlement layer for recording state, an access layer for reading and verifying information, and an experience layer focused on clarity for everyday people.',
      'No consensus mechanism, programming environment, or network topology has been selected. Choosing any of these would require substantial research into security, decentralization, energy use, and regulatory context, followed by independent review.',
      'Any eventual prototype would begin as an educational simulation in a non-production environment, with no real value at stake.',
    ],
  },
  {
    id: 'ecosystem',
    title: 'Ecosystem Concepts',
    body: [
      'ZYN Network — a research theme around how a transparent and efficient network could be designed. Not operational.',
      'ZYN Explorer — an envisioned interface for reading on-chain information in a human, legible way. Not built.',
      'ZYN Vault — a design study on secure, self-custodied digital storage experiences. No custody service exists.',
      'ZYN Community — a future space for discussion and education. Not yet established, and no official channels exist.',
    ],
  },
  {
    id: 'tokenomics',
    title: 'Hypothetical Tokenomics',
    body: [
      'For illustration only, the website presents a hypothetical supply of 1,000,000,000 ZYN with the following example allocation: Community 40%, Liquidity 25%, Project Reserve 15%, Development 10%, Creator Allocation 10%.',
      'These figures exist to communicate how an allocation could be visualized and discussed. They are subject to change, no tokens have been created, and no sale, airdrop, or distribution has taken place or is being offered.',
    ],
  },
  {
    id: 'roadmap',
    title: 'Proposed Roadmap',
    body: [
      'Phase 01 — Foundation: brand identity, concept development, website creation, and documentation.',
      'Phase 02 — Research: blockchain education, technical research, and architecture exploration.',
      'Phase 03 — Development: educational prototypes, network simulations, and ecosystem design.',
      'Phase 04 — Future Vision: further research, community feedback, and long-term exploration.',
      'These phases are proposals without dates. Progression between them is not guaranteed.',
    ],
  },
  {
    id: 'risks',
    title: 'Risks & Limitations',
    body: [
      'ZYN does not promise financial returns of any kind. Nothing in this document or on the website constitutes investment, legal, or tax advice.',
      'Blockchain technology carries significant technical, security, legal, and market risks. Any future technical work would require independent research, professional audits, and validation before it could be considered safe.',
      'The concept may change substantially or be discontinued at any time.',
    ],
  },
]

export default function WhitepaperPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="enter pt-20">
        <header className="relative overflow-hidden border-b border-gold/10">
          <div aria-hidden="true" className="absolute left-1/2 top-0 size-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(235,203,139,0.12),transparent_60%)]" />
          <div className="relative mx-auto flex max-w-4xl flex-col gap-8 px-6 py-24 md:py-32">
            <Link
              href="/#whitepaper"
              className="inline-flex w-fit items-center gap-2 font-display text-[10px] uppercase tracking-[0.35em] text-ivory/60 transition-colors hover:text-gold"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              Back to home
            </Link>
            <div className="flex items-center gap-4">
              <ZynMark className="size-12 text-gold" />
              <ConceptBadge>Concept document · Draft</ConceptBadge>
            </div>
            <h1 className="font-serif text-6xl font-light leading-[0.9] text-ivory md:text-8xl">
              The ZYN <span className="italic text-gold">Whitepaper.</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Explore the ideas, principles, architecture, and long-term vision behind the ZYN concept.
            </p>
          </div>
        </header>

        <div className="mx-auto grid max-w-6xl gap-16 px-6 py-20 lg:grid-cols-[220px_1fr] lg:py-28">
          <nav aria-label="Whitepaper contents" className="lg:sticky lg:top-32 lg:self-start">
            <p className="mb-5 font-display text-[10px] uppercase tracking-[0.35em] text-gold-dark">Contents</p>
            <ol className="flex flex-col gap-3">
              {sections.map((section, i) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="flex gap-3 text-sm text-ivory/60 transition-colors hover:text-gold">
                    <span className="font-display text-[10px] tracking-[0.2em] text-gold-dark">{String(i + 1).padStart(2, '0')}</span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="flex flex-col gap-20">
            <aside className="border border-gold/30 bg-onyx p-8">
              <p className="mb-3 font-display text-[10px] uppercase tracking-[0.35em] text-gold">Disclosure</p>
              <p className="font-serif text-2xl font-light leading-snug text-ivory">{conceptualDisclosure}</p>
            </aside>

            {sections.map((section, i) => (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="flex flex-col gap-6">
                <p className="font-display text-[10px] uppercase tracking-[0.35em] text-gold-dark">
                  Section {String(i + 1).padStart(2, '0')}
                </p>
                <h2 id={`${section.id}-title`} className="font-serif text-4xl font-light text-ivory md:text-5xl">
                  {section.title}
                </h2>
                <span aria-hidden="true" className="h-px w-16 bg-gold/60" />
                <div className="flex flex-col gap-5">
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="text-pretty text-lg leading-relaxed text-ivory/75">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
