import Header from './components/Header'
import Footer from './components/Footer'
import Card from './components/Card'
import Lista from './components/Lista'

export default function App() {
  return (
    <>
      <Header titulo="Fundamentos de React" />
      <main>
        <Card titulo="JSX" descricao="Descreva a interface usando marcação dentro do JavaScript." />
        <Card titulo="Componentes" descricao="Organize a interface em funções reutilizáveis." />
        <section>
          <h2>Conceitos desta semana</h2>
          <Lista itens={['JSX', 'Componentes funcionais', 'Props', 'Fragments']} />
        </section>
      </main>
      <Footer texto="Alexsander Costa · Semana 08" />
    </>
  )
}
