// src/components/ui/Templates/Rsvp/index.tsx
'use client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { motion } from 'framer-motion'

export function Rsvp() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    alert('Obrigado por responder!')
  }

  return (
    <motion.section
      className="w-full bg-white/50 py-20"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1 }}
    >
      <div className="container mx-auto flex flex-col items-center px-4">
        <h2 className="font-great-vibes text-6xl text-[#286F96]">
          Confirmação de presença
        </h2>

        <div className="my-4 flex w-64 items-center justify-center">
          <div className="h-px flex-grow bg-gray-300" />
          <div className="mx-4 h-3 w-3 rotate-45 bg-gray-400" />
          <div className="h-px flex-grow bg-gray-300" />
        </div>

        <p className="mt-4 text-center text-2xl font-bold text-gray-700">
          Confirme sua presença nesse dia incrível para celebrar o nosso amor.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 w-full max-w-[500px] space-y-6"
        >
          <div className="grid w-full items-center gap-1.5">
            <Label className="text-xl font-semibold" htmlFor="name">
              Nome completo
            </Label>
            <Input
              type="text"
              id="name"
              placeholder="Insira seu nome completo"
              required
            />
          </div>

          <div className="flex w-full items-center justify-between">
            <Label className="text-xl font-semibold" htmlFor="rsvp">
              Confirmar sua presença no evento?
            </Label>
            <RadioGroup defaultValue="sim" className="flex items-center gap-6">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="sim" id="r-sim" />
                <Label className="text-xl font-semibold" htmlFor="r-sim">
                  Sim
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="nao" id="r-nao" />
                <Label className="text-xl font-semibold" htmlFor="r-nao">
                  Não
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="grid w-full items-center gap-1.5">
            <Label className="text-xl font-semibold" htmlFor="email">
              E-mail
            </Label>
            <Input
              type="email"
              id="email"
              placeholder="Insira seu e-mail"
              required
            />
          </div>

          <div className="grid w-full items-center gap-1.5">
            <Label className="text-xl font-semibold" htmlFor="phone">
              Telefone
            </Label>
            <Input
              type="tel"
              id="phone"
              placeholder="Insira seu número com DDD"
              required
            />
          </div>

          <Button type="submit" className="h-12 w-full text-lg font-bold">
            Responder
          </Button>
        </form>
      </div>
    </motion.section>
  )
}
