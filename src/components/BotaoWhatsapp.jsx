import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { linkWhatsapp } from '../data/config.js'
import { IconeWhatsapp } from './ui/Icones.jsx'

// Botão redondo fixo no canto da tela, que aparece depois que a pessoa rola um pouco.
export default function BotaoWhatsapp() {
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const aoRolar = () => setVisivel(window.scrollY > 600)
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  return (
    <AnimatePresence>
      {visivel && (
        <motion.a
          href={linkWhatsapp()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Agendar pelo WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="fixed right-5 bottom-5 z-30 flex size-14 items-center justify-center rounded-full bg-tinta text-dourado-claro shadow-[0_12px_30px_-8px_rgba(42,34,28,0.6)]"
        >
          <IconeWhatsapp className="size-6" />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
