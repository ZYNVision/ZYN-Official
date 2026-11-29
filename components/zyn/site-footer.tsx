import Link from 'next/link'
import { communityName, communitySlogan, conceptualDisclosure, navLinks } from '@/lib/site'
import { ZynLogo } from './logo'

const footerGroups = [
  {
    title: 'Explore',
    links: navLinks.slice(0, 4),
  },
  {
    title: 'Resources',
    links: [
      { label: 'About', href: '/#about' },
      { label: 'Ecosystem', href: '/#ecosystem' },
      { label: 'Whitepaper', href: '/whitepaper/' },
      { label: 'Transparency', href: '/#transparency' },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'Zynxers Empire', href: '/#zynxers-empire' },
      { label: 'Get ZYN', href: '/#get-zyn' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/15 bg-ink">
      <div className="mx-auto max-w-7xl px-6 pt-20 lg:px-10">
        <div className="grid gap-14 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-6 sm:col-span-3 lg:col-span-1">
            <ZynLogo />
            <p className="font-serif text-3xl font-light italic text-gold">The Future Is Gold.</p>
            <Link
              href="/#zynxers-empire"
              className="group flex w-fit flex-col gap-1 border-l border-gold/40 pl-4 transition-colors hover:border-gold"
            >
              <span className="font-display text-[10px] uppercase tracking-[0.35em] text-ivory/50">Official community</span>
              <span className="font-display text-sm uppercase tracking-[0.25em] text-ivory transition-colors group-hover:text-gold">
                {communityName}
              </span>
              <span className="font-display text-[10px] uppercase tracking-[0.35em] text-gold">{communitySlogan}</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{conceptualDisclosure}</p>
          </div>
          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={group.title} className="flex flex-col gap-5">
              <p className="font-display text-[10px] uppercase tracking-[0.35em] text-gold-dark">{group.title}</p>
              <ul className="flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-ivory/70 transition-colors hover:text-gold">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p
          aria-hidden="true"
          className="gold-text mt-20 select-none text-center font-serif text-[28vw] font-light leading-[0.75] tracking-tight opacity-30 lg:text-[22rem]"
        >
          ZYN
        </p>

        <div className="flex flex-col gap-3 border-t border-gold/10 py-8 text-xs text-ivory/40 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} ZYN. A conceptual project. All rights reserved.</p>
          <p>Not financial advice. No token, contract, or market is live.</p>
        </div>
      </div>
    </footer>
  )
}
