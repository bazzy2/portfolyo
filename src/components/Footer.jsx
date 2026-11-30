import { SITE_CONFIG } from '../data/content';

export default function Footer({ copy }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span className="brand-wordmark">Barış Kıymetli</span>

        <nav className="footer-links" aria-label="Social & Contact">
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
          <a
            href={SITE_CONFIG.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="direct-link"
          >
            Instagram ↗
          </a>
          <a
            href={SITE_CONFIG.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="direct-link"
          >
            {copy.cvLabel} ↗
          </a>
          <a href={`mailto:${SITE_CONFIG.email}`} className="direct-link">
            {SITE_CONFIG.email}
          </a>
        </nav>

        <span>{copy.copyright}</span>
      </div>
    </footer>
  );
}
