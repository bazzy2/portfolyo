import { useEffect, useState } from 'react';

const BOOK_PALETTES = [
  { cover: '#161616', spine: '#0e0e0e', ink: '#f2f0ea', accent: '#c9c4b8' },
  { cover: '#231d19', spine: '#17120f', ink: '#f3eee8', accent: '#c8b4a0' },
  { cover: '#151a24', spine: '#0d1118', ink: '#edf1f8', accent: '#9fb0cf' },
];

export default function WorkSection({ copy }) {
  const items = copy.items;
  const [openIdx, setOpenIdx] = useState(null);
  const [bookOpened, setBookOpened] = useState(false);

  const openBook = (idx) => {
    setOpenIdx(idx);
    setBookOpened(false);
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
    }, 480);
  };

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeBook();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIdx]);

  const activeBook = openIdx !== null ? items[openIdx] : null;
  const activePalette = openIdx !== null ? BOOK_PALETTES[openIdx % BOOK_PALETTES.length] : null;

  return (
    <section id="work" className="work-section">
      <div className="container">
        <div className="section-head-row">
          <h2 className="section-title">{copy.title}</h2>
        </div>

        {/* Realistic Modern 3D Hardcover Books Gallery */}
        <div className="books-gallery">
          {items.map((item, idx) => {
            const palette = BOOK_PALETTES[idx % BOOK_PALETTES.length];
            return (
              <div key={item.id} className="book-pedestal">
                <button
                  type="button"
                  className="book-obj-wrap"
                  onClick={() => openBook(idx)}
                  aria-label={`${item.title} — ${copy.openNotes}`}
                >
                  <div className="book-obj">
                    {/* Left cloth spine */}
                    <div
                      className="book-obj-spine"
                      style={{ backgroundColor: palette.spine, color: palette.accent }}
                    >
                      <span>{item.title}</span>
                    </div>

                    {/* Right layered cream paper page-block */}
                    <div className="book-obj-pages" aria-hidden="true" />

                    {/* Back hardcover board */}
                    <div
                      className="book-obj-back"
                      style={{ backgroundColor: palette.spine }}
                      aria-hidden="true"
                    />

                    {/* Front hardcover with realistic recessed binding groove */}
                    <div
                      className="book-obj-cover"
                      style={{ backgroundColor: palette.cover, color: palette.ink }}
                    >
                      <div className="book-binding-groove" aria-hidden="true" />

                      <div className="book-cover-top">
                        <span className="book-cover-num">{item.index}</span>
                        <span className="book-cover-year">{item.year}</span>
                      </div>

                      <div className="book-cover-mid">
                        <h3 className="book-cover-title">{item.title}</h3>
                        <p className="book-cover-sub">{item.subtitle}</p>
                      </div>

                      <div className="book-cover-bot">
                        <span>{item.role}</span>
                        <span aria-hidden="true">↗</span>
                      </div>
                    </div>
                  </div>
                </button>

                <div className="book-caption">
                  <p className="book-caption-text">{item.summary}</p>
                  <div className="book-caption-actions">
                    <button
                      type="button"
                      className="work-row-action"
                      onClick={() => openBook(idx)}
                    >
                      {copy.openNotes} +
                    </button>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-row-action"
                    >
                      {item.linkLabel}
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3D Zoom-In Opening Hardcover Reader */}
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

            <div className="book-cover-hinge">
              <div
                className="book-cover-front"
                style={{ backgroundColor: activePalette.cover, color: activePalette.ink }}
              >
                <div className="book-binding-groove" aria-hidden="true" />
                <div className="book-cover-top">
                  <span className="book-cover-num">{activeBook.index}</span>
                  <span className="book-cover-year">{activeBook.year}</span>
                </div>
                <div>
                  <h3 className="book-cover-title">{activeBook.title}</h3>
                  <p className="book-cover-sub">{activeBook.subtitle}</p>
                </div>
                <div className="book-cover-bot">
                  <span>{activeBook.role}</span>
                  <span>↗</span>
                </div>
              </div>

              <div className="book-cover-inside">
                <div className="book-page-gutter-left" aria-hidden="true" />
                <div className="book-page-inner">
                  <div style={{ margin: 'auto 0' }}>
                    <h3 className="book-left-title">{activeBook.title}</h3>
                    <p className="book-left-sub">{activeBook.subtitle}</p>
                  </div>

                  <div className="project-tags">
                    {activeBook.stack.map((tag) => (
                      <span className="project-tag mono-label" key={tag}>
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
