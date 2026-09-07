'use client'

import { ChevronDown } from 'lucide-react'
import { QuickBooking } from './quick-booking'

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 animate-kenburns bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/hero-forest.png)' }}
          role="img"
          aria-label="Туманный сосновый лес на хребте над рекой на рассвете"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
        <div className="absolute inset-0 bg-background/25" />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center px-5 pt-28 pb-40 text-center">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-amber">
          Бутик-глэмпинг · Хохловка
        </span>
        <h1 className="max-w-4xl text-balance font-serif text-4xl leading-[1.1] text-cream sm:text-5xl md:text-6xl lg:text-7xl">
          Твоё тихое укрытие на хребте над Камой
        </h1>
        <p className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-foreground/85 sm:text-lg">
          Всесезонные дизайнерские мини-дома, горячий чан на дровах и абсолютное уединение посреди
          вековых сосен.
        </p>

        <QuickBooking />
      </div>

      <a
        href="#houses"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-moss transition-colors hover:text-cream md:flex"
        aria-label="Прокрутить вниз"
      >
        <span className="text-xs uppercase tracking-widest">Листайте</span>
        <ChevronDown className="size-5 animate-float" />
      </a>
    </section>
  )
}
