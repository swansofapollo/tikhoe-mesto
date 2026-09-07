'use client'

import { CalendarDays, Flame, Minus, Plus, ArrowRight } from 'lucide-react'
import { useBooking, HOUSES } from './booking-context'

function addDays(dateStr: string, days: number) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  d.setDate(d.getDate() + days)
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })
}

export function QuickBooking() {
  const {
    checkIn,
    setCheckIn,
    nights,
    house,
    setHouse,
    guests,
    setGuests,
    tubEvenings,
    setTubEvenings,
  } = useBooking()
  const tubOn = tubEvenings > 0
  const { minGuests, maxGuests } = HOUSES[house]

  return (
    <div className="relative z-30 border-t border-white/10 bg-black/40 px-4 py-4 backdrop-blur-xl sm:px-6 md:py-5">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1.3fr_0.9fr_auto] lg:items-center lg:gap-0 lg:divide-x lg:divide-white/10">
        {/* Заезд / Выезд */}
        <label className="flex flex-col gap-1 text-left lg:px-5">
          <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-white/60">
            <CalendarDays className="size-3.5" /> Заезд / Выезд
          </span>
          <div className="flex items-center gap-2">
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="bg-transparent text-sm text-white outline-none [color-scheme:dark]"
              aria-label="Дата заезда"
            />
            {checkIn && (
              <span className="whitespace-nowrap text-sm text-white/50">→ {addDays(checkIn, nights)}</span>
            )}
          </div>
        </label>

        {/* Домик */}
        <label className="flex flex-col gap-1 text-left lg:px-5">
          <span className="text-[11px] uppercase tracking-wider text-white/60">Домик</span>
          <select
            value={house}
            onChange={(e) => setHouse(e.target.value as 'duo' | 'nest')}
            className="bg-transparent text-sm text-white outline-none [&>option]:bg-pine"
          >
            <option value="duo">Хижина для двоих · 2 гостя</option>
            <option value="nest">Лесное Гнездо для 4-х</option>
          </select>
        </label>

        {/* SPA-чан */}
        <button
          type="button"
          onClick={() => setTubEvenings(tubOn ? 0 : Math.max(1, Math.min(nights, 1)))}
          className="flex items-center gap-2.5 text-left lg:px-5"
          aria-pressed={tubOn}
        >
          <span
            className={`flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
              tubOn ? 'border-amber bg-amber text-background' : 'border-white/30 text-transparent'
            }`}
          >
            <Flame className="size-3.5" />
          </span>
          <span className="text-sm text-white/85">
            Горячий чан на дровах <span className="text-white/50">(+4 500 ₽)</span>
          </span>
        </button>

        {/* Гости */}
        <div className="flex flex-col gap-1 text-left lg:px-5">
          <span className="text-[11px] uppercase tracking-wider text-white/60">Гости</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setGuests(guests - 1)}
              disabled={guests <= minGuests}
              className="flex size-6 items-center justify-center rounded-full border border-white/25 text-white disabled:opacity-30"
              aria-label="Уменьшить количество гостей"
            >
              <Minus className="size-3" />
            </button>
            <span className="w-4 text-center text-sm text-white">{guests}</span>
            <button
              type="button"
              onClick={() => setGuests(guests + 1)}
              disabled={guests >= maxGuests}
              className="flex size-6 items-center justify-center rounded-full border border-white/25 text-white disabled:opacity-30"
              aria-label="Увеличить количество гостей"
            >
              <Plus className="size-3" />
            </button>
          </div>
        </div>

        {/* CTA */}
        <div className="lg:px-5">
          <a
            href="#book"
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-cream px-8 py-3 text-sm font-semibold text-background shadow-lg transition-all hover:bg-white sm:w-auto"
          >
            Выбрать даты
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </div>
  )
}
