import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { estudio, linkWhatsapp } from '../data/config.js'
import { hero } from '../data/conteudo.js'
import Botao from './ui/Botao.jsx'
import Foto from './ui/Foto.jsx'
import { IconeWhatsapp } from './ui/Icones.jsx'

// "Variants": definimos os estados uma vez e o pai coordena os filhos.
// staggerChildren faz cada filho entrar um pouquinho depois do anterior.
const container = {
  escondido: {},
  visivel: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
}
const item = {
  escondido: { opacity: 0, y: 28 },
  visivel: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const ref = useRef(null)

  // Efeito parallax: conforme a seção sai da tela, as fotos se movem em velocidades diferentes.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yFotoGrande = useTransform(scrollYProgress, [0, 1], [0, -60])
  const yFotoPequena = useTransform(scrollYProgress, [0, 1], [0, -140])

  return (
    <section id="inicio" ref={ref} className="relative overflow-hidden pt-32 pb-24 md:pt-40">
      {/* Brilho dourado bem suave ao fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 size-[600px] rounded-full bg-dourado-claro/20 blur-3xl"
      />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-14 px-6 lg:flex-row">
        <motion.div
          variants={container}
          initial="escondido"
          animate="visivel"
          className="flex flex-1 flex-col gap-6"
        >
          <motion.p variants={item} className="text-xs font-medium uppercase tracking-[0.3em] text-dourado-escuro">
            {estudio.cidade}
          </motion.p>
          <motion.h1 variants={item} className="font-serif text-5xl leading-[1.04] font-medium md:text-7xl">
            Beleza feita com cuidado, <em className="text-dourado">em cada detalhe.</em>
          </motion.h1>
          <motion.p variants={item} className="max-w-md text-lg text-texto">
            Tranças, penteados, design de sobrancelha e cílios em um espaço pensado para você se sentir em casa.
          </motion.p>
          <motion.div variants={item} className="mt-2 flex flex-wrap gap-3.5">
            <Botao href={linkWhatsapp()}>
              <IconeWhatsapp /> Agendar pelo WhatsApp
            </Botao>
            <Botao href="#portfolio" variante="contorno">
              Ver portfólio
            </Botao>
          </motion.div>
        </motion.div>

        <div className="flex w-full flex-1 items-end gap-4">
          <motion.div
            style={{ y: yFotoGrande }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex-[3]"
          >
            <Foto
              src={hero.fotoPrincipal}
              alt="Penteado semipreso com ondas feito no Studio Mazer"
              className="h-[420px] w-full rounded-t-[240px] rounded-b-2xl md:h-[520px]"
            />
          </motion.div>
          <motion.div
            style={{ y: yFotoPequena }}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex-[2]"
          >
            <Foto src={hero.fotoDetalhe} alt="Trança tiara feita no Studio Mazer" className="h-[280px] w-full rounded-2xl md:h-[340px]" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
