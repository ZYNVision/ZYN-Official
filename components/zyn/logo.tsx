import { cn } from '@/lib/utils'

export function ZynMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn('size-8', className)}>
      <path d="M32 4 60 32 32 60 4 32Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M32 12 52 32 32 52 12 32Z" fill="none" stroke="currentColor" strokeWidth="0.75" opacity="0.5" />
      <path d="M22 24h20L22 40h20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
    </svg>
  )
}

export function ZynLogo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-3 text-gold', className)}>
      <ZynMark />
      <span className="font-display text-lg font-semibold tracking-[0.35em] text-ivory">ZYN</span>
    </span>
  )
}
