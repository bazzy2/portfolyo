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

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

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
