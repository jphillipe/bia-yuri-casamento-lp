/* eslint-disable camelcase */
import type { Metadata } from 'next'

import {
  Cormorant_Garamond,
  Great_Vibes,
  Aguafina_Script,
} from 'next/font/google'
import './globals.css'

const cormorantGaramond = Cormorant_Garamond({
  variable: '--font-cormorant-garamond',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
})

const greatVibes = Great_Vibes({
  variable: '--font-great-vibes',
  subsets: ['latin'],
  weight: ['400'],
})

const aguafinaScript = Aguafina_Script({
  variable: '--font-aguafina-script',
  subsets: ['latin'],
  weight: ['400'],
})

export const metadata: Metadata = {
  title: 'Casamento - Bia & Yuri',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${cormorantGaramond.variable} ${greatVibes.variable} ${aguafinaScript.variable} font-cormorant relative antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
