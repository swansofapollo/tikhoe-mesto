'use client'

import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useBooking, formatRub } from './booking-context'

export function MobileBookBar() {
  const { total } = useBooking()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 p-3 transition-transform duration-500 md:hidden ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <a
        href="#book"
        className="flex items-center justify-between gap-3 rounded-full glass-dark px-5 py-3 shadow-2xl shadow-black/50"
      >
        <span className="flex flex-col leading-tight">
          <span className="text-[11px] text-moss">от {formatRub(total)}</span>
          <span className="text-sm font-semibold text-cream">Забронировать</span>
        </span>
        <span className="inline-flex size-10 items-center justify-center rounded-full bg-amber text-background">
          <ArrowRight className="size-4" />
        </span>
      </a>
    </div>
  )
}
