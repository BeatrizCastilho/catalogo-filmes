function Header() {
  return (
    <header className="header">
      <div className="logo">
        <span>🎬</span>
        <strong>Filmoteca</strong>
      </div>

      <nav>
        <a href="#inicio">Início</a>
        <a href="#catalogo">Catálogo</a>
        <a href="#cadastrar">Adicionar filme</a>
      </nav>
    </header>
  )
}

export default Header