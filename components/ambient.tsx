'use client'

import { Coffee, BookOpen, Bed, Leaf } from 'lucide-react'
import { Reveal } from './reveal'

const DETAILS = [
  { icon: Coffee, title: 'Дрип-кофе', text: 'Пакеты от локальных обжарщиков' },
  { icon: BookOpen, title: 'Пегборд-библиотека', text: 'Книги и настольные игры' },
  { icon: Bed, title: 'Льняное бельё', text: 'Мягкий текстиль ручной стирки' },
  { icon: Leaf, title: 'Травяные чаи', text: 'Сборы из уральских трав' },
]

export function Ambient() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative min-h-[70vh]">
        <div
          className="absolute inset-0 animate-kenburns bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/ambient-banner.png)' }}
          role="img"
          aria-label="Кинематографичный кадр интерьера домика с тёплым светом"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/70" />

        <div className="relative mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-5 py-24">
          <Reveal className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.25em] text-amber">Детали</span>
            <h2 className="mt-3 text-balance font-serif text-3xl text-cream sm:text-4xl md:text-5xl">
              Внимание к каждому тактильному моменту
            </h2>
            <p className="mt-4 leading-relaxed text-foreground/80">
              Мы продумали мелочи, из которых складывается ощущение дома — от аромата свежего кофе до
              фактуры льна под ладонью.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DETAILS.map((d, i) => (
              <Reveal key={d.title} delay={i * 90}>
                <div className="h-full rounded-2xl glass-dark p-6">
                  <d.icon className="size-6 text-amber" />
                  <h3 className="mt-4 font-serif text-lg text-cream">{d.title}</h3>
                  <p className="mt-1 text-sm text-moss">{d.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
