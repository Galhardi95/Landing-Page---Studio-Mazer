import { linkWhatsapp } from '../data/config.js'
import { curso } from '../data/conteudo.js'
import Botao from './ui/Botao.jsx'
import Foto from './ui/Foto.jsx'
import Revelar from './ui/Revelar.jsx'

export default function Curso() {
  return (
    <section id="curso" className="bg-tinta text-creme">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-14 px-6 py-24 lg:flex-row">
        <div className="flex flex-1 flex-col gap-5">
          <Revelar>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-dourado-claro">{curso.titulo}</p>
          </Revelar>
          <Revelar atraso={0.1}>
            <h2 className="font-serif text-4xl leading-tight font-medium md:text-[52px]">
              Aprenda a fazer penteados <em className="text-dourado-claro">comigo.</em>
            </h2>
          </Revelar>
          <Revelar atraso={0.2}>
            <p className="text-[#D9CDBD]">{curso.descricao}</p>
          </Revelar>
          <Revelar atraso={0.3} className="mt-2">
            <Botao href={linkWhatsapp(curso.mensagemWhatsapp)} variante="dourado">
              Quero saber das próximas turmas
            </Botao>
          </Revelar>
        </div>
        <Revelar atraso={0.2} className="w-full flex-1">
          <Foto src={curso.foto} alt="turma ou aula do curso" escuro className="h-[380px] w-full rounded-2xl" />
        </Revelar>
      </div>
    </section>
  )
}
