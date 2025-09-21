import { Footer } from '@/components/ui/Templates/Footer'
import { Galeria } from '@/components/ui/Templates/Gallery'

import { Header } from '@/components/ui/Templates/Header'
import { Hero } from '@/components/ui/Templates/Hero'
import { Convite } from '@/components/ui/Templates/Invitation'
import { Rsvp } from '@/components/ui/Templates/List'
import { SaveTheDate } from '@/components/ui/Templates/SavetTheDate'
import { NossaHistoria } from '@/components/ui/Templates/Timeline/timeline'

export default function Home() {
  return (
    <>
      <Header />
      <main role="main">
        <Hero />

        <section id="nossa-historia" aria-labelledby="nossa-historia-title">
          <NossaHistoria />
        </section>

        <section id="save-the-date" aria-labelledby="save-the-date-title">
          <SaveTheDate />
        </section>

        <section id="convite" aria-labelledby="convite-title">
          <Convite />
        </section>

        <section id="galeria" aria-labelledby="galeria-title">
          <Galeria />
        </section>

        <section id="lista-presentes" aria-labelledby="lista-presentes-title">
          <Rsvp />
        </section>
      </main>
      <Footer />
    </>
  )
}
