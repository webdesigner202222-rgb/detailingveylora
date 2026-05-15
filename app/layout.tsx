import type { Metadata, Viewport } from 'next'
import { Inter, Syne } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin", "latin-ext"],
  variable: '--font-inter',
})

const syne = Syne({ 
  subsets: ["latin"],
  variable: '--font-syne',
  weight: ["400", "500", "600", "700", "800"],
})

export const metadata: Metadata = {
  title: 'APEX DETAILING | Premium Car Detailing Warszawa',
  description: 'Profesjonalny detailing samochodowy w Warszawie. Korekta lakieru, ochrona PPF, detailing zewnętrzny i wewnętrzny. Perfekcja w każdym detalu.',
  keywords: 'detailing warszawa, korekta lakieru, ppf, auto detailing, czyszczenie samochodu',
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pl" className={`${inter.variable} ${syne.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
