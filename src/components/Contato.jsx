import { estudio, linkWhatsapp } from '../data/config.js'
import Botao from './ui/Botao.jsx'
import Revelar from './ui/Revelar.jsx'
import TituloSecao from './ui/TituloSecao.jsx'
import { IconeInstagram, IconeLocal, IconeRelogio, IconeWhatsapp } from './ui/Icones.jsx'

export default function Contato() {
  return (
    <section id="contato" className="mx-auto flex max-w-6xl flex-col gap-14 px-6 py-24 lg:flex-row">
      <div className="flex flex-1 flex-col gap-6">
        <TituloSecao rotulo="Contato" titulo="Vamos marcar seu horário?" centralizado={false} />

        <Revelar atraso={0.1} as="ul" className="flex flex-col gap-4 text-tinta-suave">
          <li className="flex items-start gap-3.5">
            <IconeLocal className="mt-0.5 size-5 shrink-0 text-dourado-escuro" />
            <span>
              {estudio.endereco}
              <br />
              {estudio.cidade}
            </span>
          </li>
          <li className="flex items-start gap-3.5">
            <IconeRelogio className="mt-0.5 size-5 shrink-0 text-dourado-escuro" />
            <span>{estudio.horarios}</span>
          </li>
          <li className="flex items-start gap-3.5">
            <IconeInstagram className="mt-0.5 size-5 shrink-0 text-dourado-escuro" />
            <span>
              <a href={estudio.instagram.url} target="_blank" rel="noopener noreferrer" className="text-dourado-escuro underline underline-offset-4 hover:text-tinta">
                {estudio.instagram.usuario}
              </a>{' '}
              no Instagram ·{' '}
              <a href={estudio.tiktok.url} target="_blank" rel="noopener noreferrer" className="text-dourado-escuro underline underline-offset-4 hover:text-tinta">
                {estudio.tiktok.usuario}
              </a>{' '}
              no TikTok
            </span>
          </li>
        </Revelar>

        <Revelar atraso={0.2} className="mt-2">
          <Botao href={linkWhatsapp()}>
            <IconeWhatsapp /> Chamar no WhatsApp
          </Botao>
        </Revelar>
      </div>

      <Revelar atraso={0.2} className="min-h-[360px] flex-1 overflow-hidden rounded-2xl border border-[#D9C29A] bg-areia">
        {estudio.mapaEmbedUrl ? (
          <iframe
            src={estudio.mapaEmbedUrl}
            title={`Mapa: ${estudio.nome}`}
            className="h-full min-h-[360px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div className="flex h-full min-h-[360px] items-center justify-center p-6 text-center text-sm text-texto-claro">
            [Mapa do Google: preencha mapaEmbedUrl em src/data/config.js]
          </div>
        )}
      </Revelar>
    </section>
  )
}
