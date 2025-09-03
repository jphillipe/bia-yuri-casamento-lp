// src/components/ui/Templates/Footer/index.tsx
import Link from 'next/link'
import logo from '@/assets/Logo/logoFooter.svg'
import Image from 'next/image'

const footerLinks = [
  { href: '#save-the-date', label: 'Save The Date' },
  { href: '#galeria', label: 'Galeria de Fotos' },
  { href: '#convite', label: 'Convite' },
  { href: '#lista-presentes', label: 'Lista de Presentes' },
  { href: '#nossa-historia', label: 'Nossa História' },
  { href: '#confirmar-presenca', label: 'Confirmação de Presença' },
]

export function Footer() {
  return (
    <footer className="w-full">
      {/* Seção Principal do Rodapé */}
      <div className="w-full bg-white/50 py-16 md:py-24">
        <div className="container mx-auto flex flex-col items-center justify-between gap-8 px-4 md:flex-row md:gap-0">
          {/* Logo */}
          <Image
            src={logo}
            alt="Logo do Rodapé"
            className="h-20 w-auto" // Adicionado w-auto para manter a proporção
          />
          {/* Links de Navegação */}
          <nav>
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3 text-center md:text-left">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-primary text-lg text-gray-700 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Barra Inferior de Créditos */}
      <div className="bg-primary w-full px-4 py-4">
        <p className="text-center text-base text-white md:text-lg">
          Desenvolvido com muito carinho e 🤍 por Giovanna e João Phillippe
        </p>
      </div>
    </footer>
  )
}
