import { Footer } from '@/components/ui/Templates/Footer'
import { Galeria } from '@/components/ui/Templates/Gallery'

import { Header } from '@/components/ui/Templates/Header'
import { Hero } from '@/components/ui/Templates/Hero'
import { SaveTheDate } from '@/components/ui/Templates/SavetTheDate'
import { NossaHistoria } from '@/components/ui/Templates/Timeline/timeline'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        {/* IDs adicionados para a navegação */}
        <section id="nossa-historia">
          <NossaHistoria />
        </section>

        <section id="save-the-date">
          <SaveTheDate />
        </section>

        <section id="galeria">
          <Galeria />
        </section>

        {/* Futuramente, você adicionará as outras seções aqui, como:
        <section id="convite">
          <Convite />
        </section>
        <section id="lista-presentes">
          <ListaDePresentes />
        </section>
        */}
      </main>
      <Footer />
    </>
  )
}
