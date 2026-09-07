'use client'

import { Droplets, Flame, Thermometer, Leaf, Minus, Plus } from 'lucide-react'
import { Reveal } from './reveal'
import { useBooking, HOT_TUB_PRICE, formatRub } from './booking-context'

const INCLUDES = [
  { icon: Droplets, label: 'Чистая скважинная вода' },
  { icon: Flame, label: 'Дрова и растопка' },
  { icon: Thermometer, label: 'Термочехол держит +40°C' },
  { icon: Leaf, label: 'Травяные пучки: мята, чабрец, пихта' },
]

export function Spa() {
  const { tubEvenings, setTubEvenings, nights } = useBooking()

  return (
    <section id="spa" className="relative overflow-hidden bg-pine px-5 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-3xl">
            <div
              className="aspect-[4/5] animate-kenburns bg-cover bg-center"
              style={{ backgroundImage: 'url(/images/hot-tub.png)' }}
              role="img"
              aria-label="Банный чан на дровах с паром под звёздным небом"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pine/70 via-transparent to-transparent" />
          </div>
          {/* rising steam accents */}
          <span
            className="pointer-events-none absolute left-1/3 top-1/4 size-16 rounded-full bg-cream/10 blur-2xl"
            style={{ animation: 'steam 6s ease-in-out infinite' }}
          />
          <span
            className="pointer-events-none absolute left-1/2 top-1/3 size-14 rounded-full bg-cream/10 blur-2xl"
            style={{ animation: 'steam 7s ease-in-out infinite 1.5s' }}
          />
        </Reveal>

        <Reveal delay={120}>
          <span className="text-xs uppercase tracking-[0.25em] text-amber">Банный чан · Forest SPA</span>
          <h2 className="mt-3 text-balance font-serif text-3xl text-cream sm:text-4xl md:text-5xl">
            Ритуал тепла под открытым небом
          </h2>
          <p className="mt-4 leading-relaxed text-foreground/80">
            Кедровый чан на дровах с видом на сосны и звёзды. Пока снаружи мороз, вода держит уютные
            +40°C под плотным термочехлом, а воздух наполняется ароматом костра и хвои.
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {INCLUDES.map((item) => (
              <li key={item.label} className="flex items-start gap-3">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-background/40 text-amber">
                  <item.icon className="size-4.5" />
                </span>
                <span className="text-sm leading-relaxed text-foreground/85">{item.label}</span>
              </li>
            ))}
          </ul>

          {/* Booking control */}
          <div className="mt-8 rounded-3xl border border-border bg-background/40 p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-serif text-xl text-cream">Растопка чана</p>
                <p className="text-sm text-moss">{formatRub(HOT_TUB_PRICE)} за вечер</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setTubEvenings(tubEvenings - 1)}
                  disabled={tubEvenings <= 0}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border text-cream transition-colors hover:border-amber hover:text-amber disabled:opacity-40"
                  aria-label="Убрать вечер"
                >
                  <Minus className="size-4" />
                </button>
                <span className="w-8 text-center font-serif text-2xl text-cream" aria-live="polite">
                  {tubEvenings}
                </span>
                <button
                  type="button"
                  onClick={() => setTubEvenings(tubEvenings + 1)}
                  disabled={tubEvenings >= nights}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border text-cream transition-colors hover:border-amber hover:text-amber disabled:opacity-40"
                  aria-label="Добавить вечер"
                >
                  <Plus className="size-4" />
                </button>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-moss">
              Можно выбрать от 0 до {nights}{' '}
              {nights === 1 ? 'вечера' : 'вечеров'} (по числу забронированных ночей). Итого за чан:{' '}
              <span className="text-amber">{formatRub(HOT_TUB_PRICE * tubEvenings)}</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
