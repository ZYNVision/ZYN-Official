'use client'

import { useEffect, useId, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { ZynMark } from './logo'

type GoldModalProps = {
  open: boolean
  onClose: () => void
  eyebrow: string
  title: string
  children: ReactNode
}

export function GoldModal({ open, onClose, eyebrow, title, children }: GoldModalProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto w-[min(92vw,34rem)] bg-transparent p-0 text-ivory backdrop:bg-ink/80 backdrop:backdrop-blur-md open:animate-in open:fade-in-0 open:zoom-in-95 open:duration-500"
    >
      <div className="grain relative overflow-hidden border border-gold/40 bg-gradient-to-b from-[#15120c] to-ink p-10 text-center md:p-14">
        <div aria-hidden="true" className="absolute -top-32 left-1/2 size-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(235,203,139,0.22),transparent_65%)]" />
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex size-10 items-center justify-center text-ivory/50 transition-colors hover:text-gold"
        >
          <X className="size-5" aria-hidden="true" />
          <span className="sr-only">Close</span>
        </button>
        <div className="relative flex flex-col items-center gap-6">
          <ZynMark className="size-14 text-gold" />
          <p className="font-display text-[10px] uppercase tracking-[0.4em] text-gold">{eyebrow}</p>
          <h2 id={titleId} className="text-balance font-serif text-4xl font-light uppercase leading-tight text-ivory md:text-5xl">
            {title}
          </h2>
          <span aria-hidden="true" className="h-px w-16 bg-gold/60" />
          <div className="text-pretty leading-relaxed text-ivory/70">{children}</div>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="mt-4 inline-flex items-center justify-center bg-gold px-10 py-4 font-display text-xs font-semibold uppercase tracking-[0.3em] text-ink transition-colors hover:bg-ivory"
          >
            Understood
          </button>
        </div>
      </div>
    </dialog>
  )
}
