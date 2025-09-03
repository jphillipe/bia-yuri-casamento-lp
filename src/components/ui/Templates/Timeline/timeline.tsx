// src/components/ui/Templates/NossaHistoria/index.tsx
'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const timelineEvents = [
  {
    date: '26/04/2022',
    title: 'PRIMEIRO CONTATO',
    description: 'Tudo começou com uma mensagem no Instagram',
    image: '/images/timeline/primeiro-contato.svg',
    align: 'right',
  },
  {
    date: '26/07/2022',
    title: 'PEDIDO DE NAMORO',
    description: 'E aguardamos ansiosamente pelo nosso grande encontro',
    image: '/images/timeline/pedido-namoro.svg',
    align: 'left',
  },
  {
    date: '06/09/2022',
    title: 'PRIMEIRO BEIJO',
    description: 'E nunca mais nos desgrudamos',
    image: '/images/timeline/primeiro-beijo.svg',
    align: 'right',
  },
  {
    date: '26/07/2024',
    title: 'PEDIDO DE CASAMENTO',
    description: 'Depois de 2 anos de amor, o grande pedido chegou',
    image: '/images/timeline/pedido-casamento.svg',
    align: 'left',
  },
  {
    date: '01/11/2025',
    title: 'O GRANDE DIA',
    description: 'Em breve...',
    image: '/images/timeline/o-grande-dia.svg',
    align: 'right',
  },
]

function TimelineIcon() {
  return (
    <motion.div
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="absolute left-1/2 z-10 -translate-x-1/2 transform"
    >
      <div className="h-3 w-3 rotate-45 bg-gray-400" />
    </motion.div>
  )
}

export function NossaHistoria() {
  return (
    <section className="w-full overflow-x-hidden bg-white/50 py-20">
      <div className="container mx-auto flex flex-col items-center px-4">
        <h2 className="font-great-vibes text-6xl text-[#286F96]">
          Nossa História
        </h2>
        <div className="relative mt-12 w-full max-w-5xl">
          <div className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 border-l-2 border-dashed border-gray-300" />

          <div className="relative flex flex-col gap-16">
            {timelineEvents.map((event, index) => (
              <div key={index} className="relative flex w-full items-center">
                <TimelineIcon />

                {event.align === 'left' ? (
                  <>
                    <motion.div
                      className="w-1/2 pr-10 text-right"
                      initial={{ opacity: 0, x: -100 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                    >
                      <p className="text-primary text-3xl font-medium italic">
                        {event.date}
                      </p>
                      <h3 className="text-primary mt-2 text-2xl leading-10 font-bold tracking-wider">
                        {event.title}
                      </h3>
                      <p className="mt-2 ml-auto max-w-2xs text-2xl font-bold text-gray-600">
                        {event.description}
                      </p>
                    </motion.div>
                    <motion.div
                      className="w-1/2 pl-10"
                      initial={{ opacity: 0, x: 100 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                    >
                      <motion.div
                        className="mx-auto"
                        animate={{
                          y: ['0px', '-15px', '0px', '15px', '0px'],
                          x: ['15px', '0px', '-15px', '0px', '15px'],
                        }}
                        transition={{
                          duration: 10,
                          ease: 'linear',
                          repeat: Infinity,
                        }}
                      >
                        <Image
                          src={event.image}
                          alt={event.title}
                          width={340}
                          height={340}
                        />
                      </motion.div>
                    </motion.div>
                  </>
                ) : (
                  <>
                    <motion.div
                      className="w-1/2 pr-10"
                      initial={{ opacity: 0, x: -100 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                    >
                      <motion.div
                        className="ml-auto"
                        animate={{
                          y: ['0px', '15px', '0px', '-15px', '0px'],
                          x: ['-15px', '0px', '15px', '0px', '-15px'],
                        }}
                        transition={{
                          duration: 10,
                          ease: 'linear',
                          repeat: Infinity,
                        }}
                      >
                        <Image
                          src={event.image}
                          alt={event.title}
                          width={340}
                          height={340}
                        />
                      </motion.div>
                    </motion.div>
                    <motion.div
                      className="w-1/2 pl-10 text-left"
                      initial={{ opacity: 0, x: 100 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                    >
                      <p className="text-primary text-3xl font-medium italic">
                        {event.date}
                      </p>
                      <h3 className="text-primary mt-2 text-2xl leading-10 font-bold tracking-wider">
                        {event.title}
                      </h3>
                      <p className="mt-2 mr-auto max-w-2xs text-2xl font-bold text-gray-600">
                        {event.description}
                      </p>
                    </motion.div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
