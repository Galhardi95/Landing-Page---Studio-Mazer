/**
 * Mostra a foto se `src` estiver preenchido; senão, um quadro com a descrição
 * do que deve entrar ali.
 *
 * ajuste:  'cover'   preenche o quadro cortando o que sobra (padrão)
 *          'contain' mostra a foto inteira, sem cortar
 * posicao: qual parte fica visível quando corta: 'top', 'center', 'bottom', '50% 20%'...
 */
export default function Foto({ src, alt, className = '', escuro = false, ajuste = 'cover', posicao = 'center' }) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ objectPosition: posicao }}
        className={`${ajuste === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
      />
    )
  }

  return (
    <div
      role="img"
      aria-label={`Espaço para foto: ${alt}`}
      className={`flex items-center justify-center p-6 text-center text-sm ${
        escuro
          ? 'border border-[#5C4A3A] bg-[#3A2F27] text-[#CDBFAE]'
          : 'border border-[#D9C29A] bg-areia text-texto-claro'
      } ${className}`}
    >
      <span>[Foto: {alt}]</span>
    </div>
  )
}
