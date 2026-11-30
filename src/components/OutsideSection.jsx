import { useEffect, useState } from 'react';
import PhotoStack from './PhotoStack';

export default function OutsideSection({ copy }) {
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem]);

  return (
    <section id="outside" className="outside-section">
      <div className="container">
        <div className="outside-head">
          <h2 className="section-title">{copy.title}</h2>
          <p className="outside-subtitle">{copy.subtitle}</p>
        </div>

        <div className="outside-entries">
          {copy.entries.map((entry) => (
            <article className="outside-entry" key={entry.id}>
              <div className="outside-entry-header">
                <div className="outside-entry-title-group">
                  <span className="mono-label outside-entry-num" lang="en">
                    {entry.index}
                  </span>
                  <h3 className="outside-entry-title">{entry.title}</h3>
                </div>
                <span className="mono-label outside-entry-meta">{entry.meta}</span>
              </div>

              {entry.summary && <p className="outside-entry-summary">{entry.summary}</p>}

              <PhotoStack
                items={entry.items}
                zoomLabel={copy.zoomLabel}
                tabListLabel={copy.tabListLabel}
                onZoom={(item) => setLightboxItem(item)}
              />
            </article>
          ))}
        </div>
      </div>

      {lightboxItem && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.name}
          onClick={() => setLightboxItem(null)}
        >
          <button
            type="button"
            className="book-close-floating"
            onClick={() => setLightboxItem(null)}
            aria-label={copy.closeLightbox}
          >
            ×
          </button>
          <figure
            className="outside-lightbox-figure"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxItem.src}
              alt={lightboxItem.name}
              className="lightbox-img"
            />
            <figcaption className="outside-lightbox-caption">
              <span className="outside-lightbox-name">{lightboxItem.name}</span>
              <span className="outside-lightbox-text">{lightboxItem.caption}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
