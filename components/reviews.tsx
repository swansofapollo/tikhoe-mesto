'use client'

import { useState } from 'react'
import { Star, ChevronLeft, ChevronRight, BadgeCheck } from 'lucide-react'
import { Reveal } from './reveal'

const REVIEWS = [
  {
    name: 'Анна и Кирилл',
    avatar: '/images/avatar1.png',
    text: 'Приехали зимой — и это волшебство. Чан с горячей водой под снегом и звёздами, а внутри тепло и идеально чисто. Уезжать не хотелось.',
    tag: 'Зимний заезд',
  },
  {
    name: 'Дмитрий',
    avatar: '/images/avatar2.png',
    text: 'Тишина, которую не купишь в городе. Проснулся, а за панорамным окном туман над Камой. Бесконтактный заезд — вообще не встретили ни одного человека.',
    tag: 'Соло-ретрит',
  },
  {
    name: 'Мария',
    avatar: '/images/avatar3.png',
    text: 'Приехали с собакой, всё продумано. Рассвет прямо из кровати, кофе из локальной обжарки и чан вечером. Вернёмся обязательно.',
    tag: 'Отдых с питомцем',
  },
]

export function Reviews() {
  const [i, setI] = useState(0)
  const review = REVIEWS[i]

  return (
    <section id="reviews" className="bg-pine px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-amber">Отзывы гостей</span>
          <h2 className="mt-3 text-balance font-serif text-3xl text-cream sm:text-4xl md:text-5xl">
            Что говорят о тишине
          </h2>
        </Reveal>

        <Reveal delay={120} className="mt-12">
          <figure className="rounded-3xl border border-border bg-background/40 p-8 text-center sm:p-12">
            <div className="flex justify-center gap-1" aria-label="5 из 5">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className="size-5 fill-amber text-amber" />
              ))}
            </div>
            <blockquote className="mt-6 text-balance font-serif text-xl leading-relaxed text-cream sm:text-2xl">
              «{review.text}»
            </blockquote>
            <figcaption className="mt-8 flex items-center justify-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={review.avatar || '/placeholder.svg'}
                alt={review.name}
                className="size-12 rounded-full object-cover"
              />
              <div className="text-left">
                <p className="flex items-center gap-1.5 font-medium text-cream">
                  {review.name}
                  <BadgeCheck className="size-4 text-amber" aria-label="Проверенный отзыв" />
                </p>
                <p className="text-xs text-moss">{review.tag}</p>
              </div>
            </figcaption>
          </figure>
        </Reveal>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setI((v) => (v - 1 + REVIEWS.length) % REVIEWS.length)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-border text-cream transition-colors hover:border-amber hover:text-amber"
            aria-label="Предыдущий отзыв"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex gap-2">
            {REVIEWS.map((_, d) => (
              <button
                key={d}
                type="button"
                onClick={() => setI(d)}
                className={`size-2.5 rounded-full transition-colors ${
                  d === i ? 'bg-amber' : 'bg-moss/40 hover:bg-moss'
                }`}
                aria-label={`Отзыв ${d + 1}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setI((v) => (v + 1) % REVIEWS.length)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-border text-cream transition-colors hover:border-amber hover:text-amber"
            aria-label="Следующий отзыв"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
