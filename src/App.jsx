import { Suspense, lazy, useEffect, useState } from 'react';
import { CONTENT } from './data/content';
import Header from './components/Header';
import MenuOverlay from './components/MenuOverlay';
import Hero from './components/Hero';
import KineticSection from './components/KineticSection';
import WorkSection from './components/WorkSection';
import AboutSection from './components/AboutSection';
import OutsideSection from './components/OutsideSection';
import BlogSection from './components/BlogSection';
import VenomContact from './components/VenomContact';
import Footer from './components/Footer';
import SectionRail from './components/SectionRail';

const AdminPanel = lazy(() => import('./components/AdminPanel'));
const VenomFollower = lazy(() => import('./components/VenomFollower'));

export default function App() {
  const [lang, setLang] = useState('tr');
  const [theme, setTheme] = useState('light');
  const [menuOpen, setMenuOpen] = useState(false);
  const [isAdminRoute, setIsAdminRoute] = useState(
    () => window.location.hash === '#/admin' || window.location.pathname === '/admin'
  );
  const [enableAsol, setEnableAsol] = useState(false);

  const copy = CONTENT[lang];

  // Only load Asol companion bundle on desktop fine-pointer devices after initial paint
  useEffect(() => {
    if (isAdminRoute) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const id = window.requestIdleCallback
      ? window.requestIdleCallback(() => setEnableAsol(true), { timeout: 900 })
      : setTimeout(() => setEnableAsol(true), 450);
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(id);
      else clearTimeout(id);
    };
  }, [isAdminRoute]);

  useEffect(() => {
    const syncRoute = () => {
      setIsAdminRoute(
        window.location.hash === '#/admin' || window.location.pathname === '/admin'
      );
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Keep <html lang>, document.title, and <meta name="description"> synchronized with selected language
  // Also show a playful "come back" title when the user switches to another browser tab
  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.title = document.hidden ? copy.meta.awayTitle : copy.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', copy.meta.description);
    }

    const handleVisibility = () => {
      document.title = document.hidden ? copy.meta.awayTitle : copy.meta.title;
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [lang, copy.meta.title, copy.meta.awayTitle, copy.meta.description]);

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

  if (isAdminRoute) {
    return (
      <Suspense fallback={null}>
        <AdminPanel
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        />
      </Suspense>
    );
  }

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
        <OutsideSection copy={copy.outside} />
        <BlogSection copy={copy.blog} lang={lang} />
        <VenomContact copy={copy.contact} theme={theme} lang={lang} />
      </main>

      <Footer copy={copy.footer} />

      <SectionRail items={copy.nav.railItems} backToTopLabel={copy.nav.backToTop} />

      {enableAsol && (
        <Suspense fallback={null}>
          <VenomFollower
            lang={lang}
            onCatch={() => {
              const contactEl = document.getElementById('contact');
              if (contactEl) {
                contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
          />
        </Suspense>
      )}
    </>
  );
}
