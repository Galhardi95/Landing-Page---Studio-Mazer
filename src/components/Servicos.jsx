import { motion } from 'motion/react'
import { servicos } from '../data/conteudo.js'
import Foto from './ui/Foto.jsx'
import TituloSecao from './ui/TituloSecao.jsx'

export default function Servicos() {
  return (
    <section id="servicos" className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-24">
      <TituloSecao rotulo="Serviços" titulo="O que eu faço por você" />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {servicos.map((servico, i) => (
          <motion.article
            key={servico.nome}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            whileHover={{ y: -8 }}
            className="group flex flex-col overflow-hidden rounded-2xl border border-linha bg-creme-claro shadow-[0_0_0_rgba(0,0,0,0)] transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(42,34,28,0.35)]"
          >
            {/* A foto dá um zoom leve quando o card recebe hover */}
            <div className="overflow-hidden">
              <Foto
                src={servico.foto}
                alt={servico.nome}
                className="h-56 w-full transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col gap-2.5 p-6">
              <h3 className="font-serif text-3xl font-semibold">{servico.nome}</h3>
              <p className="flex-1 text-[15px] text-texto">{servico.descricao}</p>
              <p className="text-sm font-medium text-dourado-escuro">{servico.preco}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
