import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Casamento Bia & Yuri',
    short_name: 'Bia & Yuri',
    description: 'Site oficial do casamento de Bia e Yuri',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#d4af37',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
    categories: ['lifestyle', 'social'],
    lang: 'pt-BR',
    orientation: 'portrait-primary',
    scope: '/',
  }
}
