function List({ filmes, onRemover }) {
  return (
    <section className="catalogo" id="catalogo">
      <div className="catalogo-topo">
        <div>
          <p className="section-tag">CATÁLOGO</p>

          <h2>Meus filmes</h2>
        </div>

        <span className="contador">
          {filmes.length} filmes
        </span>
      </div>

      {filmes.length === 0 ? (
        <div className="vazio">
          <span>🎬</span>

          <h3>Nenhum filme cadastrado</h3>

          <p>
            Adicione seu primeiro filme ao catálogo.
          </p>
        </div>
      ) : (
        <div className="lista-filmes">
          {filmes.map((filme) => (
            <article className="filme" key={filme.id}>
              <div className="filme-icone">
                🎬
              </div>

              <div className="filme-info">
                <h3>{filme.titulo}</h3>

                <div className="filme-detalhes">
                  <span>{filme.genero}</span>
                  <span>•</span>
                  <span>{filme.ano}</span>
                </div>
              </div>

              <div className="filme-nota">
                <span>★</span>
                {filme.nota}
              </div>

              <button
                className="botao-remover"
                onClick={() => onRemover(filme.id)}
              >
                ×
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default List