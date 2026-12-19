import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const FOLIO_THEMES = [
  {
    tint: 'rgba(26, 62, 148, 0.80)',
    tintDeep: 'rgba(14, 34, 92, 0.94)',
  },
  {
    tint: 'rgba(178, 70, 36, 0.80)',
    tintDeep: 'rgba(116, 40, 18, 0.94)',
  },
  {
    tint: 'rgba(22, 86, 72, 0.80)',
    tintDeep: 'rgba(12, 50, 42, 0.94)',
  },
  {
    tint: 'rgba(38, 70, 118, 0.82)',
    tintDeep: 'rgba(18, 38, 72, 0.95)',
  },
];

function PaperclipSVG() {
  return (
    <svg width="24" height="54" viewBox="0 0 24 54" fill="none" aria-hidden="true">
      <path
        d="M8 14V39C8 44.5 16 44.5 16 39V11C16 4.5 5 4.5 5 11V41C5 49 19 49 19 41V16"
        stroke="url(#clipMetal)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="clipMetal" x1="4" y1="4" x2="20" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5F7FA" />
          <stop offset="0.5" stopColor="#A6B0BE" />
          <stop offset="1" stopColor="#E4E9F0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function BinderClipSVG() {
  return (
    <svg width="44" height="34" viewBox="0 0 44 34" fill="none" aria-hidden="true">
      <path
        d="M22 10C29 4 39 5 41 11C42 15 34 16 25 14"
        stroke="#D8DEE8"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M22 24C29 30 39 29 41 23C42 19 34 18 25 20"
        stroke="#BFC8D6"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="4" y="6" width="22" height="22" rx="3" fill="#17181C" stroke="#363942" strokeWidth="1" />
      <line x1="9" y1="8" x2="9" y2="26" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2" />
    </svg>
  );
}

function FrostedFolioCard({ item, theme, copy, isHidden, onOpen }) {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 10,
      mx: px * 100,
      my: py * 100,
    });
  };

  const handlePointerLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  };

  return (
    <div className="folio-pedestal" data-project-id={item.id}>
      <button
        type="button"
        className="folio-stage-btn"
        style={{ opacity: isHidden ? 0 : 1, transition: 'opacity 0.18s ease' }}
        onClick={(e) => onOpen(e.currentTarget.getBoundingClientRect())}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handlePointerLeave}
        onPointerMove={handlePointerMove}
        aria-label={`${item.title} — ${copy.openNotes}`}
      >
        {/* Clean closed hover: subtle 3D tilt + lift ONLY (never pops open before click!) */}
        <motion.div
          className="folio-3d-body"
          animate={{
            y: hovered ? -7 : 0,
            rotateX: hovered ? tilt.rx : 0,
            rotateY: hovered ? tilt.ry : 0,
          }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        >
          {/* Subtle peeking paper edge behind the closed folder */}
          <div className="folio-sheet folio-sheet--back" aria-hidden="true" />
          <div className="folio-sheet folio-sheet--mid" aria-hidden="true" />

          {/* Closed frosted polycarbonate cover */}
          <div
            className="folio-front-cover"
            style={{
              '--folio-tint': theme.tint,
              '--folio-deep': theme.tintDeep,
              '--mx': `${tilt.mx.toFixed(1)}%`,
              '--my': `${tilt.my.toFixed(1)}%`,
            }}
          >
            <div className="folio-ribbed-spine" aria-hidden="true" />
            <div className="folio-sheen" aria-hidden="true" />

            <div className="folio-cover-content">
              <div className="folio-cover-head">
                <span className="folio-file-tag" lang="en">
                  {copy.filePrefix} {item.index}
                </span>
              </div>

              <div className="folio-cover-thumb">
                <img
                  src={item.images[0]}
                  alt={item.title}
                  width={1200}
                  height={900}
                  className="folio-cover-thumb-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="folio-cover-mid">
                <h3 className="folio-cover-title">{item.title}</h3>
                <p className="folio-cover-sub">{item.subtitle}</p>
              </div>

              {/* Clean, understated editorial CTA (no glowing dot / AI pill) */}
              <div className="folio-cover-foot">
                <span className="folio-clean-cta">
                  <span>{copy.openNotes}</span>
                  <span className="folio-cta-arrow" aria-hidden="true">→</span>
                </span>
              </div>
            </div>
          </div>

          <div className="folio-paperclip">
            <PaperclipSVG />
          </div>
          <div className="folio-binderclip">
            <BinderClipSVG />
          </div>
        </motion.div>
      </button>

      <div className="book-caption">
        {item.summary && <p className="book-caption-text">{item.summary}</p>}
        <div className="book-caption-actions">
          <button
            type="button"
            className="work-row-action"
            onClick={(e) => {
              const cardBtn = e.currentTarget.closest('.folio-pedestal')?.querySelector('.folio-stage-btn');
              onOpen(cardBtn ? cardBtn.getBoundingClientRect() : null);
            }}
          >
            {copy.openNotes} +
          </button>
          {item.url && item.linkLabel && (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="work-row-action"
            >
              {item.linkLabel}
            </a>
          )}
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
}

