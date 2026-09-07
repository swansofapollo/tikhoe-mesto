import { BookingProvider } from '@/components/booking-context'
import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { Cabins } from '@/components/cabins'
import { Spa } from '@/components/spa'
import { WhyUs } from '@/components/why-us'
import { Ambient } from '@/components/ambient'
import { Reviews } from '@/components/reviews'
import { RulesFaq } from '@/components/rules-faq'
import { SiteFooter } from '@/components/site-footer'
import { MobileBookBar } from '@/components/mobile-book-bar'

export default function Page() {
  return (
    <BookingProvider>
      <SiteNav />
      <main>
        <Hero />
        <Cabins />
        <Spa />
        <WhyUs />
        <Ambient />
        <Reviews />
        <RulesFaq />
        <SiteFooter />
      </main>
      <MobileBookBar />
    </BookingProvider>
  )
}
