// =============================================================
// Conteúdo das seções (tirado do Catálogo Digital do Studio Mazer).
//
// Pastas de fotos:
//   /fotos/servicos/  fotos originais enviadas pela Duda
//   /fotos/catalogo/  recortes do catálogo do Canva (baixa resolução),
//                     usados só onde ainda não há foto original
// =============================================================

const f = (nome) => `${import.meta.env.BASE_URL}fotos/servicos/${nome}.jpg`
const c = (nome) => `${import.meta.env.BASE_URL}fotos/catalogo/${nome}.jpg`
// Gera a lista 'nome-1', 'nome-2', ... 'nome-n'
const varias = (nome, n) => Array.from({ length: n }, (_, i) => f(`${nome}-${i + 1}`))

export const hero = {
  fotoPrincipal: f('semipreso-1'),
  fotoDetalhe: f('tranca-tiara-1'),
}

export const sobre = {
  foto: f('sobre-mim'),
  paragrafos: [
    'Tenho 25 anos e atuo na área da beleza há 7 anos como Designer de Sobrancelhas e Penteadista. Sou apaixonada pela minha profissão e dedicada a realçar a beleza e a autoestima de cada cliente, com um trabalho cuidadoso, personalizado e de alta qualidade.',
    'Prezo pela excelência no atendimento, pelo aprimoramento constante e por oferecer resultados que valorizem a identidade e o estilo de cada pessoa. Valorizo o equilíbrio entre vida pessoal e profissional, mantendo uma rotina ativa e próxima da família.',
  ],
  destaques: [
    { valor: '7 anos', rotulo: 'na área da beleza' },
    { valor: '17', rotulo: 'serviços no catálogo' },
  ],
}

// Os 4 cards de "Serviços": um resumo de cada categoria.
export const servicos = [
  {
    nome: 'Tranças',
    descricao: 'Frontais, laterais, tiara, bubble, desenhadas e cabeça inteira, com acessórios inclusos.',
    preco: 'A partir de R$ 35',
    foto: f('tranca-tiara-1'),
  },
  {
    nome: 'Penteados',
    descricao: 'Babyliss, semipresos e presos, adaptados ao formato do rosto e à ocasião.',
    preco: 'A partir de R$ 70',
    foto: f('preso-3'),
  },
  {
    nome: 'Design de Sobrancelha',
    descricao: 'Técnicas personalizadas, com ou sem henna, respeitando o desenho natural.',
    preco: 'A partir de R$ 40',
    foto: f('sobrancelha-1'),
  },
  {
    nome: 'Cílios',
    descricao: 'Lash lifting e cílios em tufo para realçar o olhar com aspecto natural.',
    preco: 'A partir de R$ 55',
    foto: f('cilios-tufo-1'),
  },
]

// Categorias do filtro do portfólio. O `id` liga cada serviço à sua categoria.
export const categorias = [
  { id: 'todos', nome: 'Todos' },
  { id: 'trancas', nome: 'Tranças' },
  { id: 'penteados', nome: 'Penteados' },
  { id: 'sobrancelha', nome: 'Sobrancelha' },
  { id: 'cilios', nome: 'Cílios' },
]

const acessorios = (n) => `${n} acessórios inclusos (anéis, argolas ou pingentes). Cordões e glitter à parte.`

