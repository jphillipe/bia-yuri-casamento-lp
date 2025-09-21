'use client'

import { useState, useRef, useEffect, MouseEvent } from 'react'
import Image from 'next/image'
import { motion, type Variants } from 'framer-motion'

export function Convite() {
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [tiltEnabled, setTiltEnabled] = useState(false)
  const [isZoomed, setIsZoomed] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  // Habilita tilt apenas em dispositivos com ponteiro "fine" (mouse)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mq = window.matchMedia('(pointer: fine)')
      setTiltEnabled(mq.matches)
    }
  }, [])

  // Fecha com ESC e bloqueia scroll do body quando em tela cheia
  useEffect(() => {
    if (!isZoomed) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsZoomed(false)
    }
    document.addEventListener('keydown', onKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isZoomed])

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!tiltEnabled) return
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left - width / 2
    const mouseY = e.clientY - rect.top - height / 2

    const rotateY = (mouseX / width) * 25 // Aumentei um pouco a sensibilidade
    const rotateX = -(mouseY / height) * 25

    setRotation({ x: rotateX, y: rotateY })
  }

  const handleMouseLeave = () => {
    if (!tiltEnabled) return
    setRotation({ x: 0, y: 0 })
  }

  // Variantes da animação para o container
  const envelopeVariants: Variants = {
    closed: { opacity: 0, scale: 0.95 },
    open: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
        when: 'beforeChildren', // Garante que o container termine antes dos filhos
        delayChildren: 0.1,
        staggerChildren: 0.25, // Anima os filhos em sequência
        staggerDirection: 1,
      },
    },
  }

  // Variantes para a aba do envelope
  const flapVariants: Variants = {
    closed: { rotateX: 0 },
    open: {
      rotateX: -180,
      transition: { duration: 0.85, ease: 'easeInOut' },
    },
  }

  // Variantes para o convite (imagem)
  const cardVariants: Variants = {
    // Começa um pouco "dentro" do envelope e invisível
    closed: { y: 40, opacity: 0, scale: 0.98 },
    // Após a aba abrir, o convite desliza para fora
    open: {
      y: -60,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.9, ease: 'easeOut', delay: 0.6 },
    },
  }

  return (
    <section id="convite" className="w-full overflow-hidden bg-white/50 py-20">
      <div className="container mx-auto flex flex-col items-center px-4">
        {/* Título */}
        <h2 className="font-great-vibes text-6xl text-[#286F96]">Convite</h2>
        <div className="my-4 flex w-64 items-center justify-center">
          <div className="h-px flex-grow bg-gray-300" />
          <div className="mx-4 h-3 w-3 rotate-45 bg-gray-400" />
          <div className="h-px flex-grow bg-gray-300" />
        </div>
        <p className="mt-4 max-w-2xl text-center text-xl text-gray-700">
          Com a bênção de Deus e de nossos pais, convidamos você para celebrar
          conosco o dia mais importante de nossas vidas.
        </p>

        {/* Container da Animação */}
        <motion.div
          className="relative mt-16 w-full max-w-[480px] md:max-w-2xl lg:max-w-3xl"
          initial="closed"
          whileInView="open"
          viewport={{ once: true, amount: 0.5 }}
          variants={envelopeVariants}
          style={{ aspectRatio: '4 / 3' }}
        >
          {/* Corpo do Envelope (Fundo) */}
          <div className="absolute inset-[1%] rounded-xl border border-gray-200 bg-[#fdfbf7] shadow-2xl" />

          {/* Aba Superior do Envelope (abre primeiro) */}
          <motion.div
            className="absolute top-[2%] right-[1%] left-[1%] z-30 bg-[#f7f5f1]"
            style={{
              height: '42%',
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              transformOrigin: 'top',
              borderBottom: '1px solid #e5e7eb',
              backfaceVisibility: 'hidden',
            }}
            variants={flapVariants}
          />

          {/* Janela do envelope para "conter" o convite e aplicar a perspectiva */}
          <div
            className="absolute inset-0 z-10 flex items-center justify-center"
            style={{
              perspective: '1000px',
              overflow: 'visible',
            }}
          >
            {/* Convite (sai depois que a aba abrir) */}
            <motion.div
              ref={cardRef}
              className="relative w-[96%] max-w-[760px] cursor-pointer sm:w-[94%] md:w-[90%]"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onClick={() => setIsZoomed(true)}
              style={{ transformStyle: 'preserve-3d' }}
              variants={cardVariants}
            >
              <Image
                src="/convite.png"
                alt="Convite de Casamento de Beatriz e Yuri"
                width={1400}
                height={991}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1000px"
                quality={90}
                className="rounded-lg shadow-xl"
                style={{
                  transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) translateZ(0)`,
                  transition: 'transform 0.12s ease-out',
                  willChange: 'transform',
                }}
                priority={false}
                draggable={false}
              />
              {!isZoomed && (
                <div className="pointer-events-none absolute right-2 bottom-2 rounded bg-black/50 px-2 py-1 text-xs text-white">
                  Toque para ampliar
                </div>
              )}
            </motion.div>
          </div>
          {/* Overlay full-screen para zoom em dispositivos touch */}
          {isZoomed && (
            <div
              className="fixed inset-0 z-[999] bg-black/80 backdrop-blur-sm"
              onClick={() => setIsZoomed(false)}
              role="dialog"
              aria-modal="true"
              aria-label="Visualização ampliada do convite"
            >
              <div className="absolute inset-0">
                <Image
                  src="/convite.png"
                  alt="Convite de Casamento de Beatriz e Yuri ampliado"
                  fill
                  sizes="100vw"
                  quality={95}
                  className="object-contain"
                  priority
                  draggable={false}
                />
              </div>
              <button
                type="button"
                aria-label="Fechar visualização"
                className="absolute top-4 right-4 rounded-full bg-white/90 px-3 py-1 text-sm text-gray-900 shadow"
                onClick={() => setIsZoomed(false)}
              >
                Fechar
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
