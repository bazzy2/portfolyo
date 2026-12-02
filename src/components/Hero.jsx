import { SITE_CONFIG } from '../data/content';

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
              <a
                href={SITE_CONFIG.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                <span>{copy.ctaCv}</span>
                <span aria-hidden="true">↗</span>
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
                src="/images/hakkimda.webp"
                alt={copy.portraitAlt}
                width={600}
                height={803}
                decoding="async"
                fetchPriority="high"
                className="hero-portrait-img"
              />
            </div>
            <p className="hero-intro">{copy.intro}</p>
            <div className="hero-social-links">
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="direct-link"
              >
                GitHub ↗
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="direct-link"
              >
                LinkedIn ↗
              </a>
              <a href={`mailto:${SITE_CONFIG.email}`} className="direct-link">
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
