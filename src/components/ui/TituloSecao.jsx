import Revelar from './Revelar.jsx'

// O par "rótulo pequeno + título grande" que se repete em várias seções.
export default function TituloSecao({ rotulo, titulo, centralizado = true, claro = false }) {
  return (
    <Revelar className={`flex flex-col gap-3 ${centralizado ? 'items-center text-center' : ''}`}>
      <p
        className={`text-xs font-medium uppercase tracking-[0.3em] ${
          claro ? 'text-dourado-claro' : 'text-dourado-escuro'
        }`}
      >
        {rotulo}
      </p>
      <h2 className="font-serif text-4xl leading-tight font-medium md:text-5xl">{titulo}</h2>
    </Revelar>
  )
}
