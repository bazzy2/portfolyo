import { useEffect, useRef, useState } from 'react';

const CARD_PALETTE = [
  { surface: '#161618', ink: '#F5F5F3', spine: '#2B2B30' },
  { surface: '#10141F', ink: '#F2F4FA', spine: '#222A42' },
];

export default function WorkSection({ copy }) {
  const items = copy.items;
  const [active, setActive] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: -12 });

  // 3D Book Zoom & Open state
  const [openIdx, setOpenIdx] = useState(null);
  const [bookOpened, setBookOpened] = useState(false);

  const dragging = useRef(false);
  const moved = useRef(false);
  const startPos = useRef({ x: 0, y: 0, rx: 0, ry: -12 });

  const openBook = (idx) => {
    setOpenIdx(idx);
    setBookOpened(false);
    // Let the book mount & zoom in first, then swing the 3D cover open
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setBookOpened(true);
      });
    });
  };

  const closeBook = () => {
    setBookOpened(false);
    setTimeout(() => {
      setOpenIdx(null);
    }, 520);
  };

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeBook();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIdx]);

  const step = (dir) => {
    setActive((prev) => (prev + dir + items.length) % items.length);
    setTilt({ rx: 0, ry: -12 });
  };

  const handlePointerDown = (e, idx) => {
    if (idx !== active) return;
    dragging.current = true;
    moved.current = false;
    startPos.current = { x: e.clientX, y: e.clientY, rx: tilt.rx, ry: tilt.ry };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e, idx) => {
    if (!dragging.current || idx !== active) return;
    const dx = e.clientX - startPos.current.x;
    const dy = e.clientY - startPos.current.y;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) moved.current = true;
    const ry = Math.max(-40, Math.min(40, startPos.current.ry + dx * 0.28));
    const rx = Math.max(-20, Math.min(20, startPos.current.rx - dy * 0.22));
    setTilt({ rx, ry });
  };

  const handlePointerUp = (e, idx) => {
    if (!dragging.current || idx !== active) return;
    dragging.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    if (!moved.current) {
      openBook(idx);
    }
  };

  const activeBook = openIdx !== null ? items[openIdx] : null;
  const activePalette = openIdx !== null ? CARD_PALETTE[openIdx % CARD_PALETTE.length] : null;

  return (
    <section id="work" className="work-section">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">{copy.title}</h2>
        </div>

        <div className="shelf-viewport">
          {items.map((item, idx) => {
            const offset = idx - active;
            const isActive = offset === 0;
            const translateX = offset * 280;
            const translateZ = isActive ? 40 : -140;
            const baseRotateY = isActive ? 0 : offset * -22;
            const opacity = isActive ? 1 : 0.62;
            const scale = isActive ? 1 : 0.86;
            const palette = CARD_PALETTE[idx % CARD_PALETTE.length];

            return (
              <div
                key={item.id}
                className={`sleeve-slot ${isActive ? 'sleeve-slot--active' : ''}`}
                style={{
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${baseRotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex: isActive ? 20 : 10,
                }}
                onClick={() => {
                  if (!isActive) {
                    setActive(idx);
                    setTilt({ rx: 0, ry: -12 });
                  }
                }}
                onPointerDown={(e) => handlePointerDown(e, idx)}
                onPointerMove={(e) => handlePointerMove(e, idx)}
                onPointerUp={(e) => handlePointerUp(e, idx)}
              >
                <div
                  className="sleeve-card"
                  style={{
                    transform: isActive
                      ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
                      : 'rotateX(0deg) rotateY(0deg)',
                  }}
                >
                  <div
                    className="sleeve-spine"
                    style={{ backgroundColor: palette.spine, color: palette.ink }}
                  >
                    {item.title}
                  </div>
                  <div className="sleeve-edge-right" />

                  <div
                    className="sleeve-face"
                    style={{ backgroundColor: palette.surface, color: palette.ink }}
                  >
                    <div className="sleeve-top">
                      <span>{item.index}</span>
                      <span>{item.year}</span>
                    </div>

                    <div className="sleeve-mid">
                      <h3 className="sleeve-title">{item.title}</h3>
                      <p className="sleeve-sub">{item.subtitle}</p>
                    </div>

                    <div className="sleeve-bot">
                      <span>{copy.openNotes}</span>
                      <span>↗</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="shelf-controls">
          <div className="shelf-nav-group">
            <button
              type="button"
              className="circle-btn"
              onClick={() => step(-1)}
              aria-label="Previous"
            >
              ←
            </button>
            <span className="shelf-index">
              {String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="circle-btn"
              onClick={() => step(1)}
              aria-label="Next"
            >
              →
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="editorial-link"
              onClick={() => openBook(active)}
            >
              <span>{copy.openNotes}</span>
              <span>+</span>
            </button>
            <a
              href={items[active].url}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
            >
              {items[active].linkLabel}
            </a>
          </div>
        </div>
      </div>

      {/* 3D Zoom-In Opening Book Reader */}
      {activeBook && (
        <div
          className={`book-zoom-backdrop ${bookOpened ? 'book-zoom-backdrop--open' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label={activeBook.title}
          onClick={closeBook}
        >
          <button
            type="button"
            className="book-close-floating"
            onClick={closeBook}
            aria-label={copy.closeNotes}
          >
            ×
          </button>

          <div
            className={`book-3d-stage ${bookOpened ? 'book-3d-stage--open' : ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Right Page (stationary base page revealed as cover swings open) */}
            <div className="book-page-right">
              <div className="book-page-gutter" aria-hidden="true" />
              <div className="book-page-inner">
                <p className="book-summary">{activeBook.summary}</p>

                <div className="book-notes">
                  {activeBook.notes.map((note, i) => (
                    <p className="book-note" key={i}>
                      {note}
                    </p>
                  ))}
                </div>

                <div className="book-page-footer">
                  <a
                    href={activeBook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link"
                  >
                    {activeBook.linkLabel}
                  </a>
                </div>
              </div>
            </div>

            {/* 3D Hinged Front Cover — swings open to the left to become the Left Spread Page */}
            <div className="book-cover-hinge">
              {/* Outer Front Cover (visible briefly as it zooms in & starts swinging) */}
              <div
                className="book-cover-front"
                style={{ backgroundColor: activePalette.surface, color: activePalette.ink }}
              >
                <div className="sleeve-top">
                  <span>{activeBook.index}</span>
                  <span>{activeBook.year}</span>
                </div>
                <div>
                  <h3 className="sleeve-title">{activeBook.title}</h3>
                  <p className="sleeve-sub">{activeBook.subtitle}</p>
                </div>
                <div className="sleeve-bot">
                  <span>{activeBook.role}</span>
                  <span>↗</span>
                </div>
              </div>

              {/* Inner Left Page (backface of cover, becomes readable left page once opened) */}
              <div className="book-cover-inside">
                <div className="book-page-gutter-left" aria-hidden="true" />
                <div className="book-page-inner">
                  <div style={{ margin: 'auto 0' }}>
                    <h3 className="book-left-title">{activeBook.title}</h3>
                    <p className="book-left-sub">{activeBook.subtitle}</p>
                  </div>

                  <div className="project-tags">
                    {activeBook.stack.map((tag) => (
                      <span className="project-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
