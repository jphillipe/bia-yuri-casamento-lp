/* eslint-disable camelcase */
import type { Metadata } from 'next'

import {
  Cormorant_Garamond,
  Great_Vibes,
  Aguafina_Script,
} from 'next/font/google'
import './globals.css'
import StructuredData from '@/components/StructuredData'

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
  title: 'Casamento Bia & Yuri - 2025 | Celebre Conosco',
  description:
    'Junte-se a nós na celebração do casamento de Bia e Yuri. Confirme sua presença, veja nossa galeria de fotos e conheça nossa história de amor.',
  keywords:
    'casamento, Bia, Yuri, 2025, convite, celebração, amor, união, festa, cerimônia',
  authors: [{ name: 'Bia & Yuri' }],
  creator: 'Bia & Yuri',
  publisher: 'Bia & Yuri',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://www.biayuri.com.br/',
    siteName: 'Casamento Bia & Yuri',
    title: 'Casamento Bia & Yuri - 2025 | Celebre Conosco',
    description:
      'Junte-se a nós na celebração do casamento de Bia e Yuri. Confirme sua presença, veja nossa galeria de fotos e conheça nossa história de amor.',
    images: [
      {
        url: '/images/galeria/foto (1).jpg',
        width: 1200,
        height: 630,
        alt: 'Bia e Yuri - Foto do casal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Casamento Bia & Yuri - 2025',
    description: 'Junte-se a nós na celebração do casamento de Bia e Yuri.',
    images: ['/images/galeria/foto (1).jpg'],
  },
  alternates: {
    canonical: 'https://www.biayuri.com.br/',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <StructuredData />
      </head>
      <body
        className={`${cormorantGaramond.variable} ${greatVibes.variable} ${aguafinaScript.variable} font-cormorant relative antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
