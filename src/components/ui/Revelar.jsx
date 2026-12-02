import { motion } from 'motion/react'

/**
 * Faz o conteúdo "surgir" (sobe e aparece) quando entra na tela ao rolar.
 *
 * Uso:  <Revelar atraso={0.2}> ...conteúdo... </Revelar>
 *
 * - whileInView: anima quando o elemento fica visível
 * - viewport.once: anima só na primeira vez
 */
export default function Revelar({ children, atraso = 0, distancia = 32, className = '', as = 'div' }) {
  const Componente = motion[as]
  return (
    <Componente
      className={className}
      initial={{ opacity: 0, y: distancia }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay: atraso, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Componente>
  )
}
