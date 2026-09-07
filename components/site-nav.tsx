'use client'

import { useEffect, useState } from 'react'
import { Menu, X, TreePine } from 'lucide-react'

const LINKS = [
  { href: '#houses', label: 'Домики' },
  { href: '#spa', label: 'SPA-чан' },
  { href: '#perks', label: 'Преимущества' },
  { href: '#rules', label: 'Правила' },
  { href: '#reviews', label: 'Отзывы' },
]

export function SiteNav() {
  const [visible, setVisible] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-4 pt-4 transition-all duration-500 ${
        visible ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0 pointer-events-none'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full glass-dark px-5 py-3 shadow-lg shadow-black/30">
        <a href="#top" className="flex items-center gap-2">
          <TreePine className="size-5 text-amber" aria-hidden="true" />
          <span className="font-serif text-lg tracking-wide text-cream">Тихое&nbsp;Место</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-moss transition-colors hover:text-cream"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#book"
            className="hidden rounded-full bg-amber px-5 py-2 text-sm font-semibold text-background transition-transform hover:scale-105 md:inline-block"
          >
            Забронировать
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-full text-cream md:hidden"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 top-0 z-40 flex flex-col bg-background/95 px-6 pt-24 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-2">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-border py-4 font-serif text-2xl text-cream"
              >
                {l.label}
              </a>
            ))}
          </div>
          <a
            href="#book"
            onClick={() => setOpen(false)}
            className="mt-8 rounded-full bg-amber py-4 text-center text-base font-semibold text-background"
          >
            Забронировать
          </a>
        </div>
      )}
    </header>
  )
}
