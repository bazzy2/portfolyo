import { useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

function formatDate(iso, lang) {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export default function BlogSection({ copy, lang }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    (async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('posts')
        .select('id, title, category, excerpt, content, cover_url, created_at')
        .eq('published', true)
        .order('created_at', { ascending: false });

      if (!cancelled) {
        if (!error && Array.isArray(data)) {
          setPosts(data);
        }
        setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!selectedPost) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedPost(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedPost]);

  const filteredPosts =
    activeCategory === 'all'
      ? posts
      : posts.filter((p) => p.category === activeCategory);

  const categoryLabel = (key) => copy.categories[key] || key;

  return (
    <section id="blog" className="blog-section">
      <div className="container">
        <div className="blog-head">
          <div>
            <h2 className="section-title">{copy.title}</h2>
            <p className="blog-subtitle">{copy.subtitle}</p>
          </div>

          <div className="blog-filters" role="tablist" aria-label={copy.filterAria}>
            {['all', 'built', 'planning', 'notes'].map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`blog-filter-btn ${activeCategory === cat ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {categoryLabel(cat)}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <p className="blog-state-msg mono-label">{copy.loading}</p>
        ) : filteredPosts.length === 0 ? (
          <div className="blog-empty">
            <p className="blog-empty-text">{copy.emptyPublished}</p>
          </div>
        ) : (
          <div className="blog-grid">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="blog-card"
                onClick={() => setSelectedPost(post)}
              >
                {post.cover_url && (
                  <div className="blog-card-media">
                    <img
                      src={post.cover_url}
                      alt={post.title}
                      className="blog-card-img"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="blog-card-body">
                  <div className="blog-card-meta">
                    <span className="blog-card-cat">{categoryLabel(post.category)}</span>
                    <span className="mono-label">{formatDate(post.created_at, lang)}</span>
                  </div>
                  <h3 className="blog-card-title">{post.title}</h3>
                  {post.excerpt && <p className="blog-card-excerpt">{post.excerpt}</p>}
                  <button
                    type="button"
                    className="blog-card-read"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPost(post);
                    }}
                  >
                    {copy.readMore} →
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {selectedPost && (
        <div
          className="blog-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPost.title}
          onClick={() => setSelectedPost(null)}
        >
          <article
            className="blog-modal-sheet"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="blog-modal-top">
              <div className="blog-card-meta">
                <span className="blog-card-cat">{categoryLabel(selectedPost.category)}</span>
                <span className="mono-label">
                  {formatDate(selectedPost.created_at, lang)}
                </span>
              </div>
              <button
                type="button"
                className="blog-modal-close"
                onClick={() => setSelectedPost(null)}
                aria-label={copy.closeModal}
              >
                ×
              </button>
            </div>

            <h3 className="blog-modal-title">{selectedPost.title}</h3>

            {selectedPost.cover_url && (
              <div className="blog-modal-media">
                <img
                  src={selectedPost.cover_url}
                  alt={selectedPost.title}
                  className="blog-modal-img"
                />
              </div>
            )}

            <div className="blog-modal-content">
              {selectedPost.content
                .split(/\n{2,}/)
                .filter(Boolean)
                .map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
