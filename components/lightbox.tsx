'use client'

import { useCallback, useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export type Slide = { src: string; alt: string }

export function Lightbox({
  slides,
  index,
  onClose,
  onIndex,
}: {
  slides: Slide[]
  index: number | null
  onClose: () => void
  onIndex: (i: number) => void
}) {
  const open = index !== null

  const prev = useCallback(() => {
    if (index === null) return
    onIndex((index - 1 + slides.length) % slides.length)
  }, [index, slides.length, onIndex])

  const next = useCallback(() => {
    if (index === null) return
    onIndex((index + 1) % slides.length)
  }, [index, slides.length, onIndex])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose, prev, next])

  if (!open || index === null) return null
  const slide = slides[index]

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-background/90 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-5 top-5 inline-flex size-11 items-center justify-center rounded-full glass text-cream"
        aria-label="Закрыть"
      >
        <X className="size-5" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          prev()
        }}
        className="absolute left-4 inline-flex size-11 items-center justify-center rounded-full glass text-cream sm:left-8"
        aria-label="Предыдущее фото"
      >
        <ChevronLeft className="size-5" />
      </button>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={slide.src || '/placeholder.svg'}
        alt={slide.alt}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[82vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
      />

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          next()
        }}
        className="absolute right-4 inline-flex size-11 items-center justify-center rounded-full glass text-cream sm:right-8"
        aria-label="Следующее фото"
      >
        <ChevronRight className="size-5" />
      </button>

      <span className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full glass px-4 py-1.5 text-xs text-cream">
        {index + 1} / {slides.length}
      </span>
    </div>
  )
}
