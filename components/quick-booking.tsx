'use client'

import { CalendarDays, Users, Flame, ArrowRight } from 'lucide-react'
import { useBooking, HOUSES } from './booking-context'

export function QuickBooking() {
  const { checkIn, setCheckIn, house, setHouse, tubEvenings, setTubEvenings, nights } = useBooking()
  const tubOn = tubEvenings > 0

  return (
    <div className="mt-10 w-full max-w-3xl">
      <div className="glass-dark rounded-3xl p-3 shadow-2xl shadow-black/40">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1.2fr_1fr_auto]">
          {/* Dates */}
          <label className="flex flex-col gap-1 rounded-2xl bg-background/40 px-4 py-3 text-left">
            <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-moss">
              <CalendarDays className="size-3.5" /> Заезд
            </span>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="bg-transparent text-sm text-cream outline-none [color-scheme:dark]"
            />
          </label>

          {/* House type */}
          <label className="flex flex-col gap-1 rounded-2xl bg-background/40 px-4 py-3 text-left">
            <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-moss">
              <Users className="size-3.5" /> Домик
            </span>
            <select
              value={house}
              onChange={(e) => setHouse(e.target.value as 'duo' | 'nest')}
              className="bg-transparent text-sm text-cream outline-none [&>option]:bg-pine"
            >
              <option value="duo">Хижина для двоих · 2</option>
              <option value="nest">Лесное Гнездо · 2–4</option>
            </select>
          </label>

          <a
            href="#book"
            className="group flex items-center justify-center gap-2 rounded-2xl bg-amber px-6 py-3 text-sm font-semibold text-background transition-transform hover:scale-[1.02]"
          >
            Проверить даты
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setTubEvenings(tubOn ? 0 : Math.max(1, Math.min(nights, 1)))}
          className="mt-2 flex w-full items-center gap-2 rounded-2xl px-4 py-2.5 text-left text-sm transition-colors hover:bg-background/30"
          aria-pressed={tubOn}
        >
          <span
            className={`flex size-5 items-center justify-center rounded-md border transition-colors ${
              tubOn ? 'border-amber bg-amber text-background' : 'border-moss/50 text-transparent'
            }`}
          >
            <Flame className="size-3.5" />
          </span>
          <span className="text-foreground/85">
            Добавить банный чан на дровах
            <span className="text-moss"> · +4 500 ₽ за вечер</span>
          </span>
        </button>
      </div>
      <p className="mt-3 text-xs text-moss">
        {HOUSES[house].name} · от {new Intl.NumberFormat('ru-RU').format(HOUSES[house].price)} ₽ за
        ночь · точная стоимость рассчитается ниже
      </p>
    </div>
  )
}
