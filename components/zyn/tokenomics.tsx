'use client'

import { useState } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer, type PieLabelRenderProps } from 'recharts'
import { AnimatedCounter } from './animated-counter'
import { Reveal } from './reveal'
import { ConceptBadge, SectionHeading } from './section-heading'
import { cn } from '@/lib/utils'

const TOTAL_SUPPLY = 1_000_000_000

const allocation = [
  { name: 'Community', value: 40, color: '#EBCB8B', note: 'Hypothetical share reserved for community initiatives.' },
  { name: 'Liquidity', value: 25, color: '#D4B072', note: 'Illustrative share for potential future market liquidity.' },
  { name: 'Project Reserve', value: 15, color: '#A9874F', note: 'Illustrative long-term reserve for project continuity.' },
  { name: 'Development', value: 10, color: '#7A6238', note: 'Illustrative share for research and development work.' },
  { name: 'Creator Allocation', value: 10, color: '#F2EDE3', note: 'Illustrative share for the project creator.' },
]

const RADIAN = Math.PI / 180

function renderLabel({ cx, cy, midAngle, outerRadius, value }: PieLabelRenderProps) {
  const radius = Number(outerRadius) * 1.17
  const x = Number(cx) + radius * Math.cos(-(midAngle ?? 0) * RADIAN)
  const y = Number(cy) + radius * Math.sin(-(midAngle ?? 0) * RADIAN)
  return (
    <text x={x} y={y} fill="#F2EDE3" fillOpacity={0.7} textAnchor="middle" dominantBaseline="central" fontSize={12} fontFamily="var(--font-syne)">
      {`${value}%`}
    </text>
  )
}

export function Tokenomics() {
  const [active, setActive] = useState(0)
  const current = allocation[active]

  return (
    <section id="tokenomics" aria-labelledby="tokenomics-title" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          id="tokenomics-title"
          index="03"
          eyebrow="Tokenomics"
          title={
            <>
              The architecture <span className="italic text-gold">of value.</span>
            </>
          }
          description="A demonstration of how a token allocation could be structured. Every figure below is hypothetical and subject to change — no tokens have been issued or distributed."
        />

        <div className="mt-20 grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="relative mx-auto aspect-square w-full max-w-[520px]">
            <div aria-hidden="true" className="absolute inset-[8%] rounded-full border border-gold/10" />
            <div aria-hidden="true" className="absolute inset-[22%] rounded-full bg-[radial-gradient(circle,rgba(235,203,139,0.12),transparent_70%)]" />
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={allocation}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="58%"
                  outerRadius="78%"
                  paddingAngle={1.5}
                  stroke="#080808"
                  strokeWidth={2}
                  startAngle={90}
                  endAngle={-270}
                  onMouseEnter={(_, index) => setActive(index)}
                  isAnimationActive
                  animationDuration={1400}
                  label={renderLabel}
                  labelLine={false}
                >
                  {allocation.map((slice, i) => (
                    <Cell
                      key={slice.name}
                      fill={slice.color}
                      fillOpacity={active === i ? 1 : 0.45}
                      className="cursor-pointer outline-none transition-[fill-opacity] duration-500"
                    />
                  ))}
                </Pie>
                <Pie
                  data={allocation}
                  dataKey="value"
                  innerRadius="82%"
                  outerRadius="84%"
                  paddingAngle={1.5}
                  stroke="none"
                  startAngle={90}
                  endAngle={-270}
                  isAnimationActive={false}
                  legendType="none"
                >
                  {allocation.map((slice, i) => (
                    <Cell key={slice.name} fill={active === i ? slice.color : 'transparent'} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center" aria-live="polite">
              <p className="font-serif text-6xl font-light text-gold md:text-7xl">{current.value}%</p>
              <p className="mt-2 font-display text-[10px] uppercase tracking-[0.35em] text-ivory/70">{current.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {((TOTAL_SUPPLY * current.value) / 100).toLocaleString('en-US')} ZYN
              </p>
            </div>
          </Reveal>

          <Reveal delay={150} className="flex flex-col gap-10">
            <div className="flex flex-col gap-3 border-b border-gold/15 pb-8">
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-display text-[10px] uppercase tracking-[0.35em] text-gold-dark">Total supply</p>
                <ConceptBadge>Hypothetical</ConceptBadge>
              </div>
              <p className="font-serif text-5xl font-light text-ivory md:text-6xl">
                <AnimatedCounter value={TOTAL_SUPPLY} /> <span className="text-gold">ZYN</span>
              </p>
            </div>

            <ul className="flex flex-col" aria-label="Hypothetical allocation legend">
              {allocation.map((slice, i) => (
                <li key={slice.name}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={active === i}
                    className={cn(
                      'group flex w-full items-center gap-5 border-b border-gold/10 py-4 text-left transition-colors',
                      active === i ? 'text-ivory' : 'text-ivory/60 hover:text-ivory',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn('size-3 shrink-0 rotate-45 transition-transform', active === i && 'scale-125')}
                      style={{ backgroundColor: slice.color }}
                    />
                    <span className="flex-1">
                      <span className="block font-display text-xs uppercase tracking-[0.2em]">{slice.name}</span>
                      <span
                        className={cn(
                          'grid text-sm text-muted-foreground transition-all duration-500',
                          active === i ? 'mt-1 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                        )}
                      >
                        <span className="overflow-hidden">{slice.note}</span>
                      </span>
                    </span>
                    <span className={cn('font-serif text-3xl font-light', active === i ? 'text-gold' : '')}>{slice.value}%</span>
                  </button>
                </li>
              ))}
            </ul>

            <p className="border-l border-gold/40 pl-5 text-sm leading-relaxed text-muted-foreground">
              For demonstration purposes only. These numbers are hypothetical, subject to change, and do not represent an
              issued token, a sale, or any distribution.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
