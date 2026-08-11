export default function Sobre() {
  return (
    <main className="section">
      <div className="container about">
        <div>
          <h1>Sobre o Blog Lua</h1>
          <p className="muted">
            O Blog Lua foi criado para reunir conteúdos, histórias e
            registros visuais em um site simples, moderno e fácil de navegar.
          </p>
          <p className="muted">
            Esta é a segunda página do projeto. Você pode voltar para o início
            ou visitar a galeria usando o menu acima.
          </p>
          <a className="btn" href="/">Voltar ao início</a>
        </div>
        <div className="box">
          <h2>Nosso objetivo</h2>
          <p className="muted">
            Criar uma experiência agradável para apresentar textos e fotos,
            utilizando Next.js com páginas independentes e navegação real.
          </p>
        </div>
      </div>
    </main>
  );
}
