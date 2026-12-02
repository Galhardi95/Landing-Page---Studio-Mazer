import { motion } from 'motion/react'

const estilos = {
  escuro: 'bg-tinta text-creme hover:bg-tinta-suave',
  contorno: 'border border-tinta text-tinta hover:bg-tinta hover:text-creme',
  dourado: 'bg-dourado-claro text-tinta hover:bg-[#E3C493]',
}

/**
 * Link com cara de botão e um leve "pulinho" no hover/clique.
 * Links externos (http...) abrem em nova aba.
 */
export default function Botao({ href, children, variante = 'escuro', className = '' }) {
  const externo = href.startsWith('http')
  return (
    <motion.a
      href={href}
      target={externo ? '_blank' : undefined}
      rel={externo ? 'noopener noreferrer' : undefined}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-medium transition-colors ${estilos[variante]} ${className}`}
    >
      {children}
    </motion.a>
  )
}
