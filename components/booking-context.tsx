'use client'

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

export type HouseType = 'duo' | 'nest'

export const HOUSES: Record<
  HouseType,
  { name: string; guests: string; price: number; minGuests: number; maxGuests: number }
> = {
  duo: { name: 'Хижина для двоих', guests: '2 гостя', price: 7500, minGuests: 2, maxGuests: 2 },
  nest: { name: 'Лесное Гнездо', guests: '2–4 гостя', price: 8500, minGuests: 2, maxGuests: 4 },
}

export const HOT_TUB_PRICE = 4500
export const DIRECT_DISCOUNT = 0.15

type BookingState = {
  checkIn: string
  setCheckIn: (v: string) => void
  nights: number
  setNights: (v: number) => void
  house: HouseType
  setHouse: (v: HouseType) => void
  guests: number
  setGuests: (v: number) => void
  tubEvenings: number
  setTubEvenings: (v: number) => void
  subtotal: number
  discount: number
  total: number
}

const BookingContext = createContext<BookingState | null>(null)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [checkIn, setCheckIn] = useState('')
  const [nights, setNightsRaw] = useState(2)
  const [house, setHouseRaw] = useState<HouseType>('duo')
  const [guests, setGuestsRaw] = useState(2)
  const [tubEvenings, setTubEveningsRaw] = useState(1)

  const setNights = (v: number) => {
    const n = Math.max(1, Math.min(30, Math.round(v) || 1))
    setNightsRaw(n)
    setTubEveningsRaw((t) => Math.min(t, n))
  }

  const setHouse = (v: HouseType) => {
    setHouseRaw(v)
    setGuestsRaw((g) => Math.max(HOUSES[v].minGuests, Math.min(HOUSES[v].maxGuests, g)))
  }

  const setGuests = (v: number) => {
    const { minGuests, maxGuests } = HOUSES[house]
    setGuestsRaw(Math.max(minGuests, Math.min(maxGuests, Math.round(v) || minGuests)))
  }

  const setTubEvenings = (v: number) => {
    setTubEveningsRaw(Math.max(0, Math.min(nights, Math.round(v) || 0)))
  }

  const value = useMemo<BookingState>(() => {
    const subtotal = HOUSES[house].price * nights + HOT_TUB_PRICE * tubEvenings
    const discount = Math.round(subtotal * DIRECT_DISCOUNT)
    return {
      checkIn,
      setCheckIn,
      nights,
      setNights,
      house,
      setHouse,
      guests,
      setGuests,
      tubEvenings,
      setTubEvenings,
      subtotal,
      discount,
      total: subtotal - discount,
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkIn, nights, house, guests, tubEvenings])

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used within BookingProvider')
  return ctx
}

export function formatRub(n: number) {
  return new Intl.NumberFormat('ru-RU').format(n) + ' ₽'
}
