import { useState } from 'react'

function Add({ onAdicionar }) {
  const [titulo, setTitulo] = useState('')
  const [genero, setGenero] = useState('')
  const [ano, setAno] = useState('')
  const [nota, setNota] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!titulo || !genero || !ano || !nota) {
      alert('Preencha todos os campos!')
      return
    }

    const novoFilme = {
      titulo,
      genero,
      ano: Number(ano),
      nota: Number(nota)
    }

    onAdicionar(novoFilme)

    setTitulo('')
    setGenero('')
    setAno('')
    setNota('')
  }

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <div className="campo">
        <label htmlFor="titulo">Título do filme</label>

        <input
          id="titulo"
          type="text"
          placeholder="Ex: Interestelar"
          value={titulo}
          onChange={(event) => setTitulo(event.target.value)}
        />
      </div>

      <div className="campo">
        <label htmlFor="genero">Gênero</label>

        <input
          id="genero"
          type="text"
          placeholder="Ex: Ficção científica"
          value={genero}
          onChange={(event) => setGenero(event.target.value)}
        />
      </div>

      <div className="campo">
        <label htmlFor="ano">Ano</label>

        <input
          id="ano"
          type="number"
          placeholder="Ex: 2014"
          value={ano}
          onChange={(event) => setAno(event.target.value)}
        />
      </div>

      <div className="campo">
        <label htmlFor="nota">Nota</label>

        <input
          id="nota"
          type="number"
          min="0"
          max="5"
          step="0.5"
          placeholder="0 a 5"
          value={nota}
          onChange={(event) => setNota(event.target.value)}
        />
      </div>

      <button className="botao-salvar" type="submit">
        Adicionar ao catálogo
      </button>
    </form>
  )
}

export default Add