import { About } from '@/components/zyn/about'
import { Ecosystem } from '@/components/zyn/ecosystem'
import { GetZyn } from '@/components/zyn/get-zyn'
import { Hero } from '@/components/zyn/hero'
import { ZynxersEmpire } from '@/components/zyn/zynxers-empire'
import { Roadmap } from '@/components/zyn/roadmap'
import { SiteFooter } from '@/components/zyn/site-footer'
import { SiteHeader } from '@/components/zyn/site-header'
import { Tokenomics } from '@/components/zyn/tokenomics'
import { Transparency } from '@/components/zyn/transparency'
import { Updates } from '@/components/zyn/updates'
import { WhitepaperPreview } from '@/components/zyn/whitepaper-preview'

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="enter">
        <Hero />
        <About />
        <Ecosystem />
        <Tokenomics />
        <Roadmap />
        <WhitepaperPreview />
        <Transparency />
        <Updates />
        <GetZyn />
        <ZynxersEmpire />
      </main>
      <SiteFooter />
    </>
  )
}
