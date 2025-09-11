// src/components/ui/Templates/Galeria/index.tsx
'use client'

import { useState } from 'react' // 1. Importe o useState
import Image from 'next/image'
import Marquee from 'react-fast-marquee'
import { motion } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox' // 2. Importe o Lightbox
import 'yet-another-react-lightbox/styles.css' // e seus estilos

const galleryImages = [
  {
    src: '/images/galeria/foto (1).jpg',
    alt: 'Foto 1',
    objectPosition: 'center center',
  },
  {
    src: '/images/galeria/foto (2).jpg',
    alt: 'Foto 2',
    objectPosition: 'center center',
  },
  {
    src: '/images/galeria/foto (3).jpg',
    alt: 'Foto 3',
    objectPosition: 'center center',
  },
  {
    src: '/images/galeria/foto (4).jpg',
    alt: 'Foto 4',
    objectPosition: 'center center',
  },
  {
    src: '/images/galeria/foto (5).jpg',
    alt: 'Foto 5',
    objectPosition: 'center center',
  },
  {
    src: '/images/galeria/foto (6).jpg',
    alt: 'Foto 6',
    objectPosition: 'center center',
  },
  {
    src: '/images/galeria/foto (7).jpg',
    alt: 'Foto 7',
    objectPosition: 'center center',
  },
  {
    src: '/images/galeria/foto (8).jpg',
    alt: 'Foto 8',
    objectPosition: 'center top',
  },
  {
    src: '/images/galeria/foto (9).jpg',
    alt: 'Foto 9',
    objectPosition: 'center center',
  },
  {
    src: '/images/galeria/foto (10).jpg',
    alt: 'Foto 10',
    objectPosition: 'center center',
  },
]

export function Galeria() {
  // 3. Crie estados para controlar o lightbox
  const [open, setOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const openLightbox = (index: number) => {
    setCurrentIndex(index)
    setOpen(true)
  }

  return (
    <motion.section
      className="w-full bg-white/50 py-20"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1 }}
    >
      <div className="container mx-auto flex flex-col items-center">
        <h2 className="font-great-vibes text-6xl text-[#286F96]">
          Galeria de Fotos
        </h2>

        <div className="my-4 flex w-64 items-center justify-center">
          <div className="h-px flex-grow bg-gray-300" />
          <div className="mx-4 h-3 w-3 rotate-45 bg-gray-400" />
          <div className="h-px flex-grow bg-gray-300" />
        </div>

        <div className="mt-8 flex w-full flex-col gap-6 overflow-hidden">
          {/* Linha de cima */}
          <Marquee direction="left" speed={40} pauseOnHover>
            {galleryImages.map((image, index) => (
              <div
                key={`top-${index}`}
                className="mx-3 h-[250px] w-[250px] flex-shrink-0 cursor-pointer overflow-hidden rounded-2xl shadow-lg"
                onClick={() => openLightbox(index)} // 4. Adicione o evento de clique
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={250}
                  height={250}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
                  style={{ objectPosition: image.objectPosition }}
                />
              </div>
            ))}
          </Marquee>

          {/* Linha de baixo */}
          <Marquee direction="right" speed={40} pauseOnHover>
            {galleryImages
              .slice()
              .reverse()
              .map((image, index) => {
                // Ajusta o índice para corresponder ao array original
                const originalIndex = galleryImages.length - 1 - index
                return (
                  <div
                    key={`bottom-${index}`}
                    className="mx-3 h-[250px] w-[250px] flex-shrink-0 cursor-pointer overflow-hidden rounded-2xl shadow-lg"
                    onClick={() => openLightbox(originalIndex)} // 4. Adicione o evento de clique
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={250}
                      height={250}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
                      style={{ objectPosition: image.objectPosition }}
                    />
                  </div>
                )
              })}
          </Marquee>
        </div>
      </div>

      {/* 5. Adicione o componente Lightbox */}
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={galleryImages}
        index={currentIndex}
      />
    </motion.section>
  )
}
