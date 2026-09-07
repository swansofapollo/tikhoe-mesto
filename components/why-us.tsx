'use client'

import { ShieldCheck, Mountain, Dog, Wifi, KeyRound, Footprints } from 'lucide-react'
import { Reveal } from './reveal'

const PERKS = [
  {
    icon: ShieldCheck,
    title: '100% Приватность',
    text: 'Только 2 дома на участке в 17 соток. 30 метров между домиками и ноль соседей в поле зрения.',
  },
  {
    icon: Mountain,
    title: 'Панорама на Каму',
    text: '60 метров над водой. Встречайте рассветы и речной туман прямо из кровати.',
  },
  {
    icon: Dog,
    title: 'Отдых с хвостиками',
    text: 'Мы рады вашим собакам! Огороженные зоны участка и лесные тропы для прогулок.',
  },
  {
    icon: Wifi,
    title: 'Быстрый Wi-Fi и Smart TV',
    text: 'Скоростной интернет, Smart TV с онлайн-кинотеатром и колонка с Алисой для уютных вечеров.',
  },
  {
    icon: KeyRound,
    title: 'Бесконтактный заезд',
    text: 'Умные замки TTLock и заранее прогретый домик к моменту вашего приезда.',
  },
  {
    icon: Footprints,
    title: 'Эко-тропа и костровище',
    text: 'Босоногая тропа из шишек и речного камня, костровая чаша для маршмеллоу и акустики.',
  },
]

export function WhyUs() {
  return (
    <section id="perks" className="px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-amber">Почему мы</span>
          <h2 className="mt-3 text-balance font-serif text-3xl text-cream sm:text-4xl md:text-5xl">
            Шесть причин остаться подольше
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PERKS.map((perk, i) => (
            <Reveal key={perk.title} delay={(i % 3) * 100}>
              <div className="group h-full rounded-3xl border border-border bg-card p-7 transition-colors hover:border-amber/40">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-background/50 text-amber transition-colors group-hover:bg-amber group-hover:text-background">
                  <perk.icon className="size-6" />
                </span>
                <h3 className="mt-5 font-serif text-xl text-cream">{perk.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-moss">{perk.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