// O catálogo completo: cada serviço com duas fotos, descrição e preço.
// No portfólio, a segunda foto aparece ao passar o mouse.
export const portfolio = [
  // ---------- Tranças ----------
  { id: '1-2-trancas', categoria: 'trancas', titulo: '1 e 2 Tranças', preco: 35,
    descricao: `Tranças simples e delicadas na parte frontal. ${acessorios(2)}`,
    fotos: varias('1-2-trancas', 3) },

  { id: '3-trancas', categoria: 'trancas', titulo: '3 Tranças', preco: 40,
    descricao: `Três tranças frontais simples e delicadas. ${acessorios(2)}`,
    fotos: varias('3-trancas', 3) },

  { id: '4-trancas', categoria: 'trancas', titulo: '4 Tranças', preco: 50,
    descricao: `Quatro tranças frontais simples e delicadas. ${acessorios(2)}`,
    fotos: varias('4-trancas', 4) },

  { id: '5-6-trancas', categoria: 'trancas', titulo: '5 e 6 Tranças', preco: 65,
    descricao: `De 5 a 6 tranças frontais simples e delicadas. ${acessorios(4)}`,
    fotos: varias('5-6-trancas', 3) },

  { id: 'tranca-lateral', categoria: 'trancas', titulo: 'Trança Lateral', preco: 45,
    descricao: `De 2 a 4 tranças laterais simples e delicadas. ${acessorios(3)}`,
    fotos: varias('tranca-lateral', 4) },

  { id: 'embutidas', categoria: 'trancas', titulo: 'Embutidas', preco: 55,
    descricao: `Tranças boxeadoras ou embutidas, delicadas. ${acessorios(4)}`,
    fotos: varias('embutidas', 3) },

  { id: 'tranca-tiara', categoria: 'trancas', titulo: 'Trança Tiara', preco: 70,
    descricao: `Tiara de 6 a 8 tranças frontais. ${acessorios(6)}`,
    fotos: varias('tranca-tiara', 4) },
    
  { id: 'tranca-bubble', categoria: 'trancas', titulo: 'Trança com Bubble', preco: 80,
    descricao: 'De 2 a 4 tranças frontais simples e delicadas, com todos os acessórios inclusos.',
    fotos: varias('tranca-bubble', 2) },

  { id: 'tranca-desenhada', categoria: 'trancas', titulo: 'Trança Desenhada', preco: 90,
    descricao: 'Tranças desenhadas e delicadas, com todos os acessórios inclusos.',
    fotos: varias('tranca-desenhada', 2)},

  { id: 'tranca-cabeca-inteira', categoria: 'trancas', titulo: 'Trança Cabeça Inteira', preco: 100,
    // posicaoCapa: "bottom",
    descricao: 'Tranças delicadas ou desenhadas na cabeça inteira, com todos os acessórios inclusos.',
    fotos: varias('tranca-cabeca-inteira', 4) },

  // ---------- Penteados ----------
  { id: 'babyliss', categoria: 'penteados', titulo: 'Babyliss', preco: 70,
    descricao: 'Ondas leves e cheias de movimento que trazem naturalidade, delicadeza e sofisticação, valorizando a beleza natural dos fios para qualquer ocasião.',
    fotos: varias('babyliss', 1) },

  { id: 'semipreso', categoria: 'penteados', titulo: 'Penteados Semipresos', preco: 120,
    descricao: 'Visual delicado e elegante que valoriza os traços do rosto. Também pode ser feito solto, finalizado com babyliss (efeito romântico) ou com escova lisa (visual clássico e alinhado).',
    fotos: varias('semipreso', 4) },

  { id: 'preso', categoria: 'penteados', titulo: 'Penteados Presos', preco: 160,
    descricao: 'Para quem busca sofisticação: valoriza o rosto e os traços naturais com um visual refinado e atemporal. Ponytail, coque e outros estilos, adaptados ao formato do rosto e à ocasião.',
    fotos: varias('preso', 4) },

  // ---------- Sobrancelha ----------
  { id: 'sobrancelha', categoria: 'sobrancelha', titulo: 'Design de Sobrancelha', preco: 40,
    descricao: 'Técnicas totalmente personalizadas para cada cliente, respeitando o formato natural e valorizando o desenho das sobrancelhas.',
    fotos: varias('sobrancelha', 2) },

  { id: 'sobrancelha-henna', categoria: 'sobrancelha', titulo: 'Design de Sobrancelha com Henna', preco: 45,
    descricao: 'Design personalizado com henna para valorizar ainda mais o olhar, com resultado harmônico, suave e natural.',
    fotos: varias('sobrancelha-henna', 2) },

  // ---------- Cílios ----------
  { id: 'cilios-tufo', categoria: 'cilios', titulo: 'Cílios em Tufo', preco: 55,
    descricao: 'Extensões leves e flexíveis aplicadas em pequenos grupos na raiz dos cílios: visual volumoso e natural, com duração de até 30 dias quando bem aplicados.',
    fotos: varias('cilios-tufo', 2) },

  { id: 'lash-lifting', categoria: 'cilios', titulo: 'Lash Lifting', preco: 95,
    descricao: 'Curva, nutre e pode colorir os cílios naturais, com efeito de alongamento e aspecto natural. Dura de 45 a 60 dias e não exige manutenção.',
    fotos: varias('lash-lifting', 2)}
]

