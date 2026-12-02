# Studio Mazer · Landing page

Feita com **React** (via Vite), **Tailwind CSS v4** para o estilo e **Motion** (o antigo Framer Motion) para as animações.

## Como rodar no seu computador

Precisa do [Node.js](https://nodejs.org) instalado (versão 20 ou mais nova).

```bash
npm install      # instala as dependências (só na primeira vez)
npm run dev      # abre em http://localhost:5173 e atualiza sozinho quando você salva
```

Para gerar a versão final otimizada: `npm run build` (sai na pasta `dist/`).

## Onde mexer em cada coisa

| Quero mudar...                         | Arquivo                       |
|----------------------------------------|-------------------------------|
| WhatsApp, endereço, horários, redes    | `src/data/config.js`          |
| Textos, serviços, preços, portfólio    | `src/data/conteudo.js`        |
| Fotos                                  | coloque em `public/fotos/` e aponte em `src/data/conteudo.js` |
| Cores e fontes                         | `src/index.css` (bloco `@theme`) |
| Ordem das seções                       | `src/App.jsx`                 |
| Visual de uma seção                    | `src/components/<Seção>.jsx`  |

Tudo que está entre `[colchetes]` ainda precisa ser preenchido.

As fotos originais ficam em `public/fotos/servicos/`. Os recortes do catálogo do Canva (baixa resolução) ficam em `public/fotos/catalogo/` e só são usados onde ainda falta foto original.
Para trocar por fotos originais, salve com o **mesmo nome de arquivo** (ex.: `tranca-tiara-1.jpg`) e pronto.
Para mudar um preço ou descrição, edite o item na lista `portfolio` de `src/data/conteudo.js`.

## Estrutura

```
src/
├── data/            ← conteúdo do site (sem precisar mexer em componente)
├── components/      ← uma seção por arquivo
│   └── ui/          ← peças reutilizáveis: Botao, Foto, Revelar, TituloSecao, Icones
├── App.jsx          ← junta as seções
├── main.jsx         ← ponto de entrada do React
└── index.css        ← Tailwind + cores da marca
```

## Animações usadas (bom para estudar)

- **Revelar ao rolar** (`ui/Revelar.jsx`): `initial` + `whileInView`.
- **Entrada em cascata** no topo (`Hero.jsx`): `variants` com `staggerChildren`.
- **Parallax** nas fotos do topo (`Hero.jsx`): `useScroll` + `useTransform`.
- **Filtro deslizante** do portfólio (`Portfolio.jsx`): `layoutId`.
- **Grade que se reorganiza** ao filtrar (`Portfolio.jsx`): `layout` + `AnimatePresence`.
- **Lightbox** ao clicar numa foto (`Portfolio.jsx`): `AnimatePresence` com `exit`.
- **Hover** nos cards e botões: `whileHover` / `whileTap`.

Quem desativou animações no sistema (acessibilidade) vê a página sem movimento, graças ao `MotionConfig reducedMotion="user"` em `main.jsx`.