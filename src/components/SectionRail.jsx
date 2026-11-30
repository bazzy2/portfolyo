import { useEffect, useState } from 'react';

export default function SectionRail({ items, backToTopLabel }) {
  const [activeId, setActiveId] = useState(items[0]?.id || 'hero');
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const updateOnScroll = () => {
      const scrollY = window.scrollY;
      setShowTopBtn(scrollY > 340);

      // Find the section closest to the upper-middle viewport anchor
      const probeY = scrollY + window.innerHeight * 0.38;
      let current = items[0]?.id || 'hero';

      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.offsetTop;
        if (probeY >= top) {
          current = item.id;
        }
      }

      // If scrolled near the very bottom, ensure the last section is active
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
        current = items[items.length - 1]?.id || current;
      }

      setActiveId(current);
    };

    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    window.addEventListener('resize', updateOnScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateOnScroll);
      window.removeEventListener('resize', updateOnScroll);
    };
  }, [items]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav className="section-rail" aria-label="Section navigation">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`section-rail-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => scrollToSection(item.id)}
              aria-label={item.label}
              aria-current={isActive ? 'location' : undefined}
            >
              <span className="section-rail-tooltip">{item.label}</span>
              <span className="section-rail-dot" />
            </button>
          );
        })}
      </nav>

      <button
        type="button"
        className={`back-to-top-btn ${showTopBtn ? 'is-visible' : ''}`}
        onClick={scrollToTop}
        aria-label={backToTopLabel}
        title={backToTopLabel}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
      </button>
    </>
  );
}
