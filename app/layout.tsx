import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Тихое Место — бутик-глэмпинг на хребте над Камой',
  description:
    'Всесезонные дизайнерские мини-дома, горячий чан на дровах и абсолютное уединение посреди вековых сосен. Хохловка, Пермский край.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#121815',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className={`${playfair.variable} ${jakarta.variable} bg-background`}>
      <body className="antialiased font-sans">
        <div className="fixed inset-0 -z-10 bg-background">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-25 blur-3xl"
            style={{ backgroundImage: 'url(/images/hero-forest.jpg)' }}
            role="img"
            aria-label="Туманный сосновый лес на хребте над рекой"
          />
        </div>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
