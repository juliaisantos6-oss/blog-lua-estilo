export default function Fotos() {
  const fotos = ["🌙", "✨", "🌌", "🌃", "⭐", "🌠"];

  return (
    <main className="section">
      <div className="container">
        <h1>Galeria de Fotos</h1>
        <p className="muted">
          Uma galeria demonstrativa para a terceira página do projeto.
        </p>

        <div className="gallery">
          {fotos.map((foto, index) => (
            <div className="photo" key={index} aria-label={`Foto ${index + 1}`}>
              {foto}
            </div>
          ))}
        </div>

        <a className="btn" href="/">Voltar ao início</a>
      </div>
    </main>
  );
}
