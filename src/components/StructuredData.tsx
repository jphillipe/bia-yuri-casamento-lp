export default function StructuredData() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: 'Casamento Bia & Yuri',
    description:
      'Celebração do casamento de Bia e Yuri. Junte-se a nós neste dia especial.',
    startDate: '2025-12-31T18:00:00-03:00', // Ajuste a data conforme necessário
    endDate: '2026-01-01T02:00:00-03:00', // Ajuste a data conforme necessário
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: 'Local da Cerimônia', // Ajuste conforme necessário
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Cidade', // Ajuste conforme necessário
        addressRegion: 'Estado', // Ajuste conforme necessário
        addressCountry: 'BR',
      },
    },
    organizer: {
      '@type': 'Person',
      name: 'Bia & Yuri',
    },
    performer: [
      {
        '@type': 'Person',
        name: 'Bia',
      },
      {
        '@type': 'Person',
        name: 'Yuri',
      },
    ],
    image: [
      'https://www.biayuri.com.br/images/galeria/foto (1).jpg',
      'https://www.biayuri.com.br/images/galeria/foto (2).jpg',
      'https://www.biayuri.com.br/images/galeria/foto (3).jpg',
    ],
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'BRL',
      availability: 'https://schema.org/InStock',
      validFrom: '2024-01-01',
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
