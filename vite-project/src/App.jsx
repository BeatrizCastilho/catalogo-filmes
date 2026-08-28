import { useState } from 'react'
import './App.css'

import Header from './components/Header'
import List from './components/List'
import Cadastrar from './components/Cadastrar'

function App() {
  const [filmes, setFilmes] = useState([
    {
      id: 1,
      titulo: 'Harry Potter e a Pedra Filosofal',
      genero: 'Fantasia',
      ano: 2001,
      nota: 5
    },
    {
      id: 2,
      titulo: 'Alice no País das Maravilhas',
      genero: 'Fantasia',
      ano: 2010,
      nota: 4.5
    },
    {
      id: 3,
      titulo: 'As Crônicas de Nárnia',
      genero: 'Aventura',
      ano: 2005,
      nota: 5
    }
  ])

  function adicionarFilme(novoFilme) {
    setFilmes((filmesAtuais) => [
      ...filmesAtuais,
      {
        ...novoFilme,
        id: Date.now()
      }
    ])
  }

  function removerFilme(id) {
    setFilmes((filmesAtuais) =>
      filmesAtuais.filter((filme) => filme.id !== id)
    )
  }

  return (
    <div className="app">
      <Header />

      <main>
        <section className="hero">
          <p className="hero-tag">MEU CATÁLOGO</p>

          <h1>
            Filmes que fazem
            <span> parte da história.</span>
          </h1>

          <p>
            Organize seus filmes favoritos em um só lugar.
          </p>
        </section>

        <Cadastrar onAdicionar={adicionarFilme} />

        <List
          filmes={filmes}
          onRemover={removerFilme}
        />
      </main>
    </div>
  )
}

export default App