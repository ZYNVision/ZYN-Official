# ZYN — The Future Is Gold

A premium, fully responsive frontend for **ZYN**, a *conceptual* blockchain technology project.

> ZYN is currently a conceptual project. No live cryptocurrency token, deployed smart contract, liquidity pool, or public trading market is being represented as active. Tokenomics are hypothetical and roadmap phases are proposals.

## Stack

- Next.js (App Router) with static export — no server required
- React + TypeScript
- Tailwind CSS v4
- Lucide icons
- Recharts (tokenomics donut chart)
- Google Fonts via `next/font`: Cormorant Garamond, Inter Tight, Syne

No paid APIs, no backend, no analytics, no external runtime services.

## Folder structure

```
app/
  layout.tsx          Fonts, SEO metadata, viewport
  page.tsx            Home page (all sections)
  whitepaper/page.tsx Local whitepaper document
  globals.css         Brand tokens, animations, reduced-motion rules
  icon.svg            Favicon
components/zyn/
  site-header.tsx     Responsive navigation + mobile menu
  hero.tsx            Full-screen hero
  about.tsx           About + feature cards
  ecosystem.tsx       Four conceptual pillars
  tokenomics.tsx      Interactive hypothetical allocation chart
  roadmap.tsx         Proposed phases timeline
  whitepaper-preview.tsx
  transparency.tsx    Disclosure & risk
  updates.tsx         Sample editorial cards
  get-zyn.tsx         "Get ZYN" coming-soon card + modal
  zynxers-empire.tsx  ZYNXERS EMPIRE community section + modal
  gold-modal.tsx      Accessible native <dialog> modal
  site-footer.tsx
  gold-particles.tsx  Canvas particle field (pauses offscreen, respects reduced motion)
  reveal.tsx          Scroll reveal wrapper
  animated-counter.tsx
lib/site.ts           Navigation links and shared disclosure copy
public/images/        Optimized brand imagery
```

## Install & run

Requires Node.js 20+ and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

## Build

```bash
pnpm build      # static site written to ./out
```

Preview the build locally with any static server, e.g. `npx serve out`.

## Deploy to GitHub Pages

1. Push this repository to GitHub (branch `main`).
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The included workflow `.github/workflows/deploy.yml` builds the site with
   `NEXT_PUBLIC_BASE_PATH=/<repository-name>` and publishes `./out`.

For a user/organization site (`<user>.github.io`) or a custom domain, remove the
`NEXT_PUBLIC_BASE_PATH` env line from the workflow so assets load from the root.

To build for a sub-path manually:

```bash
NEXT_PUBLIC_BASE_PATH=/my-repo pnpm build
```

## Features that would require a backend

These are intentionally **not** implemented with fake functionality:

- Full editorial articles / CMS for "The Latest from ZYN" (cards are labeled sample content)
- Community sign-up, newsletter, or forum
- Any wallet connection, explorer data, or on-chain information

## Accessibility & performance

- Semantic landmarks, skip link, labeled navigation, keyboard-operable chart legend
- `prefers-reduced-motion` disables particles, reveals, and animated counters
- Particle canvas pauses when offscreen and caps device pixel ratio

## Disclaimer

Nothing in this project is financial, investment, legal, or tax advice. No financial returns are promised.
