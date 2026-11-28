export default function Hero({ copy }) {
  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-left">
            <h1 className="hero-headline">{copy.headline}</h1>

            <div className="hero-actions">
              <a href="#work" className="editorial-link">
                <span>{copy.ctaWork}</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a href="#contact" className="editorial-link editorial-link--muted">
                <span>{copy.ctaContact}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-portrait-wrap">
              <img
                src="/images/hakkimda.png"
                alt={copy.portraitAlt}
                className="hero-portrait-img"
              />
            </div>
            <p className="hero-intro">{copy.intro}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
