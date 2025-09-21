'use client'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel'
import img1 from '@/assets/Hero/carroussel-1.jpg'
import img2 from '@/assets/Hero/carroussel-2.jpg'
import img3 from '@/assets/Hero/carroussel-3.jpg'

const carouselImages = [
  {
    src: img1,
    alt: 'Beatriz e Yuri',
    objectPosition: 'right center',
  },
  {
    src: img2,
    alt: 'Beatriz e Yuri',
    objectPosition: 'center center',
  },
  {
    src: img3,
    alt: 'Beatriz e Yuri',
    objectPosition: 'center center',
  },
]

export function Hero() {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!api) {
      return
    }

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

  const scrollTo = (index: number) => {
    api?.scrollTo(index)
  }

  return (
    <section className="relative w-full overflow-hidden py-10 lg:max-h-[calc(100vh-80px)]">
      {/* Adicione justify-between aqui */}
      <div className="container mx-auto grid grid-cols-1 items-center gap-8 px-4 lg:grid-cols-2 lg:justify-between">
        <div className="order-2 flex max-w-[590px] flex-col items-center justify-center text-center lg:order-1 lg:text-left">
          <h1 className="font-great-vibes h-[200px] text-7xl text-[#286F96] lg:text-8xl">
            <span> Beatriz </span>
            <span className="font-aguafina-script relative top-12 -ml-7 text-8xl text-[#6766664D]">
              &
            </span>
            <span className="relative top-24 -ml-6"> Yuri </span>
          </h1>
          <p className="mt-8 text-3xl font-semibold text-gray-700">
            Vamos casar
          </p>
          <p
            className="mt-6 text-4xl tracking-wide text-gray-800"
            style={{ fontFamily: 'Bona Nova SC, serif' }}
          >
            01 NOVEMBRO 2025
          </p>
          <p className="mt-4 text-3xl font-semibold text-gray-700">
            Esperamos você!
          </p>
          <Button
            variant="default"
            className="mt-8 w-full px-8 py-6 text-2xl font-semibold"
            asChild
          >
            <a href="https://linktr.ee/nosbiyu" target="_blank">
              Acessar Lista de Presentes
            </a>
          </Button>
        </div>

        {/* Removi a cor de fundo de debug e ajustei o container da imagem */}
        <div className="order-1 w-full max-w-[840px] justify-self-center lg:order-2 lg:justify-self-end">
          <div className="relative">
            <Carousel
              className="w-full"
              setApi={setApi}
              opts={{
                loop: true,
              }}
            >
              <CarouselContent>
                {carouselImages.map((image, index) => (
                  <CarouselItem key={index}>
                    {/* Container da imagem ajustado */}
                    <div className="relative h-[400px] w-full overflow-hidden rounded-tl-[100px] rounded-br-[100px] lg:h-[720px] lg:rounded-tl-[200px] lg:rounded-br-[200px]">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover"
                        style={{ objectPosition: image.objectPosition }}
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>

            {/* Dots de paginação */}
            <div className="mt-4 flex justify-center space-x-2">
              {Array.from({ length: count }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollTo(index)}
                  className={`h-2 w-2 rounded-full transition-all duration-300 ${
                    current === index + 1
                      ? 'w-6 bg-[#286F96]'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Ir para slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
