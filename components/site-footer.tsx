'use client'

import { Send, MessageCircle, MapPin, CalendarDays, Minus, Plus, TreePine } from 'lucide-react'
import { Reveal } from './reveal'
import { useBooking, HOUSES, HOT_TUB_PRICE, formatRub } from './booking-context'

export function SiteFooter() {
  const {
    checkIn,
    setCheckIn,
    nights,
    setNights,
    house,
    setHouse,
    tubEvenings,
    setTubEvenings,
    subtotal,
    discount,
    total,
  } = useBooking()

  return (
    <footer id="book" className="border-t border-border bg-pine px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-amber">Прямое бронирование</span>
          <h2 className="mt-3 text-balance font-serif text-3xl text-cream sm:text-4xl md:text-5xl">
            Забронируйте напрямую и сэкономьте&nbsp;15%
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-moss">
            Без комиссий агрегаторов — только вы, лес и лучшая цена.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          {/* Calculator */}
          <Reveal className="rounded-3xl border border-border bg-background/50 p-6 sm:p-8">
            <div className="flex flex-col gap-5">
              <label className="flex flex-col gap-2">
                <span className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-moss">
                  <CalendarDays className="size-3.5" /> Дата заезда
                </span>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="rounded-xl bg-pine px-4 py-3 text-sm text-cream outline-none ring-1 ring-border [color-scheme:dark] focus:ring-amber"
                />
              </label>

              <div className="flex flex-col gap-2">
                <span className="text-xs uppercase tracking-wider text-moss">Домик</span>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(HOUSES) as Array<keyof typeof HOUSES>).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setHouse(key)}
                      className={`rounded-xl px-4 py-3 text-left text-sm transition-colors ${
                        house === key
                          ? 'bg-amber text-background'
                          : 'bg-pine text-foreground/80 ring-1 ring-border hover:ring-amber/50'
                      }`}
                    >
                      <span className="block font-medium">{HOUSES[key].name}</span>
                      <span className="text-xs opacity-80">{HOUSES[key].guests}</span>
                    </button>
                  ))}
                </div>
              </div>

              <Stepper
                label="Ночей"
                value={nights}
                min={1}
                onDec={() => setNights(nights - 1)}
                onInc={() => setNights(nights + 1)}
              />
              <Stepper
                label={`Вечеров с чаном (макс. ${nights})`}
                value={tubEvenings}
                min={0}
                onDec={() => setTubEvenings(tubEvenings - 1)}
                onInc={() => setTubEvenings(tubEvenings + 1)}
              />
            </div>
          </Reveal>

          {/* Summary */}
          <Reveal delay={120} className="flex flex-col rounded-3xl border border-amber/30 bg-background/60 p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl text-cream">Итог</h3>
              <span className="rounded-full bg-amber/15 px-3 py-1 text-xs font-medium text-amber">
                −15% прямое бронирование
              </span>
            </div>

            <dl className="mt-6 flex flex-col gap-3 text-sm">
              <Row
                label={`${HOUSES[house].name} × ${nights} ноч.`}
                value={formatRub(HOUSES[house].price * nights)}
              />
              <Row
                label={`Банный чан × ${tubEvenings} веч.`}
                value={formatRub(HOT_TUB_PRICE * tubEvenings)}
              />
              <div className="my-1 h-px bg-border" />
              <Row label="Подытог" value={formatRub(subtotal)} muted />
              <Row label="Скидка 15%" value={`−${formatRub(discount)}`} accent />
            </dl>

            <div className="mt-6 flex items-baseline justify-between border-t border-border pt-5">
              <span className="text-sm text-moss">К оплате</span>
              <span className="text-3xl font-semibold text-cream">{formatRub(total)}</span>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href="https://t.me/tikhoye_mesto_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-amber px-6 py-3.5 text-sm font-semibold text-background transition-transform hover:scale-[1.02]"
              >
                <Send className="size-4" /> Забронировать в Telegram
              </a>
              <a
                href="https://wa.me/79000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:border-amber hover:text-amber"
              >
                <MessageCircle className="size-4" /> Написать в WhatsApp
              </a>
            </div>
          </Reveal>
        </div>

        {/* Contacts + map */}
        <div className="mt-16 grid gap-8 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <a href="#top" className="flex items-center gap-2">
              <TreePine className="size-5 text-amber" />
              <span className="font-serif text-lg text-cream">Тихое Место</span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-moss">
              Бутик-глэмпинг на лесном хребте над Камой. Всесезонно, уединённо, с любовью к деталям.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider text-moss">Локация</h4>
            <a
              href="https://maps.google.com/?q=58.0736,56.2597"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-start gap-2 text-sm text-foreground/85 transition-colors hover:text-amber"
            >
              <MapPin className="mt-0.5 size-4 shrink-0 text-amber" />
              <span>
                с. Хохловка, Пермский край
                <br />
                <span className="text-moss">58.0736° N, 56.2597° E</span>
              </span>
            </a>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider text-moss">Связь</h4>
            <ul className="mt-3 flex flex-col gap-2 text-sm">
              <li>
                <a
                  href="https://t.me/tikhoye_mesto_bot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/85 transition-colors hover:text-amber"
                >
                  @tikhoye_mesto_bot
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/79000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/85 transition-colors hover:text-amber"
                >
                  WhatsApp-чат
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-moss sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Тихое Место · Самозанятый (НПД)</p>
          <div className="flex gap-4">
            <a href="#" className="transition-colors hover:text-cream">
              Политика конфиденциальности
            </a>
            <a href="#" className="transition-colors hover:text-cream">
              Instagram
            </a>
            <a href="#" className="transition-colors hover:text-cream">
              Telegram-канал
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function Stepper({
  label,
  value,
  min,
  onDec,
  onInc,
}: {
  label: string
  value: number
  min: number
  onDec: () => void
  onInc: () => void
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-foreground/85">{label}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onDec}
          disabled={value <= min}
          className="inline-flex size-9 items-center justify-center rounded-full border border-border text-cream transition-colors hover:border-amber hover:text-amber disabled:opacity-40"
          aria-label={`Уменьшить: ${label}`}
        >
          <Minus className="size-4" />
        </button>
        <span className="w-7 text-center font-serif text-xl text-cream" aria-live="polite">
          {value}
        </span>
        <button
          type="button"
          onClick={onInc}
          className="inline-flex size-9 items-center justify-center rounded-full border border-border text-cream transition-colors hover:border-amber hover:text-amber"
          aria-label={`Увеличить: ${label}`}
        >
          <Plus className="size-4" />
        </button>
      </div>
    </div>
  )
}

function Row({
  label,
  value,
  muted,
  accent,
}: {
  label: string
  value: string
  muted?: boolean
  accent?: boolean
}) {
  return (
    <div className="flex items-center justify-between">
      <dt className={muted ? 'text-moss' : 'text-foreground/85'}>{label}</dt>
      <dd className={accent ? 'text-amber' : 'text-cream'}>{value}</dd>
    </div>
  )
}
