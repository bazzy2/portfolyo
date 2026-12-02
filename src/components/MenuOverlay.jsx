import { useEffect } from 'react';

export default function MenuOverlay({
  open,
  onClose,
  copy,
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleNavigate = (id) => {
    onClose();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className={`menu-overlay ${open ? 'menu-overlay--open' : ''}`}
      aria-hidden={!open}
      inert={!open ? '' : undefined}
    >
      <div className="menu-top">
        <span className="brand-wordmark">Barış Kıymetli</span>
        <button type="button" className="text-ctrl" onClick={onClose}>
          {copy.close} ×
        </button>
      </div>

      <nav className="menu-grid" aria-label="Main navigation">
        {copy.items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="menu-item"
            onClick={() => handleNavigate(item.id)}
          >
            <span className="menu-item-title">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="menu-bottom">
        <button type="button" className="text-ctrl" onClick={onToggleLang}>
          {lang === 'tr' ? 'English' : 'Türkçe'}
        </button>
        <button type="button" className="text-ctrl" onClick={onToggleTheme}>
          {theme === 'light' ? copy.darkTheme : copy.lightTheme}
        </button>
      </div>
    </div>
  );
}
