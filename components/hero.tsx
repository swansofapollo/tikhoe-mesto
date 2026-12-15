'use client'

import { useState } from 'react'
import { Menu, X, TreePine } from 'lucide-react'
import { QuickBooking } from './quick-booking'
import { RotatingBadge } from './rotating-badge'

const LINKS = [
  { href: '#houses', label: 'Домики' },
  { href: '#spa', label: 'SPA-чан' },
  { href: '#perks', label: 'Преимущества' },
  { href: '#rules', label: 'Правила' },
  { href: '#reviews', label: 'Отзывы' },
]

export function Hero() {
  const [open, setOpen] = useState(false)

  return (
    <section id="top" className="relative w-full px-3 pt-3 pb-0 md:px-6 md:pt-6">
      {/* Ambient blurred glow behind the card, sampling the same forest image */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-0 scale-110 bg-cover bg-center opacity-30 blur-3xl"
          style={{ backgroundImage: 'url(/images/hero-forest.jpg)' }}
          aria-hidden="true"
        />
      </div>

      <div className="relative mx-auto max-w-[1400px]">
        <div className="relative flex min-h-[92svh] flex-col justify-between overflow-hidden rounded-3xl shadow-2xl shadow-black/60 md:min-h-[90vh]">
          {/* Image canvas */}
          <div className="absolute inset-0 -z-10">
            <div
              className="absolute inset-0 animate-kenburns bg-cover bg-center brightness-[0.85]"
              style={{ backgroundImage: 'url(/images/hero-forest.jpg)' }}
              role="img"
              aria-label="Туманный сосновый лес на хребте над рекой"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/70" />
          </div>

          {/* Top navigation overlay */}
          <div className="relative z-30 flex items-center justify-between px-5 pt-5 text-cream/90 md:px-8 md:pt-6">
            <a href="#top" className="flex items-center gap-2">
              <TreePine className="size-5 text-amber" aria-hidden="true" />
              <span className="font-serif text-lg tracking-wide text-cream">Тихое&nbsp;Место</span>
            </a>

            <div className="hidden items-center gap-7 rounded-full glass px-6 py-2.5 lg:flex">
              {LINKS.map((l) => (
                <a key={l.href} href={l.href} className="text-sm transition-colors hover:text-amber">
                  {l.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <a
                href="#book"
                className="hidden rounded-full border border-cream/40 px-5 py-2 text-sm font-medium text-cream transition-colors hover:border-cream hover:bg-cream/10 sm:inline-block"
              >
                Забронировать
              </a>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="inline-flex size-10 items-center justify-center rounded-full glass lg:hidden"
                aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
                aria-expanded={open}
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>

          {/* Mobile nav drawer */}
          {open && (
            <div className="absolute inset-0 z-40 flex flex-col bg-background/95 px-6 pt-24 backdrop-blur-xl lg:hidden">
              <div className="flex flex-col gap-2">
                {LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="border-b border-border py-4 font-serif text-2xl text-cream"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
              <a
                href="#book"
                onClick={() => setOpen(false)}
                className="mt-8 rounded-full bg-amber py-4 text-center text-base font-semibold text-background"
              >
                Забронировать
              </a>
            </div>
          )}

          {/* Rotating locale badge */}
          <RotatingBadge className="absolute right-5 top-24 hidden md:right-8 md:top-28 sm:block" />

          {/* Center editorial title */}
          <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center">
            <span className="mb-5 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-amber">
              Бутик-глэмпинг · Хохловка
            </span>
            <h1 className="text-balance font-serif text-5xl font-bold uppercase leading-[0.95] tracking-tight text-cream [text-shadow:0_4px_30px_rgba(0,0,0,0.5)] sm:text-6xl md:text-7xl lg:text-8xl">
              Тихое Место
            </h1>
            <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-cream/85 [text-shadow:0_2px_12px_rgba(0,0,0,0.6)] sm:text-lg">
              Всесезонные дизайнерские мини-дома и горячий чан на дровах на хребте вековых сосен над
              Камой.
            </p>
          </div>

          {/* Bottom docked booking bar */}
          <QuickBooking />
        </div>
      </div>
    </section>
  )
}
