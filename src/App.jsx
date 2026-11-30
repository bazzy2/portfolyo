import { useEffect, useState } from 'react';
import { CONTENT } from './data/content';
import Header from './components/Header';
import MenuOverlay from './components/MenuOverlay';
import Hero from './components/Hero';
import KineticSection from './components/KineticSection';
import WorkSection from './components/WorkSection';
import AboutSection from './components/AboutSection';
import VenomContact from './components/VenomContact';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState('tr');
  const [theme, setTheme] = useState('light');
  const [menuOpen, setMenuOpen] = useState(false);

  const copy = CONTENT[lang];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Keep <html lang>, document.title, and <meta name="description"> synchronized with selected language
  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.title = copy.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', copy.meta.description);
    }
  }, [lang, copy.meta.title, copy.meta.description]);

  // Auto-close mobile menu overlay when viewport expands to desktop width (>= 721px)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 721px)');
    const handleResize = (e) => {
      if (e.matches) setMenuOpen(false);
    };
    if (mq.matches && menuOpen) setMenuOpen(false);
    mq.addEventListener('change', handleResize);
    return () => mq.removeEventListener('change', handleResize);
  }, [menuOpen]);

  return (
    <>
      <Header
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'tr' ? 'en' : 'tr'))}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onOpenMenu={() => setMenuOpen(true)}
        copy={copy.nav}
      />

      <MenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        copy={copy.nav}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'tr' ? 'en' : 'tr'))}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
      />

      <main>
        <Hero copy={copy.hero} />
        <KineticSection copy={copy.kinetic} />
        <WorkSection copy={copy.work} />
        <AboutSection copy={copy.about} />
        <VenomContact copy={copy.contact} theme={theme} />
      </main>

      <Footer copy={copy.footer} />
    </>
  );
}
