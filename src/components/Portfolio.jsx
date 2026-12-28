import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { estudio, formatarPreco, linkWhatsapp } from '../data/config.js'
import { categorias, portfolio } from '../data/conteudo.js'
import Botao from './ui/Botao.jsx'
import Foto from './ui/Foto.jsx'
import TituloSecao from './ui/TituloSecao.jsx'
import { IconeFechar, IconeWhatsapp } from './ui/Icones.jsx'

export default function Portfolio() {
  const [filtro, setFiltro] = useState('todos')
  const [aberto, setAberto] = useState(null) // serviço aberto em tela cheia

  const itens = filtro === 'todos' ? portfolio : portfolio.filter((p) => p.categoria === filtro)
  const nomeCategoria = (id) => categorias.find((c) => c.id === id)?.nome

  // Com o lightbox aberto: Esc fecha e a página de trás não rola.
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
    <section id="portfolio" className="border-y border-linha bg-creme-claro">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-24">
        <TituloSecao rotulo="Portfólio e valores" titulo="Trabalhos recentes" />

        {/* Filtros */}
        <div role="group" aria-label="Filtrar portfólio" className="flex flex-wrap justify-center gap-2.5">
          {categorias.map((cat) => {
            const ativo = cat.id === filtro
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={ativo}
                onClick={() => setFiltro(cat.id)}
                className={`relative min-h-11 rounded-full px-5 text-[15px] transition-colors ${
                  ativo ? 'text-creme' : 'border border-[#CDB894] text-tinta-suave hover:border-tinta'
                }`}
              >
                {/* layoutId: o fundo escuro "desliza" de um botão para o outro */}
                {ativo && (
                  <motion.span
                    layoutId="filtro-ativo"
                    className="absolute inset-0 rounded-full bg-tinta"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{cat.nome}</span>
              </button>
            )
          })}
        </div>

        {/* Grade: `layout` anima a reorganização quando o filtro muda */}
        <motion.ul layout className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {itens.map((p) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
              >
                <button
                  type="button"
                  onClick={() => setAberto(p)}
                  className="group flex w-full flex-col gap-3 text-left"
                  aria-label={`Ver detalhes: ${p.titulo}, ${formatarPreco(p.preco)}`}
                >
                  <span className="relative block overflow-hidden rounded-xl">
                    <Foto src={p.fotos[0]} alt={p.titulo} className="aspect-[4/5] w-full transition-transform duration-700 group-hover:scale-105" />
                    {/* Segunda foto por cima: aparece no hover (troca suave) */}
                    {p.fotos[1] && (
                      <img
                        src={p.fotos[1]}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />
                    )}
                    <span className="absolute top-3 left-3 rounded-full bg-creme/90 px-3 py-1 text-xs font-medium text-tinta backdrop-blur">
                      {formatarPreco(p.preco)}
                    </span>
                    {p.fotos.length > 2 && (
                      <span className="absolute right-3 bottom-3 rounded-full bg-tinta/80 px-2.5 py-1 text-xs text-creme backdrop-blur">
                        {p.fotos.length} fotos
                      </span>
                    )}
                  </span>
                  <span className="flex flex-col">
                    <span className="font-serif text-xl leading-tight font-semibold">{p.titulo}</span>
                    <span className="text-xs uppercase tracking-widest text-dourado-escuro">{nomeCategoria(p.categoria)}</span>
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <p className="text-center text-texto">
          Mais trabalhos no Instagram{' '}
          <a href={estudio.instagram.url} target="_blank" rel="noopener noreferrer" className="text-dourado-escuro underline underline-offset-4 hover:text-tinta">
            {estudio.instagram.usuario}
          </a>
        </p>
      </div>

      {/* Detalhes do serviço (lightbox) */}
      <AnimatePresence>
        {aberto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={aberto.titulo}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAberto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-tinta/85 p-4 backdrop-blur-sm md:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 24 }}
              transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto flex w-full max-w-3xl flex-col gap-6 rounded-2xl bg-creme p-5 md:p-8"
            >
              {/* 1 foto: centralizada; 2 ou 4: duas colunas; 3, 5, 6...: três colunas */}
              <div
                className={`grid gap-3 ${
                  aberto.fotos.length === 1
                    ? 'mx-auto w-full max-w-xs grid-cols-1'
                    : aberto.fotos.length % 2 === 0 && aberto.fotos.length <= 4
                      ? 'grid-cols-2'
                      : 'grid-cols-2 sm:grid-cols-3'
                }`}
              >
                {aberto.fotos.map((foto, i) => (
                  <Foto key={foto} src={foto} alt={`${aberto.titulo}, foto ${i + 1}`} className="aspect-[4/5] w-full rounded-xl" />
                ))}
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-xs font-medium uppercase tracking-[0.3em] text-dourado-escuro">{nomeCategoria(aberto.categoria)}</span>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="font-serif text-3xl font-semibold md:text-4xl">{aberto.titulo}</h3>
                  <span className="font-serif text-3xl text-dourado-escuro">{formatarPreco(aberto.preco)}</span>
                </div>
                <p className="text-texto">{aberto.descricao}</p>
              </div>
              <Botao href={linkWhatsapp(`Olá, Duda! Vim pelo site e gostaria de agendar:
                 ${aberto.titulo} (${formatarPreco(aberto.preco)}).`)} className="self-start">
                <IconeWhatsapp /> Agendar este serviço
              </Botao>
              <button
                type="button"
                onClick={() => setAberto(null)}
                aria-label="Fechar"
                className="absolute top-3 right-3 flex size-11 items-center justify-center rounded-full bg-tinta text-creme hover:bg-tinta-suave"
              >
                <IconeFechar className="size-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}