export default function WorkSection({ copy }) {
  const items = copy.items;
  const [openState, setOpenState] = useState(null); // { idx, dx, dy, scale }
  const [lightboxSrc, setLightboxSrc] = useState(null);

  const openFolio = (idx, rect) => {
    let dx = 0;
    let dy = 60;
    let scale = 0.42;

    if (rect && typeof window !== 'undefined') {
      const cardCx = rect.left + rect.width / 2;
      const cardCy = rect.top + rect.height / 2;
      dx = cardCx - window.innerWidth / 2;
      dy = cardCy - window.innerHeight / 2;
      scale = Math.max(0.32, Math.min(0.55, rect.width / Math.min(920, window.innerWidth * 0.9)));
    }

    setLightboxSrc(null);
    setOpenState({ idx, dx, dy, scale });
  };

  const closeFolio = () => {
    setLightboxSrc(null);
    setOpenState(null);
  };

  useEffect(() => {
    if (!openState) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (lightboxSrc) setLightboxSrc(null);
        else closeFolio();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openState, lightboxSrc]);

  const activeItem = openState !== null ? items[openState.idx] : null;
  const activeTheme = openState !== null ? FOLIO_THEMES[openState.idx % FOLIO_THEMES.length] : null;

  return (
    <section id="work" className="work-section">
      <div className="container">
        <div className="section-head-row">
          <h2 className="section-title">{copy.title}</h2>
        </div>

        <div className="folios-gallery">
          {items.map((item, idx) => (
            <FrostedFolioCard
              key={item.id}
              item={item}
              theme={FOLIO_THEMES[idx % FOLIO_THEMES.length]}
              copy={copy}
              isHidden={openState?.idx === idx}
              onOpen={(rect) => openFolio(idx, rect)}
            />
          ))}
        </div>
      </div>

      {/* True Card-to-Center Launch + 3D Cover Swing-Open Modal */}
      <AnimatePresence>
        {activeItem && activeTheme && openState && (
          <motion.div
            className="folio-modal-backdrop folio-modal-backdrop--open"
            data-project-id={activeItem.id}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={closeFolio}
          >
            {/* Step 1: Launches from the exact clicked card's position to screen center */}
            <motion.div
              className="folio-open-stage folio-open-stage--open"
              style={{ perspective: 2000 }}
              initial={{ x: openState.dx, y: openState.dy, scale: openState.scale, opacity: 0.9 }}
              animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
              exit={{ x: openState.dx, y: openState.dy, scale: openState.scale, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 210, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="folio-3d-open-book">
                {/* Step 2: Full-size 3D frosted front cover starts CLOSED (0deg) over the sheet and swings wide open (-165deg) around its left spine! */}
                <motion.div
                  className="folio-3d-cover-hinge"
                  style={{
                    '--folio-tint': activeTheme.tint,
                    '--folio-deep': activeTheme.tintDeep,
                  }}
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: -162 }}
                  exit={{ rotateY: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 115,
                    damping: 19,
                    delay: 0.2,
                  }}
                  aria-hidden="true"
                >
                  {/* Outer front face visible while flying to center & starting to swing */}
                  <div className="folio-hinge-front">
                    <div className="folio-ribbed-spine" />
                    <div className="folio-cover-content">
                      <div className="folio-cover-head">
                        <span className="folio-file-tag" lang="en">
                          {copy.filePrefix} {activeItem.index}
                        </span>
                      </div>
                      <div className="folio-cover-thumb" style={{ maxWidth: 420 }}>
                        <img
                          src={activeItem.images[0]}
                          alt=""
                          className="folio-cover-thumb-img"
                        />
                      </div>
                      <div>
                        <h3 className="folio-cover-title" style={{ fontSize: 32 }}>
                          {activeItem.title}
                        </h3>
                        <p className="folio-cover-sub">{activeItem.subtitle}</p>
                      </div>
                    </div>
                  </div>

                  {/* Inner frosted polycarbonate back face visible once swung left */}
                  <div className="folio-hinge-back">
                    <div className="folio-ribbed-spine" />
                  </div>
                </motion.div>

                {/* Lined archival white sheet revealed as the 3D cover swings open */}
                <div className="folio-open-sheet">
                  <div className="folio-open-top">
                    <div>
                      <span className="mono-label" lang="en">
                        {copy.filePrefix} {activeItem.index}
                      </span>
                      <h3 className="folio-open-title">{activeItem.title}</h3>
                      <p className="folio-open-sub">{activeItem.subtitle}</p>
                    </div>

                    <div className="folio-open-links">
                      {activeItem.url && activeItem.linkLabel && (
                        <a
                          href={activeItem.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link"
                        >
                          {activeItem.linkLabel}
                        </a>
                      )}
                      {activeItem.liveUrl && (
                        <a
                          href={activeItem.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link"
                        >
                          {copy.liveDemo}
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Embedded Live Interactive Demo directly inside the project file (if provided) */}
                  {activeItem.embedDemoUrl ? (
                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.25 }}
                      style={{
                        position: 'relative',
                        width: '100%',
                        aspectRatio: '16 / 9',
                        borderRadius: '18px',
                        overflow: 'hidden',
                        background: '#000',
                        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.35)',
                        marginBottom: '22px',
                      }}
                    >
                      <iframe
                        id="embedded-project-demo"
                        src={activeItem.embedDemoUrl}
                        title={activeItem.title}
                        allow="autoplay; fullscreen"
                        allowFullScreen
                        style={{
                          width: '100%',
                          height: '100%',
                          border: 'none',
                          display: 'block',
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const el = document.getElementById('embedded-project-demo');
                          if (el && el.requestFullscreen) el.requestFullscreen().catch(() => {});
                        }}
                        style={{
                          position: 'absolute',
                          top: '12px',
                          right: '12px',
                          padding: '6px 14px',
                          borderRadius: '999px',
                          border: 'none',
                          background: 'rgba(15, 17, 23, 0.78)',
                          color: '#fff',
                          fontSize: '12px',
                          cursor: 'pointer',
                          backdropFilter: 'blur(10px)',
                          zIndex: 5,
                        }}
                      >
                        ⛶ Tam Ekran
                      </button>
                    </motion.div>
                  ) : (
                    /* Step 3: Polaroid screenshots fan into place as the cover opens */
                    <div className="folio-polaroids">
                      {activeItem.images.map((imgSrc, i) => (
                        <motion.button
                          key={imgSrc}
                          type="button"
                          className="folio-polaroid"
                          initial={{ opacity: 0, y: 24, scale: 0.92, rotate: 0 }}
                          animate={{ opacity: 1, y: 0, scale: 1, rotate: i % 2 === 0 ? -1.2 : 1.2 }}
                          whileHover={{ y: -5, rotate: 0, scale: 1.02 }}
                          transition={{
                            type: 'spring',
                            stiffness: 220,
                            damping: 22,
                            delay: 0.28 + i * 0.08,
                          }}
                          onClick={() => setLightboxSrc(imgSrc)}
                          title={copy.zoomHint}
                          aria-label={`${activeItem.imageLabels?.[i] || activeItem.title} — ${copy.zoomHint}`}
                        >
                          <div className="folio-polaroid-well">
                            <img
                              src={imgSrc}
                              alt={activeItem.imageLabels?.[i] || `${activeItem.title} ${i + 1}`}
                              width={1200}
                              height={900}
                              decoding="async"
                              className={`folio-polaroid-img ${!activeItem.caseStudy ? 'folio-polaroid-img--contain' : ''}`}
                            />
                          </div>
                          <div className="folio-polaroid-foot">
                            <span className="folio-polaroid-name">
                              {activeItem.imageLabels?.[i] || activeItem.title}
                            </span>
                            <span className="folio-polaroid-num" lang="en">
                              {copy.viewPrefix} 0{i + 1}
                            </span>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  )}

                  {/* Mini case study (only rendered for projects that include case study text) */}
                  {activeItem.caseStudy && (
                    <motion.div
                      className="folio-case-grid"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.4 }}
                    >
                      <div className="book-case-block">
                        <h4 className="book-case-heading">{copy.sectionLabels.problem}</h4>
                        <p className="book-case-text">{activeItem.caseStudy.problem}</p>
                      </div>

                      <div className="book-case-block">
                        <h4 className="book-case-heading">{copy.sectionLabels.approach}</h4>
                        <p className="book-case-text">{activeItem.caseStudy.approach}</p>
                      </div>

                      <div className="book-case-block folio-case-full">
                        <h4 className="book-case-heading">{copy.sectionLabels.highlights}</h4>
                        <ul className="book-highlights-list">
                          {activeItem.caseStudy.highlights.map((pt, i) => (
                            <li key={i}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}

                  {/* Binder clip physically unclips from right edge down to bottom-right */}
                  <motion.div
                    className="folio-binderclip folio-binderclip--unclipped"
                    initial={{ x: 32, y: -180, rotate: 0, opacity: 1 }}
                    animate={{ x: 0, y: 0, rotate: -18, opacity: 0.92 }}
                    transition={{ type: 'spring', stiffness: 170, damping: 18, delay: 0.16 }}
                  >
                    <BinderClipSVG />
                  </motion.div>
                </div>
              </div>

              <motion.button
                type="button"
                className="folio-close-clean"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.36 }}
                onClick={closeFolio}
              >
                {copy.closeNotes} ×
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-screen Click-to-Zoom Lightbox */}
      <AnimatePresence>
        {lightboxSrc && (
          <motion.div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={copy.closeLightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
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
            <motion.img
              src={lightboxSrc}
              alt={activeItem?.title || ''}
              className="lightbox-img"
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
