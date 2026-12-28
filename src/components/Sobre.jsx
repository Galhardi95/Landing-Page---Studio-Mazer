import { estudio } from '../data/config.js'
import { sobre } from '../data/conteudo.js'
import Foto from './ui/Foto.jsx'
import Revelar from './ui/Revelar.jsx'

export default function Sobre() {
  return (
    <section id="sobre" className="border-y border-linha bg-creme-claro">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-16 px-6 py-24 lg:flex-row">
        <Revelar className="w-full flex-1">
          <Foto src={sobre.foto} alt={`retrato da ${estudio.dona}`} className="mx-auto aspect-[3/4] w-full max-w-sm rounded-2xl object-top" />
        </Revelar>

        <div className="flex flex-1 flex-col gap-5">
          <Revelar>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-dourado-escuro">Sobre mim</p>
          </Revelar>
          <Revelar atraso={0.1}>
            <h2 className="font-serif text-4xl leading-tight font-medium md:text-5xl">Oi, eu sou a {estudio.dona}.</h2>
          </Revelar>
          {sobre.paragrafos.map((texto, i) => (
            <Revelar key={i} atraso={0.2 + i * 0.1}>
              <p className="text-texto">{texto}</p>
            </Revelar>
          ))}
          <Revelar atraso={0.4} className="mt-3 flex flex-wrap justify-center gap-20 border-t border-linha pt-6">
              {sobre.destaques.map((d) => (
                <div key={d.rotulo} className="flex flex-col items-center text-center">
                <span className="font-serif text-4xl text-dourado-escuro">{d.valor}</span>
                <span className="text-sm text-texto-claro">{d.rotulo}</span>
              </div>
            ))}
          </Revelar>
        </div>
      </div>
    </section>
  )
}
