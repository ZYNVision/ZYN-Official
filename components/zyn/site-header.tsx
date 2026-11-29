'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { navLinks } from '@/lib/site'
import { cn } from '@/lib/utils'
import { ZynLogo } from './logo'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled || open ? 'border-b border-gold/10 bg-ink/80 backdrop-blur-xl' : 'border-b border-transparent',
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/#home" aria-label="ZYN home" onClick={() => setOpen(false)}>
          <ZynLogo />
        </Link>

        <ul className="hidden items-center gap-6 2xl:gap-8 xl:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group relative font-display text-[11px] uppercase tracking-[0.2em] text-ivory/70 transition-colors hover:text-gold"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/#ecosystem"
            className="hidden items-center gap-2 bg-gold px-5 py-3 font-display text-[11px] font-semibold uppercase tracking-[0.25em] text-ink transition-colors hover:bg-ivory sm:inline-flex"
          >
            Explore ZYN
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center border border-gold/25 text-gold xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          'overflow-hidden transition-[max-height,opacity] duration-500 xl:hidden',
          open ? 'max-h-[calc(100dvh-5rem)] opacity-100' : 'pointer-events-none max-h-0 opacity-0',
        )}
        hidden={!open}
      >
        <ul className="flex h-[calc(100dvh-5rem)] flex-col gap-1 overflow-y-auto px-6 pb-10 pt-4">
          {navLinks.map((link, i) => (
            <li key={link.href} className="border-b border-gold/10">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-5 font-serif text-3xl font-light text-ivory transition-colors hover:text-gold"
              >
                {link.label}
                <span className="font-display text-[10px] tracking-[0.3em] text-gold-dark">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </Link>
            </li>
          ))}
          <li className="mt-8">
            <Link
              href="/#ecosystem"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 bg-gold px-5 py-4 font-display text-xs font-semibold uppercase tracking-[0.25em] text-ink"
            >
              Explore ZYN
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </div>
    </header>
  )
}
