import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© 2026 Blog Lua</span>
        <span><Link href="/">Início</Link> · <Link href="/sobre">Sobre</Link> · <Link href="/fotos">Fotos</Link></span>
      </div>
    </footer>
  );
}
