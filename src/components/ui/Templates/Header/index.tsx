import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import { Menu } from 'lucide-react'
import logo from '@/assets/Logo/logo.svg'
import Image from 'next/image'

// Mantendo os links atualizados para usar IDs de âncora
const navLinks = [
  { href: '#nossa-historia', label: 'Nossa História' },
  { href: '#save-the-date', label: 'Save the Date' },
  { href: '#galeria', label: 'Galeria de Fotos' },
  { href: '#convite', label: 'Convite' },
]

export function Header() {
  return (
    // Estilos do header revertidos para o original do seu código
    <header
      className="w-full bg-[url('/path-to-your/background-texture.png')] bg-repeat"
      role="banner"
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        {/* Estilo da imagem revertido para o original */}
        <Link href="/" aria-label="Início - Casamento Bia & Yuri">
          <Image
            src={logo}
            alt="Logo do casamento Bia & Yuri"
            className="h-12"
            priority
            width={48}
            height={48}
          />
        </Link>

        <nav
          className="hidden items-center gap-10 lg:flex"
          role="navigation"
          aria-label="Menu principal"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-primary text-2xl leading-6 font-bold transition-all duration-300 hover:scale-105 hover:text-[#3a8ab8] hover:drop-shadow-sm"
              aria-label={`Ir para seção ${link.label}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Button
          variant="default"
          className="hidden px-6 text-lg font-semibold lg:flex"
          asChild
        >
          {/* Mantendo a mudança no link do botão */}
          <Link
            href="#lista-presentes"
            aria-label="Ir para confirmação de presença"
          >
            Confirmar presença
          </Link>
        </Button>

        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Abrir menu de navegação"
              >
                <Menu className="text-primary h-8 w-8" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex h-full flex-col">
                <div className="my-4 ml-4 flex items-center">
                  <Image
                    src={logo}
                    alt="Logo do casamento Bia & Yuri"
                    className="h-12"
                    width={48}
                    height={48}
                  />
                </div>

                <Separator />

                <nav
                  className="mt-6 flex flex-col space-y-4 px-4"
                  role="navigation"
                  aria-label="Menu de navegação mobile"
                >
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.href}>
                      <Link
                        href={link.href}
                        className="text-primary text-xl font-medium transition-colors hover:text-[#3a8ab8]"
                        aria-label={`Ir para seção ${link.label}`}
                      >
                        {link.label}
                      </Link>
                    </SheetClose>
                  ))}
                </nav>

                <div className="mt-auto mb-4 px-4">
                  <SheetClose asChild>
                    <Button
                      variant="default"
                      className="w-full px-6 text-lg font-semibold"
                      asChild
                    >
                      {/* Mantendo a mudança no link do botão mobile */}
                      <Link
                        href="#lista-presentes"
                        aria-label="Ir para confirmação de presença"
                      >
                        Confirmar presença
                      </Link>
                    </Button>
                  </SheetClose>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
