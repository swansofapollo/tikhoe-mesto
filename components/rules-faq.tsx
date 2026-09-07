'use client'

import { useState } from 'react'
import { Plus, Clock, Moon, Flame, Car } from 'lucide-react'
import { Reveal } from './reveal'

const ITEMS = [
  {
    icon: Clock,
    q: 'Заезд и выезд',
    a: 'Заезд с 15:00, выезд до 12:00. Бесконтактное заселение по умным замкам TTLock — код придёт заранее.',
  },
  {
    icon: Moon,
    q: 'Тихие часы',
    a: 'Строго после 22:00. Пожалуйста, без громких уличных аудиосистем — мы бережём тишину для всех гостей.',
  },
  {
    icon: Flame,
    q: 'Пожарная безопасность',
    a: 'Огонь только в специально отведённых костровых чашах и печи банного чана. Внутри домиков открытый огонь запрещён.',
  },
  {
    icon: Car,
    q: 'Как добраться',
    a: '40 минут на машине от Перми или прямой автобус №340 до села Хохловка. Парковка на территории.',
  },
]

export function RulesFaq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="rules" className="px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-amber">Правила и FAQ</span>
          <h2 className="mt-3 text-balance font-serif text-3xl text-cream sm:text-4xl md:text-5xl">
            Чтобы отдых был спокойным
          </h2>
        </Reveal>

        <div className="mt-12 flex flex-col gap-3">
          {ITEMS.map((item, i) => {
            const isOpen = open === i
            return (
              <Reveal key={item.q} delay={i * 70}>
                <div className="overflow-hidden rounded-2xl border border-border bg-card">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <item.icon className="size-5 shrink-0 text-amber" />
                    <span className="flex-1 font-serif text-lg text-cream">{item.q}</span>
                    <Plus
                      className={`size-5 shrink-0 text-moss transition-transform duration-300 ${
                        isOpen ? 'rotate-45 text-amber' : ''
                      }`}
                    />
                  </button>
                  <div
                    className="grid transition-all duration-300 ease-out"
                    style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 pl-14 text-sm leading-relaxed text-moss">{item.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
