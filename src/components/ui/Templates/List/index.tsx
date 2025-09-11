'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

type GuestData = {
  name: string
  companions: string[]
}

export function Rsvp() {
  const [step, setStep] = useState<
    'form' | 'confirmation' | 'success' | 'error' | 'notFound'
  >('form')
  const [isLoading, setIsLoading] = useState(false)
  const [guestName, setGuestName] = useState('')
  const [guestData, setGuestData] = useState<GuestData | null>(null)
  const [selectedCompanions, setSelectedCompanions] = useState<Set<string>>(
    new Set(),
  )
  const [errorMessage, setErrorMessage] = useState('')

  const handleFindGuest = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setErrorMessage('')

    try {
      const response = await fetch(
        `/api/find-guest?name=${encodeURIComponent(guestName)}`,
      )
      const data = await response.json()

      if (!response.ok) {
        setErrorMessage(data.error || 'Erro desconhecido')
        setStep('notFound')
      } else {
        setGuestData(data)
        setStep('confirmation')
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      setErrorMessage(
        'Não foi possível conectar ao servidor. Tente novamente mais tarde.',
      )
      setStep('error')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCompanionChange = (companionName: string) => {
    setSelectedCompanions((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(companionName)) {
        newSet.delete(companionName)
      } else {
        newSet.add(companionName)
      }
      return newSet
    })
  }

  const handleConfirmPresence = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('/api/confirm-presence', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          guestName: guestData?.name,
          confirmedCompanions: Array.from(selectedCompanions),
        }),
      })

      if (!response.ok) throw new Error('Falha ao confirmar presença')

      setStep('success')
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      setErrorMessage(
        'Não foi possível salvar sua confirmação. Tente novamente.',
      )
      setStep('error')
    } finally {
      setIsLoading(false)
    }
  }

  const resetForm = () => {
    setGuestName('')
    setStep('form')
    setErrorMessage('')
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
        <h2 className="font-great-vibes text-center text-6xl text-[#286F96]">
          Confirmação de presença
        </h2>
        <div className="my-4 flex w-64 items-center justify-center">
          <div className="h-px flex-grow bg-gray-300" />
          <div className="mx-4 h-3 w-3 rotate-45 bg-gray-400" />
          <div className="h-px flex-grow bg-gray-300" />
        </div>

        <div className="mt-10 w-full max-w-[500px] space-y-6">
          {step === 'form' && (
            <form onSubmit={handleFindGuest} className="space-y-6">
              <p className="text-center text-xl text-gray-700">
                Por favor, digite seu nome exatamente como está no convite para
                continuar.
              </p>
              <div className="grid w-full items-center gap-1.5">
                <Label className="text-xl font-semibold" htmlFor="name">
                  Seu nome (como no convite)
                </Label>
                <Input
                  type="text"
                  id="name"
                  placeholder="Insira seu nome "
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  required
                />
              </div>
              <Button
                type="submit"
                className="h-12 w-full text-lg font-bold"
                disabled={isLoading}
              >
                {isLoading ? <Loader2 className="animate-spin" /> : 'Buscar'}
              </Button>
            </form>
          )}

          {step === 'confirmation' && guestData && (
            <form onSubmit={handleConfirmPresence} className="space-y-6">
              <h3 className="text-primary text-center text-2xl font-bold">
                Olá, {guestData.name}!
              </h3>
              <p className="text-center text-xl text-gray-700">
                Selecione quem irá comparecer ao evento.
              </p>
              <div className="space-y-4 rounded-md border p-4">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="main-guest"
                    checked
                    disabled
                    className="h-5 w-5"
                  />
                  <Label htmlFor="main-guest" className="text-xl font-medium">
                    {guestData.name} (você)
                  </Label>
                </div>
                {guestData.companions.map((companion) => (
                  <div key={companion} className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id={companion}
                      className="h-5 w-5"
                      onChange={() => handleCompanionChange(companion)}
                      checked={selectedCompanions.has(companion)}
                    />
                    <Label htmlFor={companion} className="text-xl font-medium">
                      {companion}
                    </Label>
                  </div>
                ))}
              </div>
              <Button
                type="submit"
                className="h-12 w-full text-lg font-bold"
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  'Confirmar Presença'
                )}
              </Button>
            </form>
          )}

          {step === 'success' && (
            <div className="space-y-4 text-center">
              <h3 className="text-primary text-2xl font-bold">Obrigado!</h3>
              <p className="text-xl font-bold text-green-500">
                Sua presença foi confirmada com sucesso. Nos vemos lá!
              </p>
            </div>
          )}

          {(step === 'error' || step === 'notFound') && (
            <div className="space-y-4 text-center">
              <h3 className="text-destructive text-2xl font-bold">
                Ops! Algo deu errado.
              </h3>
              <p className="text-xl font-bold text-gray-700">{errorMessage}</p>
              <Button onClick={resetForm} variant="outline">
                Tentar Novamente
              </Button>
            </div>
          )}
        </div>
      </div>
    </motion.section>
  )
}
