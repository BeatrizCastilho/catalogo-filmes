import { useState } from 'react'
import Add from './Add'

function Cadastrar({ onAdicionar }) {
  const [mostrarFormulario, setMostrarFormulario] = useState(false)

  return (
    <section className="cadastrar" id="cadastrar">
      <div className="cadastrar-topo">
        <div>
          <p className="section-tag">SEU CATÁLOGO</p>

          <h2>Adicionar filme</h2>

          <p>
            Cadastre um novo filme na sua coleção.
          </p>
        </div>

        <button
          className="botao-adicionar"
          onClick={() => setMostrarFormulario(!mostrarFormulario)}
        >
          {mostrarFormulario ? 'Fechar' : '+ Novo filme'}
        </button>
      </div>

      {mostrarFormulario && (
        <Add
          onAdicionar={(filme) => {
            onAdicionar(filme)
            setMostrarFormulario(false)
          }}
        />
      )}
    </section>
  )
}

export default Cadastrar