'use client'

import { useState, useEffect } from 'react'

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex h-16 w-28 items-center justify-center rounded-lg bg-[#286F96] pb-2 text-4xl leading-7 font-bold text-white shadow-lg md:h-[64px] md:w-[220px]">
        {String(value).padStart(2, '0')}
      </div>
      <span className="mt-2 text-lg font-semibold text-gray-600">{label}</span>
    </div>
  )
}

export function SaveTheDate() {
  const calculateTimeLeft = () => {
    const weddingDate = new Date('2025-11-01T17:30:00')
    const difference = +weddingDate - +new Date()
    let timeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    }

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      }
    }

    return timeLeft
  }

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft())

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="w-full bg-white/50 py-20">
      <div className="container mx-auto flex flex-col items-center px-4">
        <h2 className="font-great-vibes text-6xl text-[#286F96]">
          Save the Date
        </h2>

        {/* Separador com ícone */}
        <div className="my-4 flex w-64 items-center justify-center">
          <div className="h-px flex-grow bg-gray-300" />
          <div className="mx-4 h-3 w-3 rotate-45 bg-gray-400" />
          <div className="h-px flex-grow bg-gray-300" />
        </div>

        {/* Cronômetro */}
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
          <TimeUnit value={timeLeft.days} label="Dias" />
          <TimeUnit value={timeLeft.hours} label="Horas" />
          <TimeUnit value={timeLeft.minutes} label="Minutos" />
          <TimeUnit value={timeLeft.seconds} label="Segundos" />
        </div>

        {/* Texto descritivo */}
        <p className="mt-12 text-center text-2xl font-bold text-gray-700">
          Estamos contando os dias para viver um dos momentos mais especiais das
          nossas vidas, e queremos muito ter você ao nosso lado!
          <br />
          Salve essa data e junte-se a nós na comemoração do nosso amor!
        </p>
      </div>
    </section>
  )
}
