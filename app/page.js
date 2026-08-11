export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1>Bem-vindo ao <span>Blog Lua</span></h1>
          <p>
            Um espaço para compartilhar histórias, momentos especiais,
            inspiração e fotografias. Explore as páginas do nosso projeto.
          </p>
          <a className="btn" href="/sobre">Conheça o projeto</a>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Explore</h2>
          <p className="muted">Use o menu para navegar pelas três páginas.</p>
          <div className="cards">
            <article className="card">
              <h3>Sobre</h3>
              <p className="muted">Conheça a história e a proposta do Blog Lua.</p>
              <a className="btn" href="/sobre">Ver Sobre</a>
            </article>
            <article className="card">
              <h3>Fotos</h3>
              <p className="muted">Confira nossa galeria de momentos e imagens.</p>
              <a className="btn" href="/fotos">Ver Fotos</a>
            </article>
            <article className="card">
              <h3>Responsivo</h3>
              <p className="muted">O site se adapta a computadores, tablets e celulares.</p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
