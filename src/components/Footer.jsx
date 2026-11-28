export default function Footer({ copy }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span className="brand-wordmark">Barış Kıymetli</span>
        <span>{copy.copyright}</span>
      </div>
    </footer>
  );
}
