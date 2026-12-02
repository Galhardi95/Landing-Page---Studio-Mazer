// =============================================================
// Informações gerais do estúdio.
// =============================================================

export const estudio = {
  nome: 'Studio Mazer',
  dona: 'Maria Eduarda',
  cidade: 'Ribeirão Preto · SP',
  endereco: 'Rua Elias Farah Badrah, 310 - Nova Ribeirânia',
  horarios: 'Segunda á Segunda - 24Hrs por dia',

  // Número com DDI + DDD, só dígitos. Ex.: 5516999999999
  whatsapp: '5516996494395',
  mensagemWhatsapp: 'Olá, Duda! Vim pelo site e gostaria de agendar um horário.',

  instagram: { usuario: '@_studiomazer', url: 'https://www.instagram.com/_studiomazer/' },
  tiktok: { usuario: '@dudsmazer', url: 'https://www.tiktok.com/@dudsmazer' },

  // Link de "incorporar" do Google Maps (Compartilhar > Incorporar um mapa > copie só o src).
  // Deixe vazio ('') para mostrar um quadro no lugar do mapa.
  mapaEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d929.9571138546995!2d-47.77747467149291!3d-21.1989681987757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94b9bf4cd2488b13%3A0xdec61452b1685c3c!2sR.%20El%C3%ADas%20Far%C3%A1h%20Badra%2C%20310%20-%20Nova%20Ribeir%C3%A2nia%2C%20Ribeir%C3%A3o%20Preto%20-%20SP%2C%2014096-600!5e0!3m2!1spt-BR!2sbr!4v1796132332752!5m2!1spt-BR!2sbr" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin',
}

// Monta o link do WhatsApp já com a mensagem pronta.
// Formata um número como preço: 35 -> "R$ 35,00"
export function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function linkWhatsapp(mensagem = estudio.mensagemWhatsapp) {
  return `https://wa.me/${estudio.whatsapp}?text=${encodeURIComponent(mensagem)}`
}
