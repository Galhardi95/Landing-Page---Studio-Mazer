import { preparo, protocolo } from '../data/conteudo.js'
import Revelar from './ui/Revelar.jsx'
import TituloSecao from './ui/TituloSecao.jsx'

function IconeCheck() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

// "Leia com atenção" + "Protocolo de atendimento", lado a lado.
export default function Orientacoes() {
  return (
    <section id="orientacoes" className="mx-auto flex max-w-6xl flex-col gap-14 px-6 py-24">
      <TituloSecao rotulo="Leia com atenção" titulo="Antes do seu horário" />

      <div className="grid gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <Revelar>
            <h3 className="font-serif text-3xl font-semibold">Como vir preparada</h3>
          </Revelar>
          <ul className="flex flex-col gap-5">
            {preparo.map((item, i) => (
              <Revelar as="li" key={item.titulo} atraso={i * 0.1} className="flex gap-4">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-tinta text-dourado-claro">
                  <IconeCheck />
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-medium">{item.titulo}</span>
                  <p className="text-[15px] text-texto">{item.texto}</p>
                </div>
              </Revelar>
            ))}
          </ul>
        </div>

        <Revelar atraso={0.15} className="flex flex-col gap-6 rounded-2xl border border-linha bg-creme-claro p-8">
          <h3 className="font-serif text-3xl font-semibold">Protocolo de atendimento</h3>
          <dl className="flex flex-col gap-5">
            {protocolo.map((item) => (
              <div key={item.titulo} className="flex flex-col gap-1 border-t border-linha pt-5 first:border-0 first:pt-0">
                <dt className="text-xs font-medium uppercase tracking-[0.2em] text-dourado-escuro">{item.titulo}</dt>
                <dd className="m-0 text-[15px] text-texto">{item.texto}</dd>
              </div>
            ))}
          </dl>
        </Revelar>
      </div>
    </section>
  )
}
