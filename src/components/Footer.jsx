import { estudio } from '../data/config.js'

export default function Footer() {
  return (
    <footer className="border-t border-linha">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-8 text-sm text-texto-claro">
        <span className="flex items-center gap-3">
          <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" className="h-9 w-auto" />
          <span className="font-serif text-xl tracking-[0.2em] text-tinta">STUDIO MAZER</span>
        </span>
        <span>Tranças · Penteados · Sobrancelha · Cílios · {estudio.cidade}</span>
        <span>© {new Date().getFullYear()} {estudio.nome}</span>
      </div>
    </footer>
  )
}
