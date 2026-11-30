import { useEffect, useRef, useState } from 'react';

export default function Header({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  onOpenMenu,
  copy,
}) {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 140 && y > lastY.current + 6) {
        setHidden(true);
      } else if (y < lastY.current - 6 || y <= 60) {
        setHidden(false);
      }
      lastY.current = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`smart-header ${hidden ? 'smart-header--hidden' : ''}`}>
      <div className="container header-inner">
        <a href="#hero" className="brand-wordmark">
          Barış Kıymetli
        </a>

        <nav className="header-nav" aria-label="Primary">
          <a href="#work" className="nav-text-link">
            {copy.items[1].label}
          </a>
          <a href="#about" className="nav-text-link">
            {copy.items[2].label}
          </a>
          <a href="#contact" className="nav-text-link">
            {copy.items[3].label}
          </a>
        </nav>

        <div className="header-controls">
          <button
            type="button"
            className="text-ctrl mono"
            lang="en"
            onClick={onToggleLang}
            aria-label="Switch language"
          >
            {lang === 'tr' ? 'EN' : 'TR'}
          </button>

          <button
            type="button"
            className="text-ctrl mono"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
          >
            {theme === 'light' ? copy.toggleDark : copy.toggleLight}
          </button>

          <button
            type="button"
            className="text-ctrl mobile-menu-btn"
            onClick={onOpenMenu}
            aria-label={copy.menu}
          >
            {copy.menu}
          </button>
        </div>
      </div>
    </header>
  );
}
