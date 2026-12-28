import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Sobre from './components/Sobre.jsx'
import Servicos from './components/Servicos.jsx'
import Portfolio from './components/Portfolio.jsx'
import Curso from './components/Curso.jsx'
import Orientacoes from './components/Orientacoes.jsx'
import Depoimentos from './components/Depoimentos.jsx'
import Contato from './components/Contato.jsx'
import Footer from './components/Footer.jsx'
import BotaoWhatsapp from './components/BotaoWhatsapp.jsx'

// A página é só uma sequência de seções. Para mudar a ordem, troque as linhas de lugar.
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Servicos />
        <Portfolio />
        <Orientacoes />
        {/* <Curso /> */}
        <Depoimentos />
        <Contato />
      </main>
      <Footer />
      <BotaoWhatsapp />
    </>
  )
}
