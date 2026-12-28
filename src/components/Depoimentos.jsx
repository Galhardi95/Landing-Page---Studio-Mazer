import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { depoimentos } from '../data/conteudo.js'
import Revelar from './ui/Revelar.jsx'
import TituloSecao from './ui/TituloSecao.jsx'
import { IconeFechar } from './ui/Icones.jsx'

function Seta({ direcao, onClick, desativada }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={desativada}
      aria-label={direcao === 'esquerda' ? 'Depoimentos anteriores' : 'Próximos depoimentos'}
      className="flex size-11 items-center justify-center rounded-full border border-linha bg-creme text-tinta transition hover:bg-tinta hover:text-creme disabled:pointer-events-none disabled:opacity-30"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={direcao === 'esquerda' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
      </svg>
    </button>
  )
}

export default function Depoimentos() {
  const trilho = useRef(null) // a faixa que rola para o lado
  const [podeVoltar, setPodeVoltar] = useState(false)
  const [podeAvancar, setPodeAvancar] = useState(false)
  const [aberto, setAberto] = useState(null) // print ampliado

  // Liga/desliga as setas conforme a posição da rolagem
  const atualizarSetas = useCallback(() => {
    const el = trilho.current
    if (!el) return
    setPodeVoltar(el.scrollLeft > 4)
    setPodeAvancar(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    atualizarSetas()
    window.addEventListener('resize', atualizarSetas)
    return () => window.removeEventListener('resize', atualizarSetas)
  }, [atualizarSetas])

  // Cada clique na seta anda o equivalente a uma "página" de cards
  const rolar = (sentido) => {
    const el = trilho.current
    el.scrollBy({ left: sentido * el.clientWidth * 0.9, behavior: 'smooth' })
  }

  // Print ampliado: Esc fecha e a página de trás não rola
  useEffect(() => {
    if (!aberto) return
    const aoTeclar = (e) => e.key === 'Escape' && setAberto(null)
    window.addEventListener('keydown', aoTeclar)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', aoTeclar)
      document.body.style.overflow = ''
    }
  }, [aberto])

  return (
    <section id="depoimentos" className="border-y border-linha bg-creme-claro">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <TituloSecao rotulo="Depoimentos" titulo="Quem já passou por aqui" centralizado={false} />
          {(podeVoltar || podeAvancar) && (
            <div className="flex gap-2">
              <Seta direcao="esquerda" onClick={() => rolar(-1)} desativada={!podeVoltar} />
              <Seta direcao="direita" onClick={() => rolar(1)} desativada={!podeAvancar} />
            </div>
          )}
        </div>

        {/* Carrossel: rolagem lateral nativa com "encaixe" (scroll-snap).
            Celular: 1 card + um pedaço do próximo | tablet: 2 | computador: 3 */}
        <Revelar>
          <ul
            ref={trilho}
            onScroll={atualizarSetas}
            className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto scroll-smooth px-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {depoimentos.map((dep, i) => (
              <li key={dep.foto} className="w-[82%] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]">
                <button
                  type="button"
                  onClick={() => setAberto(dep)}
                  aria-label={`Ampliar depoimento ${i + 1}: ${dep.texto}`}
                  className="group flex h-[340px] w-full sm:h-[380px] items-center justify-center overflow-hidden rounded-2xl bg-[#121212] p-3 shadow-[0_20px_40px_-24px_rgba(42,34,28,0.5)] transition-transform duration-300 hover:-translate-y-1"
                >
                  {/* object-contain: o print aparece inteiro, centralizado no card escuro */}
                  <img src={dep.foto} alt={dep.texto} loading="lazy" className="max-h-full w-full rounded-lg object-contain" />
                </button>
              </li>
            ))}
          </ul>
        </Revelar>
      </div>

      {/* Print ampliado */}
      <AnimatePresence>
        {aberto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Depoimento ampliado"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAberto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-tinta/90 p-4 backdrop-blur-sm"
          >
            <motion.img
              src={aberto.foto}
              alt={aberto.texto}
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-full rounded-2xl object-contain"
            />
            <button
              type="button"
              onClick={() => setAberto(null)}
              aria-label="Fechar"
              className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full bg-creme/10 text-creme hover:bg-creme/20"
            >
              <IconeFechar className="size-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
