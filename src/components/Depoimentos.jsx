import { depoimentos } from '../data/conteudo.js'
import Revelar from './ui/Revelar.jsx'
import TituloSecao from './ui/TituloSecao.jsx'

export default function Depoimentos() {
  return (
    <section className="border-y border-linha bg-creme-claro">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-24">
        <TituloSecao rotulo="Depoimentos" titulo="Quem já passou por aqui" />
        <div className="grid gap-6 md:grid-cols-3">
          {depoimentos.map((d, i) => (
            <Revelar as="figure" key={i} atraso={i * 0.12} className="m-0 flex flex-col gap-5 rounded-2xl border border-linha bg-creme p-8">
              <span aria-hidden="true" className="font-serif text-7xl leading-[0.5] text-dourado">
                “
              </span>
              <blockquote className="font-serif text-[22px] leading-snug italic">{d.texto}</blockquote>
              <figcaption className="text-sm text-texto-claro">
                {d.cliente} · {d.servico}
              </figcaption>
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}
