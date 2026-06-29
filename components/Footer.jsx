export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© {year} World Explorer — built with Next.js</span>
        <div className="footer__links">
          <a
            href="https://restcountries.com"
            target="_blank"
            rel="noreferrer"
          >
            Data: REST Countries API
          </a>
          <a href="/about">About this project</a>
        </div>
      </div>
    </footer>
  );
}
