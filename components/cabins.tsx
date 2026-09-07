'use client'

import { useState } from 'react'
import {
  Bed,
  Maximize,
  ShowerHead,
  Coffee,
  Sun,
  Flame,
  Trees,
  Ruler,
  ImageIcon,
  ArrowRight,
} from 'lucide-react'
import { Reveal } from './reveal'
import { Lightbox, type Slide } from './lightbox'
import { useBooking, type HouseType, formatRub } from './booking-context'

type Cabin = {
  id: HouseType
  name: string
  en: string
  area: string
  price: number
  blurb: string
  specs: { icon: typeof Bed; label: string }[]
  images: Slide[]
}

const CABINS: Cabin[] = [
  {
    id: 'duo',
    name: 'Хижина для двоих',
    en: 'Romantic sanctuary for 2',
    area: '18 м²',
    price: 7500,
    blurb: 'Идеально для пары. 100% приватная терраса с видом на восход над рекой.',
    specs: [
      { icon: Maximize, label: 'Панорамная стеклянная стена' },
      { icon: Bed, label: 'Кровать King-size к рассвету' },
      { icon: ShowerHead, label: 'Санузел с тропическим душем' },
      { icon: Coffee, label: 'Кухня с кофе-баром' },
      { icon: Sun, label: 'Дизайнерский пегборд' },
      { icon: Trees, label: 'Тёплый тамбур' },
    ],
    images: [
      { src: '/images/cabin1-interior.png', alt: 'Интерьер хижины для двоих с панорамным окном' },
      { src: '/images/cabin1-exterior.png', alt: 'Внешний вид хижины для двоих среди сосен' },
      { src: '/images/cabin1-bath.png', alt: 'Ванная комната с тропическим душем' },
      { src: '/images/deck-view.png', alt: 'Вид с террасы на туманную реку на рассвете' },
    ],
  },
  {
    id: 'nest',
    name: 'Лесное Гнездо',
    en: 'Family & friends cabin for 2–4',
    area: '22 м²',
    price: 8500,
    blurb: 'Для семьи и друзей. Обеденная пергола на улице и зона костровища.',
    specs: [
      { icon: Bed, label: 'King-кровать + диван-трансформер' },
      { icon: Maximize, label: 'Панорамное остекление' },
      { icon: Trees, label: 'Обеденная пергола на улице' },
      { icon: Flame, label: 'Зона костровища' },
      { icon: ShowerHead, label: 'Полный санузел' },
      { icon: Coffee, label: 'Кухня с кофе-баром' },
    ],
    images: [
      { src: '/images/cabin2-interior.png', alt: 'Интерьер Лесного Гнезда для компании' },
      { src: '/images/cabin2-exterior.png', alt: 'Внешний вид Лесного Гнезда с перголой' },
      { src: '/images/firepit.png', alt: 'Зона костровища вечером' },
      { src: '/images/deck-view.png', alt: 'Вид на реку с террасы' },
    ],
  },
]

export function Cabins() {
  const [lightbox, setLightbox] = useState<{ cabin: number; index: number } | null>(null)

  return (
    <section id="houses" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-amber">Наши домики</span>
          <h2 className="mt-3 text-balance font-serif text-3xl text-cream sm:text-4xl md:text-5xl">
            Два укрытия среди вековых сосен
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-moss">
            Всего два дома на участке в 17 соток — между ними 30 метров тишины и ни одного соседа в
            поле зрения.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {CABINS.map((cabin, ci) => (
            <Reveal key={cabin.id} delay={ci * 120}>
              <CabinCard cabin={cabin} onOpen={(index) => setLightbox({ cabin: ci, index })} />
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox
        slides={lightbox ? CABINS[lightbox.cabin].images : []}
        index={lightbox ? lightbox.index : null}
        onClose={() => setLightbox(null)}
        onIndex={(index) => setLightbox((prev) => (prev ? { ...prev, index } : prev))}
      />
    </section>
  )
}

function CabinCard({ cabin, onOpen }: { cabin: Cabin; onOpen: (index: number) => void }) {
  const [active, setActive] = useState(0)
  const [plan, setPlan] = useState(false)
  const { setHouse } = useBooking()

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card">
      <div className="relative aspect-[4/3] overflow-hidden">
        <button
          type="button"
          onClick={() => onOpen(active)}
          className="absolute inset-0 h-full w-full"
          aria-label={`Открыть галерею · ${cabin.name}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={plan ? '/placeholder.svg?height=600&width=800&query=cabin+floor+plan' : cabin.images[active].src}
            alt={plan ? `План этажа · ${cabin.name}` : cabin.images[active].alt}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </button>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />

        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-full glass-dark px-3 py-1 text-xs text-cream">{cabin.area}</span>
        </div>

        <button
          type="button"
          onClick={() => setPlan((v) => !v)}
          className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full glass-dark px-3 py-1.5 text-xs text-cream transition-colors hover:text-amber"
        >
          {plan ? <ImageIcon className="size-3.5" /> : <Ruler className="size-3.5" />}
          {plan ? 'Фото' : 'План'}
        </button>

        {/* Thumbnails */}
        {!plan && (
          <div className="absolute inset-x-4 bottom-4 flex gap-2">
            {cabin.images.map((img, i) => (
              <button
                key={img.src + i}
                type="button"
                onClick={() => setActive(i)}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  i === active ? 'bg-amber' : 'bg-cream/30 hover:bg-cream/60'
                }`}
                aria-label={`Показать фото ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-2xl text-cream">{cabin.name}</h3>
          <span className="text-xs uppercase tracking-wider text-moss">{cabin.area}</span>
        </div>
        <p className="mt-1 text-sm italic text-terracotta">{cabin.en}</p>
        <p className="mt-3 text-sm leading-relaxed text-moss">{cabin.blurb}</p>

        <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {cabin.specs.map((s) => (
            <li key={s.label} className="flex items-center gap-2 text-sm text-foreground/85">
              <s.icon className="size-4 shrink-0 text-amber" aria-hidden="true" />
              {s.label}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-5">
          <div>
            <span className="text-xs text-moss">от</span>
            <p className="text-2xl font-semibold text-cream">{formatRub(cabin.price)}</p>
            <span className="text-xs text-moss">за ночь</span>
          </div>
          <a
            href="#book"
            onClick={() => setHouse(cabin.id)}
            className="group/btn inline-flex items-center gap-2 rounded-full bg-amber px-5 py-3 text-sm font-semibold text-background transition-transform hover:scale-105"
          >
            Забронировать
            <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" />
          </a>
        </div>
      </div>
    </article>
  )
}
