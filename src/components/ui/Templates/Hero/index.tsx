// src/components/ui/Templates/Hero/index.tsx
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import img1 from '@/assets/Hero/carroussel-1.jpg'
import img2 from '@/assets/Hero/carroussel-2.jpg'
import img3 from '@/assets/Hero/carroussel-3.jpg'

const carouselImages = [
  {
    src: img1,
    alt: 'Beatriz e Yuri',
  },
  {
    src: img2,
    alt: 'Beatriz e Yuri',
  },
  {
    src: img3,
    alt: 'Beatriz e Yuri',
  },
]

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden py-10 md:max-h-[calc(100vh-80px)]">
      {/* Adicione justify-between aqui */}
      <div className="container mx-auto grid grid-cols-1 items-center gap-8 px-4 md:grid-cols-2 md:justify-between">
        <div className="order-2 flex max-w-[590px] flex-col items-center justify-center text-center md:order-1 md:text-left">
          <p className="text-5xl font-bold tracking-widest text-gray-700 [text-shadow:0_5px_5px_rgba(0,0,0,0.30)]">
            Vamos dizer SIM!
          </p>
          <h1 className="font-great-vibes mt-10 h-[200px] text-7xl text-[#286F96] md:text-8xl">
            <span> Beatriz </span>
            <span className="font-aguafina-script relative top-12 -ml-7 text-8xl text-[#6766664D]">
              &
            </span>
            <span className="relative top-24 -ml-6"> Yuri </span>
          </h1>
          <Button
            variant="default"
            className="mt-20 w-full px-8 py-6 text-2xl font-semibold"
            asChild
          >
            <Link href="/lista-de-presentes">Acessar Lista de Presentes</Link>
          </Button>
        </div>

        {/* Removi a cor de fundo de debug e ajustei o container da imagem */}
        <div className="order-1 w-full max-w-[840px] justify-self-end md:order-2">
          <Carousel
            className="w-full"
            opts={{
              loop: true,
            }}
          >
            <CarouselContent>
              {carouselImages.map((image, index) => (
                <CarouselItem key={index}>
                  {/* Container da imagem ajustado */}
                  <div className="relative h-[400px] w-full overflow-hidden rounded-tl-[100px] rounded-br-[100px] md:h-[720px] md:rounded-tl-[200px] md:rounded-br-[200px]">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover object-bottom"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute top-1/2 left-4 -translate-y-1/2" />
            <CarouselNext className="absolute top-1/2 right-4 -translate-y-1/2" />
          </Carousel>
        </div>
      </div>
    </section>
  )
}
