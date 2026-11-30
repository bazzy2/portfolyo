import { useEffect, useState } from 'react';

const BOOK_PALETTES = [
  { cover: '#1D3C8A', spine: '#132860', ink: '#F5F6FA', accent: '#B8CCF4' },
  { cover: '#B84724', spine: '#8A3216', ink: '#FBF6F0', accent: '#F2C5B3' },
  { cover: '#1B4D3E', spine: '#11352A', ink: '#F1F6F3', accent: '#A8D4C4' },
];

export default function WorkSection({ copy }) {
  const items = copy.items;
  const [openIdx, setOpenIdx] = useState(null);
  const [bookOpened, setBookOpened] = useState(false);
  const [pageIdx, setPageIdx] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState(null);

  const openBook = (idx) => {
    setOpenIdx(idx);
    setPageIdx(0);
    setLightboxSrc(null);
    setBookOpened(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setBookOpened(true);
      });
    });
  };

  const closeBook = () => {
    setLightboxSrc(null);
    setBookOpened(false);
    setTimeout(() => {
      setOpenIdx(null);
      setPageIdx(0);
    }, 460);
  };

  const turnPage = (nextIdx) => {
    if (flipping || nextIdx === pageIdx) return;
    setFlipping(true);
    setTimeout(() => {
      setPageIdx(nextIdx);
      setFlipping(false);
    }, 210);
  };

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (lightboxSrc) setLightboxSrc(null);
        else closeBook();
      }
      if (!lightboxSrc) {
        if (e.key === 'ArrowRight' && pageIdx < 1) turnPage(pageIdx + 1);
        if (e.key === 'ArrowLeft' && pageIdx > 0) turnPage(pageIdx - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIdx, pageIdx, flipping, lightboxSrc]);

  const activeBook = openIdx !== null ? items[openIdx] : null;
  const activePalette = openIdx !== null ? BOOK_PALETTES[openIdx % BOOK_PALETTES.length] : null;
  const currentImg = activeBook ? activeBook.images[pageIdx] || activeBook.images[0] : null;

  return (
    <section id="work" className="work-section">
      <div className="container">
        <div className="section-head-row">
          <h2 className="section-title">{copy.title}</h2>
        </div>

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
                    <div
                      className="book-obj-spine"
                      style={{ backgroundColor: palette.spine, color: palette.accent }}
                    >
                      <span>{item.title}</span>
                    </div>

                    <div className="book-obj-pages" aria-hidden="true" />

                    <div
                      className="book-obj-back"
                      style={{ backgroundColor: palette.spine }}
                      aria-hidden="true"
                    />

                    <div
                      className="book-obj-cover"
                      style={{ backgroundColor: palette.cover, color: palette.ink }}
                    >
                      <div className="book-binding-groove" aria-hidden="true" />

                      <div className="book-cover-media">
                        <img
                          src={item.images[0]}
                          alt={item.title}
                          className="book-cover-img"
                          loading="lazy"
                        />
                      </div>

                      <div className="book-cover-mid">
                        <h3 className="book-cover-title">{item.title}</h3>
                        <p className="book-cover-sub">{item.subtitle}</p>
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
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-row-action"
                      >
                        {copy.liveDemo}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3D Zoom-In Opening Multi-Page Case-Study Book Reader */}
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
            {/* Right Page — Case Study Content + Mobile Visual + Page Controls */}
            <div className={`book-page-right ${flipping ? 'book-page--flipping' : ''}`}>
              <div className="book-page-gutter" aria-hidden="true" />
              <div className="book-page-inner">
                {/* Mobile-only visual & title header (since left hinged cover hides on <= 720px) */}
                <div className="book-mobile-header">
                  <button
                    type="button"
                    className="book-open-visual-btn"
                    onClick={() => setLightboxSrc(currentImg)}
                    aria-label={copy.zoomHint}
                  >
                    <img
                      src={currentImg}
                      alt={activeBook.title}
                      className="book-open-img"
                    />
                  </button>
                  <h3 className="book-mobile-title">{activeBook.title}</h3>
                  <p className="book-left-sub">{activeBook.subtitle}</p>
                </div>

                <span className="book-page-step mono-label" lang="en">
                  {pageIdx + 1} / 2
                </span>

                {pageIdx === 0 ? (
                  <div className="book-case-sections">
                    <div className="book-case-block">
                      <h4 className="book-case-heading">{copy.sectionLabels.problem}</h4>
                      <p className="book-case-text">{activeBook.caseStudy.problem}</p>
                    </div>

                    <div className="book-case-block">
                      <h4 className="book-case-heading">{copy.sectionLabels.approach}</h4>
                      <p className="book-case-text">{activeBook.caseStudy.approach}</p>
                    </div>
                  </div>
                ) : (
                  <div className="book-case-sections">
                    <div className="book-case-block">
                      <h4 className="book-case-heading">{copy.sectionLabels.highlights}</h4>
                      <ul className="book-highlights-list">
                        {activeBook.caseStudy.highlights.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="book-external-links">
                      <a
                        href={activeBook.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link"
                      >
                        {activeBook.linkLabel}
                      </a>
                      {activeBook.liveUrl && (
                        <a
                          href={activeBook.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link"
                        >
                          {copy.liveDemo}
                        </a>
                      )}
                    </div>
                  </div>
                )}

                <div className="book-page-nav">
                  <button
                    type="button"
                    className="book-nav-btn"
                    disabled={pageIdx === 0}
                    onClick={() => turnPage(pageIdx - 1)}
                  >
                    ← {copy.prevPage}
                  </button>

                  {pageIdx === 0 ? (
                    <button
                      type="button"
                      className="book-nav-btn book-nav-btn--primary"
                      onClick={() => turnPage(1)}
                    >
                      {copy.nextPage} →
                    </button>
                  ) : (
                    <a
                      href={activeBook.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="book-nav-btn book-nav-btn--primary"
                    >
                      {activeBook.linkLabel}
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* 3D Hinged Hardcover -> Left Spread Page with Click-to-Zoom Visual */}
            <div className="book-cover-hinge">
              <div
                className="book-cover-front"
                style={{ backgroundColor: activePalette.cover, color: activePalette.ink }}
              >
                <div className="book-binding-groove" aria-hidden="true" />
                <div className="book-cover-media">
                  <img src={activeBook.images[0]} alt={activeBook.title} className="book-cover-img" />
                </div>
                <div>
                  <h3 className="book-cover-title">{activeBook.title}</h3>
                  <p className="book-cover-sub">{activeBook.subtitle}</p>
                </div>
              </div>

              <div className={`book-cover-inside ${flipping ? 'book-page--flipping' : ''}`}>
                <div className="book-page-gutter-left" aria-hidden="true" />
                <div className="book-page-inner">
                  <button
                    type="button"
                    className="book-open-visual-btn"
                    onClick={() => setLightboxSrc(currentImg)}
                    title={copy.zoomHint}
                    aria-label={copy.zoomHint}
                  >
                    <img
                      src={currentImg}
                      alt={activeBook.title}
                      className="book-open-img"
                    />
                  </button>

                  <div style={{ marginTop: 'auto' }}>
                    <h3 className="book-left-title">{activeBook.title}</h3>
                    <p className="book-left-sub">{activeBook.subtitle}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Clean Click-to-Zoom Lightbox */}
      {lightboxSrc && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={copy.closeLightbox}
          onClick={() => setLightboxSrc(null)}
        >
          <button
            type="button"
            className="book-close-floating"
            onClick={() => setLightboxSrc(null)}
            aria-label={copy.closeLightbox}
          >
            ×
          </button>
          <img
            src={lightboxSrc}
            alt={activeBook?.title || ''}
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