export const curso = {
  titulo: 'Curso de Penteados',
  descricao:
    '[Descreva o curso: para quem é, o que a aluna aprende, duração, se é presencial e se inclui material ou certificado.]',
  foto: '',
  mensagemWhatsapp: 'Olá, Duda! Tenho interesse no curso de penteados. Quando abrem as próximas turmas?',
}

// "Leia com atenção" do catálogo: como vir preparada para o atendimento.
export const preparo = [
  {
    titulo: 'Cabelo limpo',
    texto: 'Venha com o cabelo limpo, pois o estúdio não tem lavatório. Para tranças, o cabelo deve estar totalmente seco; para penteados, pode estar úmido ou seco naturalmente. Cabelos cacheados: secos e finalizados com pouco creme.',
  },
  {
    titulo: 'Sem rímel',
    texto: 'Para lash lifting ou cílios em tufo, não venha de rímel: ele atrapalha a limpeza e a preparação dos cílios.',
  },
  {
    titulo: 'Agende com antecedência',
    texto: 'Assim você tem preferência de horário. Deixar para marcar na mesma semana pode não ter disponibilidade.',
  },
]

// "Protocolo de atendimento" do catálogo.
export const protocolo = [
  { titulo: 'Imprevistos', texto: 'Avise com 24 horas de antecedência, para que o horário possa ser oferecido a outra cliente.' },
  { titulo: 'Faltas', texto: 'Em caso de falta sem aviso, ou duas faltas seguidas no histórico, o próximo agendamento só é confirmado com o pagamento de 50% do procedimento.' },
  { titulo: 'Atrasos', texto: 'Atrasos acima de 10 minutos cancelam o horário automaticamente, para manter a qualidade e o compromisso com todas as clientes.' },
]

// Depoimentos: prints reais de clientes (Instagram/WhatsApp), em public/fotos/depoimentos/.
// `texto` é a transcrição do print: não aparece na tela, mas é lido pelo leitor de tela
// do celular (acessibilidade) e pelo Google. Para tirar um depoimento, apague a linha.
const d = (n) => `${import.meta.env.BASE_URL}fotos/depoimentos/depoimento-${n}.jpg`

export const depoimentos = [
  { foto: d(8), texto: 'Dudaaaaa, o penteado ficou perfeitoooo! Exatamente como eu queria, durou até a hora que tirei pra lavar a cabeça. Eu amei muito, ficou muito lindo nas fotos.' },
  { foto: d(5), texto: 'Menina, eu tô usando a minha até agora, todo mundo elogiou! Você arrasa, vou fazer mais vezes com certeza!' },
  { foto: d(10), texto: 'Duda, bom dia! Feedback sobre o penteado: arrasou. Ficou lindo, e praticamente intacto até o final, ainda mais pelo tempo que estava. Com toda certeza que quando precisar irei entrar em contato.' },
  // { foto: d(6), texto: 'Só para enaltecer o trabalho da @_studiomazer, que fez essas trancinhas na sexta e elas seguem intactas.' },
  { foto: d(1), texto: 'Amo e não troco por nada seu trabalho, Duda. Obrigada.' },
  { foto: d(4), texto: 'Só pra te agradecer. Eu ameeeei demais.' },
  { foto: d(7), texto: 'Eu amei! Você arrasa demais, todo mundo elogiou!' },
  // { foto: d(3), texto: 'Ameiii. Todo mundo elogiou. Parabéns pelo excelente trabalho.' },
  { foto: d(9), texto: 'Oie, boa tarde! Passando para agradecer pelo seu trabalho, ficou maravilhoso!' },
  { foto: d(2), texto: 'A melhor de todas.' },
]
