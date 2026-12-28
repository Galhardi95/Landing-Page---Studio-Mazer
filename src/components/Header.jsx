import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { linkWhatsapp } from '../data/config.js'
import { IconeFechar, IconeMenu } from './ui/Icones.jsx'

const links = [
  { href: '#sobre', texto: 'Sobre' },
  { href: '#servicos', texto: 'Serviços' },
  { href: '#portfolio', texto: 'Portfólio' },
  { href: '#orientacoes', texto: 'Orientações' },
  // { href: '#curso', texto: 'Curso' },
  { href: '#contato', texto: 'Contato' },
]

export default function Header() {
  const [rolou, setRolou] = useState(false) // a página já desceu um pouco?
  const [menuAberto, setMenuAberto] = useState(false) // menu do celular

  // Quando a pessoa rola a página, o cabeçalho ganha fundo e sombra.
  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 24)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        rolou || menuAberto ? 'border-b border-linha bg-creme/90 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <a href="#inicio" className="flex items-center gap-3" onClick={() => setMenuAberto(false)}>
          {/* BASE_URL: funciona tanto na raiz do site quanto numa subpasta */}
          <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" className="h-11 w-auto" />
          <span className="font-serif text-xl font-semibold tracking-[0.2em]">STUDIO MAZER</span>
        </a>

        {/* Menu do computador */}
        <nav aria-label="Principal" className="hidden items-center gap-7 text-[15px] lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="group relative text-tinta-suave hover:text-tinta">
              {link.texto}
              {/* Sublinhado que cresce no hover */}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-dourado transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href={linkWhatsapp()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-tinta px-5 py-2.5 font-medium text-creme transition-colors hover:bg-tinta-suave"
          >
            Agendar horário
          </a>
        </nav>

        {/* Botão do menu no celular */}
        <button
          type="button"
          className="flex size-11 items-center justify-center lg:hidden"
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
          onClick={() => setMenuAberto(!menuAberto)}
        >
          {menuAberto ? <IconeFechar /> : <IconeMenu />}
        </button>
      </div>

      {/* Menu do celular: AnimatePresence permite animar a saída também */}
      <AnimatePresence>
        {menuAberto && (
          <motion.nav
            aria-label="Principal"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 pb-6">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuAberto(false)}
                  className="border-b border-linha py-3 font-serif text-2xl"
                >
                  {link.texto}
                </a>
              ))}
              <a
                href={linkWhatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 rounded-full bg-tinta px-5 py-3.5 text-center font-medium text-creme"
              >
                Agendar horário
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
